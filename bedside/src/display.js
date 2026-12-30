(() => {
  const VERSION = "__BUILD_VERSION__";
  if (customElements.get("echo-bedside-display")) return;
  const esc = (s) =>
    String(s ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll('"', "&quot;");
  const btn = (id, label, cls = "") => `<button data-id="${id}" class="${cls}">${esc(label)}</button>`;
  const time = (t) => new Date(t).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  const day = (t) => new Date(t).toLocaleDateString("en-US", { weekday: "short" });
  const bad = (s) => !s || ["unknown", "unavailable"].includes(s.state);
  const conditions = (s) =>
    ({ partlycloudy: "Partly cloudy", "clear-night": "Clear", lightning: "Storms" })[s] ||
    s?.replaceAll("-", " ") ||
    "";
  const style = `
:host{display:block;height:100vh;background:black;color:#fff2df;font:500 4.5vh system-ui;position:relative;overflow:hidden;user-select:none}
main{height:100%;box-sizing:border-box;padding:3vh 5vh 4vh;display:flex;flex-direction:column;justify-content:space-between;--accent:#ffca92;background:radial-gradient(ellipse at top left,#403045,transparent 75%),#17141e}
.day{--accent:#add8ff;background:radial-gradient(ellipse at top left,#253d59,transparent 75%),#0e1423;color:#edf6ff}
header,footer,nav{display:flex;align-items:center;gap:2vh;justify-content:space-between}
button{font:inherit;color:inherit;background:#ffffff10;border:0;border-radius:4vh;min-height:13vh;padding:1vh 3vh;touch-action:manipulation;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
button:active{background:#ffffff35}
header button{background:transparent;max-width:49%}
footer button,nav button{flex:1;min-width:0}
footer button{height:18vh;font-size:5vh}
footer button:first-child{flex:3}
footer .player{flex:2}
.primary{background:var(--accent);color:#1a1420;font-weight:650}
article{text-align:center;font:500 min(40vh,21vw)/1 system-ui;letter-spacing:-.065em;font-variant-numeric:tabular-nums}
small{font:500 6vh system-ui;letter-spacing:.03em;margin-left:2vh}
aside{text-align:center;color:var(--accent);overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
aside button{background:none;font-size:5.5vh;max-width:100%}
.sleep{background:black;justify-content:center;gap:5vh;color:#ff925c;--accent:currentColor}
 .scroll{overflow-y:auto;flex:1;margin:2vh 0;scrollbar-width:thin}
 .entry{display:flex;align-items:center;gap:2vh;padding:1.5vh 0;border-bottom:1px solid #ffffff20}
 .entry button:first-child{flex:1;text-align:left}
 .entry .time{font-size:6vh}
 .entry label{flex:1}
 .entry span{color:var(--accent);min-width:12vh;text-align:right}
 .entry input{width:37vw}
 .entry button{min-width:14vh}
 .entry input[type=text]{background:#ffffff12;border:0;border-radius:2vh;padding:1vh;color:inherit;font:inherit}
 .muted{opacity:.6}
 .selected{color:var(--accent);background:#ffffff18}
 .delete{color:#ffa694}
 .editor strong{font-size:10vh;min-width:21vh;text-align:center}
 .editor button{flex:0 1 auto}
 .tabs button{min-height:11vh}
 .caption{font-size:3.6vh;opacity:.72;text-align:center}
 [hidden]{display:none!important}
output{position:absolute;bottom:2vh;left:50%;transform:translateX(-50%);border-radius:3vh;padding:2vh 4vh;background:#472d27;pointer-events:none;text-align:center}
output:empty{display:none}
.grid{display:grid;grid-template-columns:repeat(6,1fr);gap:1vh}
.grid div{background:#ffffff08;border-radius:3vh;text-align:center;padding:2vh 0;font-size:3.7vh}
b{display:block;font-size:6vh}
img{height:19vh;border-radius:2vh;vertical-align:middle;margin-right:3vh}
input{width:45vw;accent-color:var(--accent);height:9vh;vertical-align:middle}
`;
  const quietCss = `:host([low-light]){background:#000;color-scheme:dark}
:host([low-light]) main{--accent:#eb9566;--sun:#eb9566;--ink:var(--nightInk);--soft:var(--nightInk);--well:#170e09;--edge:#523121;background:black;color:var(--ink);text-shadow:none}
:host([low-light]) .panel{background:#000}
:host([low-light]) button,:host([low-light]) input,:host([low-light]) .entry,:host([low-light]) .wi{background:#130c08;color:var(--ink);border-color:#5b3826;-webkit-tap-highlight-color:transparent}
:host([low-light]) .wi{background:none;color:#b67450}
:host([low-light]) .sel,:host([low-light]) .active,:host([low-light]) .primary,:host([low-light]) .selected,:host([low-light]) .done,:host([low-light]) button:active{color:#ffad75;background:#452514}
:host([low-light]) .wheels:before{background:#27170d;border-color:#573221}
:host([low-light]) output{background:#130904;color:#954f32}
:host([low-light]) .scroll{scrollbar-color:#452514 black}
.quietPanel{height:100%;padding:23px 28px;display:flex;flex-direction:column;justify-content:space-between}
.quietTop,.quietSound,.quietActions,.quietTime{display:flex;align-items:center}
.quietTop,.quietActions{justify-content:space-between}
.quietTime{font-size:108px;line-height:1;letter-spacing:-6px;font-weight:500;font-variant-numeric:tabular-nums}
.quietTime small{font-size:29px;letter-spacing:0;align-self:flex-end;margin:0 0 13px 15px}
.quietPanel button{min-height:81px;border-radius:25px}
.quietPanel .quietAlarm{min-width:316px;min-height:132px;gap:12px;font-size:34px;justify-content:space-around;text-align:left;padding:0 24px}
.quietAlarm small,.quietTrack small{display:block;font-size:21px;color:#d28c68;margin-top:4px}
.quietSound{border-block:1px solid #543320;height:146px;gap:14px}
.quietSound button{min-width:68px;font-size:37px}
.quietTrack{min-width:219px;font-size:28px}
.quietSound small{font-size:18px}
:host([low-light]) input[type=range]{background:transparent}
.quietPanel input[type=range]::-webkit-slider-runnable-track{background:linear-gradient(90deg,#df8a58 0 var(--percent),#542f20 var(--percent) 100%)}
.quietPanel input[type=range]::-webkit-slider-thumb{background:#ec9765;box-shadow:none}
.quietPanel .nightLamp{width:195px;min-height:132px;flex-direction:column;gap:6px;white-space:normal;font-size:23px;line-height:1.1}
.nightLamp span{overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.nightLamp small{font-size:18px}
:host([low-light]) .nightLamp.glowing{border:1px solid var(--nightInk);background:#29190f}
.nightLamp.glowing svg{fill:currentColor}
.scenePref span{overflow:hidden;text-overflow:ellipsis}
.quietActions{gap:12px}
.quietActions button{padding:0 14px;font-size:21px;gap:7px;flex:auto}
.quietActions .quietMode{border:1px solid var(--nightInk);color:var(--nightInk)}
.quietActions .quietFull{color:var(--ink)}
.quietPanel .quietTime,.previewTime{color:var(--nightInk)}
.quietPanel small{color:var(--nightInk);opacity:.86}
.previewTime{font-size:105px;line-height:1;letter-spacing:-4px}
.colorChoice{font-size:21px;gap:8px;padding:0 6px;height:74px;border:1px solid transparent}
.colorChoice i{height:23px;width:23px;border-radius:50%}
:host([low-light]) .colorChoice.active{border:2px solid var(--nightInk);color:var(--nightInk);background:#201915}
:host([low-light]) .quietPanel input::-webkit-slider-thumb{background:var(--nightInk)}
:host([low-light]) .quietPanel input::-webkit-slider-runnable-track{background:linear-gradient(90deg,var(--nightInk) 0 var(--percent),#49352b var(--percent) 100%)}
`;
  /* NIGHT UI */
  /* ALARM CLIENT */
  /* BEDROOM CONTROLS */
  class Bedside extends BedsideControls {
    constructor() {
      super();
      const root = this.attachShadow({ mode: "open" });
      root.innerHTML = "<style>" + style + "</style><main></main><output></output>";
      this.main = root.querySelector("main");
      this.clock = new AlarmClient(this);
      this.output = root.querySelector("output");
      this.view = "home";
      this.touch = Date.now();
      this.hours = [];
      this.sheet = root.querySelector("style");
      const lowStyle = document.createElement("style");
      lowStyle.textContent = quietCss;
      root.appendChild(lowStyle);
      this.canvas = document.createElement("canvas");
      this.canvas.width = 1920;
      this.canvas.height = 960;
      this.resize = new ResizeObserver(() => this.fit());
      this.main.onclick = (e) => {
        if (this.lastPanel === "edit") this.readTime?.();
        const id = this.main.dataset.id || e.target.closest("button")?.dataset.id;
        if (id) this.act(id).catch((e) => this.note(e.message));
      };
      root.addEventListener("pointerdown", () => {
        if (this.lastPanel !== "sleep") this.touch = Date.now();
      });
      root.addEventListener("input", () => (this.touch = Date.now()));
      this.main.onpointerdown = (e) => {
        if (this.shadowRoot.activeElement?.dataset.label && !e.target.dataset.label)
          this.shadowRoot.activeElement.blur();
        this.drag = e.target.type === "range";
      };
      this.main.onpointerup = this.main.onpointercancel = () => (this.drag = false);
      this.main.onchange = (e) => this.changeInput(e.target).catch((err) => this.note(err.message));
      this.main.oninput = (e) => {
        const input = e.target;
        if (input.dataset.range === "brightnessNight")
          this.main.style.opacity = Math.min(0.65, Math.max(0.17, input.value / 100));
        if (input.dataset.range) input.style.setProperty("--percent", input.value + "%");
        if (input.dataset.range || input.dataset.pref || input.dataset.device || input.dataset.alarm)
          input.nextElementSibling.textContent =
            input.dataset.range === "warmth"
              ? Math.round(2000 + input.value * 45.35) + " K"
              : input.dataset.range === "hue"
                ? Math.round(input.value * 3.6) + "°"
                : input.value + "%";
        if (input.dataset.label) this.draft.label = input.value;
      };
      this.main.onkeydown = (e) => e.stopPropagation();
    }
    setConfig(c) {
      this.c = {
        audio_lock: "input_boolean.bedroom_audio_lock",
        night_start: 22,
        motion: "automation.bedside_lamps_after_both_up",
        auto_backup: true,
        backup_volume: c.noise_volume ?? 15,
        kiosk: "Bedroom Echo Show 5",
        night_brightness: 35,
        noise_volume: 15,
        fade_seconds: 6,
        ...c,
      };
      if (c.lamps != null && (!Array.isArray(c.lamps) || c.lamps.length !== 3 ||
          new Set(c.lamps).size !== 3 || !c.lamps.every(id => typeof id === "string" && /^light\.[a-z0-9_]+$/.test(id))))
        throw Error("Set lamps to three distinct light entities in left, middle, right order");
      this.prefsKey = "bedside.v1:" + (c.device || c.kiosk || c.player);
      this.prefs = {};
      try {
        this.prefs = JSON.parse(localStorage.getItem(this.prefsKey)) || {};
      } catch {}
      Object.assign(this.c, this.prefs);
      c = this.c;
      c.weekend_start ??= c.night_start;
      c.weekend_auto ??= c.auto_night !== false;
      this.clock.configure(c);
      this.originalNoise = { noise_url: c.noise_url, noise_loop: c.noise_loop, loop_frames: c.loop_frames };
      this.selectNoise(c.choice || 0);
      this.manual = c.night_hold;
      this.deadline = c.cutoff || 0;
      if (this.c.noise_loop !== this.cachedUrl) {
        this.loopBytes = null;
        this.cachedUrl = this.c.noise_loop;
      }
      if (this.cachedUrl) this.preloadLoop();
      this.local = c.noise_output === "echo" || !c.noise_url;
      this.level = Math.max(0, Math.min(100, this.c.noise_volume));
      this.backupLevel = Math.max(0, Math.min(100, c.backup_volume ?? this.level));
      this.dim = this.c.night_brightness;
      this.blank = !!c.blank;
      this.subscribe();
    }
    set hass(h) {
      const reconnect = this.h?.connected === false && h.connected !== false;
      const first = !this.h;
      this.h = h;
      if (first) this.subscribe();
      if (this.isConnected) this.clock.connect(h);
      if (reconnect) {
        this.clock.refreshAlarms();
        this.subscribe();
      }
      this.render();
    }
    getCardSize() {
      return 12;
    }
    fit() {
      this.main.style.transform = this.modern
        ? "translate(-50%,-50%) scale(" + Math.min(this.clientWidth / 960, this.clientHeight / 480) + ")"
        : "";
    }
    soundUrl(key) {
      const path = "/local/sounds/" + key + ".mp3";
      const base = this.c.sound_base_url || (location.protocol === "file:" ? "" : location.origin);
      return base.replace(/\/$/, "") + path;
    }
    selectNoise(i) {
      this.choice = i;
      const path = "/local/sounds/" + sounds[i][0] + ".mp3";
      Object.assign(
        this.c,
        i
          ? { noise_url: this.soundUrl(sounds[i][0]), noise_loop: path, loop_frames: true }
          : this.originalNoise,
      );
      if (this.cachedUrl !== this.c.noise_loop) {
        this.loopBytes = null;
        this.cachedUrl = this.c.noise_loop;
      }
    }
    cutoff(t) {
      this.deadline = t;
      this.savePref("cutoff", t);
    }
    get bedroomLocked() {
      return !!this.manual || this.h?.states?.[this.c.audio_lock]?.state === "on";
    }
    // Night mode owns the lock until it ends. During the day an explicit HA
    // lock is respected. Persist a pending release across a disconnected morning.
    syncAudioLock() {
      const id = this.c.audio_lock,
        state = this.h?.states?.[id];
      const want = this.manual ? "on" : this.c.releasePending ? "off" : null;
      if (!want || this.lockWriting || this.h?.connected === false || bad(state)) return;
      if (state.state === want) {
        if (want === "off") this.savePref("releasePending", false);
        return;
      }
      if (Date.now() < this.lockRetry) return;
      this.lockRetry = Date.now() + 5000;
      this.lockWriting = true;
      return this.call("input_boolean", "turn_" + want, id)
        .catch(() => this.note("Bedroom audio lock · retrying"))
        .finally(() => {
          this.lockWriting = false;
        });
    }
    get bridgeActive() {
      const raw = this.h.states[this.c.bridge_session || "input_text.office_bridge_session"]?.state;
      try {
        return !!JSON.parse(raw)?.phase;
      } catch {
        return false;
      }
    }
    async waitForBedroom() {
      // The Office guard returns the borrowed queue and restores native volume.
      // Never write volume or replace a queue while the bridge is restoring.
      const limit = Date.now() + 45000;
      if (this.bridgeActive) this.note("Waiting for Office to return Bedroom Sonos");
      while (
        this.bridgeActive ||
        this.grouped ||
        this.noisePlayer?.attributes.group_members?.length > 1 ||
        this.h.states[this.c.bridge_control || "script.office_bridge_control"]?.state === "on"
      ) {
        if (!this.manual || Date.now() > limit) return false;
        await new Promise((resolve) => setTimeout(resolve, 400));
      }
      return !!this.manual;
    }
    async endNightMode() {
      this.hold(false);
      this.view = "home";
      this.lowLight = false;
      this.syncQuiet();
      this.syncMic();
      try {
        if (this.owned || this.ctx || this.matching) await this.endNoise();
        else this.cutoff(0);
      } finally {
        this.syncAudioLock();
      }
    }
    hold(value) {
      if (!value && this.c.activeNightScene) this.savePref("activeNightScene", null);
      if (!value || !this.manual) this.savePref("bedtimeDone", false);
      // The morning deadline survives silence, alarms and page reloads.
      this.savePref("bothUpAt", value ? this.nextEnd() : 0);
      if (value !== null) {
        this.lockRetry = 0;
        this.savePref("releasePending", !value);
      }
      this.manual = value;
      this.quietRetry = this.micRetry = 0;
      this.savePref("night_hold", value);
      if (value != null) this.savePref("resumeMotion", !value);
      this.syncMotion();
    }
    syncMotion() {
      const id = this.c.motion;
      if (!this.c.resumeMotion || this.manual || this.h.connected === false ||
          bad(this.h.states[id]) || this.motionWriting || Date.now() < this.motionRetry) return;
      this.motionWriting = true;
      this.call("automation", "turn_on", id)
        .then(() => this.savePref("resumeMotion", false))
        .catch(() => {
          this.motionRetry = Date.now() + 15000;
          this.note("Motion lighting · retrying");
        })
        .finally(() => (this.motionWriting = false));
    }
    connectedCallback() {
      this.resize.observe(this);
      if (this.h && this.c) this.clock.connect(this.h);
      this.subscribe();
      this.tick = setInterval(() => this.render(), 1000);
      this.refresh = setInterval(() => {
        if (this.h?.connected !== false && this.h) this.clock.refreshAlarms();
      }, 300000);
      this.render();
    }
    disconnectedCallback() {
      this.clearHudWatch?.();
      this.resize.disconnect();
      clearInterval(this.tick);
      clearInterval(this.refresh);
      clearTimeout(this.toast);
      this.unsubscribe();
      this.releaseSession(true);
      this.clock.disconnect();
    }
    unsubscribe() {
      for (const sub of this.sub || []) sub.then((fn) => fn?.()).catch(() => {});
      this.sub = null;
      this.generation = (this.generation || 0) + 1;
    }
    subscribe() {
      this.unsubscribe();
      if (!this.isConnected || !this.h?.connection || !this.c.weather) return;
      const generation = this.generation;
      this.sub = ["hourly", "daily"]
        .filter((type) => {
          const flags = this.h.states[this.c.weather]?.attributes.supported_features;
          return flags == null || flags & (type === "hourly" ? 2 : 1);
        })
        .map((type) => {
          const promise = this.h.connection.subscribeMessage(
            (msg) => {
              if (generation === this.generation) {
                if (type === "daily") this.daily = msg.forecast || [];
                else this.hours = msg.forecast || [];
                this.render();
              }
            },
            { type: "weather/subscribe_forecast", forecast_type: type, entity_id: this.c.weather },
          );
          promise.catch(() => {});
          return promise;
        });
    }
    note(msg) {
      this.output.textContent = msg;
      clearTimeout(this.toast);
      this.toast = setTimeout(() => (this.output.textContent = ""), 4000);
    }
    get player() {
      return this.h.states[this.c.player];
    }
    get grouped() {
      return this.player?.attributes.group_members?.length > 1;
    }
    get noisePlayer() {
      return this.c.noise_ma ? this.h.states[this.c.noise_ma] : this.player;
    }
    get matching() {
      const attrs = this.noisePlayer?.attributes;
      if (!this.choice && this.c.noise_ma && this.c.noise_title && attrs?.media_title === this.c.noise_title)
        return true;
      return (
        !!this.c.noise_url &&
        [
          this.c.noise_id,
          "builtin://sound_effect/" + this.c.noise_url,
          this.c.noise_url,
          this.c.noise_url.replace(/^http:/, "x-rincon-mp3radio:"),
          this.c.noise_url.replace(/^x-rincon-mp3radio:/, "http:"),
        ]
          .filter(Boolean)
          .includes(attrs?.media_content_id)
      );
    }
    get offline() {
      return this.h.connected === false || bad(this.player);
    }
    call(domain, service, entity_id, data = {}) {
      if (!entity_id || this.h.connected === false) throw Error("Home Assistant unavailable");
      if (domain === "media_player" && (this.grouped || this.offline))
        throw Error(this.grouped ? "Ungroup bedroom Sonos first" : "Sonos unavailable");
      return this.h.callService(domain, service, { entity_id, ...data });
    }
    media(action, data) {
      return this.call("media_player", action, this.c.player, data);
    }
    preloadLoop() {
      if (!this.loopBytes) {
        const url = this.cachedUrl;
        this.loopBytes = fetch(url, { signal: AbortSignal.timeout(30000) })
          .then((response) => {
            if (!response.ok) throw Error("Loop unavailable");
            return response.arrayBuffer();
          })
          .catch(() => {
            if (this.cachedUrl === url) this.loopBytes = null;
            return null;
          });
      }
      return this.loopBytes;
    }
    async loopBuffer(ctx, src) {
      if (this.cachedUrl) {
        try {
          const bytes = await this.preloadLoop();
          if (!bytes) throw Error("No recording");
          // The station uses raw 48 kHz CBR frames. Give the decoder ten frames
          // of real history on each side, then loop only the central 180 seconds.
          if (this.c.loop_frames) {
            const duration = 180;
            if (bytes.byteLength !== duration * 16000) throw Error("Incomplete SleepTone");
            const guard = 3840,
              raw = new Uint8Array(bytes);
            const padded = new Uint8Array(raw.length + guard * 2);
            padded.set(raw.subarray(-guard));
            padded.set(raw, guard);
            padded.set(raw.subarray(0, guard), raw.length + guard);
            const buffer = await ctx.decodeAudioData(padded.buffer);
            if (Math.abs(buffer.duration - (duration + 0.48)) > 0.03) throw Error("Unexpected duration");
            src.loopStart = 0.24;
            src.loopEnd = duration + 0.24;
            return buffer;
          }
          return await ctx.decodeAudioData(bytes.slice(0));
        } catch {
          if (this.ctx === ctx) this.note("SleepTone unavailable · using generated noise");
        }
      }
      const buffer = ctx.createBuffer(1, ctx.sampleRate * 12, ctx.sampleRate);
      const samples = buffer.getChannelData(0);
      for (let i = 0; i < samples.length; i++) samples[i] = 2 * Math.random() - 1;
      return buffer;
    }
    async startLocal(standby = false) {
      this.gain = null;
      const ctx = (this.ctx = new AudioContext());
      try {
        await ctx.resume();
        if (ctx !== this.ctx) return;
        if (this.choice >= 3) {
          // Decode only two 30 s windows at once. A 15 min stereo float buffer alone takes 346 MB.
          const bytes = await this.preloadLoop();
          if (ctx !== this.ctx) return;
          if (bytes?.byteLength !== 14400000) throw Error("Missing ambience");
          const gain = ctx.createGain();
          this.gain = gain.gain;
          gain.gain.value = 0;
          gain.connect(ctx.destination);
          let cursor = 0,
            when = 0;
          const queue = async () => {
            if (ctx !== this.ctx) return;
            const chunk = new Uint8Array(480000 + 7680),
              raw = new Uint8Array(bytes);
            const start = (cursor + raw.length - 3840) % raw.length;
            const first = raw.subarray(start, start + chunk.length);
            chunk.set(first);
            chunk.set(raw.subarray(0, chunk.length - first.length), first.length);
            const buffer = await ctx.decodeAudioData(chunk.buffer);
            if (ctx !== this.ctx) return;
            if (Math.abs(buffer.duration - 30.48) > 0.03) throw Error("Incomplete ambience");
            const node = ctx.createBufferSource();
            node.buffer = buffer;
            node.connect(gain);
            node.onended = () => queue().catch(() => this.note("Ambience unavailable"));
            when = Math.max(when, ctx.currentTime + 0.05);
            node.start(when, 0.24, 30);
            when += 30;
            cursor = (cursor + 480000) % raw.length;
          };
          await queue();
          if (ctx !== this.ctx) return;
          if (!standby)
            this.gain.linearRampToValueAtTime(this.level / 100, ctx.currentTime + this.c.fade_seconds);
          await queue();
          if (ctx === this.ctx && standby && this.lost && Date.now() - this.lost >= 3000)
            this.fadeBackup(true);
          return;
        }
        const src = ctx.createBufferSource();
        src.buffer = await this.loopBuffer(ctx, src);
        if (ctx !== this.ctx) return;
        this.loopSource = src;
        src.loop = true;
        const gain = ctx.createGain();
        this.gain = gain.gain;
        this.gain.setValueAtTime(0, ctx.currentTime);
        if (!standby)
          this.gain.linearRampToValueAtTime(this.level / 100, ctx.currentTime + this.c.fade_seconds);
        src.connect(gain).connect(ctx.destination);
        src.start(0, src.loopStart);
        if (standby && this.lost && Date.now() - this.lost >= 3000) this.fadeBackup(true);
      } catch (err) {
        if (ctx === this.ctx) this.stopLocal(true);
        throw err;
      }
    }
    stopLocal(immediate = false) {
      const ctx = this.ctx;
      if (!ctx) return;
      this.ctx = null;
      this.loopSource = null;
      this.backup = false;
      if (immediate || !this.gain || ctx.state !== "running") {
        ctx.close();
        return;
      }
      this.gain.cancelAndHoldAtTime(ctx.currentTime);
      this.gain.linearRampToValueAtTime(0, ctx.currentTime + 1);
      setTimeout(() => ctx.close(), 1100);
    }
    async volume(n) {
      n = Math.min(100, Math.max(0, n));
      if (
        ["home", "sounds", "quiet"].includes(this.view) &&
        !this.backup &&
        !this.owned &&
        !(this.local ? this.ctx : this.matching && this.noisePlayer?.state === "playing")
      ) {
        this.level = n;
        this.savePref("noise_volume", n);
      } else if ((this.local || this.backup) && this.view !== "sonos") {
        if (this.backup) this.backupLevel = n;
        else this.level = n;
        if (this.ctx && this.gain) {
          this.gain.cancelScheduledValues(this.ctx.currentTime);
          this.gain.setTargetAtTime(n / 100, this.ctx.currentTime, 0.04);
        }
      } else {
        await this.media("volume_set", { volume_level: n / 100 });
        if (this.matching) {
          this.level = n;
          this.savePref("noise_volume", n);
        }
      }
      this.render();
    }
    play(url, type = "music") {
      return this.media("play_media", { media_content_id: url, media_content_type: type });
    }
    async playNoise() {
      const { noise_ma: ma, noise_url: url } = this.c;
      if (!ma) return this.play(url);
      if (this.grouped || this.offline || bad(this.noisePlayer)) throw Error("Bedroom queue unavailable");
      const session = this.session;
      const previous = this.noisePlayer.attributes.repeat;
      await this.call("music_assistant", "play_media", ma, {
        media_id: url,
        media_type: "track",
        enqueue: "replace",
      });
      if (!session || this.session !== session || this.grouped || this.offline) return;
      this.previousRepeat ??= previous || "off";
      await this.call("media_player", "repeat_set", ma, { repeat: "one" });
    }
    restoreRepeat() {
      if (
        !this.c.noise_ma ||
        this.previousRepeat == null ||
        this.offline ||
        this.grouped ||
        bad(this.noisePlayer)
      )
        return;
      const value = this.previousRepeat;
      this.previousRepeat = null;
      if (value !== "one" && this.noisePlayer.attributes.repeat === "one")
        this.call("media_player", "repeat_set", this.c.noise_ma, { repeat: value }).catch(() =>
          this.note("Check Music Assistant repeat"),
        );
    }
    async noise() {
      if (this.busy) return;
      if (this.local) {
        if (this.ctx) {
          this.stopLocal();
          this.cutoff(0);
        } else {
          await this.startLocal();
          this.cutoff(this.deadline || this.nextEnd());
        }
        return;
      }
      if (this.backup || this.lost || (this.matching && this.noisePlayer?.state === "playing")) {
        await this.endNoise();
        return;
      }
      if (this.bridgeActive) throw Error("Office still using Sonos");
      if (!this.c.noise_url) throw Error("Set noise_url first");
      if (this.owned || this.offline || this.grouped) throw Error("Check bedroom Sonos");
      this.busy = true;
      // Unlock Web Audio in the initiating tap, before asynchronous HA calls.
      const session = (this.session = {});
      if (this.c.auto_backup !== false)
        this.startLocal(true).catch(() => this.note("Echo backup unavailable"));
      try {
        await this.media("volume_set", { volume_level: this.level / 100 });
        if (this.session !== session) return;
        await this.playNoise();
        if (this.session !== session) return;
        this.confirmed = false;
        this.retried = false;
        this.lost = 0;
        this.ready = 0;
        this.owned = true;
        this.started = Date.now();
        this.cutoff(this.deadline || this.nextEnd());
      } catch (error) {
        if (this.session === session) this.releaseSession(true);
        throw error;
      } finally {
        this.busy = false;
      }
    }
    releaseSession(immediate = false) {
      if (!immediate) this.restoreRepeat();
      this.session = null;
      if (!this.local || immediate) this.stopLocal(immediate);
      this.stable = 0;
      this.owned = false;
      this.lost = 0;
      this.confirmed = false;
    }
    async endNoise() {
      this.ignoreUntil = Date.now() + 8000;
      if (this.local) this.stopLocal();
      this.releaseSession();
      this.cutoff(0);
      if (
        !this.local &&
        this.matching &&
        !this.offline &&
        !this.grouped &&
        this.noisePlayer?.state === "playing"
      )
        await this.call("media_player", "media_stop", this.c.noise_ma || this.c.player);
    }
    // Keep Sonos volume unchanged. A second failure can reverse the Echo fade.
    fadeBackup(on) {
      if (!this.ctx || !this.gain || !!this.backup === on) return;
      this.backup = on;
      if (on) this.ctx.resume().catch(() => this.note("Echo audio suspended"));
      const t = this.ctx.currentTime;
      this.gain.cancelAndHoldAtTime(t);
      this.gain.linearRampToValueAtTime(on ? this.backupLevel / 100 : 0, t + (on ? 2 : 6));
    }
    recover(now) {
      if (!this.owned) return;
      if (!this.offline && (this.grouped || this.player.attributes.is_volume_muted)) {
        this.releaseSession();
        return;
      }
      if (this.offline || bad(this.noisePlayer)) {
        if (this.confirmed) {
          this.lost ||= now;
        }
        this.ready = this.stable = 0;
        if (this.lost && now - this.lost >= 3000) this.fadeBackup(true);
        return;
      }
      if (
        this.matching &&
        this.noisePlayer?.state === "playing" &&
        (!this.c.noise_ma || this.player.state === "playing")
      ) {
        this.confirmed = true;
        this.ready = 0;
        if (this.lost) {
          this.stable ||= now;
          if (now - this.stable < 3000) return;
          this.fadeBackup(false);
          this.retried = false;
          this.lost = 0;
        }
        return;
      }
      this.stable = 0;
      if (!this.confirmed && now - this.started < 8000) return;
      if (!this.confirmed && this.noisePlayer.state === "playing")
        this.note("Check noise_id in the card configuration");
      const state =
        this.c.noise_ma && this.player.state !== "playing" ? this.player.state : this.noisePlayer.state;
      if (
        !this.lost ||
        !["idle", "buffering"].includes(state) ||
        (!this.matching && this.noisePlayer.attributes.media_content_id)
      ) {
        this.releaseSession();
        return;
      }
      if (now - this.lost >= 3000) this.fadeBackup(true);
      // An empty media ID is ambiguous. Keep backup but never start unidentified media.
      if (!this.matching || state !== "idle" || this.retried || (!this.backup && now - this.lost > 300000)) {
        this.ready = 0;
        return;
      }
      this.ready ||= now;
      if (now - this.ready >= 8000) {
        this.retried = true;
        this.playNoise().catch((e) => this.note(e.message));
      }
    }
    async act(id) {
      const c = this.c,
        a = this.alarm;
      this.touch = Date.now();

      if (id === "wake") {
        this.lowLight = true;
        this.view = "quiet";
        this.render();
        return;
      }
      if (id === "rest" || id === "dashboard") {
        this.view = "home";
        this.lowLight = false;
        if (id === "rest") this.touch = 0;
        this.render();
        return;
      }
      if (this.lowLight && id === "home") id = "quiet";
      if (id.startsWith("clockColor:")) {
        const name = id.split(":")[1];
        if (Object.hasOwn(clockColors, name)) this.savePref("clockColor", name);
        this.render();
        return;
      }
      if (id === "clockLevel") {
        this.view = this.view === "level" ? "quiet" : "level";
        this.render();
        return;
      }
      if (id === "softer" || id === "louder") {
        await this.volume(this.vol + (id === "softer" ? -1 : 1));
        return;
      }
      if (await this.extra(id)) {
        this.render();
        return;
      }
      if (["quiet", "home", "lamps", "sounds", "weather", "sonos", "alarms"].includes(id)) {
        this.askSkip = null;
        this.view = id;
        if (id === "alarms" && this.clock.stale) this.clock.refreshAlarms();
      } else if (id === "power" || /^lamp[012]$/.test(id)) {
        const ids = id === "power" ? this.lamps : [this.lamps[+id.slice(-1)]];
        const on = ids.some((key) => this.h.states[key]?.state === "on");
        if (on) {
          await this.call("light", "turn_off", ids);
          await this.manualLight(ids, false);
        } else {
          await this.manualLight(ids, false);
          await this.call("light", "turn_on", ids);
        }
      } else if (["read", "relax", "nightlight"].includes(id)) {
        await this.applyLamps(sceneList[["read", "relax", "nightlight"].indexOf(id)].lamps);
      } else if (id === "mute") {
        if (this.vol) this.previousVolume = this.vol;
        await this.volume(this.vol ? 0 : this.previousVolume || this.level || 5);
      } else if (/^sound[0-5]$/.test(id)) {
        if (this.busy) return;
        const i = +id.slice(-1);
        if (i !== this.choice) {
          const deadline = this.deadline;
          if (this.owned || this.ctx || this.matching) await this.endNoise();
          this.selectNoise(i);
          this.savePref("choice", i);
          this.cutoff(deadline || 0);
        }
        await this.noise();
      } else if (await this.control(id)) {
        this.render();
        return;
      } else if (id === "sleep") {
        this.hold(true);
        this.touch = 0;
        this.view = "home";
      } else if (id === "day") {
        await this.endNightMode();
      } else if (id === "blank") this.savePref("blank", (this.blank = !this.blank));
      else if (id === "dim")
        this.savePref("night_brightness", (this.dim = this.dim >= 60 ? 10 : +this.dim + 10));
      else if (id === "noise") await this.noise();
      else if (id === "output") {
        if (this.busy || this.ctx || this.owned || (this.matching && this.noisePlayer?.state === "playing"))
          throw Error("Stop white noise before switching");
        this.local = !this.local;
        this.savePref("noise_output", this.local ? "echo" : "sonos");
        this.cutoff(0);
      } else if (id === "plus" || id === "minus") await this.volume(this.vol + (id === "plus" ? 2 : -2));
      else if (id === "stop" || id === "snooze") await this.call("button", "press", a[id]);
      else if (id.startsWith("media_")) {
        if (this.bedroomLocked && !(id === "media_play_pause" && this.player?.state === "playing"))
          throw Error("Only night sounds during night mode");
        await this.media(id);
        this.releaseSession();
      } else if (id.startsWith("fav")) {
        if (this.bedroomLocked) throw Error("Bedroom sleeping");
        const f = c.favorites[+id.slice(3)];
        await this.play(f.url, f.type);
        this.releaseSession();
        this.cutoff(0);
      } else if (id === "night") {
        if (this.startingBedtime || this.busy || (this.manual && c.bedtimeDone)) return;
        this.startingBedtime = true;
        try {
          // Scheduled entry has already saved the microphone and morning deadline.
          if (!this.manual) this.hold(true);
          this.syncQuiet();
          this.syncMic();
          const sent = this.syncAudioLock();
          this.render();
          if (sent) await sent;
          if (!this.local && !(await this.waitForBedroom())) {
            if (this.manual) this.note("Waiting for Bedroom Sonos · try again");
            return;
          }
          if (!this.manual) return;
          if (!this.owned && !this.ctx && !(this.matching && this.noisePlayer?.state === "playing"))
            await this.noise();
          if (!this.manual) return;
          if (c.night) await this.call("homeassistant", "turn_on", c.night);
          if (!this.manual) return;
          const lamps = this.lamps.filter(id => !bad(this.h.states[id]));
          if (lamps.length) {
            await this.call("light", "turn_off", lamps);
            await this.manualLight(lamps, false);
          }
          if (!this.manual) return;
          this.savePref("bedtimeDone", true);
          this.touch = 0;
          this.lowLight = false;
          this.view = "home";
        } finally {
          this.startingBedtime = false;
          this.render();
        }
      } else if (id === "morning") {
        if (c.morning) await this.call("homeassistant", "turn_on", c.morning);
        await this.endNightMode();
      } else if (id === "light") await this.call("light", "toggle", c.light);
      else if (id === "brighter" || id === "dimmer")
        await this.call("light", "turn_on", c.light, { brightness_step_pct: id === "brighter" ? 10 : -10 });
      else if (c[id]) await this.call("homeassistant", "turn_on", c[id]);
      this.render();
    }
    render() {
      if (!this.isConnected || !this.h || !this.c) return;
      const now = Date.now(),
        date = new Date(now),
        hr = date.getHours() + date.getMinutes() / 60,
        c = this.c;
      const a = this.clock.bedsideAlarm(),
        p = this.player,
        attrs = p?.attributes || {};
      const scheduled = this.nightScheduled(date);
      if (this.manual) {
        if (!c.bothUpAt || (c.bothUpAt > now && this.lastEnd != null && this.lastEnd !== this.endMinute))
          this.savePref("bothUpAt", this.nextEnd());
        if (now >= c.bothUpAt)
          this.endNightMode().catch(() => this.note("Check bedroom playback"));
      }
      if (scheduled && (this.scheduled === false || this.manual == null)) this.hold(true);
      if (!scheduled && this.manual === false) this.hold(null);
      if (this.scheduled == null && this.manual) this.touch = 0;
      this.scheduled = scheduled;
      this.refreshMic();
      this.syncMotion();
      this.syncMic();
      this.syncAudioLock();
      this.syncQuiet();
      if (
        this.manual &&
        this.h.connected !== false &&
        this.h.states[c.motion]?.state === "on" &&
        !(now < this.pauseRetry)
      ) {
        this.pauseRetry = now + 15000;
        this.call("automation", "turn_off", c.motion).catch(() => this.note("Could not pause motion lights"));
      }
      if (a.ringing && !this.alarm?.ringing) {
        this.lowLight = false;
        this.view = "home";
      }
      if (!a.ringing && this.alarm?.ringing) {
        this.touch = 0;
        this.clock.refreshAlarms();
      }
      this.alarm = a;
      if (
        !this.local &&
        !this.owned &&
        !this.busy &&
        !(now < this.ignoreUntil) &&
        this.noisePlayer?.state === "playing" &&
        !this.matching
      ) {
        const id = this.noisePlayer.attributes.media_content_id?.replace(/^builtin:\/\/sound_effect\//, "");
        const index = sounds.findIndex(
          ([key], i) =>
            id &&
            (i
              ? id === this.soundUrl(key)
              : id === this.originalNoise.noise_url),
        );
        if (index >= 0) {
          this.selectNoise(index);
          this.savePref("choice", index);
        }
      }
      if (this.lastEnd != null && this.endMinute !== this.lastEnd && this.deadline > now)
        this.cutoff(this.nextEnd());
      this.lastEnd = this.endMinute;
      // Adopt the active bedroom loop after a dashboard reload without restarting Sonos.
      if (
        !(now < this.ignoreUntil) &&
        !this.local &&
        this.matching &&
        this.noisePlayer?.state === "playing" &&
        !this.busy &&
        !this.owned &&
        !this.offline &&
        !this.grouped &&
        !attrs.is_volume_muted
      ) {
        if (!this.deadline) this.cutoff(this.nextEnd());
        if (this.deadline > now && !this.stopping) {
          this.session = {};
          this.owned = true;
          this.confirmed = true;
          this.started = now;
          if (c.auto_backup !== false && !this.ctx)
            this.startLocal(true).catch(() => this.note("Echo backup unavailable"));
        }
      }
      if (this.deadline && now >= this.deadline && !this.stopping) {
        if (this.local || (!this.offline && !bad(this.noisePlayer) && !this.grouped)) {
          this.stopping = true;
          this.endNoise()
            .catch((e) => {
              this.cutoff(Date.now() + 15000);
              this.note(e.message);
            })
            .finally(() => (this.stopping = false));
        } else if (this.ctx) this.stopLocal();
      } else if (!this.stopping) this.recover(now);
      const night = this.manual ?? scheduled;

      if (now - this.touch > 90000 && !["alarms", "edit", "nameScene"].includes(this.view))
        this.view = "home";

      if (
        this.lowLight &&
        (!night ||
          (!this.drag && this.view !== "edit" && now - this.touch > (this.view === "alarms" ? 45000 : 20000)))
      ) {
        this.view = "home";
        this.lowLight = false;
        this.touch = 0;
      }
      const asleep = night && this.view === "home" && now - this.touch > 12000;
      const view = a.ringing ? "ring" : asleep ? "sleep" : this.view;
      const [digits, period] = time(now).split(" ");
      const face = "<article>" + digits + "<small>" + period + "</small></article>";
      const next =
        a.until > now
          ? "Snoozed until " + time(a.until)
          : a.next
            ? "Next alarm   " + day(a.next) + " · " + time(a.next)
            : a.unknown
              ? "Alarm status unavailable"
              : "No alarm set";
      const summary = next + (a.stale ? " · Last known" : "");
      const head = (title) => "<header><small>" + esc(title) + "</small>" + btn("home", "Done") + "</header>";
      const row = (...items) => "<nav>" + items.join("") + "</nav>";
      const local = (this.local || this.backup) && view !== "sonos";
      const active = local ? !!this.ctx : this.matching && this.noisePlayer?.state === "playing";
      this.vol =
        !active && ["home", "sounds", "quiet"].includes(view)
          ? this.level
          : local
            ? this.backup
              ? this.backupLevel
              : this.level
            : Math.round((attrs.volume_level ?? 0) * 100);
      const hours = this.hours.filter((f) => Date.parse(f.datetime) > now - 3600000);
      const weather = this.h.states[c.weather];
      const morning = new Date(now);
      morning.setHours(7, 0, 0, 0);
      if (morning <= now) morning.setDate(morning.getDate() + 1);
      const wake = hours.find((f) => Math.abs(Date.parse(f.datetime) - (a.next || +morning)) <= 1800000);
      const temp = (f) => (f?.temperature != null ? Math.round(f.temperature) + "°" : "—");
      const dateLabel = date.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      });
      let html = "";
      this.main.className = view === "sleep" ? "sleep" : hr >= 7 && hr < 17 && !night ? "day" : "";
      const dark = this.lowLight || (night && view === "ring");
      this.toggleAttribute("low-light", dark);
      const ink = clockColors[c.clockColor] || clockColors.Amber;
      this.main.style.setProperty("--nightInk", ink);
      this.main.style.color = view === "sleep" ? ink : "";
      this.main.style.opacity = dark
        ? Math.min(0.65, Math.max(0.17, this.dim / 100))
        : view === "sleep"
          ? Math.max(0.03, Math.min(1, this.dim / 100))
          : 1;
      this.main.dataset.id = view === "sleep" ? "wake" : "";
      const modern = !["sleep", "ring", "alarms"].includes(view);
      if (view === "home") {
        const phase = skyPhase(this, date);
        if (this.drawn !== phase) {
          landscape(this.canvas, phase);
          this.drawn = phase;
        }
      }
      if (this.modern !== modern) {
        this.modern = modern;
        this.sheet.textContent = modern ? nightStyle : style;
        this.fit();
      }
      if (modern) {
        html = nightPage(this, {
          view,
          nightMode: night,
          playing: active,
          dateLabel,
          summary,
          face: '<div class="face">' + digits + "<small>" + period + "</small></div>",
          hours,
          wake,
          weatherState: weather,
          temp,
          now,
          a,
        });
      } else if (view === "sleep") html = this.blank ? "" : face + "<aside>" + esc(summary) + "</aside>";
      else if (view === "ring")
        html =
          "<aside>Wake up · " +
          dateLabel +
          "</aside>" +
          face +
          "<footer>" +
          (a.snooze ? btn("snooze", "Snooze", "primary") : "") +
          (a.stop ? btn("stop", "Stop") : "") +
          "</footer>";
      else if (["alarms", "edit", "settings"].includes(view)) html = this.panel(view, a, now, head, row);
      if (
        this.html !== html &&
        (!this.drag || view === "ring") &&
        !(view === "edit" && this.shadowRoot.activeElement?.dataset.label)
      ) {
        const pos = this.main.querySelector(".scroll,.library")?.scrollTop || 0;
        const wx = this.main.querySelector(".scrollWx")?.scrollLeft || 0;
        this.main.innerHTML = html;
        if (view === "home") {
          const ui = document.createElement("div");
          ui.id = "ui";
          ui.append(...Array.from(this.main.childNodes));
          this.main.append(this.canvas, ui);
        }
        if (view === "edit") mountEditor(this);
        if (wx && view === "weather") this.main.querySelector(".scrollWx").scrollLeft = wx;
        const scroller = this.main.querySelector(".scroll,.library");
        if (scroller && this.lastPanel === view) scroller.scrollTop = pos;
        this.lastPanel = view;
        this.html = html;
      }
    }
  }
  customElements.define("echo-bedside-display", Bedside);
})();
