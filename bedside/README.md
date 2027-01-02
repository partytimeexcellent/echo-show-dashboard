# Echo Bedside

A 960 × 480 dashboard for Echo Show 5 and similar tablets. It has its own clock, alarm editor, weather, night sounds and lighting controls. Its settings live in the current browser profile, keyed by kiosk or device name.

![Echo Bedside with the sound, lamp and night controls](../docs/bedside.png)

## Install

1. Install **Echo Show Dashboard** once using the [HACS instructions](../README.md#install). The same JavaScript module registers both displays. Remove any independently installed copy of `echo-bedside.js` before switching to HACS to avoid loading an older version first.
2. In Home Assistant, add a dashboard from scratch with URL `echo-bedside`. Paste the [example YAML](../homeassistant/dashboards/bedside.yaml) into its raw configuration editor. Replace the kiosk name, player, weather and three lamp IDs. The lamp order is left, middle, right.
3. Open `/echo-bedside/clock` in Kiosk Satellite. Use the regular Home Assistant dashboard URL for this display. The 8-inch custom HTML page is optional and separate.
4. Follow the [Kiosk Satellite alarm instructions](../README.md#alarms) for device alarms. Set `alarm_script` for a non-admin dashboard user. For the microphone, tone previews, alarm settings and automatic quiet volume changes, configure the [optional kiosk bridge](../homeassistant/packages/echo_kiosk.yaml). Keep credentials in Home Assistant secrets.
5. Test a short alarm, night mode and the lamps while awake. The clock and generated white noise can be tried before configuring the optional integrations.

For a standalone installation, run `node bedside/build.js` from the root or download [echo-bedside.js](dist/echo-bedside.js). Copy it to `www/echo-bedside.js` and register `/local/echo-bedside.js` as a JavaScript module **instead of** the combined resource. The [local simulation](../test/bedside.html) uses fake devices.

## Night mode

**Start night mode** turns off configured lamps and starts the selected sound. A scheduled start applies night protections and dims the idle display. Tap **Lights off & start sounds** when ready. **End night mode** stops the sound, restores saved audio and microphone settings, releases the audio lock and rearms the configured motion automation. An alarm or manual sound stop leaves night mode active.

Tap the sleeping display once for brighter controls. Tap **×** to open the full dashboard while night mode stays on, or tap the time to return to the dim clock or black screen. The three large buttons control the lamp scene, sound playback and bedtime. The moon turns off the lamps and starts the selected sound. The sun ends night mode. Change the clock color and brightness in **Settings → Night mode → Clock style**.

![One-tap controls with a large exit button](../docs/bedside-night.png)

Tap the sleeping clock for quick controls. **Settings → Night mode → Lamp scene** selects a saved scene, a preset or one lamp at 3% warm white. The single-lamp shortcuts use 2000 K. Saved scenes also recall which lamps were off. Set `adaptive_lighting` to the Adaptive Lighting switch if using manual overrides.

**Settings → Night mode → Night mode schedule** has separate starts for Sunday–Thursday and Friday–Saturday nights. Starts use local hours (`22.25` means 10:15 PM). Ends use minutes after midnight (`660` means 11 AM). The weekday and weekend time-only helpers in the example override the local ends when present. Changes made on screen persist on that display. The dashboard must stay loaded to run the schedule.

The example names for `audio_lock`, `weekday_end_helper` and `weekend_end_helper` are also the defaults. The default motion automation is `automation.bedside_lamps_after_both_up`. Configure only an automation you want the display to disable at night and enable in the morning. These entities are optional and are not created by HACS. Other scripts must check that the lock is off before sending audio. It cannot block direct Sonos or Spotify commands. Microphone mute controls Kiosk Satellite Voice Satellite only.

## Sound and speakers

- **Echo** starts with generated white noise. Tap the sound name to select another loop, slide to set the level or tap the percentage to mute. Local playback stops on reload. The other five choices require the files below.
- **Sonos** uses the native `player` entity. Set `noise_output: sonos` and supply a continuous stream URL in `noise_url`. If the player rewrites the stream identifier, set `noise_id` to its reported media content ID.
- **Music Assistant** can repeat a library track. Set `noise_ma` to its player for the same speaker, use your own track URI in `noise_url`, and enable continuous playback on the player. For playlist shortcuts set `ma_config_entry` if the integration ID is unavailable from the player registry. The volume slider still targets the native speaker.
- **Echo backup** uses `noise_loop` or generated noise. After confirmed playback, a reported connection loss starts the fallback after three seconds. When the same track returns and stabilizes, local audio fades out. An Echo-only network failure can cause both speakers to play. A stream that reports playing but produces silence cannot be detected. Try a low-volume test before relying on it overnight.

### Optional local files

Recordings and tokens are excluded from the repository. The following commands require NumPy and FFmpeg with libmp3lame. The first generates five synthetic ambiences. The second prepares a three-minute loop from a stationary sound recording you supply, using audio from 1:00 through 4:08.

```sh
python3 bedside/preview/sounds.py
python3 homeassistant/sleeptone/make_loop.py /path/to/your-noise.mp3 white.mp3
```

Copy the generated files from `bedside/preview/sounds/` and optionally `white.mp3` to Home Assistant's `www/sounds/`. Files under `www` are accessible without authentication. The player expects the generated frame format for brown and pink noise (three minutes) and storm, ocean and river (15 minutes). Set `loop_frames: true` only for the prepared three-minute white noise file. Set `sound_base_url` to the Home Assistant origin reachable by your speaker if it differs from the kiosk origin.

## Development

Run `node bedside/build.js --check` to compare the standalone output with its sources. Run `node test/bedside.js` and `COMBINED=1 node test/bedside.js` with Playwright and Chromium installed to exercise both installation paths.
