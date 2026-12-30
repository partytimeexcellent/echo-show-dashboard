(() => {
  var VERSION = "1.1.0";
  if (customElements.get("echo-bedside-card")) return;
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
section{height:86vh;overflow:hidden}
echo-clock-card{display:block;height:100vh;transform:scale(.85);transform-origin:top center}
[hidden]{display:none!important}
output{position:absolute;bottom:2vh;left:50%;transform:translateX(-50%);border-radius:3vh;padding:2vh 4vh;background:#472d27;pointer-events:none;text-align:center}
output:empty{display:none}
.grid{display:grid;grid-template-columns:repeat(6,1fr);gap:1vh}
.grid div{background:#ffffff08;border-radius:3vh;text-align:center;padding:2vh 0;font-size:3.7vh}
b{display:block;font-size:6vh}
img{height:19vh;border-radius:2vh;vertical-align:middle;margin-right:3vh}
input{width:45vw;accent-color:var(--accent);height:9vh;vertical-align:middle}
`;
  class Bedside extends HTMLElement {
    constructor() {
      super();
      const root = this.attachShadow({ mode: "open" });
      root.innerHTML =
        "<style>" +
        style +
        "</style><main></main><section hidden><echo-clock-card></echo-clock-card></section><output></output>";
      this.main = root.querySelector("main");
      this.clock = root.querySelector("echo-clock-card");
      this.output = root.querySelector("output");
      this.view = "home";
      this.touch = Date.now();
      this.hours = [];
      this.main.onclick = (e) => {
        const id = this.main.dataset.id || e.target.closest("button")?.dataset.id;
        if (id) this.act(id).catch((e) => this.note(e.message));
      };
      root.addEventListener("pointerdown", () => (this.touch = Date.now()));
      this.main.onpointerdown = (e) => (this.drag = e.target.tagName === "INPUT");
      this.main.onpointerup = this.main.onpointercancel = () => (this.drag = false);
      this.main.onchange = (e) => this.volume(+e.target.value).catch((err) => this.note(err.message));
    }
    setConfig(c) {
      this.c = {
        night_start: 22,
        night_end: 7,
        night_brightness: 35,
        noise_volume: 15,
        fade_seconds: 6,
        ...c,
      };
      this.clock.setConfig({ ...c, tabs: ["alarms"], default_tab: "alarms", buttons: [], idle_timeout: 0 });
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
      if (this.isConnected) this.clock.hass = h;
      if (reconnect) {
        this.clock.refreshAlarms();
        this.subscribe();
      }
      this.render();
    }
    getCardSize() {
      return 12;
    }
    connectedCallback() {
      if (this.h) this.clock.hass = this.h;
      this.subscribe();
      this.tick = setInterval(() => this.render(), 1000);
      this.refresh = setInterval(() => {
        if (this.h?.connected !== false && this.h) this.clock.refreshAlarms();
      }, 300000);
      this.render();
    }
    disconnectedCallback() {
      clearInterval(this.tick);
      clearInterval(this.refresh);
      clearTimeout(this.toast);
      this.unsubscribe();
      this.releaseSession(true);
      this.deadline = 0;
      window.echoNotify?.bedsideQuiet(false);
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
    get matching() {
      return (
        !!this.c.noise_url &&
        this.player?.attributes.media_content_id === (this.c.noise_id || this.c.noise_url)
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
    async startLocal(standby = false) {
      this.gain = null;
      const ctx = (this.ctx = new AudioContext());
      try {
        await ctx.resume();
        if (ctx !== this.ctx) return;
        const buffer = ctx.createBuffer(1, ctx.sampleRate * 12, ctx.sampleRate);
        const samples = buffer.getChannelData(0);
        for (let i = 0; i < samples.length; i++) samples[i] = 2 * Math.random() - 1;
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        src.loop = true;
        const gain = ctx.createGain();
        this.gain = gain.gain;
        this.gain.setValueAtTime(0, ctx.currentTime);
        if (!standby)
          this.gain.linearRampToValueAtTime(this.level / 100, ctx.currentTime + this.c.fade_seconds);
        src.connect(gain).connect(ctx.destination);
        src.start();
      } catch (err) {
        if (ctx === this.ctx) this.stopLocal(true);
        throw err;
      }
    }
    stopLocal(immediate = false) {
      const ctx = this.ctx;
      if (!ctx) return;
      this.ctx = null;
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
      if ((this.local || this.backup) && this.view !== "sonos") {
        if (this.backup) this.backupLevel = n;
        else this.level = n;
        if (this.ctx && this.gain) {
          this.gain.cancelScheduledValues(this.ctx.currentTime);
          this.gain.setTargetAtTime(n / 100, this.ctx.currentTime, 0.04);
        }
      } else {
        await this.media("volume_set", { volume_level: n / 100 });
        if (this.matching) this.level = n;
      }
      this.render();
    }
    play(url, type = "music") {
      return this.media("play_media", { media_content_id: url, media_content_type: type });
    }
    async noise() {
      if (this.busy) return;
      if (this.local) {
        if (this.ctx) {
          this.stopLocal();
          this.deadline = 0;
        } else await this.startLocal();
        return;
      }
      if (this.backup || this.lost || (this.matching && this.player.state === "playing")) {
        await this.endNoise();
        return;
      }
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
        await this.play(this.c.noise_url);
        if (this.session !== session) return;
        this.confirmed = false;
        this.retried = false;
        this.lost = 0;
        this.ready = 0;
        this.owned = true;
        this.started = Date.now();
      } catch (error) {
        if (this.session === session) this.releaseSession(true);
        throw error;
      } finally {
        this.busy = false;
      }
    }
    releaseSession(immediate = false) {
      this.session = null;
      if (!this.local || immediate) this.stopLocal(immediate);
      this.stable = 0;
      this.owned = false;
      this.lost = 0;
      this.confirmed = false;
    }
    async endNoise() {
      if (this.local) this.stopLocal();
      this.releaseSession();
      this.deadline = 0;
      if (!this.local && this.matching && !this.offline && !this.grouped && this.player.state === "playing")
        await this.media("media_stop");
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
      if (this.alarm.ringing || (!this.offline && (this.grouped || this.player.attributes.is_volume_muted))) {
        this.releaseSession();
        return;
      }
      if (this.offline) {
        if (this.confirmed) {
          this.lost ||= now;
        }
        this.ready = this.stable = 0;
        if (this.lost && now - this.lost >= 3000) this.fadeBackup(true);
        return;
      }
      if (this.matching && this.player.state === "playing") {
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
      if (!this.confirmed && this.player.state === "playing")
        this.note("Check noise_id in the card configuration");
      const state = this.player.state;
      if (
        !this.lost ||
        !["idle", "buffering"].includes(state) ||
        (!this.matching && this.player.attributes.media_content_id)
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
        this.play(this.c.noise_url).catch((e) => this.note(e.message));
      }
    }
    async act(id) {
      const c = this.c,
        a = this.alarm;
      this.touch = Date.now();
      this.morningUntil = 0;
      if (["home", "weather", "room", "audio", "sonos", "alarms"].includes(id)) this.view = id;
      else if (id === "settings") window.EchoShow.openSettings(this);
      else if (id === "sleep") {
        this.manual = true;
        this.touch = 0;
        this.view = "home";
      } else if (id === "wake") this.view = "home";
      else if (id === "day") {
        this.manual = false;
        this.view = "home";
      } else if (id === "blank") this.blank = !this.blank;
      else if (id === "dim") this.dim = this.dim >= 60 ? 10 : +this.dim + 10;
      else if (id === "noise") await this.noise();
      else if (id === "output") {
        if (this.busy || this.ctx || this.owned || (this.matching && this.player.state === "playing"))
          throw Error("Stop white noise before switching");
        this.local = !this.local;
        this.deadline = 0;
      } else if (id === "plus" || id === "minus") await this.volume(this.vol + (id === "plus" ? 2 : -2));
      else if (id === "stop" || id === "snooze") await this.call("button", "press", a[id]);
      else if (id.startsWith("timer")) {
        const minutes = +id.slice(5);
        this.timerTrack = this.player?.attributes.media_content_id;
        this.deadline = minutes === -1 ? a.next : minutes ? Date.now() + minutes * 60000 : 0;
      } else if (id.startsWith("media_")) {
        await this.media(id);
        this.releaseSession();
      } else if (id.startsWith("fav")) {
        const f = c.favorites[+id.slice(3)];
        await this.play(f.url, f.type);
        this.releaseSession();
        this.deadline = 0;
      } else if (id === "night" || id === "morning") {
        if (id === "night" && !this.ctx && !(this.matching && this.player?.state === "playing"))
          await this.noise();
        if (c[id]) await this.call("homeassistant", "turn_on", c[id]);
        this.manual = id === "night";
        this.touch = this.manual ? 0 : Date.now();
        this.view = "home";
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
        hr = date.getHours(),
        c = this.c;
      const a = this.clock.bedsideAlarm(),
        p = this.player,
        attrs = p?.attributes || {};
      const scheduled =
        c.night_start > c.night_end
          ? hr >= c.night_start || hr < c.night_end
          : hr >= c.night_start && hr < c.night_end;
      if (this.scheduled !== scheduled) {
        if (this.scheduled && !scheduled && this.manual !== false && !(a.until > now))
          this.morningUntil = now + 1800000;
        this.manual = null;
        this.scheduled = scheduled;
      }
      if (a.ringing && !this.alarm?.ringing) {
        this.endNoise().catch((e) => this.note(e.message));
        this.view = "home";
      }
      if (!a.ringing && this.alarm?.ringing) {
        this.dismissed = now;
        this.clock.refreshAlarms();
      }
      if (this.dismissed && now - this.dismissed > 2500) {
        this.manual = a.until > now;
        if (!this.manual) this.morningUntil = now + 1800000;
        this.touch = this.manual ? 0 : now;
        this.dismissed = 0;
      }
      this.alarm = a;
      if (this.deadline && now >= this.deadline) {
        this.deadline = 0;
        if (
          !this.local &&
          !this.matching &&
          this.timerTrack &&
          this.timerTrack === attrs.media_content_id &&
          p?.state === "playing"
        )
          this.media("media_pause").catch((e) => this.note(e.message));
        else this.endNoise().catch((e) => this.note(e.message));
      }
      this.recover(now);
      const night = this.manual ?? scheduled;
      window.echoNotify?.bedsideQuiet(!!(night && c.quiet !== false));
      if (now - this.touch > 90000 && this.view !== "alarms") this.view = "home";
      if (a.until > now) this.morningUntil = 0;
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
      const active = local ? !!this.ctx : this.matching && p?.state === "playing";
      this.vol = local
        ? this.backup
          ? this.backupLevel
          : this.level
        : Math.round((attrs.volume_level ?? 0) * 100);
      const vol = row(
        btn("minus", "−"),
        '<input aria-label="Volume" type="range" value="' + this.vol + '">' + this.vol + "%",
        btn("plus", "+"),
      );
      const noise = btn("noise", active ? "Ⅱ  White noise" : "▶  White noise", active ? "" : "primary");
      const hours = this.hours.filter((f) => Date.parse(f.datetime) > now - 3600000);
      const weather = this.h.states[c.weather];
      const wake = hours.find((f) => Math.abs(Date.parse(f.datetime) - a.next) <= 1800000);
      const rain = hours
        .slice(0, 12)
        .find((f) => f.precipitation_probability >= 50 || /rain|pouring/.test(f.condition));
      const temp = (f) => (f?.temperature != null ? Math.round(f.temperature) + "°" : "—");
      let forecast = bad(weather)
        ? "Weather unavailable"
        : temp(weather.attributes) + " " + conditions(weather.state);
      if (wake && (night || hr >= 17)) forecast += " · " + temp(wake) + " at wake";
      else if (rain) forecast += " · Rain " + time(rain.datetime).replace(":00", "");
      const today = this.daily?.[0];
      const range =
        today && today.templow != null
          ? "High " + temp(today) + " · Low " + Math.round(today.templow) + "°"
          : "";
      const room = this.h.states[c.temperature],
        calendar = this.h.states[c.calendar]?.attributes;
      const warnings = (c.checks || [])
        .map((id) => this.h.states[id])
        .filter((s) => s && ["on", "unlocked", "open"].includes(s.state))
        .map((s) => s.attributes.friendly_name || s.entity_id);
      const dateLabel = date.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      });
      let html = "";
      this.clock.parentNode.hidden = view !== "alarms";
      this.main.style.height = view === "alarms" ? "14vh" : "100%";
      this.main.style.padding = view === "alarms" ? "0 5vh" : "";
      this.main.className = view === "sleep" ? "sleep" : hr >= 7 && hr < 17 && !night ? "day" : "";
      this.main.style.opacity = view === "sleep" ? Math.max(0.03, Math.min(1, this.dim / 100)) : 1;
      this.main.dataset.id = view === "sleep" ? "wake" : "";
      if (view === "home" && now < this.morningUntil) {
        html =
          head("Good morning · " + time(now)) +
          "<aside>" +
          esc(forecast) +
          "</aside><aside>" +
          esc([range, calendar?.message].filter(Boolean).join(" · ") || dateLabel) +
          "</aside>" +
          row(
            c.morning && btn("morning", "Start morning", "primary"),
            btn("sonos", "Sonos"),
            btn("room", "Bedroom"),
          );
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
      else if (view === "alarms")
        html = head(
          a.next
            ? "Wake in " +
                Math.floor((a.next - now) / 3600000) +
                "h " +
                Math.floor(((a.next - now) / 60000) % 60) +
                "m"
            : "Alarms",
        );
      else if (view === "weather") {
        html =
          head(range || forecast) +
          '<div class="grid">' +
          hours
            .slice(0, 12)
            .map(
              (f) =>
                "<div>" +
                esc(time(f.datetime).replace(":00", "")) +
                "<b>" +
                temp(f) +
                "</b>" +
                esc(f.precipitation_probability ?? "–") +
                "% rain</div>",
            )
            .join("") +
          "</div><aside>" +
          (hours.length ? "Hourly temperature · Chance of rain" : "Hourly forecast unavailable") +
          "</aside>";
      } else if (view === "room") {
        html =
          head(
            "Bedroom" + (bad(room) ? "" : " · " + room.state + (room.attributes.unit_of_measurement || "")),
          ) +
          "<aside>" +
          esc(
            warnings.join(" · ") ||
              (calendar?.message ? calendar.message + " · " + calendar.start_time : dateLabel),
          ) +
          "</aside>" +
          row(
            btn("night", "Good night", "primary"),
            c.morning && btn("morning", "Good morning"),
            btn("day", "Stay awake"),
            c.settings_link && btn("settings", "Settings"),
          ) +
          row(
            c.light && btn("light", "Lights"),
            c.light && btn("dimmer", "−"),
            c.light && btn("brighter", "+"),
            c.nightlight && btn("nightlight", "Nightlight"),
            c.phone && btn("phone", "Find phone"),
          ) +
          row(
            btn("dim", "Night " + this.dim + "%"),
            btn("blank", this.blank ? "Blank screen" : "Dim clock"),
            btn("sleep", "Sleep"),
          );
      } else if (view === "audio") {
        html =
          head("White noise · " + (this.backup ? "Echo backup" : local ? "Echo" : "Sonos")) +
          row(
            noise,
            c.noise_url && !this.backup && btn("output", local ? "Use Sonos" : "Use Echo"),
            btn("sonos", "Sonos ›"),
          ) +
          vol +
          "<aside>" +
          (this.deadline ? "Stop at " + time(this.deadline) : "Play continuously") +
          "</aside>" +
          row(
            ...[30, 60, 90].map((n) => btn("timer" + n, n + " min")),
            a.next && btn("timer-1", "Alarm"),
            btn("timer0", "∞"),
          );
      } else if (view === "sonos") {
        const art = attrs.entity_picture;
        html =
          head(
            this.grouped ? "Grouped · Controls locked" : this.offline ? "Sonos unavailable" : "Bedroom Sonos",
          ) +
          "<aside>" +
          (art ? '<img src="' + esc(art) + '">' : "") +
          esc(attrs.media_title || "Ready") +
          "</aside>" +
          row(
            btn("media_previous_track", "Previous"),
            btn("media_play_pause", p?.state === "playing" ? "Pause" : "Play", "primary"),
            btn("media_next_track", "Next"),
          ) +
          vol +
          row(
            btn("audio", "Noise ›"),
            ...(c.favorites || []).slice(0, 3).map((f, i) => btn("fav" + i, f.name)),
          );
      } else {
        html =
          "<header>" +
          btn("room", (warnings.length ? "! " : "") + dateLabel + " ›") +
          btn("weather", forecast) +
          btn("sleep", "☾ Sleep") +
          "</header>" +
          face +
          "<aside>" +
          btn("alarms", summary + "  ›") +
          "</aside><footer>" +
          noise +
          btn("minus", "−") +
          btn(
            "audio",
            (local ? "Echo " : this.offline ? "Offline" : this.grouped ? "Grouped" : "Sonos ") +
              (local || (!this.offline && !this.grouped) ? this.vol + "%" : ""),
            "player",
          ) +
          btn("plus", "+") +
          "</footer>";
      }
      if (this.html !== html && (!this.drag || view === "ring")) {
        this.main.innerHTML = html;
        this.html = html;
      }
    }
  }
  customElements.define("echo-bedside-card", Bedside);
})();
