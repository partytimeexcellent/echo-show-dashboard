"""Create a periodic, headerless MP3 frame sequence. The input stays read-only."""
import os
import subprocess
import sys
from pathlib import Path

import numpy as np

ffmpeg = os.environ.get("FFMPEG", "ffmpeg")
source, dest = map(Path, sys.argv[1:])
rate, seconds, overlap = 48000, 180, 8
frames = rate * seconds
fade = rate * overlap
size = 16000 * seconds  # 128 kbit/s, 384 bytes per 1152-sample frame


def run(args, data=None):
    return subprocess.run([ffmpeg, "-v", "error", *args], input=data, stdout=subprocess.PIPE, check=True).stdout


pcm = run(["-ss", "60", "-i", str(source), "-t", str(seconds+overlap), "-ar", str(rate), "-ac", "2", "-f", "f32le", "-"])
audio = np.frombuffer(pcm, "<f4").reshape(frames+fade, 2)
loop = audio[:frames].copy()
angle = np.linspace(0, np.pi/2, fade, dtype=np.float32)[:,None]
loop[:fade] = audio[frames:] * np.cos(angle) + audio[:fade] * np.sin(angle)
loop *= min(1, .86/np.max(np.abs(loop)))
# Surround the loop with its own neighbours during encoding. Cut on frame
# boundaries inside continuous audio to exclude encoder startup and padding.
pad = 1152*50
payload = np.concatenate((loop[-pad:],loop,loop[:pad])).tobytes()
encoded = run(["-f","f32le","-ar",str(rate),"-ac","2","-i","-","-c:a","libmp3lame","-b:a","128k","-reservoir","0","-write_xing","0","-id3v2_version","0","-f","mp3","-"],payload)
start = pad//1152*384
# Prefer two identical encoded frames, so the decoder filter history matches.
for offset in range(0, 36*384, 384):
    k = start+offset
    if encoded[k:k+768] == encoded[k+size:k+size+768]:
        start = k+768
        break
out = encoded[start:start+size]
assert len(out)==size and all(out[i:i+2]==b'\xff\xfb' for i in range(0,size,384))
# Compare the join against the same audio encoded straight through.
def decode(blob):
    return np.frombuffer(run(["-f","mp3","-i","-","-f","f32le","-"],blob),"<f4").reshape(-1,2)
a = decode(out[-3840:]+out[:3840])
b = decode(encoded[start+size-3840:start+size+3840])
diff = float(np.max(np.abs(a-b)))
print("Boundary vs continuous encode, max absolute sample error:", diff)
assert diff < .01
decoded = decode(out)
assert len(decoded)==frames
rms = np.sqrt(np.mean(decoded.reshape(seconds, -1)**2,axis=1))
print("seconds",len(decoded)/rate,"bytes",len(out),"one-second RMS dB range",20*np.log10([rms.min(),rms.max()]))
print("min / mean, peak",rms.min()/rms.mean(),np.max(np.abs(decoded)), "fade dB", 20*np.log10(rms[:9]))
assert np.min(rms[:overlap])>rms.mean()*.75 and rms.min()>rms.mean()*.65 and np.max(np.abs(decoded))<1
with dest.open("xb") as stream:
    stream.write(out)
