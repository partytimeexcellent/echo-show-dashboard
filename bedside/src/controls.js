class BedsideControls extends HTMLElement {
  get lamps() { return this.c.lamps || lampIds; }
  get adaptive() { return this.c.adaptive_lighting ?? adaptive; }
  cutoffId(weekend) {
    return weekend ? this.c.weekend_end_helper ?? weekendCutoff : this.c.weekday_end_helper ?? cutoffEntity;
  }
  morningMinute(weekend) {
    const value = this.h?.states[this.cutoffId(weekend)]?.state;
    if (!/^\d\d:\d\d/.test(value || "")) return (weekend ? this.c.weekend_until : this.c.until) ?? 660;
    return Number(value.slice(0, 2)) * 60 + Number(value.slice(3, 5));
  }
  weekendMorning(date) {
    return [0, 6].includes(date.getDay());
  }
  // Associate late-night and post-midnight starts with the same wake date.
  nightScheduled(date) {
    const minute = date.getHours() * 60 + date.getMinutes();
    const today = this.weekendMorning(date);
    const tomorrow = this.weekendMorning(new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1));
    const start = (wk) => 60 * (wk ? this.c.weekend_start : this.c.night_start);
    const enabled = (wk) => (wk ? this.c.weekend_auto : this.c.auto_night) !== false;
    if (minute < this.morningMinute(today) && enabled(today) &&
        (start(today) >= 720 || minute >= start(today))) return true;
    return enabled(tomorrow) && start(tomorrow) >= 720 && minute >= start(tomorrow);
  }
  nextMorning(now = new Date()) {
    const day = new Date(now);
    day.setHours(0, this.morningMinute(this.weekendMorning(now)), 0, 0);
    if (day <= now) {
      day.setDate(day.getDate() + 1);
      day.setHours(0, this.morningMinute(this.weekendMorning(day)), 0, 0);
    }
    return day;
  }
  get endMinute() {
    return this.morningMinute(this.weekendMorning(this.nextMorning()));
  }
  nextEnd() {
    return this.nextMorning().getTime();
  }
  get targets() {
    return this.bulb === 3 ? this.lamps : [this.lamps[this.bulb ?? 0]];
  }
  async manualLight(ids, manual_control) {
    if (this.h.states[this.adaptive]?.state === "on")
      await this.call("adaptive_lighting", "set_manual_control", this.adaptive, { lights: ids, manual_control });
  }
  get nightScenes() {
    return [
      ...["Left", "Middle", "Right"].map((name, index) => ({
        key: "single:" + index,
        name: name + " lamp",
        detail: "3% · Warm white",
        lamps: this.lamps.map((_, i) => i === index ? { brightness_pct: 3, color_temp_kelvin: 2000 } : undefined),
      })),
      ...(this.c.savedScenes || []).map(s => ({ ...s, key: "saved:" + s.name, detail: "Saved scene" })),
      ...sceneList.map(s => ({ ...s, key: "preset:" + s.name, detail: "All lamps · " + s.lamps[0].brightness_pct + "%" })),
    ];
  }
  get nightScene() {
    const scenes = this.nightScenes;
    return scenes.find(s => s.key === this.c.nightSceneKey) || scenes[0];
  }
  get nightSceneOn() {
    const scene = this.nightScene;
    return this.c.activeNightScene === scene.key &&
      scene.lamps.some((v, i) => v && this.h.states[this.lamps[i]]?.state === "on");
  }
  async toggleNightScene() {
    if (!this.lowLight || this.view !== "quiet" || !this.manual || this.sceneBusy) return;
    if (this.h.connected === false) throw Error("Lamps unavailable");
    const scene = this.nightScene, off = this.nightSceneOn;
    this.sceneBusy = true;
    try {
      await this.applyLamps(off ? scene.lamps.map(v => v ? null : undefined) : scene.lamps);
      this.savePref("activeNightScene", off || !this.manual || !scene.lamps.some(Boolean) ? null : scene.key);
    } finally {
      this.sceneBusy = false;
    }
  }
  async applyLamps(values) {
    if (values.some((x, i) => x !== undefined && bad(this.h.states[this.lamps[i]])))
      throw Error("Lamp unavailable");
    const on = this.lamps.filter((id, i) => values[i]),
      off = this.lamps.filter((id, i) => values[i] === null);
    if (on.length) await this.manualLight(on, true);
    if (off.length) {
      await this.call("light", "turn_off", off);
      await this.manualLight(off, false);
    }
    await Promise.all(on.map((id) => this.call("light", "turn_on", id, values[this.lamps.indexOf(id)])));
  }
  async loadLibrary(offset = 0) {
    if (this.fetching) return;
    this.fetching = true;
    this.render();
    try {
      const { response } = await this.h.callWS({
        type: "call_service",
        domain: "music_assistant",
        service: "get_library",
        service_data: {
          config_entry_id: this.c.ma_config_entry || this.h.entities?.[this.c.noise_ma]?.config_entry_id,
          media_type: "playlist",
          limit: 50,
          offset,
          order_by: "sort_name",
        },
        return_response: true,
      });
      const items = response.items || [];
      this.more = items.length === 50;
      this.offset = offset;
      this.library = items.filter((x) => x.name?.trim() && x.uri).map(({ uri, name }) => ({ uri, name }));
    } finally {
      this.fetching = false;
      this.render();
    }
  }
  async extra(id) {
    const [op, v] = id.split(":"),
      i = Number(v),
      c = this.c,
      saved = c.savedScenes || [],
      pins = c.pins || [];
    if (op === "noop") return true;
    if (op === "nightLamp") {
      await this.toggleNightScene();
    } else if (op === "nightScenes") {
      this.view = "nightScenes";
    } else if (op === "pickNightScene") {
      const scene = this.nightScenes[i];
      if (scene.key !== this.nightScene.key) this.savePref("activeNightScene", null);
      this.savePref("nightSceneKey", scene.key);
      this.view = "settings";
      this.tab = "Display";
    } else if (op === "schedule") {
      this.view = "schedule";
    } else if (op === "scheduleToggle") {
      if (v === "auto_night" && this.prefs.weekend_auto == null)
        this.savePref("weekend_auto", c.weekend_auto);
      this.savePref(v, c[v] === false);
    } else if (op === "wx") {
      const strip = this.main.querySelector(".hours");
      strip.scrollBy({ left: i * strip.clientWidth * 0.83, behavior: "smooth" });
    } else if (op === "screen") {
      this.savePref("blank", (this.blank = !!i));
    } else if (op === "sky") this.savePref("sky", v);
    else if (op === "until" || op === "weekendUntil") {
      const weekend = op === "weekendUntil";
      const entity = this.cutoffId(weekend);
      const m = i === 0 ? 660 : (this.morningMinute(weekend) + i + 1440) % 1440;
      if (this.h.states[entity])
        await this.call("input_datetime", "set_datetime", entity, {
          time: String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0") + ":00",
        });
      this.savePref(weekend ? "weekend_until" : "until", m);
    } else if (op === "shade") {
      this.bulb = i;
      this.view = "shade";
      this.colorTab = this.h.states[this.targets[0]]?.attributes.color_mode === "xy";
    } else if (op === "tint") this.colorTab = !!i;
    else if (op === "resume") {
      await this.manualLight(this.targets, false);
      await this.call("adaptive_lighting", "apply", this.adaptive, {
        lights: this.targets,
        turn_on_lights: false,
        transition: 1,
      });
      this.note("Adaptive Lighting resumed");
    } else if (op === "scenes") {
      this.view = "scenes";
      this.manage = false;
      this.askDelete = null;
    } else if (op === "manage") {
      this.manage = !this.manage;
      this.askDelete = null;
    } else if (op === "saveScene") {
      this.snapshot = this.lamps.map((key) => lampSnapshot(this.h.states[key]));
      this.view = "nameScene";
    } else if (op === "storeScene") {
      const name = this.main.querySelector(".sceneName").value.trim();
      if (!name || [...sceneList, ...saved].some((s) => s.name.toLowerCase() === name.toLowerCase()))
        throw Error("Choose a unique name");
      this.savePref("savedScenes", [{ name, lamps: this.snapshot }, ...saved]);
      this.view = "scenes";
      this.manage = false;
    } else if (op === "deleteScene") {
      if (this.askDelete === i) {
        if (this.c.nightSceneKey === "saved:" + saved[i].name) {
          this.savePref("nightSceneKey", null);
          this.savePref("activeNightScene", null);
          this.note("Night shortcut reset to Left lamp");
        }
        this.savePref(
          "savedScenes",
          saved.filter((_, j) => j !== i),
        );
        this.askDelete = null;
      } else this.askDelete = i;
    } else if (op === "scene") {
      const scene = [...saved, ...sceneList][i];
      await this.applyLamps(scene.lamps);
      this.note(scene.name);
    } else if (op === "pinList") {
      this.view = "pinList";
      await this.loadLibrary(i || 0);
    } else if (op === "pin") {
      const item = this.library[i],
        exists = pins.some((x) => x.uri === item.uri);
      if (!exists && pins.length >= 6) throw Error("Uncheck a playlist to free a shortcut");
      this.savePref("pins", exists ? pins.filter((x) => x.uri !== item.uri) : [...pins, item]);
    } else if (op === "playlist") {
      if (this.bedroomLocked) throw Error("Bedroom audio locked");
      if (this.grouped || this.offline || bad(this.noisePlayer)) throw Error("Check Bedroom Sonos");
      if (this.owned || this.ctx || this.matching) await this.endNoise();
      await this.call("music_assistant", "play_media", c.noise_ma, {
        media_id: pins[i].uri,
        media_type: "playlist",
        enqueue: "replace",
      });
      await this.call("media_player", "repeat_set", c.noise_ma, { repeat: "off" });
    } else return false;
    return true;
  }
  savePref(key, value) {
    this.c[key] = this.prefs[key] = value;
    try {
      localStorage.setItem(this.prefsKey, JSON.stringify(this.prefs));
    } catch {
      this.note("Changes apply until reload");
    }
  }
  refreshMic() {
    if (this.h.connected === false) {
      this.muted = this.micSignal = null;
      return;
    }
    const state = this.h.states[this.clock.entity("switch", "vs_mute")]?.state;
    if (state === "on" || state === "off") {
      if (state !== this.micSignal) this.muted = state === "on";
      this.micSignal = state;
    } else {
      if (this.micSignal) this.muted = this.micSignal = null;
      if (this.muted == null && !this.micBusy && !this.manual && this.c.restoreMic == null &&
          this.h.services?.shell_command?.echo_kiosk && !(Date.now() < this.nextMicRead)) {
        this.nextMicRead = Date.now() + 30000;
        this.alarmSettings({}, "mic").catch(() => {});
      }
    }
  }
  syncMic() {
    const night = !!this.manual;
    if (this.micBusy || this.h.connected === false || !this.h.services?.shell_command?.echo_kiosk ||
        (night ? this.micApplied : this.c.restoreMic == null) || Date.now() < this.micRetry) return;
    this.micBusy = true;
    this.applyMic(night).then(() => {
      this.micApplied = night && !!this.manual;
      this.micRetry = 0;
    }).catch(() => {
      this.micRetry = Date.now() + 15000;
      this.note("Check microphone · retrying");
    }).finally(() => {
      this.micBusy = false;
      if (this.isConnected && night !== !!this.manual) this.syncMic();
    });
  }
  async applyMic(night) {
    const current = await this.alarmSettings({}, "mic");
    if (typeof current?.muted !== "boolean") throw Error("Mic state unavailable");
    if (night !== !!this.manual) return;
    if (night && this.c.restoreMic == null) this.savePref("restoreMic", current.muted);
    const muted = night || this.c.restoreMic;
    if (current.muted !== muted) await this.alarmSettings({ muted }, "mic_set");
    if (!night) this.savePref("restoreMic", null);
  }
  syncQuiet() {
    const night = !!this.manual,
      snapshot = this.c.restoreAudio;
    if (
      this.quietBusy ||
      this.h.connected === false ||
      !this.h.services?.shell_command?.echo_kiosk ||
      Date.now() < this.quietRetry
    )
      return;
    if (night === this.quietApplied || (!night && !snapshot)) return;
    this.quietBusy = true;
    this.quietTransition(night, snapshot)
      .then(() => {
        this.quietApplied = night && !!this.c.restoreAudio;
        this.quietRetry = 0;
      })
      .catch(() => {
        this.quietRetry = Date.now() + 30000;
        this.note(night ? "Check night audio · retrying" : "Restoring audio · retrying");
      })
      .finally(() => {
        this.quietBusy = false;
        if (this.isConnected && !!this.manual !== night) this.syncQuiet();
      });
  }
  // The shared dashboard resource lazily appends its HUD to document.body.
  // Catch the matching HA echo before paint, including a reused, already visible HUD.
  silenceAssistantHud(value) {
    this.clearHudWatch?.();
    const body = document.body;
    const observer = new MutationObserver(() => {
      const hud = body.querySelector(":scope > echo-volume-hud");
      if (!hud) return;
      watch(hud);
      const root = hud.shadowRoot;
      if (hud.classList.contains("on") && root?.querySelector('ha-icon[icon="mdi:account-voice"]') &&
          root.querySelector(".pc")?.textContent === Math.round(value) + "%") {
        hud.classList.remove("on");
        this.clearHudWatch();
      }
    });
    const watch = (hud) => {
      observer.observe(hud, { attributes: true, attributeFilter: ["class"] });
      if (hud.shadowRoot) observer.observe(hud.shadowRoot, { childList: true, subtree: true });
    };
    observer.observe(body, { childList: true });
    const hud = body.querySelector(":scope > echo-volume-hud");
    if (hud) watch(hud);
    const timer = setTimeout(() => this.clearHudWatch?.(), 10000);
    this.clearHudWatch = () => {
      clearTimeout(timer);
      observer.disconnect();
      this.clearHudWatch = null;
    };
  }
  async quietTransition(night, snapshot) {
    const assistant = this.clock.entity("number", "assistant_volume");
    if (night && !snapshot) {
      await this.alarmSettings();
      if (!this.manual) return;
      const levels = Object.fromEntries(
        Object.entries(this.ks).filter(
          ([k, v]) =>
            typeof v === "number" &&
            /^(voice_chimes\..+_volume|notifications\.volume|intercom\.(ring_)?volume|ha\.tap_sound_volume)$/.test(
              k,
            ),
        ),
      );
      if (this.ks["timers.alarm_stream"] === true) levels["timers.alarm_stream"] = true;
      const value = assistant ? Number(this.h.states[assistant].state) : null;
      snapshot = { levels, assistant: Number.isFinite(value) ? value : null };
      this.savePref("restoreAudio", snapshot);
      if (!JSON.parse(localStorage.getItem(this.prefsKey))?.restoreAudio)
        throw Error("Cannot store audio levels");
    }
    const data = night
      ? Object.fromEntries(
          Object.entries(snapshot.levels).map(([k, v]) => [k, typeof v === "boolean" ? false : 0]),
        )
      : snapshot.levels;
    if (night) await this.alarmSettings({}, "stop");
    if (assistant && snapshot.assistant != null) {
      const value = night ? 0 : snapshot.assistant;
      this.silenceAssistantHud(value);
      await this.call("number", "set_value", assistant, { value });
    }
    if (Object.keys(data).length) await this.alarmSettings(data);
    if (!night) this.savePref("restoreAudio", null);
  }
  async alarmSettings(data, op = data ? "set" : "get") {
    if (!this.h.services?.shell_command?.echo_kiosk) return;
    if (op === "test" && this.manual) return;
    const r = await this.h.callWS({
      type: "call_service",
      domain: "shell_command",
      service: "echo_kiosk",
      service_data: { kiosk: this.c.kiosk, op, data: data || {} },
      return_response: true,
    });
    const reply = JSON.parse(r.response.stdout);
    if (!reply.ok) throw Error("Check Kiosk Satellite alarm settings");
    if (typeof reply.muted === "boolean") this.muted = reply.muted;
    if (reply.sounds) this.tones = reply.sounds;
    if (reply.settings) this.ks = { ...this.ks, ...reply.settings };
    if (op === "set" && data["alarms.tone"] != null && this.ks["alarms.tone"] !== data["alarms.tone"])
      throw Error("Tone was not saved");
    this.render();
    return reply;
  }
  async changeInput(el) {
    const key = el.dataset.pref,
      value = Number(el.value);
    if (el.dataset.label || el.classList.contains("sceneName")) return;
    const k = el.dataset.range;
    if (["intensity", "warmth", "hue", "sat"].includes(k)) {
      const ids = this.targets;
      const values = this.lamps.map((id) => {
        if (!ids.includes(id)) return undefined;
        if (k === "intensity") return value ? { brightness_pct: value } : null;
        if (k === "warmth") return { color_temp_kelvin: Math.round(2000 + 45.35 * value) };
        const hs = this.h.states[id]?.attributes.hs_color || [0, 100];
        return { hs_color: k === "hue" ? [value * 3.6, hs[1] || 100] : [hs[0], value] };
      });
      await this.applyLamps(values);
      this.render();
      return;
    }
    if (el.dataset.range?.startsWith("level")) {
      const id = this.lamps[+el.dataset.range.slice(-1)];
      await this.applyLamps(
        this.lamps.map((x) => (x === id ? (value ? { brightness_pct: value } : null) : undefined)),
      );
      if (value) this.savePref(id, value);
    } else if (el.dataset.alarm) await this.alarmSettings({ "alarms.volume": Math.max(0.05, value / 100) });
    else if (el.dataset.device) await this.call("number", "set_value", el.dataset.device, { value });
    else if (key) {
      this.savePref(key, value);
      if (key === "night_brightness") this.dim = value;
      if (key === "noise_volume") this.level = value;
      if (key === "backup_volume") this.backupLevel = value;
    } else await this.volume(value);
    this.render();
  }
  async control(id) {
    const [action, arg] = id.split(":");
    const index = Number(arg),
      a = this.clock.list?.[index],
      draft = this.draft;
    if (action === "tones") this.view = "tones";
    else if (action === "tone" || action === "listen") {
      const tone = ["", ...this.tones][index];
      if (action === "tone") {
        await this.alarmSettings({ "alarms.tone": tone });
        await this.alarmSettings({ tone: tone || "builtin" }, "test");
      } else await this.alarmSettings({ tone: tone || "builtin" }, "test");
    } else if (action === "quiet") await this.alarmSettings({}, "stop");
    else if (action === "settings") {
      this.view = "settings";
      this.tab = arg || "Display";
      if (this.tab === "Alarms") this.alarmSettings().catch(() => {});
      if (this.tab === "Device" && !this.manual) {
        this.muted = null;
        this.alarmSettings({}, "mic").catch(() => this.note("Mic unavailable"));
      }
    } else if (action === "mic") {
      if (this.h.connected === false) return this.note("Microphone offline");
      if (this.micBusy) return this.note("Checking microphone…");
      if (this.manual) {
        if (this.c.restoreMic == null || !this.muted) return this.note("Checking night mute…");
        this.savePref("restoreMic", !this.c.restoreMic);
        this.note(this.c.restoreMic ? "Mic will stay muted after night mode" : "Mic will turn on when night mode ends");
      } else if (this.muted == null) await this.alarmSettings({}, "mic");
      else {
        this.micBusy = true;
        try {
          await this.alarmSettings({ muted: !this.muted }, "mic_set");
        } finally {
          this.micBusy = false;
          this.syncMic();
        }
      }
    } else if (action === "snoozeLength") {
      const values = [5, 9, 10, 15, 20, 30];
      await this.alarmSettings({
        "alarms.snooze_minutes": String(
          values[(values.indexOf(Number(this.ks["alarms.snooze_minutes"])) + 1) % values.length],
        ),
      });
    } else if (action === "ease") {
      await this.alarmSettings({ "alarms.ease_in": !this.ks["alarms.ease_in"] });
    } else if (action === "pref") {
      this.savePref(arg, !this.c[arg]);
    } else if (action === "device") {
      const entity = this.clock.entity("switch", arg);
      await this.call("switch", "toggle", entity);
    } else if (action === "hour") {
      const [, key, step] = id.split(":");
      if (key === "night_start" && this.prefs.weekend_start == null)
        this.savePref("weekend_start", this.c.weekend_start);
      this.savePref(key, (this.c[key] + Number(step) / 4 + 24) % 24);
    } else if (action === "reloadAlarms") await this.clock.refreshAlarms();
    else if (action === "edit") {
      const [hr, min] = (a?.time || "07:00").split(":").map(Number);
      this.draft = {
        hr,
        min,
        label: a?.label || "",
        days: [...daysOf(a)],
        original: a,
        hhmm() {
          return [this.hr, this.min].map((n) => String(n).padStart(2, "0")).join(":");
        },
      };
      this.view = "edit";
    } else if (action === "step") {
      const [, part, delta] = id.split(":");
      const max = part === "hr" ? 24 : 60;
      draft[part] = (draft[part] + Number(delta) + max) % max;
    } else if (action === "days") {
      draft.days =
        arg === "wk"
          ? DAY_KEYS.slice(1, 6)
          : arg === "we"
            ? ["sun", "sat"]
            : arg === "all"
              ? [...DAY_KEYS]
              : [];
    } else if (action === "daychip") {
      draft.days = DAY_KEYS.filter((day) =>
        day === arg ? !draft.days.includes(day) : draft.days.includes(day),
      );
    } else if (action === "confirmDelete") draft.removing = true;
    else if (action === "askSkip") this.askSkip = this.alarm.next;
    else if (action === "cancelSkip") this.askSkip = null;
    else if (["toggle", "save", "remove", "skip"].includes(action)) {
      if (this.alarmBusy || this.clock.stale || this.clock.loading)
        throw Error("Wait for a current alarm list");
      this.alarmBusy = true;
      try {
        if (action === "toggle")
          await this.clock.request({
            action: a.on ? "turn_off" : "turn_on",
            time: a.time,
            label: a.label || "",
          });
        else if (action === "skip") {
          if (!this.askSkip || this.askSkip !== this.alarm.next) throw Error("Next alarm changed");
          await this.call("button", "press", this.alarm.skip);
          this.askSkip = null;
        } else await this.clock.save(draft, action === "remove");
        this.view = "alarms";
      } finally {
        this.alarmBusy = false;
        await this.clock.refreshAlarms();
      }
    } else return false;
    return true;
  }
  panel(view, a, now, head, row) {
    const chip = (id, text, on) => btn(id, text, on ? "selected" : "");
    if (view === "alarms") {
      const mins = Math.ceil((a.next - now) / 60000);
      let title = a.next ? "Wake in " + Math.floor(mins / 60) + "h " + (mins % 60) + "m" : "Alarms";
      let items = (this.clock.list || [])
        .map((alarm, i) => {
          const days = daysOf(alarm);
          const label = [
            alarm.label,
            days.length === 7
              ? "Daily"
              : days.length === 5 && days.every((d) => !["sun", "sat"].includes(d))
                ? "Weekdays"
                : days.length === 2 && days.includes("sun") && days.includes("sat")
                  ? "Weekends"
                  : days.map((k) => DAY_SHORT[k]).join(" ") || "Once",
          ]
            .filter(Boolean)
            .join(" · ");
          return (
            '<div class="entry">' +
            btn(
              "edit:" + i,
              time(new Date("2000-01-01T" + alarm.time)) + "   " + label,
              alarm.on ? "" : "muted",
            ) +
            chip("toggle:" + i, alarm.on ? "On" : "Off", alarm.on) +
            "</div>"
          );
        })
        .join("");
      return (
        head(title) +
        '<div class="scroll">' +
        (this.clock.stale
          ? btn("reloadAlarms", this.clock.loading ? "Checking alarms…" : "Last known alarms · Retry")
          : "") +
        (items || "<aside>No alarms yet</aside>") +
        "</div>" +
        (this.askSkip
          ? row(btn("cancelSkip", "Cancel"), btn("skip", "Skip " + time(this.askSkip) + " once", "delete"))
          : row(
              btn("edit:new", "New alarm", "primary"),
              a.skip && a.next && btn("askSkip", "Skip next"),
              this.lowLight ? btn("rest", "Sleep") : btn("settings:Alarms", "Settings"),
            ))
      );
    }
    return "";
  }
}
