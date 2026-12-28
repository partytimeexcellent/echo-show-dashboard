// The cards rest behind Kiosk Satellite's screensaver, and Follow what's playing passes over rooms with
// their own display.   NODE_PATH=$(npm root -g) node test/rest-follow.js
const { chromium } = require("playwright");
const path = require("path");
(async () => {
  const b = await chromium.launch();
  const url = "file://" + path.join(__dirname, "index.html");
  const errs = [];
  let fail = 0, p;
  const fresh = async () => {
    if (p) await p.context().close();
    p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
    p.on("pageerror", (e) => errs.push(e.message));
  };
  const check = (ok, m) => { console.log((ok ? "ok   " : "FAIL ") + m); if (!ok) fail++; };
  const wait = (ms) => p.waitForTimeout(ms);
  const open = async (q) => { await p.goto(url + q); await p.reload(); await wait(1000); };
  const saver = (active, view) => p.evaluate(([active, view]) => window.dispatchEvent(new CustomEvent("kiosksatellite:kiosk-state", { detail: { screensaver: { active, view } } })), [active, view]);
  const main = () => p.evaluate(() => [...card.shadowRoot.children].filter((e) => e.tagName !== "STYLE").map((e) => e.textContent).join(" "));
  const moves = async () => { const a = await main(); await wait(1300); return a !== await main(); };

  // ---------- resting ----------
  await fresh();
  await open("?echo_display=Kitchen%20Echo%20Show%208&kiosk&noothers#clock-timers");
  await p.evaluate(() => EchoShow.timers.start("pasta", 600));
  await wait(400);
  check(await moves(), "a running timer counts down");
  await saver(true, "clock");
  check(!(await moves()), "it stops repainting behind the screensaver");
  check(await p.evaluate(() => EchoShow.resting()), "resting() says so");
  const before = await main();
  await saver(false, null);
  check(before !== await main(), "and is right at once when the page shows again");
  check(await moves(), "then carries on");
  await saver(true, "dim");
  check(await moves(), "Dim leaves the page in view: it keeps counting");
  await saver(true, "dashboard");
  check(await moves(), "so does the Home Assistant Dashboard screensaver");
  await saver(true, "clock");
  await p.mouse.click(640, 20);
  check(await moves(), "a touch ends the rest");
  await saver(true, "clock");
  await p.evaluate(() => window.dispatchEvent(new CustomEvent("kiosksatellite:screensaverstop")));
  check(await moves(), "so does the screensaver stopping");
  await saver(true, "clock");
  await p.evaluate(() => { ksTimers[0].ends = Date.now() + 300; });
  await wait(1200);
  check(/done/i.test(await main()), "a timer that ends behind the screensaver still shows as done");
  await saver(false, null);

  await fresh();
  await open("?echo_display=Kitchen%20Echo%20Show%208&kiosk#clock-stopwatch");
  await p.evaluate(() => card.shadowRoot.querySelector('[data-sw="right"]').click());
  const sw = () => p.evaluate(() => card._swD.textContent);
  await wait(300);
  await saver(true, "clock");
  await wait(100);
  let a = await sw(); await wait(500);
  check(a === await sw(), "the stopwatch rests");
  await saver(false, null);
  await wait(100);
  const c = await sw(); await wait(200);
  check(c !== a && c !== await sw(), "and catches up");

  // ---------- follow ----------
  const setup = (o) => p.evaluate((o) => {
    const st = Object.assign({}, card.hass.states), R = { entities: {}, devices: {} };
    const add = (id, dev, area, maker, state, attrs) => { R.entities[id] = { entity_id: id, device_id: dev, area_id: null }; R.devices[dev] = { id: dev, name: dev, area_id: area, manufacturer: maker }; st[id] = { entity_id: id, state, attributes: attrs || {}, last_changed: new Date().toISOString(), last_updated: new Date().toISOString() }; };
    const song = (id) => ({ media_title: "Song", volume_level: 0.2, supported_features: 0, group_members: [id] });
    ["kitchen", "bedroom", "living_room", "garage"].forEach((r) => add("media_player." + r, "sonos_" + r, r, "Sonos", (o.playing || []).includes(r) ? "playing" : "idle", song("media_player." + r)));
    if (o.group) { st["media_player.living_room"].attributes.group_members = ["media_player.bedroom", "media_player.living_room"]; }
    add("light.kitchen_echo_show_8_screen", "k8", "kitchen", "kiosk_satellite", "on");
    add("light.bedroom_echo_show_5_screen", "b5old", "bedroom", "kiosk_satellite", "unavailable");
    add("light.bedroom_echo_show_5_screen_2", "b5", "bedroom", "kiosk_satellite", o.bedOff ? "unavailable" : "on");
    add("light.living_room_echo_dot_led_control", "dot", "living_room", "kiosk_satellite", "on");
    add("light.garage_tv_screen", "tv", "garage", "Acme", "on");
    card.setConfig({ players: ["kitchen", "bedroom", "living_room", "garage"].map((r) => ({ name: r, entity: "media_player." + r })), default_player: "media_player.kitchen", follow_all: !!o.all });
    card._sel = -1; card._manual = false;
    card.hass = Object.assign({}, card.hass, { states: st, entities: R.entities, devices: R.devices });
    return card._room().name;
  }, o);
  await fresh();
  await open("?echo_display=Kitchen%20Echo%20Show%208#media");
  check(await setup({ playing: ["bedroom"] }) === "kitchen", "Bedroom has its own display: stays on Kitchen");
  check(await setup({ playing: ["bedroom", "garage"] }) === "garage", "goes past it to the Garage");
  check(await setup({ playing: ["bedroom", "living_room"] }) === "living_room", "an Echo Dot isn't a display");
  check(await setup({ playing: ["bedroom", "living_room"], group: true }) === "bedroom", "a free room grouped with the Bedroom shows the group");
  check(await setup({ playing: ["bedroom"], bedOff: true }) === "bedroom", "an offline display doesn't count");
  check(await setup({ playing: ["bedroom"], all: true }) === "bedroom", "follow_all: true follows it as before");
  check(await setup({ playing: ["kitchen", "garage"] }) === "kitchen", "this room first while it plays");
  await p.evaluate(() => EchoShow.prefs.set("media_room", "media_player.bedroom"));
  check(await setup({ playing: ["bedroom"] }) === "bedroom", "a room picked for this display shows even with another display there");

  check(!errs.length, "no page errors " + errs.join("; "));
  await b.close();
  process.exit(fail ? 1 : 0);
})();
