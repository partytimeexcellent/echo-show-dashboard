"""Original variable-length synthetic ambiences. NumPy + FFmpeg (libmp3lame)."""
from pathlib import Path
import os, subprocess, sys
import numpy as np
root=Path(__file__).parent/'sounds'
root.mkdir(exist_ok=True)
rate=48000
n=180*rate
rng=np.random.default_rng(480)
def rms(x): return np.sqrt(np.mean(x*x))
def norm(x): return x/rms(x)
def band(low,high,slope=0):
    # Periodic FFT filtering keeps even the lowest frequencies continuous.
    f=np.fft.rfftfreq(n,1/rate).astype('f')
    f[0]=.001
    a=(1+(low/f)**4)**-.5*(1+(f/high)**6)**-.5*f**(-slope/2)
    a[0]=0
    x=np.fft.rfft(rng.standard_normal(n,dtype='f'))
    return norm(np.fft.irfft(x*a,n).astype('f'))
def field(low,high,slope=0,wide=.48):
    center=band(low,high,slope)
    side=band(low,high,slope)*wide
    return np.column_stack((center+side,center-side))
def drift(seconds):
    knots=rng.uniform(-1,1,round(180/seconds))
    return np.interp(np.arange(n),np.linspace(0,n,len(knots)+1),np.r_[knots,knots[0]]).astype('f')[:,None]
def add(x,start,y):
    start=int(start*rate)%n
    count=min(len(y),n-start)
    x[start:start+count]+=y[:count]
    if count<len(y):x[:len(y)-count]+=y[count:]
def water(kind):
    # Damped, rising bubble resonances with randomized pan and droplet size.
    y=np.zeros((n,2),dtype='f')
    rain=kind=="storm"
    t=np.arange(int(rate*.065),dtype='f')/rate
    for k in range(180*(105 if rain else 42)):
        f=rng.lognormal(np.log(2450 if rain else 690),.55)
        d=rng.uniform(.001,.005) if rain else rng.uniform(.004,.017)
        pan=rng.random()*np.pi/2
        s=np.sin(2*np.pi*f*t*(1+t*rng.uniform(1,6)))*np.exp(-t/d)*(1-np.exp(-t*3500))
        add(y,rng.uniform(0,180),s[:,None]*np.array([np.cos(pan),np.sin(pan)])*rng.uniform(.15,1))
    return norm(y)
def make(name):
    if name=="brown": return field(38,8500,2,.26)
    if name=="pink": return field(36,15400,1,.36)
    if name=="river":
        x=field(140,3500,.84)*(1+.13*drift(1.6))
        x+=field(700,8500,.8,.74)*(.32+.09*drift(.33))
        return x+.31*water(name)
    if name=="storm":
        x=field(170,7200,.84)*(1+.16*drift(5))
        x+=.31*water(name)+field(48,380,1.15)*(.52+.14*drift(9))
        rumble=field(32,157,1.1,.24)
        t=np.arange(19*rate,dtype='f')/rate
        envelope=np.zeros(n,dtype='f')
        for start in rng.uniform(0,10)+np.arange(0,165,29)+rng.uniform(-3,5,6):
            for j in range(6):
                env=(1-np.exp(-t/rng.uniform(.22,1.3)))*np.exp(-t/rng.uniform(1.5,4))
                add(envelope,start+rng.uniform(0,5),env*rng.uniform(.32,.66))
        return x+rumble*envelope[:,None]
    if name=="ocean":
        t=np.arange(22*rate,dtype='f')/rate
        swell=np.zeros(n,dtype='f');foam=swell.copy()
        at=0
        while at<177:
            strength=rng.uniform(.65,1.1)
            add(swell,at,strength*np.exp(-((t-5)/rng.uniform(2,3.6))**2))
            add(foam,at+5,strength*(1-np.exp(-t/.42))*np.exp(-t/3.7))
            at+=rng.uniform(7,13)
        x=field(46,390,1,.45)*(.51+.72*swell[:,None])
        x+=field(190,2200,1,.6)*(.39+.52*swell[:,None])
        return x+field(700,9300,1,.9)*(.16+foam[:,None])*(1+.17*drift(.25))
def ff(args,data):
    return subprocess.run([os.getenv("FFMPEG","ffmpeg"),"-v","error",*args],input=data,stdout=subprocess.PIPE,check=True).stdout
def encode(name,x):
    target={"brown":.109,"pink":.072,"storm":.069,"ocean":.084,"river":.06}[name]
    x=norm(x)*target
    x=np.tanh(x*1.12)*.89
    pad=1152*120; size=2880000
    blob=np.vstack((x[-pad:],x,x[:pad])).astype('<f4').tobytes()
    raw=ff(["-f","f32le","-ar","48000","-ac","2","-i","-","-c:a","libmp3lame","-b:a","128k","-reservoir","0","-write_xing","0","-id3v2_version","0","-f","mp3","-"],blob)
    best=min(range(12*384,(240-12)*384,384),key=lambda k:sum(a!=b for a,b in zip(raw[k-768:k],raw[k+size-768:k+size])))
    out=raw[best:best+size]
    def decode(b):
        return np.frombuffer(ff(["-f","mp3","-i","-","-f","f32le","-"],b),'<f4')
    y=decode(out)
    assert len(y)==2*n and np.max(np.abs(y))<1
    edge=decode(out[-3840:]+out[:3840])
    linear=decode(raw[best+size-3840:best+size+3840])
    delta=np.max(np.abs(edge-linear))
    print(name,"seconds",len(y)/2/rate,"rms",rms(y),"peak",np.max(np.abs(y)),"join error",delta,flush=True)
    assert delta<.002
    (root/(name+".mp3")).write_bytes(out)
def long_scene(name):
    import tempfile
    # Five independent passages, rotated through independent noise fields.
    # Blend at all joins, including the wrap back to second zero.
    width=rate*8
    with tempfile.TemporaryDirectory() as tmp:
        with open(Path(tmp)/"scene.pcm","wb") as raw:
            for segment in range(5):
                x=norm(make(name))
                if segment==0:first=x[:width].copy()
                if segment:
                    a=np.linspace(0,np.pi/2,width,dtype='f')[:,None]
                    raw.write((prev*np.cos(a)+x[:width]*np.sin(a)).astype('<f4').tobytes())
                raw.write(x[width:].astype('<f4').tobytes())
                # Continue each segment by running into a different auxiliary scene.
                prev=x[:width].copy()
                del x
            a=np.linspace(0,np.pi/2,width,dtype='f')[:,None]
            raw.write((prev*np.cos(a)+first*np.sin(a)).astype('<f4').tobytes())
        pcm=np.memmap(Path(tmp)/"scene.pcm",dtype='<f4',mode="r").reshape((-1,2))
        pad=1152*120
        with open(Path(tmp)/"extended.pcm","wb") as ext:
            for block in (pcm[-pad:],pcm,pcm[:pad]):
                for k in range(0,len(block),rate*10):
                    ext.write((.89*np.tanh(block[k:k+rate*10]*1.12*{"storm":.069,"ocean":.084,"river":.06}[name])).astype('<f4').tobytes())
        raw=ff(["-f","f32le","-ar","48000","-ac","2","-i",str(Path(tmp)/"extended.pcm"),"-c:a","libmp3lame","-b:a","128k","-reservoir","0","-write_xing","0","-id3v2_version","0","-f","mp3","-"],None)
        size=16000*900
        best=min(range(12*384,(240-12)*384,384),key=lambda k:sum(a!=b for a,b in zip(raw[k-768:k],raw[k+size-768:k+size])))
        out=raw[best:best+size]
        def dec(b):
            return np.frombuffer(ff(["-f","mp3","-i","-","-f","f32le","-"],b),"<f4")
        err=np.max(np.abs(dec(out[-3840:]+out[:3840])-dec(raw[best+size-3840:best+size+3840])))
        assert err<.002 and len(out)==size and all(out[k:k+2]==b'\xff\xfb' for k in range(0,size,384))
        for sec in (180,360,540,720):
            edge=dec(out[sec*16000-38400:sec*16000+38400])
            assert .02<rms(edge)<.16 and np.max(np.abs(edge))<1
        print(name,"900 seconds",len(out),"join error",err,flush=True)
        (root/(name+".mp3")).write_bytes(out)
for name in sys.argv[1:] or ["brown","pink","ocean","river","storm"]:
    if name in ("brown","pink"):encode(name,make(name))
    else:long_scene(name)
