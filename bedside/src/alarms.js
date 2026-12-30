// Kiosk Satellite event protocol, independent of dashboard navigation.
function alarmRequest(hass, kiosk, data, script) {
  var req = {
    action: data.action,
    time: data.time || "",
    days: data.days || [],
    label: data.label || "",
    kiosk: kiosk,
  };
  if (script) {
    // A script made from Kiosk Satellite's blueprint: works for non-admin dashboard users.
    return hass
      .callWS({
        type: "call_service",
        domain: "script",
        service: String(script).replace(/^script\./, ""),
        service_data: req,
        return_response: true,
      })
      .then(
        function (r) {
          return (r && r.response) || { ok: false, error: "no response" };
        },
        function (e) {
          return { ok: false, error: (e && e.message) || "script failed" };
        },
      );
  }
  req.id = Date.now() + "-" + Math.floor(Math.random() * 1e6);
  return new Promise(function (resolve) {
    var done = false,
      unsub = null;
    var timer = setTimeout(function () {
      finish({ ok: false, error: "timeout" });
    }, 8000);
    function finish(r) {
      if (done) return;
      done = true;
      clearTimeout(timer);
      if (unsub) {
        try {
          var u = unsub();
          if (u && u.catch) u.catch(function () {});
        } catch (e) {
          /* ignore */
        }
      }
      resolve(r);
    }
    hass.connection
      .subscribeEvents(function (ev) {
        if (ev && ev.data && ev.data.id === req.id) finish(ev.data);
      }, "kiosk_satellite_alarm_result")
      .then(function (u) {
        unsub = u;
        if (done) {
          return u();
        }
        return hass.callWS({ type: "fire_event", event_type: "kiosk_satellite_alarm", event_data: req });
      })
      .catch(function (e) {
        finish({ ok: false, refused: true, error: (e && e.message) || "refused" });
      });
  });
}

var DAY_KEYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
var DAY_SHORT = { sun: "Sun", mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri", sat: "Sat" };
var DAY_LETTER = ["S", "M", "T", "W", "T", "F", "S"];

function daysOf(a) {
  return a && a.days && a.days !== "once" && a.days.length ? a.days : [];
}

function parseNextRing(s) {
  var m = /(\d{4})-(\d{2})-(\d{2})\D+(\d{1,2}):(\d{2})/.exec(s || "");
  return m ? new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]).getTime() : 0;
}

class AlarmClient {
  constructor(host) {
    this.host = host;
  }
  configure(c) {
    this.disconnect();
    this.name = c.kiosk;
    this.device =
      c.device ||
      String(c.kiosk || "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "_");
    this.script = c.alarm_script;
    this.key = "bedside.alarms:" + this.device;
    this.list = null;
    try {
      this.list = JSON.parse(localStorage.getItem(this.key));
    } catch {}
    this.stale = true;
    if (this.host.isConnected && this.host.h) this.connect(this.host.h);
  }
  connect(h) {
    this.h = h;
    if (this.connection === h.connection || !h.connection || !this.device) return;
    this.disconnect();
    this.connection = h.connection;
    this.refreshAlarms();
    if (h.user?.is_admin !== false)
      this.unsubscribe = h.connection
        .subscribeEvents(() => {
          clearTimeout(this.eventTimer);
          this.eventTimer = setTimeout(() => this.refreshAlarms(), 650);
        }, "esphome.kiosk_satellite_alarm")
        .catch(() => null);
  }
  disconnect() {
    this.generation = (this.generation || 0) + 1;
    this.connection = null;
    this.unsubscribe?.then((fn) => fn?.()).catch(() => {});
    this.unsubscribe = null;
    clearTimeout(this.eventTimer);
    this.loading = false;
  }
  entity(domain, suffix) {
    const stem = this.device + "_" + suffix;
    const id = domain + "." + stem;
    if (this.h.states[id] && this.h.states[id].state !== "unavailable") return id;
    return Object.keys(this.h.states).find((k) => {
      if (!k.startsWith(domain + ".") || this.h.states[k].state === "unavailable") return false;
      const base = k.replace(/_\d+$/, "");
      return base === id || base.endsWith("_" + stem);
    });
  }
  async request(data) {
    if (!this.name || this.h.connected === false) throw Error("Check the bedroom kiosk connection");
    const result = await alarmRequest(this.h, this.name, data, this.script);
    if (!result?.ok) throw Error(result?.error || "Alarm request failed");
    return result;
  }
  async refreshAlarms() {
    if (this.loading || !this.connection || this.host.view === "edit") return;
    const gen = this.generation;
    this.loading = true;
    try {
      const { alarms } = await this.request({ action: "list" });
      if (gen !== this.generation) return;
      if (!Array.isArray(alarms)) throw Error("Invalid alarm list");
      this.list = alarms.sort((a, b) => a.time.localeCompare(b.time));
      this.stale = false;
      try {
        localStorage.setItem(this.key, JSON.stringify(alarms));
      } catch {}
    } catch {
      if (gen === this.generation) this.stale = true;
    } finally {
      if (gen === this.generation) {
        this.loading = false;
        this.host.render();
      }
    }
  }
  bedsideAlarm() {
    const state = (domain, suffix) => this.h.states[this.entity(domain, suffix)]?.state;
    const enabled = (this.list || []).filter((a) => a.on);
    const next = enabled
      .map((a) => parseNextRing(a.next_ring))
      .filter((t) => t > Date.now())
      .sort((a, b) => a - b)[0];
    return {
      next,
      unknown: !this.list || (!!enabled.length && !next),
      stale: this.h.connected === false || this.stale,
      ringing: state("binary_sensor", "alarm_ringing") === "on",
      until: Date.parse(state("sensor", "alarm_snoozed_until")),
      snooze: this.entity("button", "snooze_alarm"),
      stop: this.entity("button", "stop_alarm"),
      skip: this.entity("button", "skip_next_alarm"),
    };
  }
  async save(draft, remove) {
    const { original, days, label } = draft;
    const next = { time: draft.hhmm(), days, label: label.trim() };
    if (original && !this.list.includes(original)) throw Error("Alarms changed. Reopen this alarm.");
    if (remove) return this.request({ action: "delete", time: original.time, label: original.label || "" });
    if (!original) return this.request({ ...next, action: "set" });
    if (
      original.time === next.time &&
      daysOf(original).join() === days.join() &&
      (original.label || "") === next.label
    )
      return;
    if (this.list.some((a) => a !== original && a.time === next.time && daysOf(a).join() === days.join()))
      throw Error("That alarm already exists");
    // The kiosk has no edit command. Restore the old alarm when replacement fails.
    const restore = { time: original.time, label: original.label || "", days: daysOf(original) };
    await this.request({ action: "delete", time: original.time, label: restore.label });
    try {
      await this.request({ ...next, action: "set" });
    } catch (e) {
      try {
        await this.request({ ...restore, action: "set" });
        if (!original.on) await this.request({ ...restore, action: "turn_off" });
      } catch {
        throw Error("Check the alarm on the device. Restore failed.");
      }
      throw Error("Save failed. Original alarm restored.");
    }
  }
}
