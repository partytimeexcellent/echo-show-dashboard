# Changelog

## 2.8.3 — Bedside night controls

- Tap the sleeping clock to open brighter controls with large lamp, playback and bedtime icons and a wide volume slider.
- Tap × for the full dashboard or the time to return to sleep. Both leave night mode active.
- Find clock color and brightness under Settings → Night mode → Clock style.

## 2.8.2 — Bedroom audio protection

- Protect sleeping rooms from playback, grouping, bridge and volume commands in the media card and Kiosk Satellite page. Leave bedside alarms and sleep sounds available.
- Keep per-display speaker routing in the Home Assistant dashboard configuration so Marketplace upgrades preserve it.
- Include the updated speaker mixer, media idle return and timer entry behavior from the kiosk builds.

## 2.8.1 — HACS catalog validation

- Run every HACS check for the shared dashboard package. No display configuration changes are required.

## 2.8.0 — Two displays, one HACS installation

- Add Echo Bedside 1.10.0 for 960 × 480 displays with device alarms, a configurable lamp shortcut, night sounds, weather and separate weekday and weekend schedules.
- Keep the existing 8-inch dashboard, resource URL and legacy bedside card working. Use `custom:echo-bedside-display` for the new dashboard.
- Build either display separately or package both in the existing HACS resource. Configure speaker URLs, lamp entities and Music Assistant per installation.

## 2.7.2 — Echo Show 8 performance

- Reuse rendered landscapes on LineageOS when display scaling changes the reported screen size.
- Batch Home Assistant state updates, cache entity lookups and skip redundant settings, climate and clock updates.
- Share countdown refresh intervals and update the standalone volume overlay when state changes.

## 2.7.0 — One-tap timers, sound controls and smoother gestures


- Start a named timer or a preset duration with one tap. Edit both in Settings → Timers. History now opens inside Timers, and the countdown strip stays at the bottom across views.
- Set timer and alarm volume directly from Clock. Settings → Sound groups music, voice, chimes and alerts by use. Echo Volume Buttons 2.0 supports a local Echo or a room speaker.
- Alarm and thermostat schedule wheels use native scrolling. Swipe an alarm to reveal Delete. Brightness and music respond during a drag, with immediate on-screen volume feedback.
- The clock landscape keeps the sun round. Theme changes and the weather view also include rendering improvements.
- A separate Echo Show 5 bedside card adds a dim clock, morning briefing, local alarms and white noise with optional backup during Sonos outages.

## 2.6.1 — White noise backup

- The bedside Echo fades in local noise during a confirmed Sonos session outage and fades out after playback recovers.

## 2.6.0 — Bedside display

- Added a clock-first Echo Show 5 panel with local kiosk alarms, dim night mode, morning briefing, bedroom actions, forecasts, Sonos controls and on-device white noise.
- The kiosk page now forwards disconnects to the bedside panel for guarded Sonos recovery.

## 2.5.5 — Wind-responsive precipitation

- Rain, snow and hail lean farther right as wind picks up. Round snowflakes vary in size, fall faster even in calm weather and accelerate with the wind without restarting the animation.

## 2.5.4 — Rightward weather motion

- Rain travels down and right. Rain, downpour, sleet and thunderstorm icons follow the same direction, as do lightning bolts in the landscape. Snow and hail still fall vertically.

## 2.5.3 — Rain direction

- Rain now travels down and left along the angle of each streak. The animation loops seamlessly and snow continues to fall vertically.

## 2.5.2 — Echo Show 8 rendering performance

- At 1280 × 800, reuse up to two landscape backgrounds while keeping moving clouds and precipitation separate.
- Animate seamless rain and snow above the landscape and redraw rainy forecast icons with three blue strokes.
- Reuse unchanged daily and hourly charts, share date formatters, and update the weather clock independently.
- Draw the Media waveform on a small canvas to avoid laying out the page on every frame.

## 2.5.1 — Forecast gradients and rendering performance

- Daily highs and lows use separate warm and cool gradients. The hourly forecast uses a continuous temperature scale.
- Vapor reuses palm artwork and groups leaf shapes to reduce the number of SVG elements.
- Clouds drift in one-pixel steps. The Media waveform animates in its own layer above the landscape.

## 2.5.0 — Weather header and Settings

- The weather header shows the date before a smaller clock next to navigation. Tap the temperature to change sources or the forecast graph to switch time ranges.
- Settings groups related controls in two columns. About keeps maintenance and available updates visible while device details scroll.
- Media lists this display first when available. Timer names, alarm tones, and alert actions have dedicated controls.

## 2.4.0 — Weather and timer controls

- Tap the forecast graph to switch between daily and hourly forecasts. The clock and date now occupy the space previously used by the switch.
- Tap Adjust or the countdown to preview a timer change. The popup shows the revised countdown and finish time, with one- and five-minute buttons and a slider for larger changes. Tap Apply to confirm.

## 2.3.0 — Soundscape

- The stopped Media page pairs a time-aware greeting with a landscape for each theme. The animated waveform respects reduced motion and pauses when the kiosk rests.
- Open Library, Spotify or the speaker picker directly from the landing page. Radio favorites and volume controls stay within reach.

## 2.2.0 — Settings view and playback

- Settings is a fifth dashboard view. Existing Home Assistant dashboards need the Settings view from the example YAML. The standalone kiosk page also supports the existing gear action.
- Quick controls use device state directly. Added a timer name editor and combined default player and playback preferences.
- Now Playing centers track and station details above the controls with standalone artwork. Six radio favorites fit in two rows of three. Home Assistant uploads follow the current server address.
- Weather shows a centered clock and date. Tap the temperature to change sources.
- Updated the thermostat menus, house mode, schedule editor, comfort profiles, options and insights.

## 2.1.0 — Focus controls

- Larger navigation buttons with outline icons across the dashboard, including Settings. Weather switches directly between daily and hourly forecasts.
- Media now opens with room volume and one-tap station tiles when idle. Tracks keep the sleeve layout even without cover art.
- Quick controls open first in Settings. Climate has independent heat and cool controls and expandable mode, fan, hold and profile menus.
- With no timers running, start one from the duration keys or reuse a recent timer. With no alarms saved, open a one-time, weekday or weekend draft and review it before saving.
- Alarms show repeat days and a dedicated New alarm button. Stopwatch shows split and cumulative times. The timer dial labels its shared scale.

## 2.0.0 — Focus

- Rebuilt the dashboard layout for the 1280×800 LineageOS kiosk. Midnight, Ocean, Ember and Vapor each have their own landscape, with weather and daylight variations.
- Added a timer keypad, editable shortcut names, local history, a shared countdown dial, per-timer bars, a countdown strip and grouped finished alerts. Timers opens first. Alarms and Stopwatch each have distinct layouts.
- Preserved the forecast graph and added explicit daily, hourly and detail views. The thermostat uses a horizontal scale and read-only room readings.
- Added a record sleeve layout, one-tap stations, a Browse mini player and a severity-sorted alert inbox. Updated Settings, volume display, startup and reconnect status.
- Rebuild both distribution files together. The custom page still loads the dashboard resource configured in Home Assistant.

## 1.20.0

- **The dashboard rests behind the screensaver.** While Kiosk Satellite's screensaver covers the page, the countdowns, the song progress and the stopwatch stop repainting and the volume check slows down. Everything is right again the moment the screensaver ends or the screen is touched. The Dim and Home Assistant Dashboard screensavers leave a page in view, so nothing rests behind those.
- **Follow what's playing skips rooms with their own display.** A quiet Kitchen no longer switches to the Bedroom's music when the Bedroom has its own Echo Show. Rooms with only an Echo Dot, or whose display is offline, are still followed, and so is a free room grouped with a skipped one. `follow_all: true` on the media card brings the old behaviour back.
- **Device health alerts** (optional, new `echo_health` package). An alert on the displays and in Home Assistant when a Kiosk Satellite device has been offline for about 15 minutes, or when a display's storage reaches 80%, 90% or 100% of its expected life. Alerts wait until 8 AM at night. See the README to install it.

## 1.19.1

- Fixed: the Start button on the new-timer page was cut off by the bottom buttons when no other kiosk had a timer (since 1.19.0).

## 1.19.0

- **Every kiosk's timers on the Clock page.** Under this display's own timers, a row shows the timers running on your other kiosks, named by room (or by device when two kiosks share a room), with pause, resume and cancel. A finished one says Done for a minute; its alert is stopped on the kiosk where it rings. Needs Home Assistant 2026.12, whose timer lists it reads. Turn the row off with `other_timers: false` on the Clock card.
- **A display's choices are kept in Home Assistant.** Theme, room, Follow what's playing, countdown position, weather source and the other choices in the settings panel used to live only in the display's browser, so a new address for Home Assistant or a reflash reset them. A kiosk now also saves them in Home Assistant, under its name and the Home Assistant user it signs in with, and gets them back when the page opens. A desktop browser still keeps its own.
- **Timers use Kiosk Satellite's newer calls** (2026.11.38 or later): starting, changing and stopping a timer on the display goes straight to Kiosk Satellite and by the timer's id, so two timers can have the same name. Timers another kiosk shares with this one show up too. Off the display, the dashboard uses Home Assistant 2026.12's timer lists and re-reads only when something changes, instead of every 15 seconds. Older versions still work the way they did.
- **Ready for the end of `friendly_name`,** which Home Assistant plans to remove: the cards fall back to the device and entity names. The house package uses `entity_name()` for people's names.
- Fixed: finding a display by its Home Assistant device name when its entities are named differently.

## 1.18.2

- Fixed: lists that wouldn't scroll on a display with Kiosk Satellite's **Disable scrolling** on (Settings › Web Browsing). Since Kiosk Satellite 2026.11.1 that setting also stops scrolling inside cards, so the SomaFM stations, the Browse grid, the speaker list, the Settings panel, alarms, laps, the thermostat schedule and the weather forecast strip were stuck. The dashboard's own lists now scroll whatever that setting says; the page itself stays locked.

## 1.18.1

- Fixed: timers on a display that Home Assistant had added a second time. When a display comes back under a new ESPHome node name (`ks-kitchen-echo-show-8` after a Kiosk Satellite reinstall or update), Home Assistant adds it again next to the old entry, whose actions stay listed but fail with "Not connected". The dashboard sent Start, Stop and (off the kiosk) the timer list to the old node. Now a node that answers "Not connected" is passed over for the display's live one (for 10 minutes, and only while another node matches).
- Display controls pick the available entity when the old one lingers unavailable next to a new one with `_2` (screen, volumes, assistant and the rest).

## 1.18.0

- **Try the dashboard as a Kiosk Satellite custom page** (Kiosk Satellite 2026.10.20 or later). `dist/echo-show.html` shows the same cards without loading Home Assistant's own frontend: it signs in with the display's saved dashboard login, opens Home Assistant's connection itself and reads the views and card options from your `echo-show` dashboard, so there is nothing new to configure. Copy it to `/config/www/echo-show.html`, then on the display open **Settings › Home Assistant › Custom Pages › Add page** with path `/local/echo-show.html` and pick it as the default dashboard. The cards' buttons switch pages without a reload. Another dashboard: `/local/echo-show.html?dashboard=<its url>`. Add `?perf` to see load times in a corner.
- Settings › About shows whether the display runs the custom page or the Home Assistant dashboard, and how long the page took to show its first card (with the steps on the custom page), to compare the two.

## 1.17.0

- The thermostat button shows a dot while the heat or AC is actually running: orange while heating, blue while cooling, nothing when idle. Add `climate: climate.<yours>` to that button (on every page).

## 1.16.3

- Settings › About: tap **Update available** to install the display's Kiosk Satellite update (tap again to confirm; the app restarts). Needs a Home Assistant administrator, otherwise it says so.
- The note about Kiosk Satellite being too old for timers is gone.

## 1.16.2

- Settings › About shows this display's Kiosk Satellite version from the app's own App version sensor (before, only from its update entity), and says when it's older than 2026.10.14, which the Clock page's timers need.

## 1.16.1

- New blueprint **Voice extras** (`voice_extras.yaml`) for what the old Timer voice commands did beyond timers: "stop" with no alert going pauses what's playing on that display (its own Music Assistant player) or in its area, "stop the alarm" stops a ringing Kiosk Satellite alarm, "show my timers" opens the timers page, and "set a timer" without a length opens it and asks how long. Timer sentences with a length stay with Home Assistant's built-in timer commands.

## 1.16.0

- **Timers are Kiosk Satellite's own.** The Clock page's Timers tab, the countdown over the other pages and the button badges now show each display's Kiosk Satellite timers (2026.10.14 or later, Voice Satellite running natively): the same list as the timers set by voice and the pills on the screen. On the display the dashboard uses Kiosk Satellite's JavaScript API, so taps act at once; in a desktop browser or the HA app it uses the display's `esphome.<node>_vs_*` actions and its VS Timers / VS Next timer sensors. Starting a timer goes through `vs_start_timer`. The display's ESPHome node is found from its name (`node:` under `echo_show: devices:` sets it).
- No more limit of three: four or more timers show as a grid, and with three or more, + gives the new-timer wheels the whole page. A new timer can have a name (a field under the wheels, or a named preset like `{name: Pasta, minutes: 10}`). Timers started here always get a name no other timer on the display has ("10 min", "10 min 2"), since Home Assistant finds timers by name; when two spoken timers can't be told apart, the page says so instead of failing silently.
- A ringing timer shows **Stop**, which silences Kiosk Satellite's alert (`vs_cancel`, after the assistant finishes speaking), and **+1 min**. The dashboard no longer rings timers itself, so a timer never rings twice.
- New blueprint **Timer finished** (`timer_finished.yaml`): on Kiosk Satellite's `finished` timer event, wakes that display, opens its timers page and turns its assistant volume up to the alarm level until the alert is dismissed. It replaces **Timer alarm**; **Timer voice commands** is gone too (Home Assistant's own timer commands work per display).
- Removed: the timer helpers and the `echo_timer_start` / `echo_timer_cancel` scripts from `packages/echo_show.yaml` (only the alarm volume is left), `custom_templates/echo_timers.jinja`, the settings panel's "Set up timers for this display" button, and the Clock card's `timer_prefix`, `slots`, `start_script`, `cancel_script`, `alarm`, `tone_entity` and `satellite` options. Buttons take `timers: true` (an old list of timer entities still works). Settings › Timers shows the display's timer status, a **Mute timer alerts** switch (VS Mute timers) and the alarm volume.
- Needs Kiosk Satellite 2026.10.14 or later on every display that shows timers; an older one says to update.

## 1.15.1

- The "Nothing playing" page's radio grid puts **SomaFM** in its last slot (five stations, then SomaFM), opening the same SomaFM station menu as Browse. The SomaFM stations don't take other slots. `somafm: false` turns this off.
## 1.15.0

- **New "Nothing playing" page.** The media page's idle screen is redesigned: a record with its tonearm parked, glowing in the theme's accent colour, over the room's name and the Browse music and Speakers buttons, with the radio stations in a 3×2 grid beside it (up to six, each with a play badge) and an "All stations" link that opens Browse on Radio. Without Music Assistant stations, the record and buttons sit centred.
## 1.14.0

- Settings › General › **Media follows Device volume** (per display, off by default): moving the Device or the Media volume moves the other to the same level, from the volume buttons, the sliders, Music Assistant or an automation. The device volume has about 15 steps, so Media lands on the nearest one. It works while the dashboard is open on that display.

## 1.13.1

- Settings › Media › **Volume slider follows the buttons**: per display, picks whether the media page's slider for "This display" sets the device volume (the default since 1.10.0, what the volume buttons change) or Kiosk Satellite's separate media volume. Same as the card's `local_volume`, without editing YAML.

## 1.13.0

- **Volume buttons.** New Kiosk Satellite plugin, Echo Volume Buttons (`ks-plugin/`, needs Kiosk Satellite 2026.10.9): the hardware buttons change the device volume, or the assistant volume while it's answering, and step faster while held. Install the ZIP from `ks-plugin/dist/` on each display through Remote Admin → Plugin Manager → Developer Tools, and turn on Kiosk → Disable volume buttons. See `ks-plugin/README.md`.
- The dashboard shows a level bar at the top of the screen when this display's device, assistant or media volume changes from outside the settings panel (the buttons, a voice command, an automation). Settings → Display → "Volume level when it changes" turns it off.

## 1.12.0

- Browse on the media page opens on **Radio**, now its own tab next to Local library and Spotify (it was the first filter of Local library). It has a search box for station names.
- SomaFM: its stations are one "SomaFM" tile at the front of Radio, with the SomaFM logo (`/local/resources/radio-logos/SomaFM-logo.png`, or set `somafm_logo`). Tapping it opens a menu of SomaFM's stations, A–Z without the "SomaFM:" prefix. The menu holds the SomaFM stations saved in the Music Assistant library; with none saved, it lists every station of Music Assistant's SomaFM provider. `somafm: false` turns this off.
- Music Assistant radio from SomaFM shows "Radio" as its source on the now-playing page.

## 1.11.4

- A radio station added to Music Assistant while a display is showing gets its logo without reloading the display (the station list is re-read, at most once a minute, when a station isn't in it).

## 1.11.3

- Radio from Music Assistant showed no picture for up to a song while Music Assistant looked for the album art: its stand-in picture is the station logo through its own image proxy, which stalls. The media page now falls back to the station's logo from the library (as Browse shows it), and skips any picture that hasn't loaded after 4 seconds.

## 1.11.2

- Radio started from Music Assistant showed no artwork until the next song: the station logo comes as `http://<ip>:8123/local/...`, which an https dashboard blocks. Now-playing artwork from `/local/`, `/api/` and `/hacsfiles/` now loads from the page's own address, like Browse since 1.10.1.
- The example dashboard's climate button and view use `mdi:home-thermometer-outline`.

## 1.11.1

- The natural voice answers from 1.11.0 (`voice.jinja`, `voice_responses.yaml`, `packages/voice.yaml`) moved out of this repo: they work for all of Assist, not just the Echo Show dashboard. Nothing changes on a Home Assistant that already has them.

## 1.11.0

- **Natural voice answers.** New `custom_sentences/en/voice_responses.yaml` and `custom_templates/voice.jinja` make Assist say "74 degrees" instead of "73.688 °F": whole degrees for temperatures and the weather, whole percentages, units spelled out with sensible rounding, and readable states ("away", "heat and cool"). Covers state questions, the weather and the thermostat. The `say_state`, `say_value`, `say_weather` and `say_climate` macros work in any template. New `packages/voice.yaml` answers "what's the temperature?" from the room you ask in: its own sensor, else its floor, else the thermostat, instead of falling through to the AI agent; "in the <room>", "upstairs" and "outside" work too. See README › Natural voice answers.

## 1.10.1

- Radio station logos uploaded to Home Assistant's `/local/` folder showed nothing in Browse: Music Assistant stores them as `http://<ip>:8123/local/...`, which an https dashboard blocks. Artwork from `/local/`, `/api/` and `/hacsfiles/` now loads from the page's own address.

## 1.10.0

- **The display's volume slider follows its volume buttons.** For "This display", the media page's volume slider now reads and sets the tablet's Device volume (`number.<display>_volume`), which is what the physical buttons change. Before it used the player's own level (Kiosk Satellite's Media volume), a separate setting that stayed at 100% while the buttons moved the Device volume. `local_volume: media` brings the old behaviour back.

## 1.9.1

- Spotify › **Liked songs** was empty: Music Assistant brings Spotify's Liked Songs in as a playlist ("Liked Songs <name>"), not as favourite tracks. The chip now lists that playlist's songs (the first 300), and tapping one plays on from it.

## 1.9.0

- **Browse is now Local library and Spotify.** The Sonos favorites tab is gone (they played the wrong thing from some rooms). The library opens on **Radio**, before Playlists, Artists, Albums, Tracks and Podcasts, and the "nothing playing" page's quick row shows the library's radio stations instead of Sonos favorites.
- **More from Spotify.** The Spotify tab keeps its search and gains **Playlists, Albums, Artists, Liked songs and Recently played**: what you saved from Spotify into Music Assistant (recognised by Spotify's artwork, so local music is left out).

## 1.8.0

- **Play on this display.** The media page now lists the display's own player (`media_player.<display>`, its Music Assistant player) next to the Sonos speakers, in the Speakers panel, the **Play on** picker and Settings › Media. Each display lists only itself, never the other Echo Shows. It stays on its own: no group button, Group all / Ungroup all skip it, and nothing is ever joined with the Sonos players (they can't take AirPlay streams). `local_player: false` turns it off; `local_name` renames it.

## 1.7.0

Every display now works on its own, with nothing to configure, instead of falling back to one display's timers, satellite and room.

- **Timers per display.** Each display uses its own `timer.<display>_timer_1..3` and `input_text.<display>_timer_N_name` (`<display>` = its Kiosk Satellite name slugified) when they exist: the Clock card, the countdown overlay and every page's timer button. Settings › Timers shows **Set up timers for this display** on a display that's still on the shared set and creates them (Home Assistant administrator needed). A `timer_prefix` in the config still wins.
- **Voice and the timer alarm follow the display.** `echo_timers.jinja` gains `display_slug`, `prefix_for_device`, `slug_for_prefix` and `display_entity`. The voice blueprint finds the display's timers and Dashboard view select from the satellite that heard the command (the `displays` list is now optional overrides), and the timer alarm blueprint, with its inputs left empty, handles every display's timers in one automation, waking and raising the volume of the display the timer belongs to. Update `custom_templates/echo_timers.jinja`.
- Clock card: the timer alarm pauses while **this display's own** voice satellite listens. The configured `satellite` used to come first, so every display paused when that one listened. Satellites named `assist_satellite.<device>` (no `_assist_satellite` suffix) are found too.
- Media card: a display starts on the speaker in its own Home Assistant area when exactly one of the `players` is there.
- Alerts: an `echo_notify` event's `display` and a persistent notification id ending in `@<display>` show on that display only.

## 1.6.4

- Settings panel: a display is now found from its own Kiosk Satellite name before the dashboard's `echo_show: device` default is used, as the README describes. Before, the default won on every display without a `devices` entry, so the Microphone tile (and the other General/Display controls) on a Kitchen Echo Show 5 changed the Kitchen Echo Show 8.
- README: screenshots of each page.

## 1.6.3

- Settings › General: the **Microphone** tile now uses the display's **VS Mute** switch (`switch.<device>_vs_mute`, Kiosk Satellite's own Mute microphone) whenever Home Assistant has it, so it works on every display with **Expose kiosk entities** on, with no secrets.yaml entry. The Remote API helper is only used on displays without that switch. When a display has no way to mute, the tile's place shows what to turn on.
- Alarm-settings helper (`echo_kiosk.py`): fixed a display reaching another tablet whose secrets name is part of its own name (with only `echo_kiosk_kitchen_*`, a "Kitchen Echo Show 5" changed the "Kitchen Echo Show 8"). The script now asks the tablet its name and skips pairs that belong to another display, preferring the longest matching name. Update `custom_templates/echo_kiosk.py`.

## 1.6.2

- Settings › General: **Wake sound** and **Wake word sensitivity** now control Kiosk Satellite's own entities (`switch.<device>_vs_chimes`, `select.<device>_vs_wake_word_sensitivity`), falling back to the old Voice Satellite ones only when the native ones don't exist.
- Clock card: the timer beep now pauses while the Echo is listening even when `satellite` still names the old Voice Satellite entity. If the configured satellite is missing or unavailable, the display's native `assist_satellite.<device>_assist_satellite` is used.
- Timer voice blueprint: the example satellite is the native one, and "stop" falls back to a media player on the device that heard the command when none is set.

## 1.6.1

- Settings › General: the **Microphone** tile now turns Kiosk Satellite's own **Mute microphone** (`voice.mute`) on and off over the tablet's Remote API, so "Off" really stops the wake word. It used to flip `switch.<device>_mute`, the old dashboard Voice Satellite's mute, which the native wake word ignores. The tile shows the live state from the **VS Mute** entity when the tablet exposes it.
  - Uses the alarm-settings helper (`shell_command.echo_kiosk`, new ops `mic` and `mic_set`); update `custom_templates/echo_kiosk.py`. Without the helper the tile falls back to the VS Mute switch, then the old switch, with a note.

## 1.6.0

- **Climate page** (`echo-climate-card`): a smart thermostat run by Home Assistant.
  - **Now**: a dial with the room temperature and draggable heat/cool setpoints (or − / +), what it's doing and why, hold lengths (next change, 2 h, 4 h, permanent) and Resume, comfort profiles, mode and fan, room sensors and today's schedule.
  - **Schedule**: the week at a glance; tap a day to edit its changes on time wheels and copy it to other days.
  - **Comfort**: heat/cool temperatures per profile (Home, Wake, Sleep, Away, Vacation) and which rooms each one follows; smart recovery, room comfort, auto away and the default hold length.
  - **Insights**: last 24 hours, run time this week, learned recovery rates, filter hours.
  - A house button (top left) shows Home / Night / Away / Vacation and opens a sheet to override presence when it's wrong, and to set guests, vacation and night mode.
- New `packages/echo_climate.yaml` + `custom_templates/echo_climate.jinja`: profiles, weekly schedule, holds (a change made anywhere else becomes a hold until the next change), away/vacation, room compensation, smart recovery that learns warm-up and cool-down rates, filter run time and reminder, voice commands.
- New `packages/echo_house.yaml`: house mode (home / night / away / vacation) from every person, with an away delay, guests, vacation and a manual override that can end by itself on arrival or departure. Fires `echo_house_mode_changed`; meant to drive a future alarm panel too.
- `test/validate_ha.py` now also fails on a `variables:` block that uses its own keys (Home Assistant saves UI scripts with sorted keys) and on non-string keys such as a bare `off:`.

## 1.5.0

- Clock › Alarms: **delete alarms** by swiping a row to the left and tapping Delete, or with **Edit** (top left), which puts a ✕ on every row. A deleted alarm can be brought back with **Undo** for a few seconds.
- Clock › Alarms: an **Alarm volume** slider at the top, with a play button. Letting go of the slider saves the volume to the tablet and plays the alarm tone once at that level. It shows when the alarm-settings helper (`shell_command.echo_kiosk`) is installed.
- The alarm-settings helper has a `logs` op that returns the tablet's recent alarm and sound log lines, for troubleshooting.

## 1.4.0

- **Alarm settings in the settings panel**: a new Alarms tab sets the Kiosk Satellite alarm settings of the tablet you're on: alarm volume (with Test), tone, snooze length, stop ringing after, ease in and its duration, sunrise length and the spoken phrase. Picking a tone plays it once on the tablet.
- **11 new alarm tones** (Chime, Marimba, Bells, Gentle Beep, Kitchen Bell, Classic Alarm, Sunrise, Harp, Digital, Wind Chimes, Rising Pulse), original sounds made by the helper script and added to the tablet's sounds folder with one button.
  - Needs the new `packages/echo_kiosk.yaml` and `custom_templates/echo_kiosk.py`, Remote management on in Kiosk Satellite and a token per tablet in `secrets.yaml` (see the README).
- Timers: much taller hour/minute/second wheels, and the quick picks are now **Recents**, the last lengths you started on this display (the configured presets show until you've started one).
- Weather: the hourly wind row shows just the number, a little larger.

## 1.3.0

- **Clock** page (`echo-clock-card`, replaces the timers page; `echo-timer-card` still works as an alias). Reorganised like the iOS Clock app, with Alarms, Stopwatch and Timers tabs.
  - **Alarms**: lists and manages the Kiosk Satellite app's own alarms. Pick the time on rolling hour/minute (and AM/PM) wheels, choose repeat days and a label, switch alarms on and off, edit and delete. Alarms are stored and scheduled on the tablet as Android alarm clocks, so they ring even when Home Assistant, Wi-Fi or the dashboard is down. Shows the next alarm and a Snooze/Stop bar while one rings.
  - **Stopwatch**: start, stop, lap and reset, with the fastest and slowest laps marked. Keeps running across page changes and reloads.
  - **Timers**: new timers are picked on hour/minute/second wheels (seconds are new) with quick-pick chips.
  - The tab bar shows a dot when a timer, the stopwatch or an alarm is active. A ringing timer brings the Timers tab forward.
- Settings panel exposes `EchoShow.deviceSlug()` and `EchoShow.devEnt()` for cards.

## 1.2.1

- Fixed: the weather forecast chart could go blank and stay blank until the page was reloaded. It happened after a Home Assistant restart (the display reconnected before the weather integration had loaded, and the forecast subscription was never retried) and after the weather integration reloaded. The card now resubscribes after every reconnect, retries failed subscriptions, resubscribes when the weather entity comes back from unavailable or goes quiet for 90 minutes, and keeps the last forecast if the provider briefly sends an empty one.

## 1.2.0

- **Themes**: a new Look tab in settings with nine colour themes that apply to every page, popup and alert: Midnight (default), Black, Ocean, Forest, Aurora, Ember, Graphite, Night red and Terminal. Optionally switch to a different theme between sunset and sunrise. The weather page's live sky background can be turned off to use the theme's background instead.
- Fixed: with a timer running, switching pages could jump back to the timers page. The weather and media pages now only jump when a timer starts or finishes while they're showing.
- Settings: Kiosk Satellite's video stream (RTSP) switch on the General tab, and motion / face wake for the screensaver on the Display tab.
- The timer countdown overlay is fully opaque.

## 1.1.0

- **Settings panel**: the gear button opens the same tabbed settings on every page (`action: settings`). General: microphone, camera, voice assistant, wake sound, volumes, wake word sensitivity. Display: brightness, auto brightness, keep screen on, screensaver timeout and style, screen-cleaning mode, timer countdown position. Weather: source, animations, hourly wind. Timers: alarm volume, tone, test. Media: this display's room, follow what's playing, Music Assistant status. Alerts: chime, test alert, show dismissed alerts. About: display info, versions, reload / clear cache.
- **Timer countdown overlay**: big countdown with a progress ring on the weather and media pages while a timer runs; tap it to open the timers page.
- Weather: the low-temperature line is solid and coloured by temperature; the hourly view shows wind speed and direction.
- Media: now-playing text is centred.

## 1.0.0

First packaged release: all four cards in one file, installable through HACS.

- echo-weather-card 1.5.0
- echo-timer-card 1.6.0
- echo-media-card 1.7.0 (live Music Assistant queue, shared "playing from" helpers, speaker picker in browse)
- echo-notify 1.0.0
- Home Assistant package (timer helpers and scripts), Jinja macros, and blueprints for the timer alarm and voice commands
- Example dashboard
