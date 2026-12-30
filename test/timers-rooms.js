// Kiosk Satellite 2026.11.38's timer calls (getTimers / controlTimer / startTimer), Home Assistant 2026.12's
// timer_list entities (this display off the kiosk, the other kiosks' timers on the Clock page), and the
// per-display choices kept in Home Assistant. Fakes in index.html.
//   NODE_PATH=$(npm root -g) node test/timers-rooms.js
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
  const shot = (n) => p.screenshot({ path: path.join(__dirname, "screenshots", n + ".png") });
  const open = async (q) => { await p.goto(url + q); await p.reload(); await wait(900); };
  const click = (sel) => p.evaluate((s) => { const e = card.shadowRoot.querySelector(s); if (!e) throw new Error("missing " + s); e.click(); }, sel);
  const got = (k) => p.evaluate((k) => calls.filter((c) => c[0] === k).map((c) => c.slice(1)), k);
  const main = () => p.evaluate(() => card.shadowRoot.querySelector(".main").textContent);
  const others = () => p.evaluate(() => [...card.shadowRoot.querySelectorAll(".ot")].map((e) => e.querySelector(".or").textContent + "|" + e.querySelector(".on").textContent + "|" + e.querySelector(".oc").textContent));
  const id = (n) => p.evaluate((n) => ksTimers.filter((t) => t.name === n)[0].timer_id, n);
  const fits = () => p.evaluate(() => {
    const r = card.shadowRoot, m = r.querySelector(".main").getBoundingClientRect(), bad = [];
    r.querySelectorAll(".tile").forEach((t) => { const k = [...t.children], tr = t.getBoundingClientRect();
      k.forEach((c, i) => { const cr = c.getBoundingClientRect(); if (cr.bottom > tr.bottom + 1 || cr.top < tr.top - 1) bad.push(c.className + " outside"); if (i && cr.left < k[i - 1].getBoundingClientRect().right - 1 && cr.top < k[i - 1].getBoundingClientRect().bottom - 1) bad.push(c.className + " overlaps"); });
      if (tr.bottom > m.bottom + 1 && !t.closest(".mgrid")) bad.push("tile below main"); });
    return bad;
  });

  // ---- on the kiosk ----
  await fresh();
  await open("?kiosk&tl#clock-timers");
  check(/Pasta/.test(await main()) && !(await got("esphome")).length, "kiosk: getTimers(), nothing through esphome actions");
  let o = await others();
  check(o.length === 2 && /^Office Echo Show 8\|Laundry\|2[45]:/.test(o[0]) && /^Bedroom\|10 min timer\|4:00/.test(o[1]), "other kiosks: named by area, by device where two share one; cancelled left out " + JSON.stringify(o));
  await shot("rooms-two"); check(!(await fits()).length, "two timers + row fit " + (await fits()));
  const pasta = await id("pasta");
  await click('.rb.pause[data-act][data-id="' + pasta + '"]'); await wait(200);
  check((await got("js")).some((c) => c[0] === "pause" && c[1] === pasta), "pause -> controlTimer");
  await click('.rb.play[data-act][data-id="' + pasta + '"]'); await wait(200);
  await p.evaluate((i) => EchoShow.timers.control(i, "add", 300), pasta); await wait(200);
  let set = (await got("js")).filter((c) => c[0] === "set")[0];
  check(set && set[2].minutes === 10 && set[2].hours === 0, "+5 min on 5:1x left -> set to 10 min " + JSON.stringify(set));
  await click(".corner.plus"); await wait(300); await shot("rooms-add"); check(!(await fits()).length, "adder + two timers + row fit " + (await fits()));
  await click('.namedGrid [data-name="Pasta"]'); await wait(300);
  let st = (await got("js")).filter((c) => c[0] === "start");
  check(st.length === 1 && st[0][1].name === "Pasta" && st[0][1].minutes === 10, "a second Pasta keeps its name " + JSON.stringify(st));
  await click('.rb.play[data-oact][data-id="BED1"]'); await wait(200);
  let tl = await got("timer_list");
  check(tl.length === 1 && tl[0][0] === "unpause_timer" && tl[0][1].timer_id === "BED1" && /bedroom/.test(tl[0][2]), "resume a Bedroom timer from here " + JSON.stringify(tl));
  await click('.rb[data-oact="cancel"][data-id="OFF1"]'); await wait(200);
  check((await others()).length === 1, "cancel an Office timer: it leaves the row");
  check(await p.evaluate(() => { const e = card.parentNode; e.removeChild(card); const n = Object.values(tlSubs).reduce((a, l) => a + l.length, 0); e.appendChild(card); return n; }) === 0, "no timer list subscriptions while the page is away");
  await wait(200); check((await others()).length === 1, "...and back on return");
  await p.evaluate(() => { states["timer_list.bedroom_bedroom_echo_show_5_timers"].state = "unavailable"; ksChanged(); }); await wait(100);
  check((await others()).length === 0, "a kiosk whose list goes unavailable drops out");
  await p.evaluate(() => { put(S("timer_list.bedroom_bedroom_echo_show_5_timers", "1")); ksChanged(); }); await wait(200);
  check((await others()).length === 1, "...and is subscribed again when it returns");
  await p.evaluate(() => { const e = "timer_list.bedroom_bedroom_echo_show_5_timers"; tlLists[e] = []; tlAdd(e, "B2", "Tea", 60, 0, "finished"); tlChanged(e); }); await wait(100);
  check(/^Bedroom\|Tea\|Done/.test((await others())[0]), "another kiosk's finished timer says Done");
  await p.evaluate(() => { const e = "timer_list.bedroom_bedroom_echo_show_5_timers"; tlLists[e][0].ended_at = new Date(Date.now() - 61000).toISOString(); tlChanged(e); }); await wait(100);
  check((await others()).length === 0, "...for a minute");

  // without the row, at each number of columns
  for (const [q, add, n] of [["&notimers", 0, "none"], ["&notimers&tdone", 1, "one"], ["", 1, "two"], ["&notimers&many", 1, "many"], ["&notimers&many", 0, "many tiles"]]) {
    await open("?kiosk&tl&noothers" + q + "#clock-timers");
    if (add) { await click(".corner.plus"); await wait(300); }
    await shot("norow-" + n.replace(" ", "-")); check(!(await fits()).length, "no row, " + n + (add ? " + new timer" : "") + ": fits " + (await fits()));
  }
  await open("?kiosk&tl&notimers#clock-timers"); await shot("rooms-none"); check(!(await fits()).length, "new timer page + row fits " + (await fits()));
  await open("?kiosk&tl&many#clock-timers"); await shot("rooms-many"); check(!(await fits()).length, "five timers + row fit " + (await fits()));
  await open("?kiosk&tl&notimers&tdone#clock-timers"); await shot("rooms-done"); check(!(await fits()).length, "ringing timer + row fit " + (await fits()));
  await click('[data-act="stop"]'); await wait(300);
  check((await got("js")).some((c) => c[0] === "dismiss") && !(await got("esphome")).length && await p.evaluate(() => !ksTimers.some(t => t.name === "eggs") && !card.shadowRoot.querySelector('.main [data-act="stop"], .main .tcol')), "Stop -> dismiss");
  await open("?kiosk&tl&notimers&tdone#clock-timers"); await click('[data-act="more"]'); await wait(300);
  st = (await got("js")).map((c) => c[0]).join();
  check(st === "dismiss,start", "+1 min -> dismiss, start (" + st + ")");
  await open("?kiosk#weather"); check(/5:\d\d/.test(await p.evaluate(() => card.shadowRoot.textContent)), "weather button badge counts down");

  // ---- a browser that isn't the kiosk ----
  await fresh();
  await open("?tl#clock-timers");
  check(/Pasta/.test(await main()) && (await others()).length === 2, "browser: this display's timers and the others'");
  const p2 = await id("pasta");
  await click('.rb.pause[data-act][data-id="' + p2 + '"]'); await wait(900);
  tl = await got("timer_list");
  check(tl[0][0] === "pause_timer" && /kitchen/.test(tl[0][2]) && /Paused/.test(await main()), "pause -> timer_list.pause_timer, tile updates");
  await p.evaluate(() => EchoShow.timers.start("", 90)); await wait(900);
  tl = (await got("timer_list")).pop();
  check(tl[0] === "create_timer" && tl[1].name === undefined && tl[1].duration.seconds === 30 && /1 min 30 sec timer/.test(await main()), "start without a name -> create_timer " + JSON.stringify(tl));
  check(await p.evaluate(() => EchoShow.timers.clash(ksTimers[0].timer_id)) === false, "same-name warning is off");
  check((await got("ws")).every((c) => !/user_data/.test(c[0])), "browser: display choices stay in the browser");

  // ---- choices kept in Home Assistant ----
  await fresh();
  const pref = (k) => p.evaluate((k) => EchoShow.prefs.get(k), k);
  const saved = () => p.evaluate(() => JSON.parse(sessionStorage.getItem("fake-user-data") || "{}").echo_show_display_kitchen_echo_show_8);
  await p.addInitScript(() => { const s = localStorage; if (s.getItem("seed") === null) { s.setItem("seed", "1"); s.setItem("echo-show-prefs", JSON.stringify({ media_room: "media_player.kitchen", overlay: "top-left" })); s.setItem("echo-weather-card:source:default", "1"); } });
  await open("?kiosk#weather"); await wait(300);
  let v = await saved();
  check(v && v.prefs.media_room === "media_player.kitchen" && v.prefs.overlay === "top-left" && v.weather.default === "1", "first time: this display's choices are saved " + JSON.stringify(v));
  await p.evaluate(() => { EchoShow.prefs.set("media_follow", false); EchoShow.prefs.set("clock_tab", "stopwatch"); }); await wait(700);
  v = await saved();
  check(v.prefs.media_follow === false && v.prefs.clock_tab === undefined, "a change is saved; the last tab isn't");
  check(await p.evaluate(() => localStorage.getItem("echo-show-prefs-unsaved")) === "{}", "nothing left unsaved");
  // a new address or a reflash: empty browser storage (the test page itself sets theme on load)
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem("seed", "1"); }); await p.reload(); await wait(900);
  check(await pref("media_room") === "media_player.kitchen" && await pref("overlay") === "top-left" && await pref("media_follow") === false, "empty browser: choices come back");
  check(await p.evaluate(() => localStorage.getItem("echo-weather-card:source:default")) === "1" && await p.evaluate(() => card._sourceIndex) === 1, "...the weather source too");
  // changed while Home Assistant doesn't answer, then a reload: the newer local choice wins, the rest comes from Home Assistant
  await p.evaluate(() => { window.HA_DOWN = true; EchoShow.prefs.set("overlay", "off"); }); await wait(600);
  check((await saved()).prefs.overlay === "top-left", "Home Assistant away: not saved yet");
  await p.evaluate(() => { const u = JSON.parse(sessionStorage.getItem("fake-user-data")); u.echo_show_display_kitchen_echo_show_8.prefs.weather_wind = false; sessionStorage.setItem("fake-user-data", JSON.stringify(u)); });
  await p.reload(); await wait(900);
  v = await saved();
  check(await pref("overlay") === "off" && await pref("weather_wind") === false && v.prefs.overlay === "off" && v.prefs.weather_wind === false, "after a reload both are kept and saved");

  // names without friendly_name
  await open("?kiosk&tl#weather");
  const n = await p.evaluate(() => { const h = { states: { "light.a_b": { attributes: {} }, "light.x": { attributes: { friendly_name: "Old" } } }, entities: { "light.a_b": { device_id: "d", name: "Screen" }, "light.c": { device_id: "d", name: "" } }, devices: { d: { name: "Lamp", name_by_user: "Desk" } } };
    return [EchoShow.entName(h, "light.a_b"), EchoShow.entName(h, "light.c"), EchoShow.entName(h, "light.x"), EchoShow.entName(h, "light.some_thing")].join(); });
  check(n === "Desk Screen,Desk,Old,some thing", "entity names without friendly_name " + n);

  check(!errs.length, "no page errors " + errs.join(" | "));
  await b.close();
  process.exit(fail ? 1 : 0);
})();
