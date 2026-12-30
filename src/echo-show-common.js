/*
 * echo-show-common
 * Shared pieces of the Echo Show dashboard, used by every card:
 *
 *  - Settings panel (<echo-show-settings>): opened by the gear button on every page.
 *    Tabs for this display (microphone, camera, brightness, volume, screensaver, voice),
 *    weather, timers, media, alerts and about. Device controls come from the Kiosk
 *    Satellite app's Home Assistant entities and only show when they exist.
 *  - Timer overlay (<echo-timer-overlay>): a large countdown on the other pages while a
 *    timer is running.
 *  - This display's timers (EchoShow.timers): Kiosk Satellite's own, from its JavaScript API on
 *    the kiosk and from Home Assistant elsewhere, plus the timers of the other kiosks.
 *  - Per-display preferences that the cards read: kept in this browser, and on a kiosk also in
 *    Home Assistant so they survive a new address or a reflash.
 *
 * Dashboard config (optional, top level of the raw dashboard config):
 *   echo_show:
 *     device: kitchen_echo_show_8      # Kiosk Satellite entity prefix; auto-detected
 *     devices:                          # per-display overrides, matched on the device name
 *       - match: office
 *         device: office_echo_show_8
 *         node: office_echo_show_8      # its ESPHome node (esphome.<node>_vs_*); auto-detected
 *
 * Plain JavaScript. Run node build.js to bundle the cards and Focus styles.
 */
(function () {
  "use strict";

  var VERSION = "3.4.0";
  if (window.EchoShow && window.EchoShow.version) return;  // loaded twice

  function esc(s) {
    return String(s === undefined || s === null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function num(v) { var n = parseFloat(v); return isNaN(n) ? null : n; }

  function navigate(path) {
    window.history.pushState(null, "", path);
    window.dispatchEvent(new Event("location-changed", { bubbles: true, composed: true }));
  }

  // ---------- which display is this? (same rules as the cards) ----------
  function echoDisplayName() {
    if (window.__echoDisplayP) return window.__echoDisplayP;
    var forced = null;
    try {
      var m = /[?&]echo_display=([^&]+)/.exec(window.location.search);
      if (m) window.localStorage.setItem("echo-display", decodeURIComponent(m[1]));
      forced = window.localStorage.getItem("echo-display");
    } catch (e) { /* storage unavailable */ }
    if (forced) window.__echoDisplayP = Promise.resolve(forced);
    else if (window.kioskSatellite && window.kioskSatellite.getDeviceInfo) {
      window.__echoDisplayP = window.kioskSatellite.getDeviceInfo().then(function (d) {
        return d ? String(d.name || d.model || "") : "";
      }, function () { return ""; });
    } else window.__echoDisplayP = Promise.resolve("");
    return window.__echoDisplayP;
  }
  function matchDisplay(devices, name) {
    if (!devices || !name) return null;
    var n = String(name).toLowerCase();
    for (var i = 0; i < devices.length; i++) {
      var mt = devices[i].match;
      if (mt && n.indexOf(String(mt).toLowerCase()) !== -1) return devices[i];
    }
    return null;
  }

  // ---------- per-display preferences ----------
  // Read from this browser (at once, before Home Assistant answers). On a kiosk they are also
  // saved in Home Assistant, see "saved in Home Assistant" below.
  var PREF_KEY = "echo-show-prefs";
  var PREF_DEFAULTS = {
    overlay: "auto",             // timer overlay position: auto (per page)/top-right/top-left/bottom-right/bottom-left/off
    weather_animations: null,    // null = card config
    weather_wind: true,          // wind row in the hourly chart
    media_room: null,            // entity of this display's room; null = card config
    media_follow: null,          // follow whatever is playing; null = card config
    notify_sound: null,          // alert chime on this display; null = dashboard config
    timer_names: null,
    timer_lengths: null,
    timer_buttons: null,
    weather_moon: true,
    theme: "midnight",           // colour theme (THEMES below)
    theme_night: "",             // another theme while the sun is down ("" = same)
    weather_sky: null,           // live sky colours behind the weather; null = theme default
    clock_tab: null,             // Clock page tab last used here (alarms/stopwatch/timers)
    climate_tab: null,           // Climate page tab last used here (now/schedule/comfort/insights)
    volume_hud: "on",            // show volume changes on screen (on/off)
    alert_gain: 70,              // local dashboard Web Audio gain, percent
  };
  var Prefs = {
    all: function () {
      var o = {}, k, s = {};
      try { s = JSON.parse(window.localStorage.getItem(PREF_KEY) || "{}") || {}; } catch (e) { s = {}; }
      for (k in PREF_DEFAULTS) o[k] = s[k] !== undefined ? s[k] : PREF_DEFAULTS[k];
      return o;
    },
    get: function (k) { return this.all()[k]; },
    set: function (k, v) {
      var s = {};
      try { s = JSON.parse(window.localStorage.getItem(PREF_KEY) || "{}") || {}; } catch (e) { s = {}; }
      if (v === null || v === undefined) delete s[k]; else s[k] = v;
      try { window.localStorage.setItem(PREF_KEY, JSON.stringify(s)); } catch (e) { /* ignore */ }
      if (!SYNC_SKIP[k]) syncTouch("prefs", k);
      window.dispatchEvent(new CustomEvent("echo-show-prefs", { detail: { key: k, value: v } }));
    },
  };

  // ---------- preferences saved in Home Assistant ----------
  // A browser keeps localStorage per address, so a kiosk that opens Home Assistant at a new address
  // (or is reflashed) would start over. On a kiosk the choices are therefore also kept in Home
  // Assistant's per-user frontend storage (frontend/set_user_data), one key per display name.
  // When the page opens, Home Assistant's copy wins, except for choices it hasn't received yet.
  var SYNC_SKIP = { clock_tab: 1, climate_tab: 1 };        // the last tab used: changes all the time, not worth saving
  var UNSAVED_KEY = "echo-show-prefs-unsaved";             // {"prefs:theme": 1}: changed here, not in Home Assistant yet
  var WEATHER_KEY = "echo-weather-card:source:";           // echo-weather-card's chosen source
  var SY = { key: null, hass: null, ready: false, t: null, retry: 0 };
  function readObj(key) { try { return JSON.parse(window.localStorage.getItem(key) || "{}") || {}; } catch (e) { return {}; } }
  function writeObj(key, o) { try { window.localStorage.setItem(key, JSON.stringify(o)); } catch (e) { /* ignore */ } }
  function syncLocal() {
    var p = readObj(PREF_KEY), out = { prefs: {}, weather: {} }, k, i;
    for (k in p) if (!SYNC_SKIP[k]) out.prefs[k] = p[k];
    try {
      for (i = 0; i < window.localStorage.length; i++) {
        k = window.localStorage.key(i);
        if (k.indexOf(WEATHER_KEY) === 0) out.weather[k.slice(WEATHER_KEY.length)] = window.localStorage.getItem(k);
      }
    } catch (e) { /* storage unavailable */ }
    return out;
  }
  function syncTouch(part, k) {
    if (!window.kioskSatellite) return;
    var u = readObj(UNSAVED_KEY);
    u[part + ":" + k] = Date.now();
    writeObj(UNSAVED_KEY, u);
    if (SY.ready) syncPush(400);
  }
  function syncPush(wait) {
    if (SY.t) clearTimeout(SY.t);
    SY.t = setTimeout(function () {
      SY.t = null;
      var sent = readObj(UNSAVED_KEY);
      SY.hass.callWS({ type: "frontend/set_user_data", key: SY.key, value: syncLocal() }).then(function () {
        SY.retry = 0;
        var u = readObj(UNSAVED_KEY), k;                   // changed again meanwhile: still unsaved
        for (k in sent) if (u[k] === sent[k]) delete u[k];
        writeObj(UNSAVED_KEY, u);
      }, function () { if (!SY.t) syncPush(syncWait()); });
    }, wait);
  }
  function syncWait() { return Math.min(600000, 15000 * Math.pow(2, SY.retry++)); }
  // Take Home Assistant's copy, keep what it hasn't received, and tell the cards what changed.
  function syncAdopt(remote) {
    var local = syncLocal(), unsaved = readObj(UNSAVED_KEY), raw = readObj(PREF_KEY), changed = [], k;
    var rp = remote.prefs || {}, rw = remote.weather || {}, seen = {};
    for (k in rp) seen[k] = 1;
    for (k in local.prefs) seen[k] = 1;
    for (k in seen) {
      if (SYNC_SKIP[k] || unsaved["prefs:" + k] || JSON.stringify(rp[k]) === JSON.stringify(raw[k])) continue;
      if (rp[k] === undefined) delete raw[k]; else raw[k] = rp[k];
      changed.push(k);
    }
    if (changed.length) writeObj(PREF_KEY, raw);
    for (k in rw) {
      if (unsaved["weather:" + k] || local.weather[k] === String(rw[k])) continue;
      try { window.localStorage.setItem(WEATHER_KEY + k, String(rw[k])); } catch (e) { continue; }
      if (changed.indexOf("weather_source") === -1) changed.push("weather_source");
    }
    changed.forEach(function (c) {
      window.dispatchEvent(new CustomEvent("echo-show-prefs", { detail: { key: c, value: raw[c] } }));
    });
  }
  function syncStart(hass, name) {
    var slug = slugify(name);
    if (!window.kioskSatellite || !slug || SY.key) return;   // a desktop browser keeps its own choices
    SY.key = "echo_show_display_" + slug;
    SY.hass = hass;
    (function load() {
      hass.callWS({ type: "frontend/get_user_data", key: SY.key }).then(function (r) {
        var v = r && r.value, k, any = false, l;
        SY.retry = 0;
        SY.ready = true;
        if (v && typeof v === "object") {
          syncAdopt(v);
          for (k in readObj(UNSAVED_KEY)) any = true;
        } else {
          l = syncLocal();
          for (k in l.prefs) any = true;
          for (k in l.weather) any = true;
        }
        if (any) syncPush(0);
      }, function () { setTimeout(load, syncWait()); });
    })();
  }

  // ---------- themes ----------
  // Every card's colours are CSS variables (--es-*) with the Midnight look as fallback.
  // A theme sets them on <html>; custom properties inherit into the cards' shadow roots.
  function rg(a, b, base) {
    return "radial-gradient(110% 90% at 0% 0%," + a + " 0%,transparent 60%),radial-gradient(90% 80% at 100% 100%," + b + " 0%,transparent 60%)," + base;
  }
  var LEGACY = [
    { id: "midnight", name: "Midnight", sub: "Navy and amber (default)", sky: true },
    { id: "black", name: "Black", sub: "True black, amber accents", sky: false,
      bg: "#000", base: "#000", shade: "0,0,0", pan1: "#181818", pan2: "#0c0c0c", ov: "rgba(10,10,10,1)" },
    { id: "ocean", name: "Ocean", sub: "Deep teal and cyan", sky: true,
      bg: rg("#0f4c6e", "#0a5f66", "#04131f"), base: "#04131f", shade: "4,19,31", pan1: "#12304a", pan2: "#0b1f31", ov: "rgba(6,22,36,1)",
      acc: "#2ec7ff", acc1: "#5fd6ff", acc2: "#0aa2e0", hi: "#5fd6ff", hi2: "#92e4ff", onAcc: "#001521" },
    { id: "forest", name: "Forest", sub: "Pine green and mint", sky: true,
      bg: rg("#1f4d33", "#3a4618", "#07140d"), base: "#07140d", shade: "7,20,13", pan1: "#173326", pan2: "#0e2118", ov: "rgba(9,24,16,1)",
      acc: "#6fdc8c", acc1: "#8ce6a3", acc2: "#3fbf62", hi: "#8ce6a3", hi2: "#b0f0c0", onAcc: "#04200d" },
    { id: "aurora", name: "Aurora", sub: "Violet and teal glow", sky: false,
      bg: rg("#4b1d6b", "#0f5a5a", "#0c0a1e"), base: "#0c0a1e", shade: "12,10,30", pan1: "#2a1a45", pan2: "#1a1030", ov: "rgba(20,12,38,1)",
      acc: "#c77dff", acc1: "#d69bff", acc2: "#a855f7", hi: "#d69bff", hi2: "#e6c2ff", onAcc: "#1d0533" },
    { id: "ember", name: "Ember", sub: "Warm sunset coral", sky: false,
      bg: rg("#7a2e1d", "#5e1a3d", "#1a0b0b"), base: "#1a0b0b", shade: "26,11,11", pan1: "#3a1d1d", pan2: "#241111", ov: "rgba(34,14,14,1)",
      acc: "#ff7a59", acc1: "#ff9a7f", acc2: "#f0552f", hi: "#ff9a7f", hi2: "#ffc0ad", onAcc: "#2a0a00" },
    { id: "graphite", name: "Graphite", sub: "Minimal grey, narrow type", sky: false,
      bg: "linear-gradient(180deg,#2a2c30,#17181b)", base: "#17181b", shade: "20,20,22", pan1: "#2d2f33", pan2: "#202124", ov: "rgba(30,31,34,1)",
      acc: "#e6e6e6", acc1: "#f4f4f4", acc2: "#cccccc", hi: "#ffffff", hi2: "#ffffff", onAcc: "#111111",
      font: "'Roboto Condensed','sans-serif-condensed',Roboto,sans-serif" },
    { id: "nightred", name: "Night red", sub: "Black and dim red, easy on eyes in the dark", sky: false,
      bg: "#000", base: "#000", shade: "0,0,0", pan1: "#1a0606", pan2: "#0d0303", ov: "rgba(14,3,3,1)",
      acc: "#e0352b", acc1: "#ff5a4e", acc2: "#b8221a", hi: "#ff6b5e", hi2: "#ff8f85", onAcc: "#1a0000" },
    { id: "terminal", name: "Terminal", sub: "Retro green phosphor", sky: false,
      bg: "radial-gradient(120% 100% at 50% 40%,#0b2a12 0%,#020a04 70%)", base: "#020a04", shade: "2,10,4", pan1: "#0c2312", pan2: "#061409", ov: "rgba(4,16,7,1)",
      acc: "#39ff6a", acc1: "#6bff90", acc2: "#1fd14b", hi: "#6bff90", hi2: "#a6ffbd", onAcc: "#001a07",
      font: "'Droid Sans Mono','Roboto Mono',monospace" },
  ];
  function palette(id, name, sub, base, panel, glow, accent, text) {
    return {
      id: id,
      name: name,
      sub: sub,
      sky: true,
      bg: rg(glow, panel, base),
      base: base,
      shade: hexRgb(base),
      pan1: panel,
      pan2: base,
      ov: base,
      acc: accent,
      acc1: accent,
      acc2: accent,
      hi: accent,
      hi2: accent,
      onAcc: text,
    };
  }
  var THEMES = [
    palette("midnight", "Midnight", "Navy and amber", "#101d2e", "#1c3448", "#43323b", "#ffda97", "#171f2f"),
    palette("ocean", "Ocean", "Deep teal and mint", "#051f29", "#0b3641", "#17485b", "#82efdf", "#052029"),
    palette("ember", "Ember", "Charcoal and apricot", "#21181d", "#392227", "#64312d", "#ffad82", "#30141a"),
    palette("vapor", "Vapor", "Neon pink and cyan", "#0e0a25", "#211445", "#4d1760", "#ff84de", "#200d30"),
  ];

  function themeById(id) {
    for (var i = 0; i < THEMES.length; i++) if (THEMES[i].id === id) return THEMES[i];
    for (var j = 0; j < LEGACY.length; j++) if (LEGACY[j].id === id) return LEGACY[j];
    return THEMES[0];
  }
  function hexRgb(h) {
    var m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(h || "");
    return m ? parseInt(m[1], 16) + "," + parseInt(m[2], 16) + "," + parseInt(m[3], 16) : null;
  }
  var lastHass = null;
  function findHass() {
    var ha = document.querySelector("home-assistant");
    return (ha && ha.hass) || lastHass;
  }
  function isNight() {
    var h = findHass(), s = h && h.states["sun.sun"];
    return !!s && s.state === "below_horizon";
  }
  var activeTheme = null;
  function applyTheme() {
    var p = Prefs.all(), id = p.theme || "midnight";
    if (p.theme_night && isNight()) id = p.theme_night;
    var t = themeById(id);
    if (activeTheme === t.id) return;
    activeTheme = t.id;
    var vars = {
      "--es-bg": t.bg, "--es-base": t.base, "--es-shade-rgb": t.shade, "--es-pan1": t.pan1, "--es-pan2": t.pan2, "--es-ov": t.ov,
      "--es-acc": t.acc, "--es-acc-rgb": hexRgb(t.acc), "--es-acc1": t.acc1, "--es-acc2": t.acc2, "--es-acc2-rgb": hexRgb(t.acc2),
      "--es-hi": t.hi, "--es-hi2": t.hi2, "--es-on-acc": t.onAcc, "--es-font": t.font,
    };
    var st = document.documentElement.style;
    for (var k in vars) { if (vars[k]) st.setProperty(k, vars[k]); else st.removeProperty(k); }
    window.dispatchEvent(new CustomEvent("echo-show-prefs", { detail: { key: "theme_active", value: t.id } }));
  }
  window.addEventListener("echo-show-prefs", function (ev) {
    var k = ev.detail && ev.detail.key;
    if (k === "theme" || k === "theme_night") applyTheme();
  });
  applyTheme();
  if (window.EchoShowPage?.stateEvents) {
    window.addEventListener("echo-hass", ev => {
      if (!activeTheme || ev.detail.echoChanges.has("sun.sun")) applyTheme();
    });
  } else setInterval(applyTheme, 60000);

  // ---------- dashboard config (top-level echo_show block + the cards in it) ----------
  var dashCache = {};
  function dashboardConfig(hass) {
    var dash = window.location.pathname.split("/")[1] || "lovelace";
    if (!dashCache[dash]) {
      dashCache[dash] = hass.callWS({ type: "lovelace/config", url_path: dash === "lovelace" ? null : dash })
        .then(function (c) { return c || {}; }, function () { delete dashCache[dash]; return {}; });
    }
    return dashCache[dash];
  }
  function cardsOfType(cfg, type) {
    var out = [];
    function walk(o) {
      if (!o || typeof o !== "object") return;
      if (Array.isArray(o)) { o.forEach(walk); return; }
      if (o.type === type) out.push(o);
      ["views", "cards", "sections", "card"].forEach(function (k) { if (o[k]) walk(o[k]); });
    }
    walk(cfg.views || []);
    return out;
  }

  // ---------- Kiosk Satellite device entities ----------
  function slugify(s) {
    return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
  }
  // switch.<slug>_<suffix>; Kiosk Satellite sometimes adds the area again (switch.kitchen_kitchen_echo_show_8_x).
  // When a display was added to Home Assistant again (Kiosk Satellite renamed its ESPHome node, say),
  // the old entities stay behind unavailable and the new ones get "_2": the available one wins.
  // The standalone page replaces its index when names or availability change.
  // Keep the ordinary HA frontend's dynamic lookup when it has no such index.
  const deviceLookups = new WeakMap();
  function devEnt(hass, slug, domain, suffix) {
    if (!slug || !hass?.echoIndex) return resolveEntity(hass, slug, domain, suffix);
    let cache = deviceLookups.get(hass.echoIndex);
    if (!cache) deviceLookups.set(hass.echoIndex, cache = new Map());
    const key = domain + ":" + slug + ":" + suffix;
    if (!cache.has(key)) cache.set(key, resolveEntity(hass, slug, domain, suffix));
    return cache.get(key);
  }
  function resolveEntity(hass, slug, domain, suffix) {
    if (!slug || !hass) return null;
    var direct = domain + "." + slug + "_" + suffix;
    if (hass.states[direct] && hass.states[direct].state !== "unavailable") return direct;
    var tail = "_" + slug + "_" + suffix, pre = domain + ".", first = hass.states[direct] ? direct : null;
    for (var id in hass.states) {
      if (id === direct || id.indexOf(pre) !== 0) continue;
      var core = id.replace(/_\d+$/, "");
      if (core !== direct && !(core.length > tail.length + pre.length && core.slice(-tail.length) === tail)) continue;
      if (hass.states[id].state !== "unavailable") return id;
      if (!first && core === id) first = id;
    }
    return first;
  }
  function hasDevice(hass, slug) {
    for (var id in hass.states) {
      var o = id.slice(id.indexOf(".") + 1);
      if (o.indexOf(slug + "_") === 0 || o.indexOf("_" + slug + "_") !== -1) return true;
    }
    return false;
  }
  // An entity's name to show. friendly_name is going away (Home Assistant plans to drop it), so
  // without it: the device's name plus the entity's own, from the registries.
  function entName(hass, id) {
    var st = hass && hass.states[id], e = hass && hass.entities ? hass.entities[id] : null;
    if (st && st.attributes && st.attributes.friendly_name) return st.attributes.friendly_name;
    var d = devName(hass, id), n = e && e.name ? String(e.name) : "";
    if (d && n && n.toLowerCase().indexOf(d.toLowerCase()) !== 0) return d + " " + n;
    return n || d || String(id || "").split(".").pop().replace(/_/g, " ");
  }
  function devName(hass, id) {
    var e = hass && hass.entities ? hass.entities[id] : null;
    var d = e && e.device_id && hass.devices ? hass.devices[e.device_id] : null;
    return d ? String(d.name_by_user || d.name || "") : "";
  }
  // The display's entity prefix: a matching devices entry, else derived from the Kiosk Satellite
  // name, else the configured default (which would otherwise steer every display to one tablet).
  function resolveDevice(hass, name, esCfg) {
    var prof = esCfg ? matchDisplay(esCfg.devices, name) : null;
    if (prof && prof.device) return prof.device;
    var slug = slugify(name);
    if (slug && hasDevice(hass, slug)) return slug;
    if (name) {
      var ln = String(name).toLowerCase();
      for (var id in hass.states) {
        if (id.indexOf("assist_satellite.") !== 0 || hass.states[id].state === "unavailable") continue;
        if (devName(hass, id).toLowerCase() === ln) return id.split(".")[1].replace(/_assist_satellite(_\d+)?$/, "");
      }
    }
    return (esCfg && esCfg.device) || null;
  }

  // ---------- this display's Kiosk Satellite device (entity prefix), found once per page ----------
  var ownSlug;                          // undefined until asked, then the device slug (or null)
  var ownProf = null;                   // its echo_show.devices entry, if any
  // Synchronous for render code: the first call starts the lookup and the next hass update has the answer.
  function ownDevice(hass) {
    if (!hass) return null;
    if (ownSlug === undefined) {
      ownSlug = null;
      Promise.all([echoDisplayName(), dashboardConfig(hass)]).then(function (r) {
        var es = (r[1] || {}).echo_show;
        ownProf = es ? matchDisplay(es.devices, r[0]) : null;
        ownSlug = resolveDevice(hass, r[0], es) || null;
        syncStart(hass, r[0]);
        if (es && es.node && !(ownProf && ownProf.node)) ownProf = { node: es.node };
        // Cards re-render with their own timers and area once this is known.
        if (ownSlug) window.dispatchEvent(new CustomEvent("echo-show-device", { detail: { device: ownSlug } }));
        tmEmit();
      }, function () { /* stays null */ });
    }
    return ownSlug;
  }
  // The Home Assistant area of an entity (its own, else its device's).
  function areaOf(hass, id) {
    var e = hass && hass.entities ? hass.entities[id] : null;
    if (!e) return null;
    return e.area_id || (e.device_id && hass.devices && hass.devices[e.device_id] ? hass.devices[e.device_id].area_id || null : null);
  }
  // Areas with another Echo Show (or other kiosk with a screen) that is online: { area_id: true }.
  // An Echo Dot has no screen light, and an entry left behind by a reinstall is unavailable.
  function displayAreas(hass) {
    var out = {}, own = null, id, e, d;
    if (!hass || !hass.entities || !hass.devices) return out;
    var screen = ownDevice(hass) ? devEnt(hass, ownSlug, "light", "screen") : null;
    if (screen && hass.entities[screen]) own = hass.entities[screen].device_id;
    for (id in hass.entities) {
      if (!/^light\..+_screen(_\d+)?$/.test(id)) continue;
      e = hass.entities[id];
      d = e.device_id ? hass.devices[e.device_id] : null;
      if (!d || d.manufacturer !== "kiosk_satellite" || e.device_id === own) continue;
      if (!hass.states[id] || hass.states[id].state === "unavailable") continue;
      var a = areaOf(hass, id);
      if (a) out[a] = true;
    }
    return out;
  }
  // This display's area: the first of its Kiosk Satellite entities that has one.
  function ownArea(hass) {
    ownDevice(hass);                    // starts the device lookup
    if (!ownSlug || !hass || !hass.entities) return null;
    for (var id in hass.entities) {
      var o = id.slice(id.indexOf(".") + 1) + "_";
      if (o.indexOf(ownSlug + "_") !== 0 && o.indexOf("_" + ownSlug + "_") === -1) continue;
      var a = areaOf(hass, id);
      if (a) return a;
    }
    return null;
  }

  // ---------- resting behind the screensaver ----------
  // While Kiosk Satellite's screensaver covers the page, the cards' once-a-second repaints stop:
  // everything started with tick() pauses, then runs once and carries on when the page shows again.
  // Not for Dim and Home Assistant Dashboard, which leave a page in view. A touch also ends it, in
  // case the "stopped" event never comes.
  var REST = { on: false, wake: [] };
  var SEE_THROUGH = { dim: 1, dashboard: 1 };
  // One interval per cadence, even when badges, overlays and the clock are
  // counting down together. Snapshot subscribers because a callback can remove itself.
  const clocks = new Map();
  function pulse(group) {
    for (const h of [...group.jobs]) {
      if (!group.jobs.has(h) || REST.on) continue;
      try { h.fn(); } catch (e) { console.error("Dashboard tick", e); }
    }
  }
  function startClock(group) {
    if (!REST.on && !group.timer) group.timer = setInterval(() => pulse(group), group.ms);
  }
  function tick(fn, ms) {
    let group = clocks.get(ms);
    if (!group) clocks.set(ms, group = {ms, jobs:new Set(), timer:null});
    const h = {fn, group};
    group.jobs.add(h);
    startClock(group);
    return h;
  }
  function untick(h) {
    if (!h || !h.group.jobs.delete(h) || h.group.jobs.size) return;
    clearInterval(h.group.timer);
    clocks.delete(h.group.ms);
  }
  function setRest(on) {
    if (on === REST.on) return;
    REST.on = on;
    const wake = on ? [] : REST.wake.splice(0);
    for (const group of [...clocks.values()]) {
      if (on) { clearInterval(group.timer); group.timer = null; }
      else if (group.jobs.size) { startClock(group); pulse(group); }
    }
    wake.forEach(function (fn) { try { fn(); } catch (e) { /* a card's problem */ } });
  }
  function onKioskState(st) {
    var s = st && st.screensaver;
    if (s) setRest(!!s.active && !!s.view && !SEE_THROUGH[s.view]);
  }
  window.addEventListener("kiosksatellite:kiosk-state", function (ev) { onKioskState(ev.detail); });
  window.addEventListener("kiosksatellite:screensaverstop", function () { setRest(false); });
  window.addEventListener("pointerdown", function () { setRest(false); }, true);
  if (window.kioskSatellite && window.kioskSatellite.getKioskState) {
    try { Promise.resolve(window.kioskSatellite.getKioskState()).then(onKioskState, function () {}); } catch (e) { /* older app */ }
  }

  // ---------- this display's timers: Kiosk Satellite's own (native Voice Satellite, 2026.10.14+) ----------
  // One list per page, shared by the Clock card, the countdown overlay and the button badges.
  //  - On the kiosk: window.kioskSatellite.getTimers() / controlTimer() / startTimer() and the
  //    kiosksatellite:timers event (2026.11.38+). It includes timers other kiosks share with this one
  //    (Settings > Timers > Shared timers). Listening only while something subscribes (cached views).
  //    Before 2026.11.38: getVoiceTimers() / controlVoiceTimer(), started with vs_start_timer.
  //  - Anywhere else (a desktop browser, the HA app): esphome.<node>_vs_list_timers, re-read when the
  //    display's timer list in Home Assistant (timer_list, 2026.12+) changes; changes go through the
  //    timer_list actions. Before 2026.12: the VS Timers / VS Next timer sensors and the vs_* actions.
  // The old ways find a timer by its name, so only there a timer started here gets a unique one.
  var TM = { list: [], sig: "", subs: [], hass: null, node: undefined, nodeFor: null, kioskOn: false, sensors: "", busy: false, again: false, poll: null, err: null, dead: {} };
  function tmNew() { var k = window.kioskSatellite; return !!(k && k.getTimers && k.controlTimer && k.startTimer); }
  function tmKiosk() { return tmNew() || !!(window.kioskSatellite && window.kioskSatellite.getVoiceTimers); }
  function tmEvent() { return tmNew() ? "kiosksatellite:timers" : "kiosksatellite:voice-timers"; }
  function tmTokens(s) { return String(s || "").split("_").filter(function (x) { return x; }); }
  // The ESPHome node of this display: its devices entry's node:, else the node of any vs_* action that
  // matches the entity prefix best (same name, else the most shared words), so "ks_samsung_s20" goes with
  // samsung_s20_kiosk. Every node with Voice Satellite actions is a candidate, also ones on an older Kiosk
  // Satellite without the timer actions, so a display never borrows another display's timers.
  function tmNode(hass) {
    var slug = ownDevice(hass);
    if (!slug || !hass || !hass.services) return null;
    if (TM.nodeFor === slug && TM.node) return TM.node;      // a miss is looked up again (actions may load later)
    var es = hass.services.esphome || {}, nodes = {}, k, m;
    for (k in es) { m = /^(.+)_vs_(wake|cancel|show|start_timer|list_timers)$/.exec(k); if (m) nodes[m[1]] = true; }
    // A node Home Assistant couldn't reach (a stale one left behind when the display was added again
    // under a new node name, "kitchen_echo_show_8" next to "ks_kitchen_echo_show_8") is passed over.
    // It is skipped for 10 minutes, and only while another node matches (a display that's merely offline keeps its node).
    var now = Date.now(), live = {};
    for (k in nodes) if (!(TM.dead[k] && now - TM.dead[k] < 600000)) live[k] = true;
    var best = tmPick(slug, live);
    if (!best) best = tmPick(slug, nodes);
    TM.nodeFor = slug;
    TM.node = best && es[best + "_vs_list_timers"] ? best : null;
    TM.nodeSeen = best;   // matched, perhaps without the timer actions (Kiosk Satellite too old)
    return TM.node;
  }
  function tmPick(slug, nodes) {
    var k, best = null, bestScore = 0, tie = false;
    if (ownProf && ownProf.node) best = ownProf.node;
    else if (nodes[slug]) best = slug;
    else {
      var st = tmTokens(slug);
      for (k in nodes) {
        var nt = tmTokens(k), shared = nt.filter(function (t) { return st.indexOf(t) !== -1; }).length;
        var score = shared * 2 - (nt.length - shared);
        // A word with a digit is a model or a number ("5", "s20"): one the display's name lacks rules the node out.
        var clash = nt.some(function (t) { return /\d/.test(t) && st.indexOf(t) === -1; });
        if (clash || shared < 1 || score <= 0) continue;
        if (score > bestScore) { best = k; bestScore = score; tie = false; } else if (score === bestScore) tie = true;
      }
      if (tie) best = null;
    }
    return best;
  }
  function tmItem(t, at) {
    if (t.id !== undefined) {   // getTimers()
      return { id: String(t.id), name: String(t.name || ""), total: Math.round(+t.duration || 0), left: +t.remaining || 0,
        active: !!t.active && !t.finished, finished: !!t.finished, ends: +t.endsAt || 0, at: at, origin: String(t.origin || "") };
    }
    var ends = t.ends_at ? Date.parse(t.ends_at) : 0;
    return { id: String(t.timer_id || ""), name: String(t.name || ""), total: Math.round(+t.total_seconds || 0), left: +t.seconds_left || 0,
      active: !!t.is_active && !t.finished, finished: !!t.finished, ends: isNaN(ends) ? 0 : ends, at: at };
  }
  function tmSet(timers) {
    var at = Date.now(), list = (timers || []).map(function (t) { return tmItem(t, at); });
    var sig = JSON.stringify(list.map(function (t) { return [t.id, t.name, t.total, t.active, t.finished, Math.round(t.ends / 1000), t.active ? 0 : Math.round(t.left)]; }));
    TM.list = list;
    if (sig === TM.sig) return;
    TM.sig = sig;
    tmEmit();
  }
  function tmEmit() { TM.subs.slice().forEach(function (cb) { try { cb(); } catch (e) { /* a card's problem */ } }); }
  function tmOnKiosk(ev) { tmSet(ev && ev.detail ? ev.detail.timers : []); }
  function tmKioskRead() {
    var r;
    try { r = tmNew() ? window.kioskSatellite.getTimers() : window.kioskSatellite.getVoiceTimers(); } catch (e) { return; }
    Promise.resolve(r).then(function (v) { if (v && TM.kioskOn) tmSet(v.timers); }, function () { /* keep the last list */ });
  }
  function tmSensors(hass, slug) {
    return [devEnt(hass, slug, "sensor", "vs_timers"), devEnt(hass, slug, "sensor", "vs_next_timer")];
  }
  // Off the kiosk: read the list again (one request at a time, and once more if asked meanwhile).
  function tmFetch() {
    var hass = TM.hass, node = tmNode(hass);
    if (!node || tmKiosk()) return;
    if (TM.busy) { TM.again = true; return; }
    TM.busy = true;
    hass.callWS({ type: "call_service", domain: "esphome", service: node + "_vs_list_timers", service_data: {}, return_response: true }).then(function (r) {
      TM.err = null;
      tmSet(r && r.response ? r.response.timers : []);
    }, function (e) { TM.err = (e && e.message) || "error"; if (tmDead(node, e) && tmNode(hass) !== node) TM.again = true; }).then(function () {
      TM.busy = false;
      if (TM.again) { TM.again = false; tmFetch(); }
    });
  }
  function tmPoll() {
    // Home Assistant's timer list says when to read again, except that an alert was dismissed; the
    // sensors (before 2026.12) miss more. So the list is also re-read every 15 s while a timer rings
    // (with only the sensors: while there is any) and someone is looking.
    var want = !tmKiosk() && TM.subs.length && (tlOwn(TM.hass) ? TM.list.some(function (t) { return t.finished; }) : TM.list.length);
    if (want && !TM.poll) TM.poll = setInterval(function () { if (!document.hidden) tmFetch(); }, 15000);
    if (!want && TM.poll) { clearInterval(TM.poll); TM.poll = null; }
  }
  // Called with every hass update (by the cards and the overlay).
  function tmHass(hass) {
    if (!hass) return;
    if (hass.echoIndex && TM.hass === hass && tmKiosk()) return;
    TM.hass = hass;
    ownDevice(hass);                    // on every page: also brings this display's saved choices
    tlSync();
    if (tmKiosk()) return;
    var slug = ownDevice(hass);
    if (!slug || !tmNode(hass)) return;
    var ids = tmSensors(hass, slug), sig = ids.map(function (id) { var s = id && hass.states[id]; return s ? s.state + "@" + s.last_updated : ""; }).join("|");
    if (sig !== TM.sensors) { TM.sensors = sig; tmFetch(); }
    tmPoll();
  }
  function tmSubscribe(cb) {
    TM.subs.push(cb);
    if (tmKiosk() && !TM.kioskOn) {
      TM.kioskOn = true;
      window.addEventListener(tmEvent(), tmOnKiosk);
      tmKioskRead();
    } else if (TM.subs.length === 1 && TM.hass) { TM.sensors = ""; tmHass(TM.hass); }   // back on a cached view: re-read
    return function () {
      var i = TM.subs.indexOf(cb);
      if (i !== -1) TM.subs.splice(i, 1);
      if (!TM.subs.length && TM.kioskOn) { TM.kioskOn = false; window.removeEventListener(tmEvent(), tmOnKiosk); }
      tmPoll();
      tlSync();
    };
  }
  function tmLeft(t, now) {
    if (!t) return 0;
    if (t.finished) return 0;
    if (t.active) return Math.max(0, t.ends ? (t.ends - (now || Date.now())) / 1000 : t.left - ((now || Date.now()) - t.at) / 1000);
    return Math.max(0, t.left);
  }
  // 600 -> "10 min", 90 -> "1 min 30 sec"
  function fmtLen(sec) {
    var h = Math.floor(sec / 3600), m = Math.floor(sec / 60) % 60, s = Math.round(sec % 60), out = [];
    if (h) out.push(h + " hr");
    if (m) out.push(m + " min");
    if (s) out.push(s + " sec");
    return out.slice(0, 2).join(" ") || "0 sec";
  }
  function tmLabel(t) {
    var n = String(t.name || "").trim();
    return n ? n.charAt(0).toUpperCase() + n.slice(1) : t.total ? fmtLen(t.total) + " timer" : "Timer";
  }
  // A name no other timer on the kiosk has (case doesn't count): "Pasta", "10 min", "10 min 2".
  function tmUniqueName(base) {
    base = String(base || "").trim().slice(0, 40) || "Timer";
    var taken = {};
    TM.list.forEach(function (t) { if (!t.finished) taken[String(t.name).toLowerCase()] = true; });   // HA drops finished ones
    if (!taken[base.toLowerCase()]) return base;
    for (var i = 2; i < 100; i++) if (!taken[(base + " " + i).toLowerCase()]) return base + " " + i;
    return base + " " + Date.now() % 1000;
  }
  // Another timer that HA can't tell apart from this one (same name, or both unnamed with the same length).
  function tmClash(id) {
    if (tmKiosk() ? tmNew() : tlOwn(TM.hass)) return false;   // changed by id
    var t = TM.list.filter(function (x) { return x.id === id; })[0];
    if (!t) return false;
    var n = t.name.toLowerCase();
    return TM.list.some(function (x) { return x.id !== id && (n ? x.name.toLowerCase() === n : !x.name && x.total === t.total); });
  }
  function hms(sec) { sec = Math.max(0, Math.round(sec)); return { hours: Math.floor(sec / 3600), minutes: Math.floor(sec / 60) % 60, seconds: sec % 60 }; }
  // "Not connected to <node>": Home Assistant still lists that node's actions but can't reach it.
  // Forget it, so the next lookup finds the display's live node. True when it was that.
  function tmDead(node, e) {
    if (!node || !/not connected/i.test(String((e && e.message) || e || ""))) return false;
    TM.dead[node] = Date.now();
    TM.node = null;
    TM.nodeFor = null;
    return true;
  }
  function tmCall(service, data, tried) {
    var hass = TM.hass, node = tmNode(hass);
    if (!node) return Promise.reject(new Error("This display has no Kiosk Satellite timer actions in Home Assistant."));
    return hass.callWS({ type: "call_service", domain: "esphome", service: node + "_" + service, service_data: data || {} }).then(function (r) {
      setTimeout(tmFetch, 300);
      return r;
    }, function (e) {
      if (tmDead(node, e) && (tried || 0) < 3 && tmNode(hass) && TM.node !== node) return tmCall(service, data, (tried || 0) + 1);
      throw e;
    });
  }
  var TM_SERVICE = { pause: "vs_pause_timer", resume: "vs_resume_timer", cancel: "vs_cancel_timer", add: "vs_add_time", remove: "vs_remove_time" };
  // action: pause / resume / cancel / add / remove (add and remove take seconds). Rejects when it fails.
  function tmControl(id, action, secs) {
    if (tmNew()) {
      if (action === "add" || action === "remove") {   // Kiosk Satellite sets the time left
        var t = TM.list.filter(function (x) { return x.id === id; })[0];
        if (!t) return Promise.reject(new Error("The timer is gone."));
        return tmAsk("controlTimer", [id, "set", hms(Math.max(1, tmLeft(t) + (action === "add" ? secs : -secs)))]);
      }
      return tmAsk("controlTimer", [id, action]);
    }
    if (tmKiosk() && window.kioskSatellite.controlVoiceTimer) {
      var r;
      try { r = window.kioskSatellite.controlVoiceTimer(id, action, secs ? hms(secs) : undefined); } catch (e) { return Promise.reject(e); }
      return Promise.resolve(r).then(function (ok) {
        if (ok === false) throw new Error("Kiosk Satellite couldn't change the timer.");
        tmKioskRead();
        return true;
      });
    }
    var own = tlOwn(TM.hass);
    if (own) return tlControl(own, id, action, secs).then(function (r) { setTimeout(tmFetch, 300); return r; });
    var data = { timer_id: id };
    if (action === "add" || action === "remove") { var d = hms(secs); data.hours = d.hours; data.minutes = d.minutes; data.seconds = d.seconds; }
    return tmCall(TM_SERVICE[action], data);
  }
  // A Kiosk Satellite call that resolves to false when it fails.
  function tmAsk(fn, args) {
    var r;
    try { r = window.kioskSatellite[fn].apply(window.kioskSatellite, args); } catch (e) { return Promise.reject(e); }
    return Promise.resolve(r).then(function (ok) {
      if (ok === false) throw new Error("Kiosk Satellite couldn't do that.");
      return true;
    });
  }
  // name may be empty.
  function tmStart(name, secs) {
    var d = hms(secs), own;
    name = String(name || "").trim().slice(0, 40);
    if (tmNew()) {
      if (name) d.name = name;
      return tmAsk("startTimer", [d]);
    }
    if (!tmKiosk() && (own = tlOwn(TM.hass))) {
      var data = { duration: d };
      if (name) data.name = name;
      return tlCall(own, "create_timer", data).then(function (r) { setTimeout(tmFetch, 300); return r; });
    }
    return tmCall("vs_start_timer", { name: tmUniqueName(name || fmtLen(secs)), hours: d.hours, minutes: d.minutes, seconds: d.seconds }).then(function (r) {
      if (tmKiosk()) tmKioskRead();
      return r;
    });
  }
  // Silences ringing timers (just the one with this id, where Kiosk Satellite can). vs_cancel also ends a voice turn, so while the assistant is listening or
  // answering on this display it waits (up to 20 s) for it to finish.
  function tmStop(id) {
    if (tmNew()) {
      var ids = id ? [id] : TM.list.filter(function (t) { return t.finished; }).map(function (t) { return t.id; });
      // Dismissing one can end the others too, which then answer "unknown timer".
      return Promise.all(ids.map(function (x, i) { var p = tmAsk("controlTimer", [x, "dismiss"]); return i ? p.catch(function () {}) : p; }));
    }
    var hass = TM.hass, slug = ownDevice(hass), vs = slug ? devEnt(hass, slug, "sensor", "voice_satellite") : null;
    var t0 = Date.now();
    return new Promise(function (res) {
      (function go() {
        var s = vs && TM.hass.states[vs] ? TM.hass.states[vs].state : "idle";
        if (/listening|processing|responding/.test(s) && Date.now() - t0 < 20000) { setTimeout(go, 500); return; }
        res(tmCall("vs_cancel", {}));
      })();
    });
  }
  // Is this display set up for Kiosk Satellite timers? "ok", "old" (Kiosk Satellite without the timer
  // actions), "none" (no Voice Satellite actions found) or "unknown" (display not found yet).
  function tmStatus(hass) {
    if (tmNew() || (tmKiosk() && tmNode(hass))) return "ok";
    var slug = ownDevice(hass);
    if (!slug) return tmKiosk() ? "ok" : "unknown";
    if (tmNode(hass)) return "ok";
    return TM.nodeSeen ? "old" : "none";
  }

  // ---------- every kiosk's timers (Home Assistant 2026.12's timer_list entities) ----------
  // Each Kiosk Satellite has one. timer_list/item/subscribe sends its timers, then every change.
  // Subscribed only while something needs them: the Clock page (all kiosks), and off the kiosk
  // this display's own list as the sign to re-read it.
  var TL = { ents: {}, subs: [], ids: [], idsAt: 0, own: null, ownFor: null, t: null };
  var DONE_FOR = 60000;                 // another kiosk's finished timer shows this long (its alert isn't in Home Assistant)
  function tlUp(hass, id) { var s = hass && hass.states[id]; return !!s && s.state !== "unavailable"; }
  // This display's timer list, or null (not found, unavailable, Home Assistant before 2026.12).
  function tlOwn(hass) {
    var slug = ownDevice(hass);
    if (!slug) return null;
    if (TL.ownFor === slug && TL.own && tlUp(hass, TL.own)) return TL.own;
    var ids = tlIds(hass), up = ids.some(function (id) { return tlUp(hass, id); });
    TL.ownFor = slug;
    TL.own = up ? devEnt(hass, slug, "timer_list", "timers") : null;
    if (TL.own && !tlUp(hass, TL.own)) TL.own = null;
    return TL.own;
  }
  function tlIds(hass) {                // looked up every 5 s at most: this runs on every hass update
    if (!hass) return [];
    if (hass.echoIndex) return hass.echoIndex.timers;
    if (Date.now() - TL.idsAt > 5000) {
      TL.idsAt = Date.now();
      TL.ids = Object.keys(hass.states).filter(function (id) { return id.indexOf("timer_list.") === 0; });
    }
    return TL.ids;
  }
  function tlSync() {
    var hass = TM.hass, want = {}, id, own;
    if (!hass) return;
    if (TL.subs.length) tlIds(hass).forEach(function (x) { want[x] = true; });
    if (!tmKiosk() && TM.subs.length && (own = tlOwn(hass))) want[own] = true;
    for (id in TL.ents) if (!want[id] || !tlUp(hass, id)) tlDrop(id);   // reloaded ones come back as unavailable first
    for (id in want) if (!TL.ents[id] && tlUp(hass, id)) tlOpen(hass, id);
  }
  function tlOpen(hass, id) {
    var ent = TL.ents[id] = { timers: {}, off: null, gone: false };
    hass.connection.subscribeMessage(function (m) {
      if (ent.gone) return;
      var at = Date.now();
      if (m.type === "timers") { ent.timers = {}; (m.timers || []).forEach(function (t) { ent.timers[t.timer_id] = tlItem(t, id, at); }); }
      else if (m.type === "change" && m.timer) {
        if (m.event_type === "removed") delete ent.timers[m.timer.timer_id];
        else ent.timers[m.timer.timer_id] = tlItem(m.timer, id, at);
      }
      if (id === TL.own && !tmKiosk()) setTimeout(tmFetch, 400);        // the kiosk hears of it at the same time
      tlEmit();
    }, { type: "timer_list/item/subscribe", entity_id: id }).then(function (off) {
      if (ent.gone) tlOff(off); else ent.off = off;
    }, function () { setTimeout(function () { if (TL.ents[id] === ent) { delete TL.ents[id]; tlSync(); } }, 30000); });
  }
  function tlOff(off) { try { var r = off(); if (r && r.catch) r.catch(function () {}); } catch (e) { /* connection gone */ } }
  function tlDrop(id) {
    var ent = TL.ents[id];
    delete TL.ents[id];
    ent.gone = true;
    if (ent.off) tlOff(ent.off);
    tlEmit();
  }
  function tlItem(t, entity, at) {
    var ends = Date.parse(t.finishes_at || ""), over = Date.parse(t.ended_at || "");
    return { id: String(t.timer_id), name: String(t.name || ""), total: Math.round(+t.total_duration || 0), left: +t.remaining || 0,
      active: t.status === "active", finished: t.status === "finished", cancelled: t.status === "cancelled",
      ends: isNaN(ends) ? 0 : ends, over: isNaN(over) ? 0 : over, at: at, entity: entity };
  }
  function tlEmit() { TL.subs.slice().forEach(function (cb) { try { cb(); } catch (e) { /* a card's problem */ } }); }
  // The other kiosks' timers, soonest first, each with the `room` to show. A timer already on this
  // display (its own, or shared with it) isn't repeated.
  function tlOthers() {
    var hass = TM.hass, own = tlOwn(hass), out = [], here = {}, next = 0, now = Date.now(), id, k;
    if (!hass) return out;
    TM.list.forEach(function (t) { here[t.id.split("/").pop()] = true; });
    for (id in TL.ents) {
      if (id === own) continue;
      for (k in TL.ents[id].timers) {
        var t = TL.ents[id].timers[k];
        if (t.cancelled || here[t.id]) continue;
        if (t.finished) {
          if (now - t.over >= DONE_FOR) continue;
          next = Math.max(next, t.over + DONE_FOR - now);
        }
        t.room = tlRoom(hass, id, own);
        out.push(t);
      }
    }
    if (TL.t) { clearTimeout(TL.t); TL.t = null; }
    if (next && TL.subs.length) TL.t = setTimeout(tlEmit, Math.min(next, DONE_FOR) + 50);
    var rank = function (t) { return t.finished ? 0 : t.active ? 1 : 2; };
    return out.sort(function (a, b) { return rank(a) - rank(b) || tmLeft(a, now) - tmLeft(b, now); });
  }
  // The kiosk's area ("Kitchen"), or its device's name when another kiosk is in the same area.
  function tlRoom(hass, id, own) {
    var area = areaOf(hass, id), a = area && hass.areas ? hass.areas[area] : null;
    var alone = tlIds(hass).every(function (x) { return x === id || !tlUp(hass, x) || areaOf(hass, x) !== area; });
    if (a && a.name && alone && !(own && areaOf(hass, own) === area)) return a.name;
    return devName(hass, id) || entName(hass, id).replace(/ timers$/i, "");
  }
  function tlCall(entity, service, data) {
    return TM.hass.callWS({ type: "call_service", domain: "timer_list", service: service, service_data: data, target: { entity_id: entity } });
  }
  var TL_SERVICE = { pause: "pause_timer", resume: "unpause_timer", cancel: "cancel_timer", add: "add_time", remove: "subtract_time" };
  function tlControl(entity, id, action, secs) {
    var data = { timer_id: id };
    if (action === "add" || action === "remove") data.duration = hms(secs);
    return tlCall(entity, TL_SERVICE[action], data);
  }

  var Timers = {
    // The other kiosks' timers: { id, name, room, active, finished, entity, ... }, for label() and left().
    others: tlOthers,
    subscribeOthers: function (cb) {
      TL.subs.push(cb);
      TL.idsAt = 0;
      tlSync();
      return function () { var i = TL.subs.indexOf(cb); if (i !== -1) TL.subs.splice(i, 1); tlSync(); };
    },
    controlOther: function (t, action) { return tlControl(t.entity, t.id, action); },
    hass: tmHass,
    subscribe: tmSubscribe,
    list: function () { return TM.list.slice(); },
    left: tmLeft,
    label: tmLabel,
    fmtLen: fmtLen,
    control: tmControl,
    start: tmStart,
    stop: tmStop,
    clash: tmClash,
    uniqueName: tmUniqueName,
    node: function (hass) { return tmNode(hass || TM.hass); },
    status: function (hass) { return tmStatus(hass || TM.hass); },
    refresh: function () { if (tmKiosk()) tmKioskRead(); else tmFetch(); },
  };

  // ---------- timer badges on the navigation buttons (weather, media, climate pages) ----------
  // A button with `timers: true` shows the soonest countdown, or "Done" while one rings.
  // open_on_done / open_on_start: jump to the button's page when a timer finishes or a new one
  // starts (by voice, say). Only changes seen while the page shows count: the first update after
  // the page opens just takes a snapshot (a timer started on another page isn't "new").
  function fmtCountdown(sec) {
    sec = Math.max(0, Math.ceil(sec));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return (h > 0 ? h + ":" + (m < 10 ? "0" : "") + m : String(m)) + ":" + (s < 10 ? "0" : "") + s;
  }
  function badgeButtons(card) {
    var b = (card._config && card._config.buttons) || [], out = [];
    for (var i = 0; i < b.length; i++) if (b[i].timers) out.push(i);
    return out;
  }
  function badgePaint(card) {
    if (!card.shadowRoot) return;
    // The soonest running timer, else the shortest paused one.
    var list = TM.list, done = list.some(function (t) { return t.finished; }), now = Date.now();
    var run = list.filter(function (t) { return t.active; }), paused = list.filter(function (t) { return !t.active && !t.finished; });
    var pick = run.length ? run : paused;
    var soon = pick.length ? Math.min.apply(null, pick.map(function (t) { return tmLeft(t, now); })) : null;
    var txt = done ? "Done" : soon !== null ? fmtCountdown(soon) : "";
    badgeButtons(card).forEach(function (i) {
      var el = card.shadowRoot.querySelector('.bdg[data-i="' + i + '"]');
      if (!el) return;
      if (el.textContent !== txt) el.textContent = txt;
      if (done !== el.classList.contains("done")) el.classList.toggle("done");
    });
  }
  // A button with `climate: climate.x` gets a dot while that thermostat runs: orange heating, blue cooling,
  // none when idle, at the icon's top-right corner. Painted into the card's own button, so no card needs extra CSS.
  var RUN_COLORS = { heating: "#ff7a3d", cooling: "#4aa8ff" };
  // ---------- how long the page took to show its first card (Settings › About) ----------
  var loadedMs = null;
  function markLoaded(card) {
    if (loadedMs !== null || !card.isConnected || !card._hass || !window.performance) return;
    loadedMs = -1;
    requestAnimationFrame(function () { requestAnimationFrame(function () { loadedMs = Math.round(performance.now()); }); });
  }

  function runDots(card) {
    markLoaded(card);
    var b = (card._config && card._config.buttons) || [], st = card._hass && card._hass.states;
    if (!card.shadowRoot || !st) return;
    for (var i = 0; i < b.length; i++) {
      var entity = b[i].climate;
      // A stock thermostat shortcut can omit the binding on a single-thermostat dashboard.
      if (!entity && b[i].icon === "mdi:thermostat" && st["climate.thermostat"]) entity = "climate.thermostat";
      if (!entity) continue;
      var btn = card.shadowRoot.querySelector('.btn[data-i="' + i + '"]');
      if (!btn) continue;
      var c = st[entity], col = c && c.state !== "unavailable" && c.state !== "unknown" && RUN_COLORS[c.attributes.hvac_action];
      var dot = btn.querySelector(".esrun");
      if (!dot) {
        dot = document.createElement("span");
        dot.className = "esrun";
        dot.style.cssText = "position:absolute;top:calc(50% - 3.1vh);left:calc(50% + 1.9vh);width:1.4vh;height:1.4vh;border-radius:50%;pointer-events:none;display:none;";
        btn.style.position = "relative";
        btn.appendChild(dot);
      }
      const action = col ? c.attributes.hvac_action : "";
      if (dot.dataset.action === action) continue;
      dot.dataset.action = action;
      dot.style.display = col ? "block" : "none";
      if (col) {
        dot.style.background = col;
        dot.style.boxShadow = "0 0 0 2px #101d2e, 0 0 1vh " + col;
        dot.title = c.attributes.hvac_action === "heating" ? "Heating" : "Cooling";
      }
    }
  }
  function badgeUpdate(card) {
    runDots(card);
    if (!card._config || !badgeButtons(card).length) return;
    if (card._hass) tmHass(card._hass);
    if (card.isConnected && !card._tmUnsub) card._tmUnsub = tmSubscribe(function () { badgeUpdate(card); });
    if (card.isConnected && card._tmSeen && card._badgeSig === TM.sig) return;
    card._badgeSig = TM.sig;
    var ids = TM.list.filter(function (t) { return !t.finished; }).map(function (t) { return t.id; });
    var done = TM.list.some(function (t) { return t.finished; });
    var armed = !!card._tmSeen && card.isConnected;
    if (!card.isConnected) card._tmSeen = null;
    else {
      if (armed) {
        var started = ids.some(function (id) { return card._tmSeen.run.indexOf(id) === -1; });
        var bt = (card._config.buttons || [])[badgeButtons(card)[0]];
        if (bt && bt.navigation_path && ((done && !card._tmSeen.done && bt.open_on_done) || (started && bt.open_on_start))) card._buttonTap(bt);
      }
      card._tmSeen = { run: ids, done: done };
    }
    badgePaint(card);
    var live = TM.list.some(function (t) { return t.active; });
    if (live && !card._badgeTick) card._badgeTick = tick(function () { badgePaint(card); }, 1000);
    if (!live && card._badgeTick) { untick(card._badgeTick); card._badgeTick = null; }
  }
  // From the card's disconnectedCallback.
  function badgeDetach(card) {
    if (card._tmUnsub) { card._tmUnsub(); card._tmUnsub = null; }
    if (card._badgeTick) { untick(card._badgeTick); card._badgeTick = null; }
    card._tmSeen = null;
  }

  // ---------- settings panel ----------
  var TABS = [
    { id: "sound", icon: "mdi:volume-high", label: "Sound" },
    { id: "general", icon: "mdi:tablet", label: "Voice & privacy" },
    { id: "display", icon: "mdi:brightness-6", label: "Display" },
    { id: "look", icon: "mdi:palette-outline", label: "Appearance" },
    { id: "weather", icon: "mdi:weather-partly-cloudy", label: "Weather" },
    { id: "timers", icon: "mdi:timer-sand", label: "Timers" },
    { id: "alarms", icon: "mdi:alarm", label: "Alarms" },
    { id: "media", icon: "mdi:speaker-multiple", label: "Media" },
    { id: "alerts", icon: "mdi:alert-outline", label: "Alerts" },
    { id: "about", icon: "mdi:information-outline", label: "About" },
  ];

  var SET_STYLE = [
    ":host{position:relative;display:block;height:100vh;width:100%;overflow:hidden;font-family:var(--es-font,var(--ha-font-family-body,Roboto,'Helvetica Neue',Arial,sans-serif));color:#fff;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;}",
    "ha-icon{display:inline-flex;}",
    ".panel{position:relative;display:flex;width:94vw;height:90vh;box-sizing:border-box;background:linear-gradient(180deg,var(--es-pan1,#1c2540),var(--es-pan2,#121829));border:1px solid rgba(255,255,255,.1);border-radius:3.4vh;box-shadow:0 20px 60px rgba(0,0,0,.6);overflow:hidden;}",
    /* left rail */
    ".rail{flex:0 0 25vw;box-sizing:border-box;padding:3vh 1.6vh 2vh;background:rgba(0,0,0,.18);border-right:1px solid rgba(255,255,255,.06);display:flex;flex-direction:column;overflow-y:auto;}",
    ".rail h1{margin:0 1.4vh 2.2vh;font-size:4.4vh;font-weight:400;}",
    ".tab{display:flex;align-items:center;height:8.2vh;padding:0 1.8vh;border-radius:2vh;font-size:3vh;cursor:pointer;color:rgba(255,255,255,.75);flex:0 0 auto;}",
    ".tab + .tab{margin-top:.6vh;}",
    ".tab ha-icon{--mdc-icon-size:3.8vh;width:3.8vh;height:3.8vh;margin-right:1.6vh;opacity:.8;}",
    ".tab.sel{background:rgba(var(--es-acc-rgb,255,159,10),.18);color:var(--es-hi2,#ffc266);}",
    ".tab.sel ha-icon{opacity:1;}",
    /* right side */
    ".side{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;}",
    ".hd{display:flex;align-items:center;padding:3vh 3.2vh 1.6vh;flex:0 0 auto;}",
    ".hd h2{margin:0;font-size:4.2vh;font-weight:400;flex:1 1 auto;}",
    ".done{font-size:3.2vh;padding:1.4vh 3.6vh;border-radius:3.5vh;background:linear-gradient(180deg,var(--es-acc1,#ffab2e),var(--es-acc2,#ff8a00));color:var(--es-on-acc,#1a1000);font-weight:500;cursor:pointer;}",
    ".body{flex:1 1 auto;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:0 3.2vh 3vh;touch-action:pan-y;}",
    /* Kiosk Satellite's Disable scrolling (2026.11.1+) adds *{touch-action:pinch-zoom !important} to every shadow root: keep our lists scrollable. */
    ".rail,.rail *,.body,.body *{touch-action:pan-y !important;}",
    ".body .track,.body .track *{touch-action:none !important;}",
    ".body::-webkit-scrollbar{width:.6vh;}",
    ".body::-webkit-scrollbar-thumb{background:rgba(255,255,255,.2);border-radius:.3vh;}",
    ".sec{font-size:2.4vh;letter-spacing:.12em;text-transform:uppercase;opacity:.55;margin:2.6vh 0 1.3vh;}",
    ".sec:first-child{margin-top:.4vh;}",
    ".note{font-size:2.5vh;opacity:.6;line-height:1.4;margin:1vh 0;}",
    /* toggle tiles */
    ".tiles{display:grid;grid-template-columns:repeat(4,1fr);grid-gap:1.6vh;}",
    ".tiles.c3{grid-template-columns:repeat(3,1fr);}",
    ".tl{position:relative;height:15vh;border-radius:2.4vh;padding:1.8vh 2vh;box-sizing:border-box;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);cursor:pointer;display:flex;flex-direction:column;justify-content:space-between;}",
    ".tl ha-icon{--mdc-icon-size:4.6vh;width:4.6vh;height:4.6vh;opacity:.75;}",
    ".tl .n{font-size:2.9vh;line-height:1.15;}",
    ".tl .s{font-size:2.2vh;opacity:.55;margin-top:.3vh;}",
    ".tl.on{background:rgba(var(--es-acc-rgb,255,159,10),.18);border-color:rgba(var(--es-acc-rgb,255,159,10),.55);}",
    ".tl.on ha-icon{color:var(--es-hi,#ffb340);opacity:1;}",
    ".tl.on .s{color:var(--es-hi2,#ffc266);opacity:.9;}",
    ".tl.alert{background:rgba(255,80,70,.14);border-color:rgba(255,90,80,.5);}",
    ".tl.alert ha-icon,.tl.alert .s{color:#ff8a80;opacity:1;}",
    ".tl.na{opacity:.35;pointer-events:none;}",
    /* sliders */
    ".sl{display:flex;align-items:center;margin-bottom:1.6vh;}",
    ".sl ha-icon{--mdc-icon-size:4.2vh;width:4.2vh;height:4.2vh;opacity:.7;flex:0 0 auto;margin-right:2vh;}",
    ".sl .lb{flex:0 0 22vh;font-size:2.9vh;}",
    ".track{position:relative;flex:1 1 auto;height:7.6vh;border-radius:3.8vh;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.08);overflow:hidden;touch-action:none;cursor:ew-resize;}",
    ".fill{position:absolute;left:0;top:0;bottom:0;width:100%;background:linear-gradient(90deg,rgba(var(--es-acc2-rgb,255,138,0),.85),var(--es-hi,#ffb340));transform-origin:left;}",
    ".track .v{position:absolute;right:2.2vh;top:0;bottom:0;display:flex;align-items:center;font-size:2.6vh;font-variant-numeric:tabular-nums;text-shadow:0 0 .6vh rgba(0,0,0,.6);}",
    /* chips */
    ".chips{display:flex;flex-wrap:wrap;gap:1.2vh;}",
    ".chip{height:6.6vh;padding:0 2.6vh;border-radius:3.3vh;display:flex;align-items:center;font-size:2.7vh;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1);cursor:pointer;white-space:nowrap;}",
    ".chip.sel{background:rgba(var(--es-acc-rgb,255,159,10),.2);border-color:rgba(var(--es-acc-rgb,255,159,10),.6);color:var(--es-hi2,#ffc266);}",
    /* list rows */
    ".row{display:flex;align-items:center;min-height:8.4vh;padding:0 2vh;border-radius:2vh;background:rgba(255,255,255,.045);cursor:pointer;}",
    ".row + .row{margin-top:1vh;}",
    ".row .t{flex:1 1 auto;min-width:0;font-size:2.9vh;}",
    ".row .t small{display:block;font-size:2.2vh;opacity:.55;margin-top:.3vh;}",
    ".row .r{font-size:2.6vh;opacity:.75;margin-left:2vh;white-space:nowrap;}",
    ".row.sel{background:rgba(var(--es-acc-rgb,255,159,10),.16);}",
    ".row.sel .r{color:var(--es-hi,#ffb340);opacity:1;}",
    ".row.static{cursor:default;}",
    /* switch (on/off pill) */
    ".sw{flex:0 0 auto;width:9vh;height:5vh;border-radius:2.5vh;background:rgba(255,255,255,.18);position:relative;margin-left:2vh;transition:background .2s;}",
    ".sw::after{content:'';position:absolute;left:.5vh;top:.5vh;width:4vh;height:4vh;border-radius:50%;background:#fff;transition:transform .2s;}",
    ".sw.on{background:var(--es-acc,#ff9f0a);}",
    ".sw.on::after{transform:translateX(4vh);}",
    /* buttons */
    ".btns{display:flex;flex-wrap:wrap;gap:1.4vh;}",
    ".bt{height:8vh;padding:0 3.2vh;border-radius:4vh;display:flex;align-items:center;font-size:2.9vh;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.1);cursor:pointer;}",
    ".bt ha-icon{--mdc-icon-size:3.6vh;width:3.6vh;height:3.6vh;margin-right:1.2vh;}",
    ".bt.go{background:linear-gradient(180deg,#3ad16a,#27a84f);border-color:transparent;}",
    ".tl:active,.chip:active,.row:active,.bt:active,.done:active,.tab:active{transform:scale(.97);}",
    /* alarm tones (Kiosk Satellite) */
    ".tgrid{display:grid;grid-template-columns:repeat(3,1fr);grid-gap:1.2vh;}",
    ".tn{height:8.4vh;border-radius:2vh;padding:0 2vh;display:flex;align-items:center;font-size:2.7vh;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);cursor:pointer;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;}",
    ".tn ha-icon{--mdc-icon-size:3.2vh;width:3.2vh;height:3.2vh;margin-right:1.2vh;opacity:.6;flex:0 0 auto;}",
    ".tn.sel{background:rgba(var(--es-acc-rgb,255,159,10),.2);border-color:rgba(var(--es-acc-rgb,255,159,10),.6);color:var(--es-hi2,#ffc266);}",
    ".tn.sel ha-icon{opacity:1;color:var(--es-hi,#ffb340);}",
    ".tn:active{transform:scale(.97);}",
    ".pin{width:100%;box-sizing:border-box;height:8vh;border-radius:2vh;border:1px solid rgba(255,255,255,.14);background:rgba(0,0,0,.2);color:#fff;font:inherit;font-size:2.9vh;padding:0 2.2vh;outline:none;-webkit-user-select:text;user-select:text;}",
    ".pin:focus{border-color:rgba(var(--es-acc-rgb,255,159,10),.7);}",
    ".note.warn{color:#ff9d94;opacity:1;}",
    ".bt.busy{opacity:.5;pointer-events:none;}",
    ".slrow{display:flex;align-items:center;gap:1.6vh;}",
    ".slrow .sl{flex:1 1 auto;margin-bottom:0;}",
    /* info grid */
    ".info{display:grid;grid-template-columns:1fr 1fr;grid-gap:1vh 2.4vh;}",
    ".kv{display:flex;justify-content:space-between;font-size:2.6vh;padding:1.2vh 0;border-bottom:1px solid rgba(255,255,255,.06);}",
    ".kv span:first-child{opacity:.55;}",
    ".kv span:last-child{text-align:right;margin-left:2vh;word-break:break-all;}",
    ".upd{color:var(--es-hi2,#ffc266);}",
    /* cleaning mode */
    /* theme picker */
    ".themes{display:grid;grid-template-columns:repeat(3,1fr);grid-gap:1.6vh;}",
    ".th{position:relative;height:17vh;border-radius:2.4vh;overflow:hidden;cursor:pointer;border:.3vh solid rgba(255,255,255,.1);box-sizing:border-box;color:#fff;}",
    ".th.sel{border-color:#fff;}",
    ".th .pv{position:absolute;left:0;top:0;right:0;bottom:0;}",
    ".th .pill{position:absolute;right:1.8vh;top:1.8vh;width:7vh;height:3.4vh;border-radius:1.7vh;}",
    ".th .bar{position:absolute;left:1.8vh;top:2.4vh;width:9vh;height:1vh;border-radius:.5vh;opacity:.9;}",
    ".th .bar2{top:4.4vh;width:6vh;opacity:.35;background:#fff;}",
    ".th .nm{position:absolute;left:1.8vh;bottom:1.4vh;right:1.8vh;font-size:2.9vh;line-height:1.1;}",
    ".th .nm small{display:block;font-size:2vh;opacity:.65;margin-top:.3vh;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
    ".th .ck{position:absolute;right:1.8vh;bottom:1.6vh;font-size:3vh;}",
    ".th:active{transform:scale(.97);}",
    ".clean{position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483600;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;}",
    ".clean ha-icon{--mdc-icon-size:12vh;width:12vh;height:12vh;opacity:.6;}",
    ".clean .big{font-size:12vh;font-weight:300;margin-top:2vh;font-variant-numeric:tabular-nums;}",
    ".clean .sm{font-size:3vh;opacity:.6;margin-top:1vh;}",
  ].join("");

  function EchoShowSettings() {
    var self = Reflect.construct(HTMLElement, [], EchoShowSettings);
    self._hass = null;
    self._generation = 0;
    self._tab = "quick";
    self._drag = null;
    self._local = {};      // entity -> value shown while waiting for HA after a change
    return self;
  }
  EchoShowSettings.prototype = Object.create(HTMLElement.prototype);
  EchoShowSettings.prototype.constructor = EchoShowSettings;
  Object.setPrototypeOf(EchoShowSettings, HTMLElement);

  Object.defineProperty(EchoShowSettings.prototype, "hass", {
    set: function (h) {
      this._hass = h;
      this._updateView();
    },
    get: function () { return this._hass; },
  });

  EchoShowSettings.prototype._st = function (id) {
    const state = id && this._hass ? this._hass.states[id] : null;
    if (id && this._collect) this._collect.set(id, state);
    return state;
  };
  EchoShowSettings.prototype._dev = function (domain, suffix) { return devEnt(this._hass, this._device, domain, suffix); };

  EchoShowSettings.prototype.setConfig = function (config) {
    this._config = config;
    this._build();
    const buttons = config.buttons || [];
    const nav = this.shadowRoot.querySelector(".hd .btns");
    this.shadowRoot.querySelector("echo-timer-overlay").path = buttons.find(b => b.timers)?.navigation_path || null;
    nav.innerHTML = buttons.map((b,i) =>
      '<div class="btn' + (b.active ? " active" : "") + '" role="button" data-i="' + i + '">' +
      '<ha-icon icon="' + esc(b.icon || "mdi:help") + '"></ha-icon>' +
      (b.timers ? '<span class="bdg" data-i="' + i + '"></span>' : "") + '</div>').join("");
    EchoFocus.navigation(this.shadowRoot, buttons);
    nav.onclick = ev => {
      const btn = ev.target.closest(".btn");
      if (btn) this._buttonTap(buttons[Number(btn.dataset.i)]);
    };
    this._updateView();
  };

  EchoShowSettings.prototype._buttonTap = function (b) {
    if (b.active || b.action === "settings") {
      this._tab = "quick";
      this._paintTabs();
      this._refresh(true);
    } else if (b.navigation_path) {
      navigateView(b.navigation_path);
    } else if (b.url) window.open(b.url, "_self");
  };

  EchoShowSettings.prototype.connectedCallback = function () {
    current = this;
    this._updateView();
  };

  EchoShowSettings.prototype._updateView = function () {
    if (!this.isConnected || !this._built || !this._hass) return;
    lastHass = this._hass;
    badgeUpdate(this);
    this.shadowRoot.querySelector("echo-timer-overlay").update(this._hass);
    if (this._started) {
      if (!this._dash) return;
      // Only skip state-driven refreshes. Explicit edits, preference changes,
      // the KS bridge and navigation still render immediately.
      const h = this._hass;
      if (h.echoIndex && this._pageIndex === h.echoIndex && this._lastPage === this._tab &&
          ["quick","display","sound","general"].includes(this._tab) &&
          Date.now() < this._refreshAfter &&
          [...this._pageDeps].every(([id,st]) => h.states[id] === st)) return;
      this._refresh(false);
      return;
    }
    this._started = true;
    this._tab = nextSettingsTab || "quick";
    nextSettingsTab = null;
    this._bodyEl.innerHTML = "";
    this._lastPage = null;
    this._titleEl.textContent = "Settings";
    this._mic = this._ks = null;
    const self = this, generation = ++this._generation;
    Promise.all([echoDisplayName(), dashboardConfig(this._hass)]).then(function (r) {
      if (!self.isConnected || self._generation !== generation) return;
      self._name = r[0];
      self._dash = r[1] || {};
      self._es = self._dash.echo_show || {};
      self._device = resolveDevice(self._hass, self._name, self._es);
      self._paintTabs();
      self._refresh(true);
    });
  };

  EchoShowSettings.prototype._build = function () {
    if (this._built) return;
    var self = this, root = this.attachShadow({ mode: "open" });
    root.innerHTML = "<style>" + SET_STYLE + EchoFocus.css.settings + EchoFocus.rangeCSS + "</style>" +
      '<div class="panel"><div class="rail"><h1>Settings</h1><div class="tabs"></div></div>' +
      '<div class="side"><div class="hd"><div class="back" role="button" aria-label="Back to quick controls">' + EchoFocus.icon("arrow-left") + '</div><h2>Settings</h2><div class="btns"></div></div><div class="body"></div></div><echo-timer-overlay hidden auto-pos="bottom-right"></echo-timer-overlay></div>';
    this._tabsEl = root.querySelector(".tabs");
    this._bodyEl = root.querySelector(".body");
    this._titleEl = root.querySelector(".hd h2");
    root.querySelector(".back").onclick = () => {
      this._tab=this._tab==="names"?"timers":"quick";
      this._paintTabs();
      this._refresh(true);
    };
    this._tabsEl.addEventListener("click", function (ev) {
      var t = ev.target.closest ? ev.target.closest(".tab") : null;
      if (!t) return;
      self._tab = t.getAttribute("data-t");
      if (self._tab === "sound") self._soundPage = "levels";
      self._paintTabs();
      self._refresh(true);
    });
    this._bodyEl.addEventListener("click", function (ev) {
      var t = ev.target.closest ? ev.target.closest("[data-a]") : null;
      if (t) self._act(t.getAttribute("data-a"), t);
    });
    EchoFocus.bindLiveRanges(this._bodyEl);
    const begin = ev => {
      if (!ev.target.matches("input.nativeRange")) return false;
      const el = ev.target.parentElement;
      if (self._drag?.el !== el) self._drag = {el, id:el.dataset.id};
      return true;
    };
    this._bodyEl.addEventListener("pointerdown", begin);
    this._bodyEl.addEventListener("input", ev => {
      if (!begin(ev)) return;
      self._slide(ev.target.valueAsNumber);
      const d = self._drag;
      if (!d.el.classList.contains("liveRange")) return;
      if (d.el.dataset.kind !== "light") previewVolume(self._hass, d.id, d.v);
      const wait = (d.sent || 0) + 100 - performance.now();
      if (d.sent === undefined || wait <= 0) self._commitSlide();
      else if (!d.timer) d.timer = setTimeout(() => {
        if (self._drag === d) self._commitSlide();
      }, wait);
    });
    this._bodyEl.addEventListener("change", ev => {
      if (!begin(ev)) return;
      self._slide(ev.target.valueAsNumber);
      self._commitSlide();
      self._drag = null;
      if (["timers","sound"].includes(self._tab)) self._refresh(false);
    });
    this._bodyEl.addEventListener("pointerup", () => { self._drag = null; });
    this._bodyEl.addEventListener("pointercancel", () => {
      if (!self._drag) return;
      self._drag = null;
      self._refresh(true);
    });
    this._built = true;
    this._paintTabs();
  };

  // Which tabs make sense on this dashboard / display.
  EchoShowSettings.prototype._tabsShown = function () {
    var d = this._dash || {}, has = {};
    has.sound = has.general = true;
    has.display = true;
    has.look = true;
    has.weather = cardsOfType(d, "custom:echo-weather-card").length > 0;
    has.timers = cardsOfType(d, "custom:echo-timer-card").length + cardsOfType(d, "custom:echo-clock-card").length > 0;
    has.alarms = cardsOfType(d, "custom:echo-timer-card").concat(cardsOfType(d, "custom:echo-clock-card")).some(function (c) { return c.alarms !== false; });
    has.media = cardsOfType(d, "custom:echo-media-card").length > 0;
    has.alerts = !!d.echo_notify;
    has.about = true;
    if (!this._dash) { has.weather = has.timers = has.alarms = has.media = true; }
    return TABS.filter(function (t) { return has[t.id]; });
  };

  EchoShowSettings.prototype._paintTabs = function () {
    var tabs = this._tabsShown(), h = "", self = this;
    if (self._tab !== "quick" && self._tab !== "names" && !tabs.some(function (t) { return t.id === self._tab; })) this._tab = "quick";
    tabs.forEach(function (t) {
      h += '<div class="tab' + (t.id === self._tab ? " sel" : "") + '" role="button" data-t="' + t.id + '"><ha-icon icon="' + t.icon + '"></ha-icon>' + t.label + "</div>";
    });
    this._tabsEl.innerHTML = h;
    const art = {sound:"volume",general:"mic",display:"light",look:"look",weather:"weather-partly-cloudy",timers:"timer",alarms:"alarm",media:"music",alerts:"bell",about:"info"};
    this._tabsEl.querySelectorAll(".tab").forEach(t => {
      const glyph = EchoFocus.icon(art[t.dataset.t]);
      if(glyph) t.querySelector("ha-icon").outerHTML = glyph;
    });
    this.shadowRoot.querySelector(".panel").classList.toggle("quick",this._tab==="quick");
    var cur = TABS.filter(function (t) { return t.id === self._tab; })[0];
    this._bodyEl.dataset.page = this._tab;
    this.shadowRoot.querySelector(".back").setAttribute("aria-label", this._tab === "names" ? "Back to timers" : "Back to quick controls");
    this._titleEl.textContent = this._tab === "names" ? "Timer names" : cur ? cur.label : "Settings";
  };

  // Re-render the open tab when something it shows changed (not while dragging).
  EchoShowSettings.prototype._refresh = function (force) {
    if (!this._built || !this._hass || this._drag) return;
    if (["alarms", "sound", "timers"].includes(this._tab) && !this._ks) this._ksLoad();
    if ((this._tab === "general" || this._tab === "quick") && this._device && !this._mic && !this._micEntity()) this._micLoad();
    var ae = this.shadowRoot.activeElement;
    if (!force && (this._tab === "names" || (ae && ae.tagName === "INPUT" && ae.type !== "range"))) return;      // don't wipe what is being typed
    this._collect = new Map();
    var html = this["_tab_" + this._tab] ? this["_tab_" + this._tab]() : "";
    this._pageDeps = this._collect;
    this._collect = null;
    this._pageIndex = this._hass.echoIndex;
    this._refreshAfter = Math.min(Infinity, ...Object.values(this._local).map(x=>x.until).filter(t=>t>Date.now()));

    if (!force && html === this._html) return;
    this._html = html;
    var top = this._lastPage === this._tab ? this._bodyEl.scrollTop : 0;
    this._lastPage = this._tab;
    const toneScroll = this._bodyEl.querySelector(".tgrid")?.scrollTop;
    // The landscapes are static. Leave them mounted while updating the
    // selection and the smaller controls below them.
    const look = this._tab === "look";
    const grid = look && this._bodyEl.querySelector(".themes");
    if (grid) {
      while (grid.nextSibling) grid.nextSibling.remove();
      grid.insertAdjacentHTML("afterend", html);
    } else {
      this._bodyEl.innerHTML = look ? this._themeGrid() + html : html;
    }
    if (look) {
      const selected = Prefs.get("theme") || "midnight";
      this._bodyEl.querySelectorAll(".th").forEach(tile => {
        const on = tile.dataset.v === selected;
        tile.classList.toggle("sel", on);
        tile.setAttribute("aria-pressed", String(on));
      });
    } else {
      this._themeNotice?.remove();
    }
    this._bodyEl.scrollTop = top;
    if (toneScroll) {
      const grid = this._bodyEl.querySelector(".tgrid");
      if (grid) grid.scrollTop = toneScroll;
    }
    if (look && !grid) {
      this._bodyEl.querySelectorAll(".pv").forEach((el) => {
        const t = THEMES.find((t) => el.classList.contains(t.id));
        if (!t) return;
        el.innerHTML = EchoFocus.skyTag;
        const svg = el.firstChild;
        svg.setAttribute("viewBox", "510 45 770 310");
        EchoFocus.landscape(svg, null, "", null, false, t.name);
        // Scope local gradient references across all four thumbnails.
        svg.innerHTML = svg.innerHTML.replace(/id="/g, 'id="' + t.id + "-").replace(/url\(#/g, "url(#" + t.id + "-");
      });
    }

    if (this._tab === "alarms") this._bindPhrase();
  };

  // --- small builders ---
  EchoShowSettings.prototype._tile = function (id, icon, label, on, sub, act) {
    if (!id) return "";
    var st = this._st(id), na = id.indexOf(".") > 0 && (!st || st.state === "unavailable");   // ids without a dot aren't entities
    return '<div class="tl' + (on ? " on" : "") + (na ? " na" : "") + '" role="button" data-a="' + (act || "toggle") + '" data-id="' + esc(id) + '">' +
      '<ha-icon icon="' + icon + '"></ha-icon><div><div class="n">' + esc(label) + '</div><div class="s">' + esc(na ? "Unavailable" : sub) + "</div></div></div>";
  };
  EchoShowSettings.prototype._isOn = function (id) {
    if (this._local[id] && this._local[id].until > Date.now()) return this._local[id].v === "on";
    var s = this._st(id);
    return !!s && s.state === "on";
  };
  EchoShowSettings.prototype._slider = function (id, icon, label, val, min, max, unit, kind) {
    if (!id) return "";
    var f = max > min ? clamp((val - min) / (max - min), 0, 1) : 0;
    const live = ["speaker","number","light"].includes(kind);
    const step = ["speaker","timer-level"].includes(kind) ? 1 : 5;
    const glyph = {"mdi:volume-high":"volume","mdi:brightness-6":"light","mdi:account-voice":"mic","mdi:music-note":"music","mdi:alarm-light-outline":"alarm"}[icon];
    return '<div class="sl">' + (glyph ? EchoFocus.icon(glyph) : '<ha-icon icon="' + icon + '"></ha-icon>') + '<div class="lb">'  + esc(label) + "</div>" +
      '<div class="track' + (live ? " liveRange" : "") + '" style="--level:' + (100*f) + '%" data-id="' + esc(id) + '" data-kind="' + kind + '" data-min="' + min + '" data-max="' + max + '" data-unit="' + esc(unit) + '">' +
      '<input type="range" class="nativeRange" aria-label="'+esc(label)+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+Math.round(val)+'">' +
      '<div class="fill" style="transform:scaleX(' + f.toFixed(3) + ')"></div><div class="v">' + Math.round(val) + esc(unit) + "</div></div></div>";
  };
  EchoShowSettings.prototype._chips = function (opts, cur, act, extra) {
    var h = '<div class="chips">';
    opts.forEach(function (o) {
      var v = typeof o === "object" ? o.v : o, l = typeof o === "object" ? o.l : o;
      h += '<div class="chip' + (String(v) === String(cur) ? " sel" : "") + '" role="button" data-a="' + act + '" data-v="' + esc(v) + '"' + (extra || "") + ">" + esc(l) + "</div>";
    });
    return h + "</div>";
  };
  EchoShowSettings.prototype._switchRow = function (title, sub, on, act, data) {
    return '<div class="row" role="button" data-a="' + act + '"' + (data || "") + '><div class="t">' + esc(title) + (sub ? "<small>" + esc(sub) + "</small>" : "") +
      '</div><div class="sw' + (on ? " on" : "") + '"></div></div>';
  };
  EchoShowSettings.prototype._noDevice = function () {
    return '<div class="note">This display isn\'t linked to its Kiosk Satellite controls' + (this._name ? ' ("' + esc(this._name) + '")' : "") +
      ". Add <b>echo_show: device: &lt;entity prefix&gt;</b> to the dashboard's raw config, e.g. <b>kitchen_echo_show_8</b> for switch.kitchen_echo_show_8_mute.</div>";
  };

  // --- Microphone: Kiosk Satellite's "Mute microphone" (setting voice.mute) ---
  // switch.<dev>_vs_mute is that setting itself (Settings > ESPHome > Expose kiosk entities), so any
  // display that exposes it works with no per-tablet setup. Without it, the setting is changed over
  // the tablet's Remote API through shell_command.echo_kiosk, the same route as the Alarms tab.
  // switch.<dev>_mute is the old dashboard Voice Satellite's mute and doesn't stop the native wake
  // word, so it is only a last resort.
  EchoShowSettings.prototype._micEntity = function () {
    var vs = this._dev("switch", "vs_mute"), st = vs && this._st(vs);
    return st && st.state !== "unavailable" ? vs : null;
  };
  EchoShowSettings.prototype._micLoad = function () {
    var self = this;
    this._mic = { loading: true };
    this._ksCall("mic").then(function (r) {
      self._mic = r && r.ok ? { api: true, muted: !!r.muted } : { api: false, why: (r && (r.message || r.error)) || "" };
      if (self._tab === "general" || self._tab === "quick") self._refresh(false);
    });
  };
  EchoShowSettings.prototype._micState = function () {
    var m = this._mic || {}, vs = this._micEntity(), old = this._dev("switch", "mute");
    var hold = this._local.mic && this._local.mic.until > Date.now() ? this._local.mic.v : undefined;
    if (vs) return { muted: hold !== undefined ? hold : this._isOn(vs), via: "entity", id: vs };
    if (m.api) return { muted: hold !== undefined ? hold : m.muted, via: "api" };
    if (m.loading) return { muted: hold !== undefined ? hold : null, via: "wait" };
    if (old) return { muted: hold !== undefined ? hold : this._isOn(old), via: "entity", id: old, legacy: true };
    return null;
  };
  EchoShowSettings.prototype._micHelp = function () {
    return "Turn on <b>Expose kiosk entities</b> under Settings &gt; ESPHome in Kiosk Satellite on this display, so Home Assistant gets its VS Mute switch." +
      (this._mic && this._mic.why ? " (Remote API: " + esc(this._mic.why) + ")" : "");
  };
  EchoShowSettings.prototype._micToggle = function () {
    var self = this, ms = this._micState();
    if (!ms || ms.muted === null || ms.via === "wait") return;
    var want = !ms.muted;
    this._local.mic = { v: want, until: Date.now() + 8000 };
    if (this._mic) this._mic.msg = null;
    this._refresh(false);
    if (ms.via === "entity") {
      this._hass.callService("switch", want ? "turn_on" : "turn_off", { entity_id: ms.id });
      return;
    }
    this._ksCall("mic_set", { muted: want }).then(function (r) {
      var m = self._mic || (self._mic = { api: true });
      if (r && typeof r.muted === "boolean") m.muted = r.muted;
      if (!r || !r.ok) {
        m.msg = "Couldn't " + (want ? "turn the microphone off" : "turn the microphone on") + ": " + ((r && (r.message || r.error)) || "no answer from the tablet.");
        self._local.mic = null;
      } else self._local.mic = { v: r.muted, until: Date.now() + 4000 };
      if (self._tab === "general" || self._tab === "quick") self._refresh(false);
    });
  };

  // --- tabs ---
  EchoShowSettings.prototype._tab_quick = function () {
    const header = '<div class="deviceName">'+esc(this._name || "This display")+'</div><h3>Quick controls</h3>';
    if (!this._device) return header + this._noDevice();
    const ms = this._micState(), cam = this._dev("switch","camera_enabled"), sat = this._dev("switch","voice_satellite");
    const screen = this._dev("light","screen");
    const shortcut = (id, glyph, label, on) => {
      if (!id) return "";
      const unavailable = id !== "mic" && (!this._st(id) || this._st(id).state === "unavailable");
      return '<button type="button" class="tl' + (on && !unavailable ? " on" : "") + '" data-id="' + esc(id) +
        '" data-a="' + (id === "mic" ? "mic" : "toggle") + '"' + (unavailable ? " disabled" : "") +
        '><span class="disc">' + EchoFocus.icon(glyph) + '</span><span class="n">' + label +
        '</span><span class="s">' + (unavailable ? "Unavailable" : on === null ? "…" : on ? "On" : "Off") + '</span></button>';
    };
    return header + '<div class="shortcuts">' +
      (ms ? shortcut("mic","mic","Microphone",ms.muted === null ? null : !ms.muted) : "") +
      shortcut(cam,"camera","Camera",this._isOn(cam)) + shortcut(sat,"music","Assistant",this._isOn(sat)) + "</div>" +
      this._brightness(screen) + this._musicSlider() +
      '<div class="tl" role="button" data-a="clean">' + EchoFocus.icon("clean") +
      '<div><div class="n">Clean screen</div><div class="s">Lock touch for 30 seconds</div></div>' + EchoFocus.icon("chevron-right") + '</div>' +
      (this._mic && this._mic.msg ? '<div class="note warn">' + esc(this._mic.msg) + '</div>' : "");
  };

  EchoShowSettings.prototype._brightness = function (scr) {
    if (!scr) return "";
    const st = this._st(scr), local = this._local[scr];
    const b = local && local.until > Date.now() ? local.v : (st?.attributes.brightness || 0) / 2.55;
    return this._slider(scr,"mdi:brightness-6","Brightness",b,0,100,"%","light");
  };

  function settingsColumns(left, right) {
    if (!left || !right) return left + right;
    return '<div class="settingsColumns"><section>' + left + '</section><section>' + right + '</section></div>';
  }

  // The music target belongs to the physical display, never to the currently
  // browsed album, group coordinator, or active room on the Media page.
  function musicTarget(name, config) {
    const mapped = matchDisplay(config?.devices, name)?.music_player;
    if (mapped !== undefined) return mapped === "local" ? "" : mapped;
    return slugify(name) === "kitchen_echo_show_8" ? "media_player.kitchen_sonos" : "";
  }

  EchoShowSettings.prototype._musicSlider = function () {
    const id = musicTarget(this._name, this._es);
    const local = !id;
    const entity = id || this._dev("number", "media_volume");
    const st = this._st(entity);
    const title = local ? "Echo music" : entName(this._hass, id);
    const level = local ? num(st?.state) : st?.attributes?.volume_level;
    if (!st || ["unknown", "unavailable"].includes(st.state) || !Number.isFinite(level))
      return '<div class="musicProblem">' + esc(title) + ' unavailable</div>';
    if (!local && st.attributes.is_volume_muted)
      return '<div class="musicProblem">' + esc(title) + ' muted · Unmute in Media</div>';
    const pending = this._local[entity];
    const pct = pending && pending.until > Date.now() ? pending.v : local ? level : level * 100;
    return this._slider(entity, "mdi:music-note", title, pct, 0, 100, "%", local ? "number" : "speaker");
  };

  // Crown maps Android alarm step 1 below the speaker curve. Each button
  // selects one distinct step from 2 through 7, even for legacy percentages.
  const ALARM_LEVELS = [.25, .4, .55, .7, .85, 1];
  function alarmLevels(volume) {
    if (!Number.isFinite(volume)) return "";
    const current = Math.round(volume * 7) - 1;
    return '<div class="alarmLevels" role="group" aria-label="Alarm volume">' +
      ALARM_LEVELS.map((gain, i) => '<button data-a="ks-num" data-k="alarms.volume" data-v="' + gain +
        '" aria-label="Alarm level ' + (i + 1) + ' of 6" aria-pressed="' + (current === i + 1) + '">' +
        (i + 1) + '</button>').join("") + '</div>';
  }

  // KS stores integer gain percentages. Only write a gain on touch release.
  function timerLevel(gain) { return Math.round(10 * Math.sqrt(gain)); }
  function timerGain(level) { return level === 0 ? 0 : Math.max(1, Math.round(level * level / 100)); }

  EchoShowSettings.prototype._tab_sound = function () {
    if (!this._device) return this._noDevice();
    const tab = this._soundPage || "levels", ks = this._ks || {}, s = ks.settings || {};
    const button = (a, text) => '<button class="soundAction" data-a="' + a + '">' + esc(text) + '</button>';
    const note = text => '<div class="note">' + esc(text) + '</div>';
    const section = text => '<div class="sec">' + esc(text) + '</div>';
    const native = (k, name, fraction = false, icon = "volume-high") =>
      Number.isFinite(s[k]) ? this._slider(k, "mdi:" + icon, name, s[k] * (fraction ? 100 : 1),
        0, 100, "%", fraction ? "ks" : "ks-percent") : "";
    const echo = (key, name, icon) => {
      const id = this._dev("number", key);
      return id && Number.isFinite(num(this._st(id)?.state))
        ? this._slider(id, "mdi:" + icon, name, this._numVal(id), 0, 100, "%", "number") : "";
    };
    const toggle = (key, label, detail) => typeof s[key] === "boolean"
      ? this._switchRow(label, detail, s[key], "ks-bool", ' data-k="' + key + '"') : "";
    const chimes = ["wake", "done", "error", "announce"];
    let h = '<div class="soundTabs">' + [["levels", "Timers & alarms"], ["speakers", "Speakers"], ["voice", "Voice & intercom"], ["alerts", "Alerts & taps"]]
      .map(([key,label]) => '<button data-a="soundTab" data-v="' + key + '" aria-pressed="' + (key === tab) + '">' + label + '</button>').join("") + '</div>';
    const independent = s["timers.alarm_stream"];
    const timer = timerLevel(s["voice_chimes.alert_volume"]);
    const alarm = s["alarms.volume"];
    if (ks.err || ks.msg || this._soundError)
      h += '<div class="soundError">' + esc(this._soundError || ks.msg || ks.err) + button("ks-retry","Retry") + '</div>';
    else if (ks.loading) h += note("Reading kiosk levels…");
    else if (independent === undefined) h += note("Update the Home Assistant kiosk bridge to control timer and chime levels here.");
    let left, right;
    if (tab === "levels") {
      const pair = (icon, title, action, text) => '<div class="soundPair"><div class="summaryLabel">' +
        EchoFocus.icon(icon) + esc(title) + '</div>' + button(action, text) + '</div>';
      const fade = Number(s["alarms.ease_in_seconds"]);
      const level = Math.round(alarm * 7) - 1;
      left = (Number.isFinite(timer) ?
        pair("timer", "Timers", "ks-timer-test", "Test timer") +
        this._slider("voice_chimes.alert_volume", "mdi:volume-high", "Volume", timer, 0, 100, "%", "timer-level") +
        toggle("timers.alarm_stream", "Independent timers", independent ? "Rings even when the Echo is muted." :
          timer > 40 ? "Set timers to 40% or less before enabling." : "Uses the voice reply level.") : "") +
        this._soundLink("Timer names & options", "timers", "soundOptions");
      right = (Number.isFinite(alarm) ?
        pair("alarm", "Alarms", "ks-test", "Test alarm") +
        '<div class="sixLevels"><span>Volume</span><strong>' + (level < 1 ? "May be silent" : level + " of 6") +
        '</strong></div>' + alarmLevels(alarm) +
        toggle("alarms.ease_in", "Fade in", !s["alarms.ease_in"] ? "Starts at the selected level." :
          fade > 0 ? "Builds to this level over " + fade + " seconds." : "Gradually increases alarm volume.") : "") +
        this._soundLink("Alarm tone & options", "alarms", "soundOptions");
    } else if (tab === "speakers") {
      const speaker = musicTarget(this._name, this._es);
      const split = '<div class="soundInfo"></div>';
      left = section("Music") + this._musicSlider() +
        note("The top buttons control " + (speaker ? entName(this._hass, speaker) : "music on this Echo") +
          ", even when music is paused.") + split +
        this._switchRow("Volume overlay", "Show the speaker and level on screen.", Prefs.get("volume_hud") !== "off",
          "pref", ' data-k="volume_hud" data-v="' + (Prefs.get("volume_hud") === "off" ? "on" : "off") + '"');
      const local = speaker && echo("media_volume", "Local music", "music-note");
      right = section("This Echo") + echo("volume", "Echo speaker", "volume-high") +
        note("Sets the limit for local music, speech and taps. Alarms and independent timers are separate.") +
        (local ? split + local + note("Only for music played on this Echo.") : "");
    } else if (tab === "voice") {
      const intercom = (echo("intercom_volume", "Conversation", "account-voice") ||
        native("intercom.volume", "Conversation", false, "account-voice")) +
        native("intercom.ring_volume", "Incoming ring", true);
      left = section("Voice assistant") + echo("assistant_volume", "Voice replies", "account-voice") +
        (intercom ? section("Intercom") + intercom : "");
      const trims = chimes.map((key, i) =>
        native("voice_chimes." + key + "_volume", ["Wake word", "Reply complete", "Error", "Announcement"][i])).join("");
      right = trims ? section("Chimes · relative to voice") + trims : "";
    } else {
      const on = Prefs.get("notify_sound") ?? (this._dash?.echo_notify?.sound !== false);
      left = section("Notifications") + this._slider("alert_gain", "mdi:volume-high", "Dashboard alerts",
        Prefs.get("alert_gain"), 0, 100, "%", "pref-level") + note("Weather warnings and dashboard pop-ups.") +
        this._switchRow("Play alert sound", "", on, "prefbool", ' data-k="notify_sound" data-v="' + (on ? "0" : "1") + '"') +
        (window.echoNotify?.previewChime ? button("alertSample", "Test alert") : "");
      const notifications = native("notifications.volume", "Kiosk notifications", true);
      const taps = toggle("ha.tap_sound", "Tap sounds", "Home Assistant controls") +
        (s["ha.tap_sound"] === false ? "" : native("ha.tap_sound_volume", "Tap volume"));
      right = (notifications ? section("Kiosk Satellite") + notifications + note("Messages sent directly to the kiosk app.") : "") +
        (taps ? section("Touch feedback") + taps : "");
    }
    return h + settingsColumns(left, right);
  };

  EchoShowSettings.prototype._tab_general = function () {
    if (!this._device) return this._noDevice();
    var cam = this._dev("switch", "camera_enabled");
    var wake = this._dev("switch", "vs_chimes") || this._dev("switch", "wake_sound"), sat = this._dev("switch", "voice_satellite");
    var sens = this._dev("select", "vs_wake_word_sensitivity") || this._dev("select", "wake_word_sensitivity");
    var h = '<div class="sec">Device controls</div><div class="tiles">';
    var ms = this._micState();
    if (ms) {
      var muted = ms.muted, mt = this._tile("mic", muted ? "mdi:microphone-off" : "mdi:microphone", "Microphone", muted === false,
        muted === null ? "…" : muted ? "Off · not listening" : "On", "mic");
      h += muted ? mt.replace('class="tl', 'class="tl alert') : mt;
    }
    if (cam) { var c = this._isOn(cam); h += this._tile(cam, c ? "mdi:camera" : "mdi:camera-off", "Camera", c, c ? "On" : "Off · motion wake off too", "toggle"); }
    var rtsp = this._dev("switch", "rtsp_streaming");
    if (rtsp) { var rs = this._isOn(rtsp); h += this._tile(rtsp, rs ? "mdi:cctv" : "mdi:cctv-off", "Video stream", rs, rs ? "Streaming to the network" : "Off", "toggle"); }
    if (sat) { var s = this._isOn(sat); h += this._tile(sat, s ? "mdi:account-voice" : "mdi:account-voice-off", "Voice assistant", s, s ? "On" : "Off", "toggle"); }
    if (wake) { var w = this._isOn(wake); h += this._tile(wake, w ? "mdi:bullhorn" : "mdi:bullhorn-outline", "Wake sound", w, w ? "Beep when listening" : "Silent", "toggle"); }
    h += "</div>";
    if (this._mic && this._mic.msg) h += '<div class="note warn">' + esc(this._mic.msg) + "</div>";
    else if (ms && ms.legacy) h += '<div class="note warn">Microphone is using the old mute switch, which may not stop the wake word. ' + this._micHelp() + "</div>";
    else if (!ms && this._mic && !this._mic.loading) h += '<div class="note warn">No microphone control for this display. ' + this._micHelp() + "</div>";
    const privacy = h;
    h = "";
    if (sens) {
      var ss = this._st(sens);
      h += '<div class="sec">Wake word sensitivity</div>' + this._chips((ss && ss.attributes.options) || [], this._selVal(sens), "select", ' data-id="' + esc(sens) + '"');
    }
    return settingsColumns(privacy, h + this._soundLink("Voice & intercom volume", "voice"));
  };

  EchoShowSettings.prototype._tab_display = function () {
    var h = "", saver = "";
    if (this._device) {
      var scr = this._dev("light", "screen"), adapt = this._dev("switch", "adaptive_brightness");
      var keep = this._dev("switch", "keep_screen_on"), sto = this._dev("number", "screensaver_timeout");
      var smode = this._dev("select", "screensaver_mode");
      if (scr || adapt || keep) {
        h += '<div class="sec">Screen</div>';
        h += this._brightness(scr);
        h += '<div class="tiles c3">';
        if (adapt) { var a = this._isOn(adapt); h += this._tile(adapt, "mdi:brightness-auto", "Auto brightness", a, a ? "Follows room light" : "Off", "toggle"); }
        if (keep) { var k = this._isOn(keep); h += this._tile(keep, "mdi:lightbulb-on-outline", "Keep screen on", k, k ? "On" : "Off", "toggle"); }
        h += '<div class="tl" role="button" data-a="clean"><ha-icon icon="mdi:spray-bottle"></ha-icon><div><div class="n">Clean screen</div><div class="s">Locks touch for 30 s</div></div></div>';
        h += "</div>";
      }
      if (sto) {
        var t = this._numVal(sto);
        saver += '<div class="sec">Screensaver after</div>' + this._chips([{ v: 60, l: "1 min" }, { v: 120, l: "2 min" }, { v: 300, l: "5 min" }, { v: 600, l: "10 min" }, { v: 900, l: "15 min" }, { v: 1800, l: "30 min" }, { v: 3600, l: "1 hr" }], Math.round(t), "number", ' data-id="' + esc(sto) + '"');
      }
      var mot = this._dev("switch", "screensaver_motion_detection"), face = this._dev("switch", "screensaver_face_detection");
      if (mot || face) {
        h += '<div class="sec">Wake from screensaver</div><div class="tiles c3">';
        if (mot) { var mo = this._isOn(mot); h += this._tile(mot, "mdi:motion-sensor", "Motion", mo, mo ? "Wakes when you walk up" : "Off", "toggle"); }
        if (face) { var fo = this._isOn(face); h += this._tile(face, "mdi:face-recognition", "Face", fo, fo ? "Wakes when it sees a face" : "Off", "toggle"); }
        h += "</div>";
      }
      if (smode) {
        var sm = this._st(smode);
        var opts = ((sm && sm.attributes.options) || []).filter(function (o) { return /^(Dim|Black|Clock|Weather Mood|Photo Gallery)$/.test(o) || o === (sm && sm.state); });
        saver += '<div class="sec">Screensaver style</div>' + this._chips(opts, this._selVal(smode), "select", ' data-id="' + esc(smode) + '"');
      }
    } else {
      h += this._noDevice();
      h += '<div class="btns" style="margin:1vh 0 2vh"><div class="bt" role="button" data-a="clean"><ha-icon icon="mdi:spray-bottle"></ha-icon>Clean screen (30 s)</div></div>';
    }
    const screen = h;
    h = saver;
    const show = Prefs.get("overlay") !== "off";
    h += this._switchRow("Show timer strip", "Running timers appear along the bottom.", show, "pref", ' data-k="overlay" data-v="'+(show?"off":"auto")+'"');
    return settingsColumns(screen, h);
  };

  EchoShowSettings.prototype._themeGrid = function () {
    var h = '<div class="sec">Theme</div><div class="themes">';
    THEMES.forEach(function (t) {
      var bg = t.bg || "radial-gradient(110% 90% at 0% 0%,#223567 0%,transparent 60%),radial-gradient(90% 80% at 100% 100%,#0d3b4f 0%,transparent 60%),#0a1022";
      var acc = t.acc || "#ff9f0a", acc2 = t.acc2 || "#ff8a00";
      h += '<div class="th" role="button" data-a="pref" data-k="theme" data-v="' + t.id + '"' + (t.font ? ' style="font-family:' + esc(t.font) + '"' : "") + ">" +
        '<div class="pv ' + t.id + '" style="background:' + esc(bg) + '"></div><div class="bar" style="background:' + acc + '"></div><div class="bar bar2"></div>' +
        '<div class="pill" style="background:linear-gradient(180deg,' + (t.acc1 || "#ffab2e") + "," + acc2 + ')"></div>' +
        '<div class="nm">' + esc(t.name) + "<small>" + esc(t.sub) + '</small></div><div aria-hidden="true" class="ck">✓</div></div>';
    });
    return h + "</div>";
  };

  EchoShowSettings.prototype._tab_look = function () {
    var p = Prefs.all(), cur = p.theme || "midnight", h = "";
    h += '<div class="sec">After sunset</div>' + this._chips([{ v: "", l: "Keep the same theme" }].concat(THEMES.filter(function (t) { return t.id !== cur; }).map(function (t) { return { v: t.id, l: t.name }; })), p.theme_night || "", "pref", ' data-k="theme_night"');
    h += '<div class="note">The daytime theme returns at sunrise.</div>';
    if (cardsOfType(this._dash || {}, "custom:echo-weather-card").length || !this._dash) {
      var th = themeById(activeTheme || cur), sky = p.weather_sky === null || p.weather_sky === undefined ? th.sky !== false : p.weather_sky;
      h += '<div class="sec">Weather page</div>' + this._switchRow("Live sky background", "Matches the time of day and current conditions. Off uses the theme's background.", sky, "prefbool", ' data-k="weather_sky" data-v="' + (sky ? "0" : "1") + '"');
    }
    return h;
  };

  EchoShowSettings.prototype._tab_weather = function () {
    var cards = cardsOfType(this._dash || {}, "custom:echo-weather-card"), c = cards[0];
    if (!c) return '<div class="note">There\'s no weather page on this dashboard.</div>';
    var key = "echo-weather-card:source:" + (c.storage_key || "default"), cur = 0;
    try { cur = parseInt(window.localStorage.getItem(key), 10) || 0; } catch (e) { cur = 0; }
    var h = '<div class="sec">Weather source</div>', self = this;
    (c.sources || []).forEach(function (s, i) {
      var st = s.entity ? self._st(s.entity) : self._st(s.temperature);
      var temp = st ? (s.entity && s.entity.indexOf("weather.") === 0 ? num(st.attributes.temperature) : num(st.state)) : null;
      var sub = s.entity && s.entity.indexOf("weather.") === 0 ? (st ? "Forecast + current conditions" : "Unavailable") : "Current temperature only";
      h += '<div class="row' + (i === cur ? " sel" : "") + '" role="button" data-a="wsource" data-k="' + esc(key) + '" data-v="' + i + '"><div class="t">' + esc(s.name || s.entity || "Source " + (i + 1)) + "<small>" + esc(sub) + '</small></div><div class="r">' + (temp === null ? "" : Math.round(temp) + "°") + (i === cur ? " ✓" : "") + "</div></div>";
    });
    var p = Prefs.all();
    var anim = p.weather_animations === null ? c.animations !== false : p.weather_animations;
    const sources = h;
    h = '<div class="sec">Forecast display</div>';
    h += this._switchRow("Moon phase", "Show illumination when a moon sensor is available", p.weather_moon, "prefbool", ' data-k="weather_moon" data-v="' + (p.weather_moon ? "0" : "1") + '"');
    h += this._switchRow("Animated weather", "Rain, snow, clouds and sun effects", anim, "prefbool", ' data-k="weather_animations" data-v="' + (anim ? "0" : "1") + '"');
    h += this._switchRow("Wind in the hourly forecast", "Speed and direction under each hour", p.weather_wind !== false, "prefbool", ' data-k="weather_wind" data-v="' + (p.weather_wind !== false ? "0" : "1") + '"');
    return settingsColumns(sources, h);
  };

  const defaultTimers = { Potato:720, Pasta:600, Rice:1080, Eggs:390, Tea:180, Bread:1800, Oven:1200 };
  function presetSeconds(p) {
    return typeof p === "number" ? p * 60 :
      p?.seconds != null ? Number(p.seconds) : Number(p?.minutes || 0)*60 + Number(p?.hours || 0)*3600;
  }
  function timerPresets(config, defaults = false) {
    const prefs = defaults ? {} : Prefs.all();
    const configured = (config || []).map(p => ({name:String(p?.name || ""), secs:Math.round(presetSeconds(p))}))
      .filter(p => p.secs > 0 && p.secs < 86400);
    const named = configured.filter(p => p.name);
    const names = prefs.timer_names || [...new Set([...named.map(p=>p.name), ...Object.keys(defaultTimers)])];
    const labels = names.slice(0,6).map(name => {
      const secs = prefs.timer_lengths?.find(p => p.name === name)?.secs ??
        named.find(p => p.name === name)?.secs ?? (Object.hasOwn(defaultTimers,name) ? defaultTimers[name] : 300);
      return {name,secs};
    });
    const minutes = prefs.timer_buttons || configured.filter(p=>!p.name).map(p=>p.secs/60);
    return labels.concat((minutes.length ? minutes : [1,3,5,10,15,20,30,60]).map(m=>({name:"",secs:Math.round(m*60)})));
  }
  // Keep the original keystrokes for backspace. Carry overflow only for display and submission.
  function timerEntry(digits = "") {
    const [h,m,s] = digits.padStart(6,"0").match(/../g);
    const secs = +h*3600 + +m*60 + +s;
    return { secs, text: presetTime(secs).replace(/:/g," : "), valid: secs > 0 && secs < 86400 };
  }
  function presetTime(secs) {
    return [Math.floor(secs/3600), Math.floor(secs/60)%60, secs%60].map(n=>String(n).padStart(2,"0")).join(":");
  }
  EchoShowSettings.prototype._presets = function (defaults) {
    return timerPresets(cardsOfType(this._dash || {}, "custom:echo-clock-card")[0]?.presets, defaults);
  };
  EchoShowSettings.prototype._editPreset = function (index) {
    const list = this._presets(), named = list.filter(p=>p.name), item = named[index];
    const sheet = document.createElement("dialog");
    sheet.className = "presetEditor";
    const close = '<div class="actions"><button class="cancel">Cancel</button><button class="save">Save changes</button></div>';
    if (item) {
      sheet.innerHTML = '<h2>Edit one-tap timer</h2><input aria-label="Name" maxlength="30"><strong></strong>' +
        '<div class="units">Hours · Minutes · Seconds</div><div class="keys">' +
        [1,2,3,4,5,6,7,8,9,"Clear",0,"⌫"].map(key=>'<button>'+key+'</button>').join("") + '</div>' + close;
      let digits = presetTime(item.secs).replace(/:/g,"").replace(/^0+/,""), fresh = true;
      const field = sheet.querySelector("input"), save = sheet.querySelector(".save");
      field.value = item.name;
      const update = () => {
        const {secs,text,valid} = timerEntry(digits);
        sheet.querySelector("strong").textContent = text;
        field.setCustomValidity(named.some(p=>p!==item && p.name===field.value.trim()) ? "Choose a different name." : "");
        save.disabled = !field.value.trim() || !valid;
        save.onclick = () => {
          if (!field.reportValidity()) return;
          item.name = field.value.trim();
          item.secs = secs;
          Prefs.set("timer_lengths",named);
          Prefs.set("timer_names",named.map(p=>p.name));
          sheet.close();
        };
      };
      field.oninput = update;
      sheet.querySelectorAll(".keys button").forEach(b=>b.onclick=()=>{
        const key = b.textContent;
        digits = key==="Clear" ? "" : key==="⌫" ? digits.slice(0,-1) : ((fresh?"":digits)+key).replace(/^0+/,"").slice(0,6);
        fresh=false;
        update();
      });
      update();
    } else {
      sheet.innerHTML = '<h2>Edit time buttons</h2>Duration in minutes<div class="nums">' +
        list.filter(p=>!p.name).map((p,i)=>'<input type="number" aria-label="Minutes '+(i+1)+'" min="1" max="1439" required value="'+p.secs/60+'">').join("") +
        '</div>' + close;
      sheet.querySelector(".save").onclick = () => {
        const inputs = [...sheet.querySelectorAll("input")];
        if (!inputs.every(e=>e.reportValidity())) return;
        Prefs.set("timer_buttons", inputs.map(e=>e.valueAsNumber));
        sheet.close();
      };
    }
    this.shadowRoot.append(sheet);
    sheet.onclose = () => { sheet.remove(); this._refresh(true); };
    sheet.querySelector(".cancel").onclick = () => sheet.close();
    sheet.querySelector(".cancel").autofocus = true;
    sheet.showModal();
  };

  EchoShowSettings.prototype._tab_timers = function () {
    var h = "", stt = Timers.status(this._hass), node = Timers.node(this._hass);
    if (stt === "old") {
      h += '<div class="note warn">Update Kiosk Satellite on this display to 2026.10.14 or later to see and start its timers here.</div>';
    } else if (stt === "none") {
      h += '<div class="note warn">Home Assistant has no Kiosk Satellite timer actions for this display' + (this._name ? ' ("' + esc(this._name) + '")' : "") +
        ". In Kiosk Satellite, run Voice Satellite natively and turn on Settings › ESPHome › Expose kiosk entities (2026.10.14 or later). " +
        "If its ESPHome node name differs a lot from its name, add <b>node: &lt;node name&gt;</b> to its entry under echo_show: devices: in the dashboard's raw config.</div>";
    } else if (stt !== "ok") {
      h += this._noDevice();
    }
    const named = this._presets().filter(p=>p.name);
    const shortcuts = '<div class="presetHeading"><div class="sec">One-tap timers</div><button class="editNames" data-a="editNames">Manage</button></div>' +
      '<div class="presetList">' + named.map(({name,secs},i)=>'<button data-a="editPreset" data-v="'+i+'"><span>'+esc(name)+'</span><b>'+
        presetTime(secs).replace(/^00:/,"")+'</b>'+EchoFocus.icon("edit",24)+'</button>').join("")+'</div>';
    const s = this._ks?.settings || {}, level = timerLevel(s["voice_chimes.alert_volume"]);
    h += '<div class="sec">Timer alerts</div>';
    if (this._ks?.msg || this._ks?.err) h += '<button class="soundAction" data-a="ks-retry">Retry</button> '+esc(this._ks.msg || this._ks.err);
    if (Number.isFinite(level)) {
      h += this._slider("voice_chimes.alert_volume","mdi:volume-high","Timer volume",level,0,100,"%","timer-level") +
        '<button class="soundAction" data-a="ks-timer-test">Test timer</button>';
      if (typeof s["timers.alarm_stream"] === "boolean") h += this._switchRow("Independent timers",
        s["timers.alarm_stream"] ? "Ring even when the Echo is muted." : level>40 ? "Lower timers to 40% or less first." : "Timers follow voice volume.",
        s["timers.alarm_stream"],"ks-bool",' data-k="timers.alarm_stream"');
    } else h += this._soundLink("Timer volume");
    const mt = this._device && this._dev("switch","vs_mute_timers");
    if (mt) h += this._switchRow("Mute timer alerts","Show the alert without sound",this._isOn(mt),"toggle",' data-id="'+esc(mt)+'"');
    h += this._soundLink("Edit time buttons", "", "editTimes");
    return settingsColumns(shortcuts,h);
  };
  EchoShowSettings.prototype._defaultNames = function () {
    return this._presets(true).filter(p=>p.name).map(p=>p.name);
  };

  EchoShowSettings.prototype._tab_names = function () {
    const names = this._draftNames;
    const button = (a,label,icon,disabled) => '<button data-a="' + a + '" aria-label="' + label + '"' +
      (disabled ? " disabled" : "") + '>' + EchoFocus.icon(icon) + '</button>';
    return '<div><div class="sec">New timer shortcuts</div><div class="timerNames">' + names.map((name,i) =>
        '<div data-index="' + i + '"><span>0' + (i+1) + '</span><input aria-label="Name ' + (i+1) + '" maxlength="30" value="' + esc(name) + '">' +
        button("moveUp","Move up","chevron-down",!i) + button("moveDown","Move down","chevron-down",i===names.length-1) +
        button("removeName","Remove","close",false) + '</div>').join("") +
      '</div></div><section class="nameTools"><div class="sec">Timer names</div>' +
      '<button data-a="saveNames">Save changes</button><button data-a="addName"' + (names.length >= 6 ? " disabled" : "") +
      '>＋ Add name</button><button data-a="resetNames">Restore defaults</button><div class="note">Choose up to six names. Use the arrows to change their order.</div></section>';
  };

  EchoShowSettings.prototype._soundLink = function (label, page = "levels", action = "soundLink") {
    return '<button class="settingsAction soundLink" data-a="' + action + '" data-v="' + page + '">' + label + EchoFocus.icon("chevron-right") + '</button>';
  };

  // --- Alarms: Kiosk Satellite's own alarm settings, through shell_command.echo_kiosk ---
  // (homeassistant/packages/echo_kiosk.yaml). The tablet's Remote API can't be called from
  // the page, so Home Assistant runs a small script that reads the tablet's URL and token
  // from secrets.yaml and makes the request.
  var KS_SNOOZE = ["5", "10", "15", "20", "25", "30"], KS_SILENCE = ["5", "10", "15", "20", "30"];
  var KS_SUNRISE = ["10", "15", "20", "25", "30"], KS_EASE = [10, 15, 20, 30, 45, 60, 90, 120];
  var KS_TONE_PREFIX = "Echo ";

  function toneLabel(f) {
    if (!f) return "Built-in";
    return String(f).replace(/\.[a-z0-9]+$/i, "").replace(new RegExp("^" + KS_TONE_PREFIX), "");
  }

  EchoShowSettings.prototype._ksKey = function (id) { return id; };

  EchoShowSettings.prototype._ksCall = function (op, data) {
    var h = this._hass, kiosk = ((this._name || "") + " " + (this._device || "")).trim();
    return h.callWS({ type: "call_service", domain: "shell_command", service: "echo_kiosk", service_data: { kiosk: kiosk, op: op, data: data || {} }, return_response: true })
      .then(function (r) {
        var res = (r && r.response) || {};
        try { return JSON.parse(res.stdout || ""); } catch (e) {
          return { ok: false, error: "bad_output", message: String(res.stderr || res.stdout || "The helper script gave no answer.").slice(0, 300) };
        }
      }, function (e) {
        var m = (e && e.message) || "";
        return /not found|unknown|echo_kiosk/i.test(m) || (e && e.code === "service_not_found")
          ? { ok: false, error: "no_service", message: "Home Assistant has no shell_command.echo_kiosk yet. Add packages/echo_kiosk.yaml and custom_templates/echo_kiosk.py, then restart Home Assistant." }
          : { ok: false, error: "call_failed", message: m || "The call failed." };
      });
  };

  EchoShowSettings.prototype._ksLoad = function () {
    var self = this;
    var keep = this._ks && this._ks.settings ? this._ks : null;
    this._ks = keep || { loading: true };
    this._ks.loading = true;
    this._ksCall("get").then(function (r) {
      if (r && r.ok) self._ks = { settings: r.settings || {}, sounds: r.sounds || [], tones: r.tones || [], tablet: r.tablet };
      else self._ks = keep ? (keep.loading = false, keep.msg = r.message || r.error, keep) : { err: (r && (r.message || r.error)) || "No answer." };
      if (["alarms", "sound", "timers"].includes(self._tab)) self._refresh(false);
    });
  };

  EchoShowSettings.prototype._ksSet = function (key, value) {
    var self = this, ks = this._ks;
    if (!ks || !ks.settings) return;
    // Serialize PATCH requests. A slow response must not undo a newer drag.
    if (!ks.confirmed) {
      ks.confirmed = { ...ks.settings };
      ks.revisions = {};
    }
    const revision = ks.revisions[key] = (ks.revisions[key] || 0) + 1;
    ks.saving = (ks.saving || 0) + 1;
    ks.settings[key] = value;
    ks.msg = null;
    this._refresh(false);
    ks.queue = (ks.queue || Promise.resolve()).then(() => this._ksCall("set", { [key]: value })).then(r => {
      ks.saving--;
      if (r?.settings?.[key] !== undefined) ks.confirmed[key] = r.settings[key];
      if (ks.revisions[key] === revision) ks.settings[key] = ks.confirmed[key];
      if (!r?.ok || r.settings?.[key] === undefined)
        ks.msg = r?.errors?.[key] || r?.message || "The kiosk did not save that change.";
      if (["alarms", "sound", "timers"].includes(self._tab)) self._refresh(false);
      return r;
    });
    return ks.queue;
  };

  EchoShowSettings.prototype._ksAct = function (a, el) {
    var self = this, ks = this._ks || {}, k = el.getAttribute("data-k"), v = el.getAttribute("data-v");
    if (a === "ks-retry" && ks.saving) return;
    if (a === "ks-retry") { this._soundError = null; this._ks = null; this._refresh(true); return; }
    if (!ks.settings) return;
    if (a === "ks-test" || a === "ks-timer-test") {
      const timer = a === "ks-timer-test";
      const preview = ks.preview = {};
      const tab = self._tab;
      Promise.resolve(ks.queue).then(async () => {
        if (self._ks !== ks || ks.preview !== preview || self._tab !== tab || ks.saving || ks.msg || !self.isConnected) return;
        const r = timer ? await self._ksCall("test_timer") :
          await self._ksCall("test", { tone: ks.settings["alarms.tone"] || "builtin" });
        if (!r?.ok && ks.preview === preview) {
          ks.msg = r?.message || "Could not play the sound.";
          self._refresh(false);
        }
      });
      return;
    }
    if (k === "timers.alarm_stream" && !ks.settings[k] &&
        (ks.saving || !(timerLevel(ks.settings["voice_chimes.alert_volume"]) <= 40))) {
      ks.msg = ks.saving ? "Wait for the timer level to save." : "Lower timers to 40% or less first.";
      this._refresh(false);
      return;
    }
    if (a === "ks-sel") this._ksSet(k, v);
    else if (a === "ks-num") this._ksSet(k, parseFloat(v));
    else if (a === "ks-bool") this._ksSet(k, !ks.settings[k]);
    else if (a === "ks-tone") {
      // Picking a tone plays it once at the alarm volume, like Kiosk Satellite does.
      var p = this._ksSet("alarms.tone", v);
      if (p) p.then(function () { self._ksCall("test", { tone: v || "builtin" }); });
    } else if (a === "ks-install") {
      ks.installing = true;
      ks.msg = null;
      this._refresh(false);
      this._ksCall("install_tones").then(function (r) {
        ks.installing = false;
        if (r && r.ok) ks.sounds = r.sounds || ks.sounds;
        else ks.msg = (r && (r.message || r.error)) || "Couldn't add the tones.";
        if (["alarms", "sound", "timers"].includes(self._tab)) self._refresh(false);
      });
    }
  };

  EchoShowSettings.prototype._bindPhrase = function () {
    var self = this, inp = this._bodyEl.querySelector(".pin");
    if (!inp) return;
    ["keydown", "keyup", "keypress"].forEach(function (t) {
      inp.addEventListener(t, function (ev) {
        ev.stopPropagation();
        if (t === "keydown" && ev.key === "Enter") inp.blur();
      });
    });
    inp.addEventListener("change", function () {
      var val = inp.value.trim();
      if (self._ks && self._ks.settings && val !== self._ks.settings["alarms.phrase"]) self._ksSet("alarms.phrase", val);
    });
    inp.addEventListener("blur", function () { setTimeout(function () { self._refresh(false); }, 50); });
  };

  EchoShowSettings.prototype._tab_alarms = function () {
    var ks = this._ks || { loading: true }, self = this;
    if (!ks.settings) {
      if (ks.err) return '<div class="note warn">' + esc(ks.err) + '</div><div class="btns"><div class="bt" role="button" data-a="ks-retry"><ha-icon icon="mdi:refresh"></ha-icon>Try again</div></div>' +
        '<div class="note">These are Kiosk Satellite\'s alarm settings on this tablet. See the Alarms section of the README for the one-time setup.</div>';
      return '<div class="note">Asking the tablet for its alarm settings\u2026</div>';
    }
    var s = ks.settings, h = "";
    if (ks.msg) h += '<div class="note warn">' + esc(ks.msg) + "</div>";
    h += '<div class="sec">Alarm volume</div><div class="slrow">' + alarmLevels(s["alarms.volume"]) +
      '<div class="bt" role="button" data-a="ks-test"><ha-icon icon="mdi:play"></ha-icon>Test</div></div>';
    if (s["alarms.volume"] < 1.5 / 7) h += '<div class="note warn">Alarm may be silent. Choose a level and test it.</div>';
    // tones: ours first, then the tablet's other sounds
    var cur = s["alarms.tone"] || "", sounds = ks.sounds || [], tones = ks.tones || [];
    var mine = sounds.filter(function (f) { return f.indexOf(KS_TONE_PREFIX) === 0; });
    var other = sounds.filter(function (f) { return f.indexOf(KS_TONE_PREFIX) !== 0; });
    var list = [""].concat(mine, other);
    h += '<div class="sec">Tone</div><div class="tgrid">';
    list.forEach(function (f) {
      h += '<div class="tn' + (f === cur ? " sel" : "") + '" role="button" data-a="ks-tone" data-v="' + esc(f) + '"><ha-icon icon="' + (f === cur ? "mdi:music-note" : "mdi:music-note-outline") + '"></ha-icon>' + esc(toneLabel(f)) + "</div>";
    });
    h += "</div>";
    var missing = tones.filter(function (t) { return sounds.indexOf(t) === -1; }).length;
    if (missing) {
      h += '<div class="btns" style="margin-top:1.4vh"><div class="bt go' + (ks.installing ? " busy" : "") + '" role="button" data-a="ks-install"><ha-icon icon="mdi:music-note-plus"></ha-icon>' +
        (ks.installing ? "Adding tones\u2026" : "Add " + missing + " more tone" + (missing > 1 ? "s" : "")) + "</div></div>";
    }
    h += '<div class="note">Tap a tone to hear it at the alarm volume.</div>';
    const sound = h;
    h = "";
    function minutes(key, opts) {
      return self._chips(opts, s[key], "ks-sel", ' data-k="' + key + '"');
    }
    h += '<div class="sec">Snooze length · min</div>' + minutes("alarms.snooze_minutes", KS_SNOOZE);
    h += '<div class="sec">Stop ringing after · min</div>' + minutes("alarms.silence_after_minutes", KS_SILENCE);
    h += this._switchRow("Fade in alarm volume", "", !!s["alarms.ease_in"], "ks-bool", ' data-k="alarms.ease_in"');
    if (s["alarms.ease_in"]) {
      h += '<div style="margin-top:1.2vh">' + this._chips(KS_EASE.map(function (o) { return { v: o, l: o + "s" }; }),
        String(parseFloat(s["alarms.ease_in_seconds"])), "ks-num", ' data-k="alarms.ease_in_seconds"') + "</div>";
    }
    h += '<div class="sec">Sunrise fade · min</div>' + minutes("alarms.sunrise_minutes", KS_SUNRISE);
    h += '<div class="sec">Spoken phrase</div><input class="pin" maxlength="120" value="' + esc(s["alarms.phrase"] || "") + '" placeholder="It\'s {time}. {label}">' +
      '<div class="note">Use {time}, {label} or {day} between rings.</div>';
    return settingsColumns(sound, h);
  };

  EchoShowSettings.prototype._tab_media = function () {
    var c = cardsOfType(this._dash || {}, "custom:echo-media-card")[0];
    if (!c) return '<div class="note">There\'s no media page on this dashboard.</div>';
    var p = Prefs.all(), self = this;
    var prof = matchDisplay(c.devices, this._name) || {};
    var cfgRoom = prof.default_player !== undefined ? prof.default_player : c.default_player;
    var room = p.media_room !== null ? p.media_room : cfgRoom;
    var h = '<div class="settingsColumns"><section><div class="sec">Default player</div>';
    var lpe = c.local_player !== false && this._device ? "media_player." + this._device : null, lst = lpe ? this._st(lpe) : null;
    if (lst) h += '<div class="row' + (room === lpe ? " sel" : "") + '" role="button" data-a="mroom" data-v="' + esc(lpe) + '"><div class="t">This display<small>' + (this._name ? esc(this._name) + " · " : "") + esc(lst.state === "playing" ? "Playing \u00b7 " + (lst.attributes.media_title || "") : lst.state === "paused" ? "Paused" : lst.state === "unavailable" ? "Unavailable" : "Idle") +
      '</small></div><div class="r">' + (room === lpe ? "\u2713" : "") + "</div></div>";
    (c.players || []).forEach(function (pl) {
      if (typeof pl === "string") pl = { entity: pl };
      if (lst && pl.entity === lpe) return;
      var st = self._st(pl.entity);
      var sub = st ? (st.state === "playing" ? "Playing · " + (st.attributes.media_title || "") : st.state === "paused" ? "Paused" : "Idle") : "Unavailable";
      h += '<div class="row' + (room === pl.entity ? " sel" : "") + '" role="button" data-a="mroom" data-v="' + esc(pl.entity) + '"><div class="t">' + esc(pl.name || entName(self._hass, pl.entity)) +
        "<small>" + esc(sub) + '</small></div><div class="r">' + (room === pl.entity ? "✓" : "") + "</div></div>";
    });
    h += '<div class="row' + (!room ? " sel" : "") + '" role="button" data-a="mroom" data-v=""><div class="t">No fixed room<small>Show whatever is playing</small></div><div class="r">' + (!room ? "✓" : "") + "</div></div>";
    var follow = p.media_follow !== null ? p.media_follow : c.follow_playing !== false;
    h += '</section><section><div class="sec">Playback</div>' + this._switchRow("Follow what's playing", "When idle, show a playing room without its own display", follow, "prefbool", ' data-k="media_follow" data-v="' + (follow ? "0" : "1") + '"');
    h += this._soundLink("Music volume", "speakers");
    var ms = window.EchoShow.mediaStatus ? window.EchoShow.mediaStatus() : null;
    if (c.ma_url && c.ma_token) {
      h += '<div class="sec">Music Assistant</div><div class="row static"><div class="t">Live queue<small>' + esc(ms ? ms.detail : "Opens when the media page is first shown") +
        '</small></div><div class="r">' + esc(ms ? ms.label : "—") + "</div></div>";
    }
    return h + "</section></div>";
  };

  EchoShowSettings.prototype._tab_alerts = function () {
    var n = window.echoNotify, d = (this._dash && this._dash.echo_notify) || {}, p = Prefs.all();
    var snd = p.notify_sound !== null ? p.notify_sound : d.sound !== false;
    var h = '<div class="sec">On this display</div>' + this._switchRow("Chime for new alerts", "Severe alerts can repeat until dismissed", snd, "prefbool", ' data-k="notify_sound" data-v="' + (snd ? "0" : "1") + '"');
    h += this._soundLink("Alert volume", "alerts");
    var st = n && n.status ? n.status() : null;
    if (st && st.nws) {
      h += '<div class="sec">National Weather Service</div><div class="row static"><div class="t">' + (st.nws.ok ? "Working" : "Can't reach weather.gov") +
        "<small>Last checked " + esc(new Date(st.nws.at).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })) + '</small></div><div class="r">' + (st.nws.ok ? st.nws.count + " active" : "") + "</div></div>";
    }
    const tools = '<div class="sec">Alert actions</div>' +
      '<button class="settingsAction" data-a="ntest"><ha-icon icon="mdi:bell-ring-outline"></ha-icon>Show test alert</button>' +
      '<div class="note">The test is silent and appears only here.</div>' +
      '<button class="settingsAction" data-a="nreset"><ha-icon icon="mdi:restore"></ha-icon>Restore dismissed alerts</button>';
    return settingsColumns(h, tools);
  };

  EchoShowSettings.prototype._tab_about = function () {
    var self = this, h = "", update = "";
    function kv(k, v, cls) { return v === null || v === undefined || v === "" ? "" : '<div class="kv"><span>' + esc(k) + '</span><span class="' + (cls || "") + '">' + esc(v) + "</span></div>"; }
    function sv(suffix, dom, fmt) { var id = self._dev(dom || "sensor", suffix), s = self._st(id); return s && s.state !== "unknown" && s.state !== "unavailable" ? (fmt ? fmt(s) : s.state) : null; }
    h += '<div class="sec">This display</div><div class="info">';
    h += kv("Name", this._name || "Unknown");
    h += kv("Linked as", this._device || "Not linked");
    if (this._device) {
      h += kv("IP address", sv("ipv4_address"));
      h += kv("Battery", sv("battery", "sensor", function (s) { return Math.round(num(s.state)) + "%"; }));
      h += kv("CPU temperature", sv("cpu_temperature", "sensor", function (s) { return Math.round(num(s.state)) + (s.attributes.unit_of_measurement || "°"); }));
      h += kv("Memory free", sv("ram_available", "sensor", function (s) { return Math.round(num(s.state)) + " MB"; }));
      h += kv("Android", sv("android_version"));
      // The app's own App version sensor, else what its update entity says is installed.
      var up = this._st(this._dev("update", "update")), ksv = sv("app_version") || (up ? up.attributes.installed_version : null);
      h += kv("Kiosk Satellite", ksv);
      // Tap to install, tap again within 5 s to confirm (the app restarts).
      if (up && (up.state === "on" || up.attributes.in_progress) && up.attributes.latest_version !== ksv) {
        var ku = this._ksUpd || {}, busy = !!up.attributes.in_progress || ku.sent, ask = ku.ask && Date.now() - ku.ask < 5000;
        var lbl = busy ? "Updating…" : ask ? "Tap again to confirm" : "Install " + up.attributes.latest_version;
        update = '<div class="sec">Kiosk Satellite update</div>' +
          '<button class="install" data-a="ksupdate" data-id="' + esc(this._dev("update", "update")) + '"' +
          (busy ? " disabled" : "") + '>' + esc(lbl) + '</button>';
      }
    }
    h += "</div>";
    if (this._ksUpd && this._ksUpd.err) update += '<div class="note warn">' + esc(this._ksUpd.err) + "</div>";
    var esd = window.EchoShowDashboard;
    h += '<div class="sec">Dashboard</div><div class="info">' + kv("Echo Show Dashboard", esd ? esd.version : VERSION);
    if (esd && esd.cards) esd.cards.forEach(function (c) { var p = c.split(" "); h += kv(p[0], p[1]); });
    var pg = window.EchoShowPage, sec = function (ms) { return ms > 0 ? (ms / 1000).toFixed(1) + " s" : null; };
    h += kv("Page", pg ? "Custom page " + pg.version : "Home Assistant dashboard");
    h += kv("Loaded in", sec(loadedMs));
    if (pg && pg.timings) {
      h += kv("Signed in after", sec(pg.timings.signedIn)) + kv("States after", sec(pg.timings.states)) + kv("Cards loaded after", sec(pg.timings.bundle));
    }
    h += "</div>";
    function maintenance(icon, label, entity) {
      var action = entity ? 'data-a="press" data-id="' + esc(entity) + '"' : 'data-a="reload"';
      return '<button ' + action + '><ha-icon icon="mdi:' + icon + '"></ha-icon>' + label + '</button>';
    }
    var actions = maintenance("refresh", "Reload page");
    if (this._device) {
      var cc = this._dev("button", "clear_cache"), ra = this._dev("button", "restart_app");
      if (cc) actions += maintenance("broom", "Clear cache", cc);
      if (ra) actions += maintenance("restart", "Restart app", ra);
    }
    return '<div class="aboutDetails">' + h + '</div>' +
      '<section class="aboutActions"><div class="sec">Maintenance</div>' + actions + update + '</section>';
  };

  // Settings › About: install the Kiosk Satellite update for this display. The first tap asks, the second installs.
  // Home Assistant only lets an administrator install updates.
  EchoShowSettings.prototype._ksUpdate = function (id) {
    var self = this, ku = this._ksUpd || {}, st = this._st(id);
    if (ku.sent || (st && st.attributes.in_progress)) return;
    if (!ku.ask || Date.now() - ku.ask > 5000) {
      this._ksUpd = { ask: Date.now() };
      this._refresh(false);
      setTimeout(function () { if (self._ksUpd && self._ksUpd.ask && !self._ksUpd.sent) { self._ksUpd = null; if (self._tab === "about") self._refresh(false); } }, 5100);
      return;
    }
    this._ksUpd = { sent: true };
    this._refresh(false);
    this._hass.callService("update", "install", { entity_id: id }).then(null, function (e) {
      var m = (e && (e.message || e.code)) || "";
      self._ksUpd = { err: /unauthor|admin|permission/i.test(m) ? "Only a Home Assistant administrator can install updates. Install it from Settings › Updates in Home Assistant." : "Couldn't start the update: " + (m || "no answer from Home Assistant.") };
      if (self._tab === "about") self._refresh(false);
    });
  };

  // --- values ---
  EchoShowSettings.prototype._numVal = function (id) {
    if (this._local[id] && this._local[id].until > Date.now()) return this._local[id].v;
    var s = this._st(id), v = s ? num(s.state) : null;
    return v === null ? 0 : v;
  };
  EchoShowSettings.prototype._selVal = function (id) {
    if (this._local[id] && this._local[id].until > Date.now()) return this._local[id].v;
    var s = this._st(id);
    return s ? s.state : "";
  };
  EchoShowSettings.prototype._hold = function (id, v) { this._local[id] = { v: v, until: Date.now() + 4000 }; };

  // Let the WebView paint feedback before changing dashboard-wide colors.
  EchoShowSettings.prototype._chooseTheme = function (key, value) {
    if (Prefs.get(key) === value || this._themePending) return;
    this._themePending = true;
    this._themeNotice?.remove();
    const notice = this._themeNotice = document.createElement("div");
    notice.className = "themeNotice";
    notice.setAttribute("role", "status");
    const night = key === "theme_night";
    const name = themeById(value || Prefs.get("theme")).name;
    const applies = night ? isNight() : !(isNight() && Prefs.get("theme_night"));
    notice.textContent = applies ? "Applying " + name + "…" : "Saving preference…";
    this.shadowRoot.appendChild(notice);
    requestAnimationFrame(() => setTimeout(() => {
      try {
        Prefs.set(key, value);
        if (this.isConnected && this._tab === "look") this._refresh(true);
        notice.textContent = applies ? name + " applied" : "Preference saved";
      } finally {
        this._themePending = false;
        setTimeout(() => notice.remove(), 950);
      }
    }, 0));
  };

  // --- actions ---
  EchoShowSettings.prototype._act = function (a, el) {
    var h = this._hass, id = el.getAttribute("data-id"), v = el.getAttribute("data-v"), k = el.getAttribute("data-k");
    if (a === "soundOptions") {
      this._tab = v;
      this._paintTabs();
      this._bodyEl.scrollTop = 0;
    } else if (a === "soundTab" || a === "soundLink") {
      this._soundPage = v || "levels";
      this._tab = "sound";
      this._paintTabs();
      this._bodyEl.scrollTop = 0;
    } else if (a === "alertSample") {
      window.echoNotify?.previewChime?.();
      return;
    } else if (a === "editTimes" || a === "editPreset") {
      this._editPreset(a === "editTimes" ? -1 : Number(v));
      return;
    } else if (a === "editNames") {
      this._draftSecs = this._presets().filter(p=>p.name).map(p=>p.secs);
      this._draftNames = (Prefs.get("timer_names") || this._defaultNames()).slice(0,6);
      this._tab = "names";
      this._paintTabs();
    } else if (this._tab === "names") {
      const names = Array.from(this._bodyEl.querySelectorAll(".timerNames input"), input => input.value);
      const i = Number(el.closest("[data-index]")?.dataset.index);
      if (a === "saveNames") {
        this._tab = "timers";
        this._paintTabs();
        const cleaned = [...new Set(names.map(n=>n.trim()).filter(Boolean))];
        Prefs.set("timer_lengths",cleaned.map(name=>({name,secs:this._draftSecs[names.findIndex(n=>n.trim()===name)] || 300})));
        Prefs.set("timer_names",cleaned);
      } else {
        if (a === "addName" && names.length < 6) names.push("");
        if (a === "removeName") names.splice(i,1);
        if (a === "moveUp" || a === "moveDown") names.splice(i+(a==="moveUp"?-1:1),0,names.splice(i,1)[0]);
        const secs = this._draftSecs;
        if (a === "addName") secs.push(300);
        if (a === "removeName") secs.splice(i,1);
        if (a === "moveUp" || a === "moveDown") secs.splice(i+(a==="moveUp"?-1:1),0,secs.splice(i,1)[0]);
        if (a === "resetNames") this._draftSecs = this._presets(true).filter(p=>p.name).map(p=>p.secs);
        this._draftNames = a === "resetNames" ? this._defaultNames() : names;
        this._refresh(true);
        if (a === "addName") this._bodyEl.querySelector(".timerNames > :last-child input")?.focus();
        return;
      }
    } else if (a === "mic") {
      this._micToggle();
    } else if (a === "toggle" && id) {
      var on = this._isOn(id);
      this._hold(id, on ? "off" : "on");
      h.callService(id.split(".")[0] === "light" ? "light" : "switch", on ? "turn_off" : "turn_on", { entity_id: id });
    } else if (a === "select" && id) {
      this._hold(id, v);
      h.callService("select", "select_option", { entity_id: id, option: v });
    } else if (a === "number" && id) {
      this._hold(id, parseFloat(v));
      h.callService("number", "set_value", { entity_id: id, value: parseFloat(v) });
    } else if (a === "press" && id) {
      h.callService("button", "press", { entity_id: id });
    } else if (a === "ksupdate" && id) {
      this._ksUpdate(id);
    } else if (a === "reload") {
      var rl = this._device ? this._dev("button", "reload_page") : null;
      if (rl) h.callService("button", "press", { entity_id: rl }); else window.location.reload();
    } else if (a === "pref") {
      if (k === "theme" || k === "theme_night") return this._chooseTheme(k, v);
      Prefs.set(k, v);
    } else if (a === "prefbool") {
      Prefs.set(k, v === "1");
    } else if (a === "wsource") {
      try { window.localStorage.setItem(k, v); } catch (e) { /* ignore */ }
      if (k.indexOf(WEATHER_KEY) === 0) syncTouch("weather", k.slice(WEATHER_KEY.length));
      window.dispatchEvent(new CustomEvent("echo-show-prefs", { detail: { key: "weather_source", value: parseInt(v, 10) } }));
    } else if (a === "mroom") {
      Prefs.set("media_room", v || "");
    } else if (a === "ntest") {
      if (window.echoNotify) {
        window.echoNotify.show({ title: "Test alert", kicker: "Echo Show Dashboard", severity: "moderate", sound: false, message: "This is what an alert looks like on this display.\n\nTap Dismiss to close it." });
      }
      return;
    } else if (a === "nreset") {
      if (window.echoNotify) window.echoNotify.resetDismissed();
    } else if (a === "clean") {
      this._clean();
      return;
    } else if (a.indexOf("ks-") === 0) {
      this._ksAct(a, el);
      return;
    }
    this._refresh(true);
  };

  EchoShowSettings.prototype._slide = function (v) {
    const d = this._drag, tr = d.el;
    const min = +tr.dataset.min, max = +tr.dataset.max;
    if (tr.dataset.kind === "timer-level") v = timerLevel(timerGain(v));
    d.v = v;
    tr.style.setProperty("--level", (100*(v-min)/(max-min))+"%");
    tr.querySelector(".fill").style.transform = "scaleX(" + ((v - min) / (max - min)).toFixed(3) + ")";
    tr.querySelector(".v").textContent = v + tr.getAttribute("data-unit");
  };
  EchoShowSettings.prototype._commitSlide = function () {
    var d = this._drag, kind = d.el.getAttribute("data-kind");
    clearTimeout(d.timer);
    d.timer = null;
    if (d.v === undefined || d.v === d.lastSent) return;
    d.sent = performance.now();
    d.lastSent = d.v;
    if (kind === "timer-level") { this._ksSet(d.id, timerGain(d.v)); return; }
    if (kind === "ks-percent") { this._ksSet(d.id, d.v); return; }
    if (kind === "pref-level") { Prefs.set(d.id, d.v); return; }
    if (kind === "speaker") {
      const st = this._st(d.id);
      if (!st || st.attributes.is_volume_muted || ["unknown","unavailable"].includes(st.state)) return;
      this._hold(d.id, d.v);
      this._hass.callService("media_player", "volume_set", {entity_id:d.id, volume_level:d.v / 100}).catch(() => {
        delete this._local[d.id];
        this._soundError = "Could not reach the room speaker.";
        this._refresh(false);
      });
      return;
    }
    if (kind !== "ks") this._hold(d.id, d.v);
    if (kind === "ks") { this._ksSet(this._ksKey(d.id), d.v / 100); return; }
    if (kind === "light") {
      // KS controls the same screen (or adaptive ceiling) as the HA light.
      const {id, v} = d, request = this._local[id];
      const fallback = () => {
        if (this._local[id] !== request) return;
        const level = v <= 0 ? {brightness:1} : {brightness_pct:v};
        this._hass.callService("light", "turn_on", {entity_id:id, ...level});
      };
      if (!window.kioskSatellite?.setBrightness) return fallback();
      try {
        Promise.resolve(window.kioskSatellite.setBrightness(Math.max(1/255, v/100)))
          .then(ok => { if (ok === false) fallback(); }, fallback);
      } catch { fallback(); }
    } else {
      this._hass.callService("number", "set_value", { entity_id: d.id, value: d.v });
    }
  };

  // Cleaning mode: black screen that swallows touches for 30 s.
  EchoShowSettings.prototype._clean = function () {
    var self = this, el = document.createElement("div"), left = 30;
    el.className = "clean";
    el.innerHTML = '<ha-icon icon="mdi:spray-bottle"></ha-icon><div class="big">30</div><div class="sm">Touch is off while you clean the screen</div>';
    this.shadowRoot.appendChild(el);
    var big = el.querySelector(".big");
    this._cleanTick = setInterval(function () {
      left--;
      big.textContent = left;
      if (left <= 0) { clearInterval(self._cleanTick); el.remove(); }
    }, 1000);
  };

  EchoShowSettings.prototype.disconnectedCallback = function () {
    this._generation++;
    this._started = false;
    this._dash = this._drag = null;
    badgeDetach(this);
    clearInterval(this._cleanTick);
    this._themeNotice?.remove();
    this.shadowRoot?.querySelector(".clean")?.remove();
    if (current === this) current = null;
  };

  var current = null;
  if (!customElements.get("echo-show-settings")) customElements.define("echo-show-settings", EchoShowSettings);

  function navigateView(path) {
    window.history.pushState(null, "", path);
    window.dispatchEvent(new Event("location-changed", { bubbles:true, composed:true }));
  }

  // Existing action: settings shortcuts use the same destination as the new gear.
  let nextSettingsTab = null;
  function openSettings(card, options) {
    nextSettingsTab = options?.tab === "timers" ? "timers" : null;
    const dash = window.EchoShowPage?.dashboard || window.location.pathname.split("/")[1] || "lovelace";
    navigateView("/" + dash + "/settings");
  }

  // ---------- timer overlay ----------
  // A big countdown floating over the weather / media pages while timers run. The card
  // puts one inside its root element and calls update(hass, [timer ids]) on changes.

  var OV_STYLE = [
    ":host{position:absolute;z-index:6;display:block;pointer-events:auto;font-family:var(--es-font,var(--ha-font-family-body,Roboto,'Helvetica Neue',Arial,sans-serif));color:#fff;-webkit-tap-highlight-color:transparent;}",
    ":host([hidden]){display:none;}",
    ":host(.top-right){top:2.4vh;right:2.6vh;}",
    ":host(.top-left){top:2.4vh;left:2.6vh;}",
    ":host(.bottom-right){bottom:13.5vh;right:2.6vh;}",
    ":host(.bottom-left){bottom:13.5vh;left:2.6vh;}",
    ":host(.media){top:11vh;left:1.4vh;}",
    ".box{min-width:27vw;max-width:34vw;background:var(--es-ov,rgba(10,14,28,1));border:1px solid rgba(255,255,255,.14);border-radius:2.8vh;box-shadow:0 1.6vh 4vh rgba(0,0,0,.5);padding:1vh 2.2vh;box-sizing:border-box;cursor:pointer;}",
    ".t{display:flex;align-items:center;padding:1vh 0;}",
    ".t + .t{border-top:1px solid rgba(255,255,255,.1);}",
    ".ring{flex:0 0 auto;width:7vh;height:7vh;margin-right:1.8vh;}",
    ".ring circle{fill:none;stroke-width:9;}",
    ".tx{flex:1 1 auto;min-width:0;}",
    ".nm{font-size:2.6vh;opacity:.8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
    ".tm{font-size:6.4vh;line-height:1.05;font-weight:400;font-variant-numeric:tabular-nums;letter-spacing:.01em;}",
    ".t.paused .tm{opacity:.55;}",
    ".t.done .tm{color:#ff6b61;animation:eto-blink 1s steps(1) infinite;}",
    ".t.done .nm{color:#ff8a80;opacity:1;}",
    "@keyframes eto-blink{50%{opacity:.3;}}",
  ].join("");

  function fmtClock(sec) {
    sec = Math.max(0, Math.ceil(sec));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    var ss = (s < 10 ? "0" : "") + s;
    return h > 0 ? h + ":" + (m < 10 ? "0" : "") + m + ":" + ss : m + ":" + ss;
  }

  function EchoTimerOverlay() {
    var self = Reflect.construct(HTMLElement, [], EchoTimerOverlay);
    self._items = [];
    return self;
  }
  EchoTimerOverlay.prototype = Object.create(HTMLElement.prototype);
  EchoTimerOverlay.prototype.constructor = EchoTimerOverlay;
  Object.setPrototypeOf(EchoTimerOverlay, HTMLElement);

  EchoTimerOverlay.prototype.connectedCallback = function () {
    var self = this;
    if (!this.shadowRoot) {
      var root = this.attachShadow({ mode: "open" });
      root.innerHTML = "<style>" + OV_STYLE + EchoFocus.css.alerts + '</style><div class="box" role="button"></div>';
      this._box = root.querySelector(".box");
      this._box.addEventListener("click", function (ev) {
        ev.stopPropagation();
        const alarm = ev.target.closest("[data-press]");
        if (alarm) {
          lastHass.callService("button", "press", { entity_id: alarm.dataset.press });
          return;
        }
        const btn = ev.target.closest("[data-finish]");
        if (btn) {
          if (self._busy) return;
          self._busy = true;
          // Some kiosks silence the entire group even for a single timer ID.
          // Keep the other rows actionable until the user has handled them.
          const done = self._finished();
          const item = done.find((i) => i.t.id === btn.dataset.id);
          const all = btn.dataset.finish === "all";
          if (!all && !item) {
            self._busy = false;
            return;
          }
          const live = self._items.some((i) => i.s === "done" && (all || i.t.id === item.t.id));
          const stop = live ? Timers.stop(all ? undefined : item.t.id) : Promise.resolve();
          stop
            .then(() => {
              self._pendingDone = all ? [] : done.filter((i) => i !== item);
              if (btn.dataset.finish === "more") return Timers.start(item.t.name || "", 60);
            })
            .catch(() => {
              self._pendingDone = done;
              self._problem = "Couldn’t update timers. Check connection.";
            })
            .finally(() => {
              self._busy = false;
              Timers.refresh();
              self._paint();
            });
        } else if (!self.classList.contains("finished") && self.path) navigate(self.path);
      });
      this._onPrefs = function () {
        self._place();
        self._paint();
      };
    }
    window.addEventListener("echo-show-prefs", this._onPrefs);
    if (!this._unsub)
      this._unsub = Timers.subscribe(function () {
        self._fromList();
      });
    this._place();
    this._fromList();
  };
  EchoTimerOverlay.prototype.disconnectedCallback = function () {
    window.removeEventListener("echo-show-prefs", this._onPrefs);
    if (this._unsub) { this._unsub(); this._unsub = null; }
    if (this._tick) { untick(this._tick); this._tick = null; }
  };
  // "auto" lets each page pick a spot that doesn't cover its controls (attribute auto-pos).
  EchoTimerOverlay.prototype._place = function () {
    var pos = "auto";
    this.classList.toggle("custom", !!pos && pos !== "auto" && pos !== "off");
    if (pos === "auto" || !pos) pos = this.getAttribute("auto-pos") || "top-right";
    ["top-right", "top-left", "bottom-right", "bottom-left", "media"].forEach(function (c) {
      this.classList.toggle(c, c === pos);
    }, this);
  };

  // The page's card passes every hass update; the list itself comes from this display's Kiosk Satellite.
  EchoTimerOverlay.prototype.update = function (hass) {
    if (hass && !lastHass) {
      lastHass = hass;
      activeTheme = null;
      applyTheme();
    }
    lastHass = hass || lastHass;
    Timers.hass(hass);
    // Kiosk timer events already call _fromList, and active times have a tick.
    // Only HA alarm state can change the overlay between timer events.
    if (this._unsub && hass?.echoIndex && this._alarmIndex === hass.echoIndex &&
        !this._snoozeActive && ![...hass.echoChanges].some(id=>/_(alarm_ringing|alarm_snoozed_until)(?:_\d+)?$/.test(id))) return;
    this._alarmIndex = hass?.echoIndex;
    this._paint();
  };
  EchoTimerOverlay.prototype._fromList = function () {
    var items = Timers.list().map(function (t) {
      return { s: t.finished ? "done" : t.active ? "active" : "paused", n: tmLabel(t), t: t, dur: t.total };
    });
    var order = { done: 0, active: 1, paused: 2 },
      now = Date.now();
    items.sort(function (a, b) {
      return order[a.s] - order[b.s] || tmLeft(a.t, now) - tmLeft(b.t, now);
    });
    this._items = items;
    this._paint();
    var self = this, live = items.some(function (i) { return i.s === "active"; });
    if (live && !this._tick) this._tick = tick(function () { self._paint(); }, 1000);
    if (!live && this._tick) { untick(this._tick); this._tick = null; }
  };

  EchoTimerOverlay.prototype._finished = function () {
    const live = this._items.filter((it) => it.s === "done");
    return live.concat((this._pendingDone || []).filter((it) => !this._items.some((i) => i.t.id === it.t.id)));
  };

  EchoTimerOverlay.prototype._paint = function () {
    if (!this._box) return;
    const done = this._finished();
    const strip =
      !done.length && this._items.length && Prefs.get("overlay") !== "off" && !this.hasAttribute("finished-only");
    const slug = ownDevice(lastHass),
      states = lastHass && lastHass.states;
    const entity = (domain, suffix) => slug && states && states[devEnt(lastHass, slug, domain, suffix)];
    const ringing = entity("binary_sensor", "alarm_ringing"),
      until = entity("sensor", "alarm_snoozed_until");
    const ring = ringing && ringing.state === "on",
      snoozed = until && Date.parse(until.state) > Date.now();
    this._snoozeActive = snoozed;
    const alarm = ring || snoozed;
    const press = (kind, label) => {
      const b = entity("button", kind + "_alarm");
      return b ? '<button data-press="' + esc(b.entity_id) + '">' + label + "</button>" : "";
    };
    const showAlarm = alarm && !done.length && (ring || !this.hasAttribute("finished-only"));
    this.hidden = !strip && !done.length && !showAlarm;
    this.classList.toggle("finished", !!done.length || !!ring);
    if (this.parentElement) {
      const reserve = !done.length && !ring && !!(strip || showAlarm);
      this.parentElement.classList.toggle("withStrip", reserve);
      this.parentElement.classList.toggle(
        "stripTop",
        !!(reserve && this.classList.contains("custom") && /^top/.test(Prefs.get("overlay")))
      );
    }
    if (this.hidden) return;
    let h = "";
    if (done.length) {
      const button = (a, id, label) =>
        '<button data-finish="' + a + '" data-id="' + esc(id) + '">' + label + "</button>";
      h =
        '<div class="finishTitle">✓ &nbsp; ' +
        (done.length === 1 ? "Timer finished" : done.length + " timers finished") +
        '</div><div class="doneList">' +
        done
          .map(
            (it) =>
              '<div class="finishedRow"><strong>' +
              esc(it.n) +
              "</strong>" +
              button("more", it.t.id, "+1 min") +
              button("stop", it.t.id, "Stop") +
              "</div>"
          )
          .join("") +
        "</div>" +
        (done.length > 1 ? button("all", "", "Stop all finished") : "") +
        esc(this._problem || "");
    } else {
      this._problem = "";
      if (showAlarm && ring)
        h =
          '<div class="finishTitle">Alarm ringing</div><div class="finishedRow"><strong>' +
          new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) +
          "</strong>" +
          press("snooze", "Snooze") +
          press("stop", "Stop") +
          "</div>";
      else {
        if (showAlarm)
          h =
            '<div class="snooze">Snoozed until ' +
            new Date(until.state).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) +
            press("stop", "Stop") +
            "</div>";
        const limit = showAlarm ? 2 : 3;
        if (strip)
          h +=
            this._items
              .slice(0, limit)
              .map((it, i) => {
                const rem = tmLeft(it.t, Date.now()),
                  pct = clamp(rem / (it.dur || 1), 0, 1) * 100;
                return (
                  '<div class="t ' +
                  it.s +
                  '"><span class="nm">' +
                  esc(it.n) +
                  (it.s === "paused" ? " · Paused" : "") +
                  '</span><b class="tm">' +
                  fmtClock(rem) +
                  '</b><i style="width:' +
                  pct +
                  '%"></i></div>'
                );
              })
              .join("") + (this._items.length > limit ? "<b>+" + (this._items.length - limit) + "</b>" : "");
      }
    }
    if (h !== this._last) {
      this._box.innerHTML = h;
      this._last = h;
    }
  };

  if (!customElements.get("echo-timer-overlay")) customElements.define("echo-timer-overlay", EchoTimerOverlay);

  // ---------- volume level on screen ----------
  // Kiosk Satellite changes the volume without Android's own volume panel (for example from the
  // Echo Volume Buttons plugin in ks-plugin/, a voice command or an automation), so this shows
  // a short level bar whenever this display's number.<device>_volume / _assistant_volume /
  // _media_volume changes. Direct drags also preview the requested level immediately.
  var HUD_CH = [
    { s: "volume", n: "Echo speaker", i: "mdi:volume-high" },
    { s: "assistant_volume", n: "Voice replies", i: "mdi:account-voice" },
    { s: "media_volume", n: "Echo music", i: "mdi:music-note" },
  ];
  var HUD_STYLE = [
    ":host{position:fixed;z-index:9999;bottom:12vh;left:50%;transform:translate(-50%,2vh);opacity:0;pointer-events:none;transition:opacity .07s ease,transform .07s ease;font-family:var(--es-font,var(--ha-font-family-body,Roboto,'Helvetica Neue',Arial,sans-serif));color:#fff;}",
    ":host(.on){opacity:1;transform:translate(-50%,0);}",
    ".box{display:flex;align-items:center;gap:2vh;min-width:52vw;padding:2.6vh 3.5vh;box-sizing:border-box;background:var(--es-ov,rgba(10,14,28,1));border:1px solid rgba(255,255,255,.14);border-radius:4vh;box-shadow:0 1.6vh 4vh rgba(0,0,0,.5);}",
    "ha-icon{--mdc-icon-size:4.4vh;width:4.4vh;height:4.4vh;display:inline-flex;color:var(--es-hi,#ffb340);flex:0 0 auto;}",
    ".mid{flex:1 1 auto;min-width:0;}",
    ".nm{font-size:3vh;opacity:.95;margin-bottom:1vh;}",
    ".tr{height:1.2vh;border-radius:.6vh;background:rgba(255,255,255,.16);overflow:hidden;}",
    ".fill{height:100%;border-radius:.6vh;background:linear-gradient(90deg,var(--es-acc1,#ffab2e),var(--es-acc2,#ff8a00));}",
    ".pc{font-size:3.6vh;font-variant-numeric:tabular-nums;min-width:8vh;text-align:right;}",
  ].join("");
  function EchoVolumeHud() { return Reflect.construct(HTMLElement, [], EchoVolumeHud); }
  EchoVolumeHud.prototype = Object.create(HTMLElement.prototype);
  EchoVolumeHud.prototype.constructor = EchoVolumeHud;
  Object.setPrototypeOf(EchoVolumeHud, HTMLElement);
  EchoVolumeHud.prototype.connectedCallback = function () {
    if (this.shadowRoot) return;
    var root = this.attachShadow({ mode: "open" });
    root.innerHTML = "<style>" + HUD_STYLE + '</style><div class="box"><ha-icon></ha-icon><div class="mid"><div class="nm"></div><div class="tr"><div class="fill"></div></div></div><div class="pc"></div></div>';
  };
  EchoVolumeHud.prototype.show = function (ch, pct) {
    var r = this.shadowRoot;
    if (!r) return;
    pct = Math.round(clamp(pct, 0, 100));
    const icon = r.querySelector("ha-icon"), name = r.querySelector(".nm");
    const glyph = ch.s === "volume" && pct === 0 ? "mdi:volume-off" : ch.i;
    if (icon.getAttribute("icon") !== glyph) icon.setAttribute("icon", glyph);
    if (name.textContent !== ch.n) name.textContent = ch.n;
    r.querySelector(".fill").style.width = pct + "%";
    r.querySelector(".pc").textContent = pct + "%";
    this.classList.add("on");
    var self = this;
    clearTimeout(this._t);
    this._t = setTimeout(function () { self.classList.remove("on"); }, 1600);
  };
  if (!customElements.get("echo-volume-hud")) customElements.define("echo-volume-hud", EchoVolumeHud);

  const hud = { seen: {}, local: null, speaker: null };
  function showLevel(ch, value) {
    if (document.hidden || REST.on || Prefs.get("volume_hud") === "off") return;
    if (!hud.el?.isConnected) {
      hud.el = document.createElement("echo-volume-hud");
      document.body.appendChild(hud.el);
    }
    hud.el.show(ch, value);
  }
  // A delayed HA echo from an earlier drag position must not pull the HUD
  // backwards. Release the preview on confirmation or after a short timeout.
  const previews = new Map();
  function previewVolume(hass, id, value) {
    if (!id) return;
    const channel = hud.local?.find(x => x.id === id)?.ch;
    if (!channel && (!id.startsWith("media_player.") || hass.states[id]?.attributes.is_volume_muted)) return;
    const pct = Math.round(value);
    previews.set(id, {pct, until:Date.now()+650});
    showLevel(channel || {n:entName(hass,id), i:"mdi:music-note"}, pct);
  }
  function watchVolume() {
    const hass = findHass();
    if (!hass?.states || REST.on) return;
    if (!hud.local) {
      hud.local = [];
      Promise.all([echoDisplayName(), dashboardConfig(hass)]).then(([name, config]) => {
        const slug = resolveDevice(hass, name, config.echo_show);
        hud.speaker = musicTarget(name, config.echo_show);
        hud.local = HUD_CH.map(ch => ({ ch, id:devEnt(hass,slug,"number",ch.s) })).filter(x=>x.id);
        watchVolume();
      });
      return;
    }
    const channels = hud.speaker ? hud.local.concat({ id:hud.speaker }) : hud.local;
    for (const {ch,id} of channels) {
      const st = hass.states[id], prev = hud.seen[id];
      hud.seen[id] = st;
      if (!st || !prev || st === prev || [st.state,prev.state].some(v=>v==="unknown" || v==="unavailable")) continue;
      const level = state => ch ? num(state.state) : state.attributes.volume_level * 100;
      const v = level(st), old = level(prev);
      if (!Number.isFinite(v) || !Number.isFinite(old)) continue;
      if (Math.abs(Date.now() - Date.parse(st.last_updated || st.last_changed)) > 10000) continue;
      const muted = !ch && st.attributes.is_volume_muted;
      if (v === old && (ch || muted === prev.attributes.is_volume_muted)) continue;
      const preview = previews.get(id);
      if (preview && !muted && Date.now() < preview.until) {
        if (Math.round(v) === preview.pct) previews.delete(id);
        continue;
      }
      previews.delete(id);
      showLevel(ch || {n: entName(hass,id) + (muted ? " · Muted" : ""), i:muted ? "mdi:volume-off" : "mdi:music-note"}, v);
    }
  }
  if (window.EchoShowPage?.stateEvents) {
    window.addEventListener("echo-hass", watchVolume);
    if (findHass()) watchVolume();
  } else setInterval(watchVolume, 200);

  // ---------- public API ----------
  window.EchoShow = {
    version: VERSION,
    prefs: Prefs,
    timerEntry, timerPresets, timerLevel, timerGain, previewVolume,
    openSettings: openSettings,
    settingsOpen: function () { return !!current; },
    displayName: echoDisplayName,
    devEnt: devEnt,
    timers: Timers,
    timerBadges: badgeUpdate,
    timerBadgesDetach: badgeDetach,
    runDots: runDots,
    tick: tick,                   // setInterval that rests while the screensaver covers the page
    untick: untick,
    resting: function () { return REST.on; },
    onWake: function (fn) { REST.wake.push(fn); },
    ownArea: ownArea,
    displayAreas: displayAreas,
    areaOf: areaOf,
    entName: entName,
    // echo-weather-card: its source was picked on the card (key: its localStorage key).
    saveWeatherSource: function (key) { if (key.indexOf(WEATHER_KEY) === 0) syncTouch("weather", key.slice(WEATHER_KEY.length)); },
    // This display's Kiosk Satellite entity prefix (Promise), as the settings panel finds it.
    deviceSlug: function (hass) {
      return Promise.all([echoDisplayName(), dashboardConfig(hass)]).then(function (r) {
        return resolveDevice(hass, r[0], (r[1] || {}).echo_show);
      }, function () { return null; });
    },
    // Only automatic idle returns use this route. The Weather button stays literal.
    idleReturn: async function (card, navigate) {
      const path = card._config.idle_path, last = card._lastAct;
      let target = path;
      try {
        const Media = customElements.get("echo-media-card");
        if (Media?.defaultPlaying && /\/weather$/.test(path)) {
          const [dash, name] = await Promise.all([dashboardConfig(card._hass), echoDisplayName()]);
          for (const view of dash.views || []) {
            const media = cardsOfType({views:[view]}, "custom:echo-media-card")[0];
            if (!media || !view.path) continue;
            const slug = resolveDevice(card._hass, name, dash.echo_show);
            if (Media.defaultPlaying(media, card._hass, name, slug)) {
              target = path.slice(0, path.lastIndexOf("/") + 1) + view.path;
            }
            break;
          }
        }
      } catch (e) { console.warn("Media idle return", e); }
      if (card.isConnected && last === card._lastAct) navigate(target);
    },
    mediaStatus: null,            // set by echo-media-card
    theme: function () { return themeById(activeTheme); },
    themes: THEMES,
  };
  if (window.console && console.info) console.info("echo-show-common " + VERSION);
})();
