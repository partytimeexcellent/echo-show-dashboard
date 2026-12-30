# Echo Show Dashboard

One HACS download provides two Home Assistant dashboards. Choose a layout for each display and configure its own Home Assistant view. Both builds also work independently.

| Display | Best for | Setup |
|---|---|---|
| **Echo Show 8** · 1280 × 800 | Weather, timers, music, climate and alerts | [Dashboard YAML](homeassistant/dashboards/echo-show.yaml) |
| **Echo Show 5** · 960 × 480 | Alarms, night sounds, lamps and a dim bedside clock | [Bedside guide](bedside/README.md) · [Dashboard YAML](homeassistant/dashboards/bedside.yaml) |

[Install with HACS](#install) · [Standalone builds](#development) · [Release notes](CHANGELOG.md)

## Protect bedroom audio at night

The bedside display sets `input_boolean.bedroom_audio_lock` during night mode. Create this toggle in Home Assistant and keep it visible to the display users. The 8-inch media card skips sleeping speakers and their groups, including when using Group all. Its Office bridge controls stay disabled while locked. Scheduled bedside alarms and night sounds continue to work.

The defaults cover Bedroom Sonos, its Music Assistant player and the bedside Echo Show. To use other entities, put this option on the media card and match `entity` to the bedside card’s `audio_lock`. Include all player aliases and multi-room players that route to the bedroom.

```yaml
bedroom_lock:
  entity: input_boolean.bedroom_audio_lock
  required: true
  players:
    - media_player.bedroom_sonos
    - media_player.bedroom_sonos_ma
    - media_player.bedroom_echo_show_5
```

With `required: true`, protected targets stay locked if the helper is missing. The Kiosk Satellite page also guards outgoing commands for the default bedroom entities. Append `?lock=required` to the page URL to enforce that protection during startup. External players and automations need their own check of the helper.

## Echo Show 8

![Weather page](docs/weather.png)

| | |
|---|---|
| ![Clock page, Timers tab](docs/clock.png) | ![Media page](docs/media.png) |
| ![Climate page](docs/climate.png) | ![Settings page](docs/settings.png) |
| ![Timer shortcuts](docs/timer-start.png) | ![Alarm shortcuts](docs/alarm-start.png) |

![Media station shortcuts](docs/media-start.png)

| | What it does |
|---|---|
| **Weather** (`echo-weather-card`) | Big current conditions, sunrise/sunset, AQI and moon, a 7-day chart and a 48-hour chart. Tap the graph to switch charts. Tap the large temperature to switch between several weather sources. |
| **Clock** (`echo-clock-card`) | Timers opens first. Set a timer with the touch keypad, reuse one from History, or ask by voice. The clock also manages Kiosk Satellite alarms and includes a stopwatch with lap times. |
| **Media** (`echo-media-card`) | Sonos "now playing" with album art, transport, shuffle/repeat, grouping with per-speaker volume, and radio (with SomaFM's stations in their own menu), your Music Assistant library and Spotify (artist → albums → songs). Optional live queue straight from Music Assistant. |
| **Climate** (`echo-climate-card`) | A smart thermostat run by Home Assistant. A horizontal scale with draggable heat and cool setpoints, comfort profiles (Home, Wake, Sleep, Away, Vacation), a weekly schedule you edit on the screen, holds like a real thermostat (until the next change, 2 or 4 hours, permanent, Resume), Away from who's home, room sensors per profile, smart recovery that learns how fast the house warms up, run-time charts, a filter reminder and voice commands. Comes with a reusable **house mode** (home / night / away / vacation) with a manual override. |
| **Alerts** (`echo-notify`) | A severity-sorted inbox with a bordered popup over every page for National Weather Service warnings, Home Assistant notifications, or your own automations. |
| **Settings** (`echo-show-settings`) | The gear button on every page opens the Settings page for microphone, camera, brightness, volume, screensaver and wake word for the display (from the Kiosk Satellite app), plus weather, timer, media and alert options and a screen-cleaning mode. While a timer runs, a countdown strip stays visible on the other pages. |

Every page has the same navigation buttons at the top right. A countdown strip reserves space for up to three timers on Weather, Media and Climate. Tap the strip to open Timers when a timer navigation path is configured.

Focus targets the Echo Show 8 running LineageOS with a current Kiosk Satellite WebView. The cards use plain JavaScript, CSS and local SVG artwork. The dashboard has no runtime package dependencies.

---

## Echo Show 5 bedside display

![Echo Bedside home screen](docs/bedside.png)

The bedside display keeps the clock and next alarm visible above three equal controls for sound, lamps and night mode. Tap the dim clock for quiet controls. Separate weeknight and weekend schedules can start night mode before you turn off the lamps or start audio.

Use the [bedside setup guide](bedside/README.md) for Kiosk Satellite alarms, the lamp scene shortcut, optional Sonos and Music Assistant playback, local audio fallback and example helper names.

## Install

### 1. The cards (HACS)

Use HACS or the Marketplace interface on your Home Assistant installation. Both layouts share one repository and update together.

1. HACS → ⋮ → **Custom repositories** → add `https://github.com/partytimeexcellent/echo-show-dashboard`, type **Dashboard**.
2. Search for **Echo Show Dashboard** in HACS and download it.
3. Reload the browser. HACS registers the resource `/hacsfiles/echo-show-dashboard/echo-show-dashboard.js` for you.

4. **Echo Show 5** users can go directly to the [bedside setup](bedside/README.md#install). **Echo Show 8** users can continue below. If you use both sizes, create separate dashboard URLs and register the resource only once.

**Upgrading from 2.7.x** — Existing `custom:echo-bedside-card` views keep the original card. To use the new independent interface, create a separate view with `custom:echo-bedside-display` and the [bedside example](homeassistant/dashboards/bedside.yaml). Keep the old view until you have tested the new one. Remove a separately registered bedside module when moving to the combined build.

<details><summary>Manual install instead of HACS</summary>

Copy `dist/echo-show-dashboard.js` to `<config>/www/echo-show-dashboard/`, then add it under Settings → Dashboards → ⋮ → Resources as `/local/echo-show-dashboard/echo-show-dashboard.js`, type **JavaScript module**.
</details>

> **Upgrading from the separate card files?** Remove the old `echo-weather-card.js`, `echo-timer-card.js`, `echo-media-card.js` and `echo-notify.js` resources, so only one copy of each card loads.

### 2. Timers (Kiosk Satellite 2026.10.14 or later)

Timers are each display's own Kiosk Satellite timers: the ones you ask for by voice ("set a 10 minute pasta timer", Home Assistant's built-in timer commands), the timer pills on the screen and the Clock page's Timers tab are one list. Kiosk Satellite rings them with its timer chime. On each display:

1. Update Kiosk Satellite to 2026.10.14 or later.
2. Run Voice Satellite natively, and turn on Settings › ESPHome › **Expose kiosk entities** (for its VS Timers / VS Next timer sensors).

Home Assistant then has the display's `esphome.<node>_vs_list_timers`, `_vs_start_timer`, `_vs_pause_timer`, … actions, which the dashboard uses away from the display (a desktop browser, the HA app). With Home Assistant 2026.12 or later it uses the display's `timer_list` entity instead. On the display itself it talks to Kiosk Satellite directly. Every timer started from the dashboard gets a name no other timer on that display has ("Pasta", "10 min", "10 min 2"): Home Assistant finds a timer by its name, or by its length when it has none, and can't change one of two timers that look the same.

Optional, for legacy timer volume overrides only: copy [`homeassistant/packages/echo_show.yaml`](homeassistant/packages/echo_show.yaml) to `<config>/packages/` (add `homeassistant: packages: !include_dir_named packages` to `configuration.yaml` if you don't use packages yet) and restart Home Assistant.

> **Upgrading from 1.15 or earlier?** The timer helpers (`timer.echo_timer_1..3`, `timer.<display>_timer_1..3`, their `input_text.*_name` helpers, `input_select.echo_timer_alarm_tone`), the `echo_timer_start` / `echo_timer_cancel` scripts, `custom_templates/echo_timers.jinja` and automations made from the old Timer alarm and Timer voice commands blueprints are no longer used. Delete them once the new timers work: the old voice automation takes timer sentences before Home Assistant's own timer commands can.

### 3. Climate and house mode (optional)

Needed for the climate page. Works with any `climate.*` thermostat that has heat and/or cool setpoints.

1. Copy [`packages/echo_house.yaml`](homeassistant/packages/echo_house.yaml) and [`packages/echo_climate.yaml`](homeassistant/packages/echo_climate.yaml) to `<config>/packages/`, and [`custom_templates/echo_climate.jinja`](homeassistant/custom_templates/echo_climate.jinja) to `<config>/custom_templates/`.
2. In `echo_climate.yaml`, replace every `climate.thermostat` with your thermostat, and list your room temperature sensors under `rooms:` (or remove the examples).
3. Restart Home Assistant.
4. **Turn off the thermostat's own schedule and "smart recovery"**, or it will fight Home Assistant. On a Honeywell T6 Pro Z-Wave: enable the disabled *Schedule Type* and *Adaptive Intelligent Recovery* entities on the device page and set them to *No schedule on thermostat* and *Disable*.
5. Open the Comfort tab and set each profile's temperatures before the first schedule change.

If Home Assistant is down, the thermostat simply keeps its last setpoints.

**How it works.** `sensor.echo_climate_settings` stores everything (profiles, week, hold, options, learned rates, filter hours) and is only changed through `script.echo_climate_set` and `script.echo_climate_hold`. `sensor.echo_climate_plan` (the `echo_climate.jinja` macro) works out every minute what the thermostat should be doing and why: off, vacation, a permanent hold, away, a temporary hold, smart recovery or the schedule, in that order. The *follow the plan* automation sends the setpoints when they change. A setpoint changed anywhere else (the wall unit, the HA app, Assist) becomes a hold until the next schedule change, so nothing you set is silently undone.

| Voice (Assist) | |
|---|---|
| "make it warmer / cooler [by 2 degrees]", "I'm cold" | Holds a degree (or N) warmer or cooler until the next change |
| "hold the temperature at 70 for 2 hours", "hold the thermostat permanently" | Timed or permanent hold |
| "resume the schedule", "cancel the hold" | Back to the schedule |
| "what's the thermostat doing?" | Temperature, setpoints and what's next |
| "I'm leaving" / "we're home" / "house mode auto" | House override (Away until someone gets home, Home until everyone leaves, back to automatic) |
| "start / end vacation mode" | Vacation |

**House mode as a framework.** `sensor.echo_house_mode` (home / night / away / vacation) is meant to be the one presence signal for the whole house: follow it (or the `echo_house_mode_changed` event) from lights, notifications or a future alarm panel instead of writing presence logic again. When presence detection gets it wrong, override it from the house button on the climate page or by voice; Away can end by itself when someone arrives. `echo_house.yaml` has a commented example that arms a Manual alarm panel from it.

### 4. Automations (blueprints, optional)

| Blueprint | |
|---|---|
| [**Timer finished**](homeassistant/blueprints/automation/echo_show/timer_finished.yaml) | Wakes the display and opens timers. Native mode leaves volume to Kiosk Satellite. Legacy modes temporarily change assistant or device volume. |
| [**Voice extras**](homeassistant/blueprints/automation/echo_show/voice_extras.yaml) | "Stop" with no alert going pauses what's playing on that display or in its area; "stop the alarm" stops a ringing Kiosk Satellite alarm; "show my timers" opens the timers page; "set a timer" without a length opens it and asks how long. Leaves every timer sentence with a length to Home Assistant's own timer commands. One automation covers every display. |

Import each one with Settings → Automations → Blueprints → **Import blueprint**, using the file's GitHub URL, then create an automation from it.

### 5. The dashboard

1. Settings → Dashboards → **Add dashboard** → *New dashboard from scratch*, URL **`echo-show`**.
2. Open it → ⋮ → Edit → ⋮ → **Raw configuration editor**, and paste [`homeassistant/dashboards/echo-show.yaml`](homeassistant/dashboards/echo-show.yaml).
3. Replace every line marked `# <-- yours` with your own entities.
4. Point the tablet's kiosk app at `/echo-show/weather`.

If edge swipes interfere with sliders or alarm deletion, choose **Two-finger swipe only** under Kiosk Satellite → Navigation → Compass options → Swipe trigger. With Quick Controls to the left, swipe right with two fingers to open it and left with two fingers to return.

### 6. Volume buttons (optional)

[Echo Volume Buttons 2.0](ks-plugin/README.md) controls Kitchen Sonos in Kitchen and local media in Office. Quick controls and Settings → Sound use the same targets. Set `music_player` under the matching `echo_show.devices` entry to a physical player entity or `local` to override the dashboard default. Configure the plugin separately on each kiosk.

**Settings → Sound** opens on Timers & alarms. Speakers groups room music, the Echo speaker ceiling and the volume overlay. Voice & intercom includes reply volume and voice chimes. Alerts & taps includes dashboard alerts, kiosk notifications and touch sounds. Install the updated alarm settings bridge below for native sound controls. Before enabling Independent timers, lower timer sound to 40% or less and check with a short timer. It can ring even when master volume is muted. See the [room test plan](docs/sound-checks.md).

---

## Custom page (faster, experimental)

Kiosk Satellite 2026.10.20 can show a plain HTML page from Home Assistant's `www` folder instead of a dashboard.
`dist/echo-show.html` is the dashboard as such a page: the same cards, read from your `echo-show` dashboard, but without
loading Home Assistant's own frontend, so it starts faster on an Echo Show.

For Marketplace installations that include the HTML file, use `/local/community/echo-show-dashboard/echo-show.html` as the custom page and start URL. It reads the versioned dashboard resource from Home Assistant. For a manual installation follow these steps.

1. Copy `dist/echo-show.html` to `/config/www/echo-show.html` (restart Home Assistant once if `www` is new).
2. On the display: **Settings › Home Assistant › Custom Pages › Add page**, name *Echo Show*, path `/local/echo-show.html`,
   **Save & Validate**, then pick it as the **Default dashboard**.

It uses the display's existing Home Assistant sign-in. A different dashboard: `/local/echo-show.html?dashboard=<url>`.
`#weather`, `#timers`, ... open a page directly. Settings › About shows how long the page took to load.

## Several Echo Shows

One dashboard serves every display, and a new display works on its own with nothing to configure. Each display finds everything from its Kiosk Satellite name ("Kitchen Echo Show 5" → `kitchen_echo_show_5`):

- **Device controls** in the Settings page: its own `switch.kitchen_echo_show_5_*`, `number.*`, … entities.
- **Timers**: its own Kiosk Satellite timers, through `esphome.<node>_vs_*`. The ESPHome node is found from the name too (the same name, else the one sharing the most words, so `ks_samsung_s20` goes with "Samsung S20 Kiosk"); set `node:` under `echo_show: devices:` when it isn't.
- **Voice**: a timer set by voice belongs to the display that heard it, and the Timer finished automation wakes that display.
- **Media**: starts on the speaker in the display's Home Assistant area (when exactly one of the card's `players` is in that area), until a room is picked in the Settings page.
- **Alerts**: everywhere, unless sent to one display (see echo-notify).

Each card also takes a `devices:` list of overrides for when the defaults aren't right, matched against the Kiosk Satellite device name (case-insensitive, part of the name is enough):

```yaml
devices:
  - match: office            # applies on a display whose name contains "office"
    default_player: media_player.office_sonos
```

The dashboard's top-level `echo_show:` takes the same list for the display itself: `device:` (its entity prefix) and `node:` (its ESPHome node, for the timer actions).

Testing in a desktop browser? Add `?echo_display=office` to the URL to pretend to be that display (remembered until you set another).

---

## Card options

All cards also accept `buttons` (the top-right navigation), `devices` (per-display overrides), `block_swipe` (default `true`: stops the kiosk's swipe-between-views gesture inside the card) and `tap_sound`.

**Buttons:** each entry takes `icon`, and either `navigation_path` or `url`. Add `active: true` on the current page's button. A button with `timers: true` supplies the countdown strip’s navigation path and shows a compact countdown when the strip is turned off, and `open_on_done` / `open_on_start: true` jump to its page when a timer finishes or starts. (A list of timer entities, from before 1.16, works the same as `true`.) A button with `climate: climate.x` shows a dot while that thermostat is running: orange while heating, blue while cooling, none when idle.

### Settings page and this display

Settings is a fifth panel view. Copy the Settings view from [the example dashboard](homeassistant/dashboards/echo-show.yaml) into your dashboard's `views`, keeping your own navigation paths and thermostat entity. Point the gear on every page to `navigation_path: /echo-show/settings`. Only the Settings view marks the gear as active. Tapping the selected gear returns to Quick controls.

The standalone kiosk page also accepts `#settings`. It creates the routed view for dashboards that still use `action: settings`. In Home Assistant itself the view must be present in the dashboard configuration.

Quick controls, **Voice & privacy** and **Display** control the tablet through the entities the [Kiosk Satellite](https://github.com/jxlarrea/kiosk-satellite) app creates in Home Assistant (`switch.<display>_mute`, `switch.<display>_camera_enabled`, `light.<display>_screen`, `number.<display>_volume`, …); only the controls a display actually has are shown. The display is found from its Kiosk Satellite name (e.g. "Kitchen Echo Show 8" → `kitchen_echo_show_8`). If that doesn't match, set it at the top level of the dashboard's raw config. `device` is only used by displays whose name finds no entities and that no `devices` entry matches:

```yaml
echo_show:
  device: kitchen_echo_show_8        # entity prefix of this display
  devices:                           # other displays, matched on their name
    - match: office
      device: office_echo_show_8
```

Choices made in the Look, Weather, Media and Alerts tabs (theme, weather source, this display's room, chime, timer presets) belong to that display, so each Echo Show can have its own theme. A kiosk also saves them in Home Assistant (under its Kiosk Satellite name, for the Home Assistant user it signs in with), so they come back after a new address or a reflash.

**Camera:** the Camera switch is Kiosk Satellite's own camera setting; with it off the app doesn't use the camera at all, so motion and face wake for the screensaver stop too. The Video stream switch (only shown if your Kiosk Satellite version has it) controls the RTSP stream on its own. The Echo Show 8 also has a physical camera shutter on top.

**Settings › Appearance** offers Midnight (mountains), Ocean (Pacific Northwest coast), Ember (desert) and Vapor (neon beach). Choose a second theme for after sunset using `sun.sun`. Settings › Weather can hide moon illumination. Supply the optional `moon` and `aqi` sensors to show those readings. When a moon sensor provides only the phase, the dashboard shows the phase without inventing an illumination percentage.

### echo-weather-card

| Option | Default | |
|---|---|---|
| `sources` | **required** | List of `{entity: weather.x, name}`, or `{name, temperature: sensor.x, humidity: sensor.y}`. At least one must be a `weather.*` entity. |
| `sunrise` / `sunset` | | Timestamp sensors, e.g. `sensor.sun_next_rising`. |
| `aqi` / `moon` | | Optional air quality index and moon phase sensors. |
| `daily_days` | `7` | Days in the daily chart. |
| `hourly_hours` / `hourly_group` | `48` / `2` | Hours in the hourly chart, and how many hours each column covers. |
| `animations` | `true` | Animated weather icons. |
| `storage_key` | `default` | Remembers the chosen source per browser under this key. |

### echo-clock-card

The old name `custom:echo-timer-card` still works and gives the same card.

| Option | Default | |
|---|---|---|
| `tabs` | `[timers, alarms, stopwatch]` | Visible clock tabs. History accompanies Timers. |
| `default_tab` | `timers` | Opens this tab when Clock appears. Newly started or ringing timers bring up Timers. |
| `alarms` | `true` | The Alarms tab (needs the Kiosk Satellite app). |
| `kiosk` | this display's name | The Kiosk Satellite device name to manage alarms on. Set it (per display, under `devices`) to manage another kiosk or when the name isn't detected. |
| `alarm_script` | | A script made from Kiosk Satellite's alarms blueprint. Only needed when the display's Home Assistant user isn't an administrator. |
| `time_format` | HA profile | `12` or `24` for the alarm wheels and list. |
| `presets` | `[1, 3, 5, 10, 15, 20, 30, 60]` | Durations in minutes, or named presets such as `{name: Pasta, minutes: 10}`. Tap a duration on Timers to start it immediately. |
| `other_timers` | `true` | Show the other kiosks' timers in a row on the Timers tab (Home Assistant 2026.12 or later). |
| `idle_path` / `idle_timeout` | / `180` | Go to this path after this many idle seconds when no timer or stopwatch is running. |

#### Alarms

Alarms belong to the [Kiosk Satellite](https://kiosksatellite.com/docs/alarms/) app, not to Home Assistant. Each one is stored on the tablet as an Android alarm clock, so it wakes the screen and rings on the alarm stream (a muted media volume doesn't silence it) with no Home Assistant, network or dashboard involved. It rings on Kiosk Satellite's own full-screen view (or its Clock screensaver), with Snooze and Stop, and "stop" by voice works too. Tone, alarm volume, snooze length, sunrise and ease-in are set in Kiosk Satellite under **Settings › Alarms** and apply to every alarm.

The card lists, adds, edits, switches and deletes them by sending the same request Kiosk Satellite's alarm script sends (the `kiosk_satellite_alarm` event naming this display), which the tablet answers over its own Home Assistant connection. So **changing** alarms needs Home Assistant; **ringing** never does. While Home Assistant is unreachable the card shows the last list it saw. Changes made by voice, on the tablet or in Kiosk Satellite's remote admin show up straight away.

Requirements:

- Kiosk Satellite with its **Home Assistant** address and a long-lived token from an **administrator** user (Settings › Home Assistant). Kiosk Satellite only listens for alarm requests with an admin token.
- The dashboard's Home Assistant user is an administrator, or set `alarm_script` to a script made from [Kiosk Satellite's alarms blueprint](https://github.com/jxlarrea/kiosk-satellite/blob/main/blueprints/script/kiosk_satellite_alarms.yaml) (it's also what lets an LLM voice assistant set alarms).
- While an alarm rings, the Alarms tab shows Snooze and Stop, using the display's `Stop alarm` / `Snooze alarm` buttons.

#### Device health alerts (optional)

Tells you on the displays and in Home Assistant when a Kiosk Satellite device (Echo Dots included) has been offline for about 15 minutes, or when a display's storage is wearing out. Copy [`homeassistant/custom_templates/echo_health.jinja`](homeassistant/custom_templates/echo_health.jinja) to `<config>/custom_templates/` and [`homeassistant/packages/echo_health.yaml`](homeassistant/packages/echo_health.yaml) to `<config>/packages/`, then restart Home Assistant. It finds the devices by itself. Alerts found between 10 PM and 8 AM wait for the morning. To turn them off, disable the automation "Echo health: alert".

#### Alarm settings and tones (optional)

The Settings page's **Alarms** tab sets the tablet's own Kiosk Satellite alarm settings: alarm volume, tone, snooze length, how long an alarm rings, ease-in, sunrise length and the spoken phrase. It can also add 11 alarm tones made for this dashboard to the tablet. Home Assistant does this through a small script, because a dashboard page can't call the tablet's Remote API itself. One-time setup:

1. Copy [`homeassistant/custom_templates/echo_kiosk.py`](homeassistant/custom_templates/echo_kiosk.py) to `<config>/custom_templates/` and [`homeassistant/packages/echo_kiosk.yaml`](homeassistant/packages/echo_kiosk.yaml) to `<config>/packages/`.
2. In each tablet's Kiosk Satellite, **Settings › Remote Administration**: turn on Remote management and set an admin password.
3. Get a long-lived token for each tablet from any computer on your network (there's no button for it in the app):
   ```sh
   curl -X POST http://<tablet-ip>:2324/api/login -H 'Content-Type: application/json' \
     -d '{"password": "<admin password>", "ttl_days": 3650}'
   ```
4. Add a pair per tablet to `secrets.yaml`. `<name>` is part of the tablet's Kiosk Satellite device name that no other tablet's name contains. The full name is safest: `kitchen_echo_show_8` for "Kitchen Echo Show 8" (plain `kitchen` would also match a "Kitchen Echo Show 5"). The script checks the tablet's own name and skips a pair that belongs to another tablet:
   ```yaml
   echo_kiosk_<name>_url: http://<tablet-ip>:2324
   echo_kiosk_<name>_token: <the token>
   ```
5. Restart Home Assistant.

#### Microphone

The **Microphone** tile on the Settings page's Voice & privacy page sets Kiosk Satellite's own **Mute microphone**, which stops the wake word and closes the microphone. It uses the display's **VS Mute** switch (`switch.<device>_vs_mute`), so it works on any display with **Expose kiosk entities** turned on under **Settings › ESPHome** in Kiosk Satellite, with no other setup. On a display without that switch, the alarm-settings helper above sets `voice.mute` over the Remote API instead, and without either the tile falls back to the older `switch.<device>_mute`.

The token stays in `secrets.yaml`. The bridge limits changes to the alarm, sound and microphone settings listed in `echo_kiosk.py`.

To delete an alarm, swipe its row to the left and tap **Delete**, or tap **Edit** and then the ✕ on a row; **Undo** brings it back for a few seconds. With the alarm-settings helper installed, Sound and Alarms offer six alarm levels on the Echo Show 8. Tap Test to preview the selected tone. Levels 1–6 select Android alarm steps 2–7, skipping the inaudible first step on crown. The timer slider uses squared gain, so 50% sets 25% in Kiosk Satellite. Opening either page preserves the saved levels.

Kiosk Satellite has no "edit" request, so editing an alarm deletes it and sets the new one. Alarms are matched by time and label, so two alarms at the same time need different labels to be edited here.

**Timers** lists active timers by finish time with paused timers last. Up to three colored arcs share a time scale. Each horizontal bar shows the fraction remaining on that timer. Tap the remaining time or ± to adjust, +1 min to extend, or × to cancel. Other kiosks’ timers appear below, with pause, resume and cancel.

Choose **+ Timer** and enter hours, minutes and seconds from right to left. For 9 minutes 30 seconds, tap 9, 3, 0. Only the optional custom name opens the keyboard. Tap a name or duration in Quick start or New timer to start immediately. Use **Settings › Timers** to edit up to six names, their durations and the time buttons. History opens inside Timers. The timer strip stays at the bottom on other pages. The display’s browser stores the last 40 distinct name and duration combinations started from the dashboard. **History** shows frequently used and recent timers. Clearing browser storage clears this history.

When multiple timers finish, use **Stop**, **+1 min** or **Stop all finished**. Some kiosks silence the entire ringing group on the first dismissal. The current dashboard view keeps the other finished rows available until handled. A reload clears those local rows. Active timers continue running.

### echo-media-card

| Option | Default | |
|---|---|---|
| `players` | **required** | List of `{name, entity, ma_entity, icon}`. `entity` is the Sonos player, `ma_entity` its Music Assistant player. |
| `group_sets` | All configured non-local speakers | Restrict joins and Group all to sets of native entity IDs, e.g. `[[media_player.kitchen_sonos, media_player.garage_sonos, media_player.living_room_sonos]]`. Unlisted players remain individually selectable. Use `[]` to disable new groups. The standalone page can enforce a display-specific list with `EchoShowPage.speakerGroups`. |
| `default_player` | the player in this display's area, else the first | The room this display controls. A display uses the one player in its own Home Assistant area before this; a `default_player` under `devices` or a room picked in the Settings page wins over both. When it's quiet and another room is playing, the card shows that room, unless that room has its own display online. `follow_playing: false` never switches rooms; `follow_all: true` also follows rooms with their own display. |
| `local_player` / `local_name` | `true` / | Also offers this display's own player (`media_player.<display>`, the Music Assistant player Kiosk Satellite registers) as a room, so music can play on the Echo Show itself. Only the display the page is open on is listed, never the other Echo Shows, and it is never grouped with the Sonos speakers: its row has no group button, and Group all / Ungroup all leave it out. It is also a choice under Settings › Media. `local_player: false` turns it off. |
| `local_volume` | Deprecated | Local playback uses the kiosk media level. Adjust the master separately under Sound → Speakers. |
| `ma_config_entry` | | Music Assistant config entry id, needed for the library and Spotify tabs. |
| `ma_url` / `ma_token` | | Optional live queue straight from the Music Assistant server (one URL or a list to try in order; a long-lived token from MA → Settings → Users → Manage access tokens). Anyone who can open the dashboard can read the token, so use a non-admin MA user. |
| `somafm` | `true` | Folds SomaFM stations into one "SomaFM" tile at the front of Browse → Radio, which opens a menu of all of them. It holds the SomaFM stations in the Music Assistant library or, when there are none, every station of the SomaFM provider. `false` lists them with the other stations. |
| `somafm_logo` | `/local/resources/radio-logos/SomaFM-logo.png` | Picture on the SomaFM tile. |
| `quick_favorites` | `8` | Radio stations from the Music Assistant library shown on the "nothing playing" page (`0` hides them; needs `ma_config_entry`). |
| `idle_path` / `idle_timeout` | / `180` | Where to go when nothing is playing. `stay_while: any` keeps the page open while *any* room plays. |
| `spotify_prefix` | `spotify` | Music Assistant provider prefix used to tell Spotify results apart. |
| `page_size` | `60` | Library items loaded per page. |

Tap a radio or SomaFM station to play immediately. Albums and tracks retain their queue options. The mini player in Browse controls the selected room.

Without `ma_url`/`ma_token`, the queue shows the album or playlist last started from any screen; for that, add one `input_text.echo_media_src_<room>` helper per room (max 255), see the package file.

### echo-climate-card

| Option | Default | |
|---|---|---|
| `entity` | **required** | Your `climate.*` thermostat. |
| `outdoor` | | A `weather.*` or temperature sensor shown next to the rooms. |
| `plan` / `settings` | `sensor.echo_climate_plan` / `sensor.echo_climate_settings` | From the climate package. Without the package the card still works as a plain thermostat (scale, mode, fan). |
| `house` / `house_settings` | `sensor.echo_house_mode` / `sensor.echo_house_settings` | From the house package; the house button shows only when they exist. |
| `hold_script` / `set_script` / `house_script` | `echo_climate_hold` / `echo_climate_set` / `echo_house_set` | Script names (without `script.`). |
| `tabs` | `[now, schedule, comfort, insights]` | Which tabs to show. |
| `buttons`, `devices`, `idle_path`, `idle_timeout` | | Same as the other cards; a button with `timers: true` shows the countdown here too. |

**Now**: drag the orange (heat) or blue (cool) knob, or tap a setpoint chip and use − / +; the change is sent after a short pause as a hold of the default length. *Hold* changes how long the current setting holds; *Comfort* switches to a profile until the next change; *Resume* goes back to the schedule. The room tiles show which sensors the current profile steers by (a target icon), and an offline sensor says to check its battery.
**Schedule**: tap a day to edit it: each row is "at this time, switch to this profile"; times on wheels; copy the day to others.
**Comfort**: each profile's heat/cool temperatures and the rooms it cares about (averaged; offline ones are skipped), smart recovery, room comfort, auto away and the default hold length.
**Insights**: the last 24 hours (temperature, rooms, setpoints, heating/cooling), run time for the week, the learned warm-up and cool-down rates and the filter hours (tap *Changed it* after a new filter).

### echo-notify

Not a card: it activates on any dashboard whose raw config has a top-level `echo_notify:` block (see the example dashboard) and stays idle everywhere else.

| Source | |
|---|---|
| `nws` | National Weather Service alerts for your HA location (US only). `min_severity`, `exclude: [event names]`, `zone`, `interval`. |
| `persistent_notifications` | Any persistent notification whose id starts with `echo_` shows full-screen. Put the severity in the id (`echo_severe_leak`) to colour it. End the id with `@<display>` (`echo_severe_leak@kitchen_echo_show_5`) to show it on that display only. Dismissing on screen dismisses it in HA. |
| `events` | Fire an `echo_notify` event with `title`, `message`, `severity`, `icon`, `id`, `display` (part of a display's name, e.g. `kitchen_echo_show_5` or `office`, to show it there only). Needs the display's HA user to be an administrator. |

```yaml
# Example: from any automation
action: persistent_notification.create
data:
  notification_id: echo_severe_garage
  title: Garage door open
  message: The garage door has been open for 30 minutes.
```

---

## Development

The 8-inch cards live in `src/` and the independent 5-inch display lives in `bedside/src/`. The legacy card remains in `legacy/` for existing views. The default build produces the single HACS resource at `dist/echo-show-dashboard.js`, the optional Kiosk Satellite HTML page and the standalone bedside module. The standalone builds require only Node.js.

```sh
npm run build:8                  # standalone build/echo-show-8.js
npm run build:5                  # standalone bedside/dist/echo-bedside.js
node build.js                    # rebuild the shared HACS package
node build.js --check            # compare both committed builds to their sources
node test/bedside.js             # standalone bedside simulation
COMBINED=1 node test/bedside.js  # same tests with the HACS resource
python3 test/validate_ha.py      # check the YAML/Jinja in homeassistant/
python3 test/climate_plan.py     # scenario tests for the climate plan macro
python3 test/health.py           # scenario tests for the device health macro
node test/smoke.js               # load every card in Chromium (needs Playwright)
node test/focus.js               # landscapes, touch controls, history and grouped alerts
node test/climate.js             # drive the climate card against a fake HA
node test/timers-rooms.js        # current timer calls, the other kiosks' timers, choices kept in Home Assistant
node test/rest-follow.js         # resting behind the screensaver, Follow what's playing
node test/timers-ks.js           # Kiosk Satellite timers: through HA and the kiosk's JS API
node test/readme-shots.js        # retake the README screenshots in docs/ (also needs @mdi/js)
```

`test/index.html#weather` (or `#timers`, `#media`, `#climate`, `#climate-schedule`, `#notify`) shows each card against a fake Home Assistant in any browser.

To release: bump `version` in `package.json`, run `node build.js`, commit, then publish a GitHub release with a new tag (e.g. `v1.1.0`). The release workflow attaches the bundle to it, and HACS offers it as an update. Releases marked *pre-release* only show up in HACS for people who enable beta versions.

## License

MIT
