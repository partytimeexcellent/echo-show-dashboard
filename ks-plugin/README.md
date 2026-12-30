# Echo Volume Buttons 2.0 for Kiosk Satellite

The top buttons adjust music even while playback is idle. Holding repeats the adjustment. A selected room speaker takes priority over local and voice controls. If muted or unavailable, the plugin discards the press and shows a message. It never redirects the press to a different speaker or dismisses an alarm.

## Install on Office first

1. In Remote Admin open Plugin Manager → Developer Tools → Install from ZIP. Choose [version 2.0.0](dist/echo-volume-buttons-2.0.0.zip). Review the new Home Assistant permission. The plugin uses the kiosk’s HA connection to set the chosen speaker’s volume.
2. Enable plugins and Echo Volume Buttons. Check all values below after upgrades because settings may carry over.
3. Turn off KS Media Player volume key handling. Turn on Kiosk → Disable volume buttons so Android does not also change the master. Check for intercom key assignments.
4. Leave the plugin’s small window off and the dashboard volume overlay on. Check a single press and a hold. Test the screensaver separately because key delivery depends on the foreground app and power state.

| Setting | Kitchen | Office |
|---|---|---|
| Room speaker | `media_player.kitchen_sonos` | Empty |
| Room speaker step | 2% | Unused |
| Local buttons | Media volume | Media volume |
| Local step | 5% | 5% |
| Assistant volume during a voice reply | Off | Off |
| Speed up while held | On | On |

Match the dashboard’s Settings → Sound → Speakers target. The plugin has its own configuration and cannot read dashboard preferences. Local keys can optionally control Device volume or temporarily adjust voice during replies. The mute key only works in local Device mode.

To roll back, disable the plugin and restore the original kiosk and media player key settings. See the [room test plan](../docs/sound-checks.md) before enabling independent timers.

## Development

`src/` is the plugin, `tests/` drives it against a fake host, `sdk/` and `tools/` are copied from the [Kiosk Satellite plugin SDK](https://github.com/jxlarrea/kiosk-satellite-plugin-hello-world) (Apache-2.0, see `sdk/LICENSE`).

```sh
python3 ks-plugin/tools/test.py                                   # JDK only
ANDROID_HOME=... python3 ks-plugin/tools/build.py --android-platform 35   # needs Android build-tools
```

GitHub Actions (`.github/workflows/ks-plugin.yml`) runs both on every push that touches `ks-plugin/` and commits the ZIP to `ks-plugin/dist/`. Bump `version` in `kiosk-satellite-plugin.json` for a new release.
