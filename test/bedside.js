const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    const page = await browser.newPage({ viewport: { width: 960, height: 480 } });
    const errors = [];
    page.on("pageerror", (e) => console.log(e.message));
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(pathToFileURL(__dirname + "/index.html") + (process.env.COMBINED ? "?combined#bedside" : "#bedside"));
    const click = (id) =>
      page
        .locator('echo-bedside-display main [data-id="' + id + '"]')
        .first()
        .click({ timeout: 3000 });
    await page.waitForFunction(() => window.card?.alarm?.next, null, { timeout: 5000 });
    await page.waitForFunction(() => card.muted === false);
    const mic = page.locator("echo-bedside-display main .homeMic");
    assert(await mic.isVisible());
    assert(await page.evaluate(() => {
      const top = card.main.querySelector(".top");
      return top.scrollWidth <= top.clientWidth;
    }));
    const dock = page.locator("echo-bedside-display .dock");
    assert.deepEqual(await dock.locator(":scope > *").evaluateAll(els => els.map(el => el.offsetWidth)), [294,294,294]);
    assert.doesNotMatch(await dock.innerText(), /Until/i);
    const pct = dock.locator(".pct");
    const startLevel = await pct.innerText();
    await click("mute");
    assert.equal(await pct.innerText(), "0%");
    await click("mute");
    assert.equal(await pct.innerText(), startLevel);
    await dock.locator("input").fill("38");
    assert.equal(await pct.innerText(), "38%");
    await dock.locator("input").fill(startLevel.slice(0,-1));
    await click("mic");
    await page.waitForFunction(() => ksMuted && !card.micBusy);
    assert.match(await mic.getAttribute("aria-label"), /muted/);
    if (process.env.SHOTS) await page.screenshot({ path: "/private/tmp/bs-home.png" });
    await click("mic");
    await page.waitForFunction(() => !ksMuted && !card.micBusy);
    assert.match(await mic.getAttribute("aria-label"), /Microphone on/);
    await page.evaluate(() => {
      for (const key of ["left", "middle", "right"])
        hass.states["light." + key + "_bed_lamp"] = {
          state: "on",
          attributes: { brightness: 105, color_mode: "xy", xy_color: [0.22, 0.35], hs_color: [212, 77] },
        };
      card.hass = hass;
    });
    for (const id of ["alarms", "weather", "lamps", "sounds", "sonos"]) {
      if (id === "sonos") await click("sounds");
      await click(id);
      if (process.env.SHOTS) await page.screenshot({ path: "/private/tmp/bs-" + id + ".png" });
      assert(await page.evaluate(() => card.main.scrollHeight <= card.main.clientHeight + 1), id);
      if (id === "lamps") {
        await page.locator('input[data-range="level1"]').fill("42");
        assert(
          await page.evaluate(() =>
            calls.some(
              ([d, s, x]) =>
                d === "light" &&
                s === "turn_on" &&
                x.entity_id === "light.middle_bed_lamp" &&
                x.brightness_pct === 42,
            ),
          ),
        );
      }
      if (id === "sounds") assert.doesNotMatch(await page.locator("echo-bedside-display main").innerText(), /Both up/i);
      await click("home");
    }
    assert.equal(await page.evaluate(() => !!window.EchoShow && !!customElements.get("echo-clock-card")), !!process.env.COMBINED);

    assert.equal(await page.locator(".modeButton").innerText(), "Start night mode");
    await click("settings");
    await click("settings:Device");
    await click("sky:Evening");
    await click("home");
    if (process.env.SHOTS) await page.screenshot({ path: "/private/tmp/bs-evening.png" });
    await click("settings");
    await click("settings:Device");
    await click("sky:Dusk");
    await click("home");
    assert.equal(await page.evaluate(() => card.drawn), "Dusk");
    await click("lamps");
    await click("shade:1");
    await click("tint:1");
    await page.locator("[data-range=hue]").fill("86");
    if (process.env.SHOTS) await page.screenshot({ path: "/private/tmp/bs-color.png" });
    await click("lamps");
    await click("scenes");
    await page.evaluate(() => {
      hass.states["light.left_bed_lamp"].state = "off";
      hass.states["light.right_bed_lamp"].attributes = {
        brightness: 32,
        color_mode: "color_temp",
        color_temp_kelvin: 2300,
      };
    });
    await click("saveScene");
    await page.locator(".sceneName").fill("Soft reading");
    await click("storeScene");
    if (process.env.SHOTS) await page.screenshot({ path: "/private/tmp/bs-scenes.png" });
    await click("scene:0");
    assert(
      await page.evaluate(
        () =>
          calls.some(([d, s, x]) => s === "turn_off" && x.entity_id.includes("light.left_bed_lamp")) &&
          calls.some(([d, s, x]) => x?.color_temp_kelvin === 2300) &&
          calls.some(([d, s, x]) => x?.xy_color?.[0] === 0.22),
      ),
    );
    await click("lamps");
    await click("home");
    await page.evaluate(() => {
      const orig = hass.callWS.bind(hass);
      hass.callWS = (x) =>
        x.service === "get_library"
          ? Promise.resolve({ response: { items: [{ name: "Piano", uri: "library://playlist/12" }] } })
          : orig(x);
    });
    await click("sonos");
    await click("pinList");
    await click("pin:0");
    await click("sonos");
    await click("home");
    await click("settings");
    assert.match(await page.locator('main [data-id="schedule"]').innerText(), /Night mode schedule/i);
    const noLights = () => page.evaluate(() => calls.filter(([d]) => d === "light").length);
    const beforePick = await noLights();
    await click("nightScenes");
    await click("pickNightScene:3");
    assert.equal(await page.evaluate(() => card.nightScene.name), "Soft reading");
    assert.equal(await noLights(), beforePick);
    await click("schedule");
    await click("scheduleToggle:auto_night");
    assert(await page.evaluate(() => card.c.auto_night && !card.c.weekend_auto));
    await click("scheduleToggle:auto_night");
    await click("hour:night_start:1");
    await click("weekendUntil:15");
    assert.deepEqual(await page.evaluate(() => [card.morningMinute(false), card.morningMinute(true)]), [660,675]);
    await click("weekendUntil:-15");
    await click("settings:Display");
    if (process.env.SHOTS) await page.screenshot({ path: "/private/tmp/bs-settings.png" });
    await click("settings:Sound");
    assert.doesNotMatch(await page.locator("echo-bedside-display main").innerText(), /Both up/i);
    await click("pref:auto_backup");
    await page.reload();
    await page.waitForFunction(() => window.card?.alarm?.next, null, { timeout: 5000 });
    assert.deepEqual(await page.evaluate(() => [card.c.pins[0].name, card.c.savedScenes[0].name]), [
      "Piano",
      "Soft reading",
    ]);
    assert.equal(await page.evaluate(() => card.nightScene.name), "Soft reading");
    assert.deepEqual(await page.evaluate(() => [card.c.night_start, card.c.auto_backup]), [0.25, false]);

    if (await page.evaluate(() => card.lastPanel === "sleep")) {
      await page.mouse.click(430, 225);
      await click("dashboard");
      await click("settings");
      await click("day");
    }
    await click("settings");
    assert.equal(await page.evaluate(() => card.c.weekend_start), 0);
    await click("schedule");
    await click("hour:night_start:-1");
    await click("settings:Display");
    await click("settings:Sound");
    await click("pref:auto_backup");
    await click("settings:Device");
    await click("settings:Alarms");
    await click("tones");
    await click("tone:1");
    await page.waitForFunction(() => card.ks["alarms.tone"] === ksTones[0]);
    if (process.env.SHOTS) await page.screenshot({ path: "/private/tmp/bs-tones.png" });
    await click("settings:Alarms");
    await click("home");
    await click("alarms");
    await click("edit:new");
    await click("days:wk");
    await page.locator(".wheel").first().locator(".wi").nth(31).click();
    await click("save");
    await page.waitForFunction(
      () => card.clock.list.some((a) => a.time === "08:00" && a.days.length === 5),
      null,
      { timeout: 4000 },
    );
    await click("home");
    await page.evaluate(() => {
      // Simulate the globally loaded dashboard's lazy volume overlay.
      const service = hass.callService.bind(hass);
      window.showHud = (icon, value) => {
        if (!window.hud) {
          window.hud = document.createElement("echo-volume-hud");
          hud.attachShadow({ mode: "open" }).innerHTML = '<ha-icon></ha-icon><div class="pc"></div>';
          document.body.append(hud);
        }
        hud.shadowRoot.querySelector("ha-icon").setAttribute("icon", icon);
        hud.shadowRoot.querySelector(".pc").textContent = value + "%";
        hud.classList.add("on");
      };
      hass.callService = (domain, action, data) => {
        if (domain === "number" && data.entity_id.endsWith("_assistant_volume"))
          showHud("mdi:account-voice", data.value);
        return service(domain, action, data);
      };
      hass.states["input_boolean.bedroom_audio_lock"] = { state: "off", attributes: {} };
      card.hass = hass;
    });
    await page.evaluate(() => card.act("sleep"));
    assert(
      await page.evaluate(() =>
        calls.some(
          ([d, s, x]) =>
            d === "input_boolean" && s === "turn_on" && x.entity_id === "input_boolean.bedroom_audio_lock",
        ),
      ),
    );
    await page.evaluate(() => {
      hass.states["input_boolean.bedroom_audio_lock"].state = "on";
      card.render();
    });
    assert(await page.evaluate(() => card.main.classList.contains("sleep")));
    const wake = () => page.mouse.click(430, 225);
    await wake();
    const checkDim = async (name) => {
      assert(
        await page.evaluate(
          () =>
            card.hasAttribute("low-light") &&
            (card.lastPanel === "quiet" ? +card.main.style.opacity === 1 : +card.main.style.opacity <= 0.65) &&
            !card.main.querySelector("canvas"),
        ),
      );
      if (process.env.SHOTS) await page.screenshot({ path: "/private/tmp/bs-" + name + ".png" });
    };
    await checkDim("quick");
    assert(await page.locator(".quietExit").getAttribute("aria-label") === "Exit to full dashboard");
    assert(await page.locator(".quickControls button, .quickControls input").evaluateAll(els =>
      els.every(el => {
        const r = el.getBoundingClientRect();
        return r.width >= 100 && r.height >= 100 && r.left >= 0 && r.top >= 0 &&
          r.right <= 960 && r.bottom <= 480 && el.scrollWidth <= el.clientWidth + 1;
      })));
    assert.equal(await page.locator(".quickControls [data-id=clockLevel]").count(), 0);
    assert.equal(await page.locator(".quietMode").getAttribute("aria-label"), "Lights off & start sounds");
    assert(await page.locator(".quietActions button").evaluateAll(buttons =>
      buttons.length === 3 && buttons.every(b => b.innerText.trim() === "" &&
        b.getAttribute("aria-label") && b.querySelector("svg").getBoundingClientRect().width >= 90)));
    const lampStart = await page.evaluate(() => {
      hass.states["switch.adaptive_lighting_adaptive_lighting_1"] = {state:"on", attributes:{}};
      for (const [i, side] of ["left","middle","right"].entries())
        hass.states["light." + side + "_bed_lamp"] = {
          state: i ? "on" : "off", attributes: {brightness: [0,8,130][i]},
        };
      card.hass = hass;
      return calls.length;
    });
    await checkDim("lampControls");
    assert.equal(await page.locator(".nightLamp").count(), 1);
    const lampCalls = () => page.evaluate((start) =>
      calls.slice(start).filter(([d]) => d === "light" || d === "adaptive_lighting"), lampStart);
    await click("nightLamp");
    const first = await lampCalls();
    assert(first.some(([d,s,x]) => d==="light" && s==="turn_on" && x.color_temp_kelvin===2300));
    await click("nightLamp");
    assert.deepEqual((await lampCalls()).at(-2)[2].entity_id, ["light.middle_bed_lamp","light.right_bed_lamp"]);
    await click("dashboard");
    await click("settings");
    await click("nightScenes");
    await click("pickNightScene:0");
    await click("home");
    await page.evaluate(() => card.act("rest"));
    await wake();
    const count = (await lampCalls()).length;
    await click("nightLamp");
    const single = (await lampCalls()).slice(count);
    assert.deepEqual(single[0][2].lights, ["light.left_bed_lamp"]);
    assert.deepEqual(single[1], ["light","turn_on",{
      entity_id:"light.left_bed_lamp", brightness_pct:3, color_temp_kelvin:2000,
    }]);
    await page.evaluate(() => {
      hass.states["light.left_bed_lamp"].state="on";
      card.render();
    });
    await click("nightLamp");
    assert.deepEqual((await lampCalls()).at(-2)[2].entity_id, ["light.left_bed_lamp"]);
    assert.equal((await lampCalls()).at(-1)[2].manual_control, false);
    await checkDim("lampDone");
    const prevLevel = await page.evaluate(() => card.vol);
    assert.equal(await page.locator(".quickControls .quietSound button").count(), 0);
    assert((await page.locator(".quickControls [data-range=volume]").boundingBox()).width >= 750);
    await page.locator("[data-range=volume]").fill("14");
    assert.equal(await page.evaluate(() => card.level), 14);
    await page.locator("[data-range=volume]").fill(String(prevLevel));
    await click("dashboard");
    await click("settings");
    await click("clockLevel");
    await click("clockColor:Sage");
    await click("settings:Display");
    await click("home");
    await page.evaluate(() => card.act("rest"));
    await wake();
    await click("alarms");
    await checkDim("darkalarms");
    await click("edit:new");
    await checkDim("darkedit");
    await click("alarms");
    await click("home");
    await checkDim("quick");
    await click("rest");
    assert(
      await page.evaluate(
        () =>
          getComputedStyle(card.main).color === "rgb(140, 182, 150)" &&
          JSON.parse(localStorage.getItem(card.prefsKey)).clockColor === "Sage",
      ),
    );
    await wake();
    await page.evaluate(() => {
      card.touch -= 21000;
      card.render();
    });
    assert(await page.evaluate(() => card.lastPanel === "sleep"));
    await page.evaluate(() => {
      card.blank = true;
      card.render();
    });
    await wake();
    await checkDim("quick");
    await click("dashboard");
    assert(await page.evaluate(() => !card.lowLight && card.manual && card.lastPanel === "home"));

    await click("settings");
    await click("settings:Sound");
    await click("output");
    await click("home");
    await click("noise");
    assert(
      await page.evaluate(() => {
        card.hass = { ...hass, connected: false };
        return card.ctx.state === "running";
      }),
    );

    assert(
      await page.evaluate(() => {
        card.deadline = Date.now() - 1;
        card.render();
        card.hass = { ...hass, connected: true };
        return !card.ctx;
      }),
    );
    await click("settings");
    await click("settings:Sound");
    await click("output");
    await click("home");
    await click("noise");
    await page.evaluate(() => {
      const p = card.player;
      p.attributes.media_content_id = card.c.noise_url;
      p.state = "playing";
      card.render();
      card.started -= 30000;
      card.hass = { ...hass, connected: false };
    });
    await page.waitForFunction(() => card.ctx?.state === "running" && card.gain);
    assert.equal(await page.evaluate(() => !!card.backup), false);
    await page.evaluate(() => {
      card.lost -= 4000;
      card.render();
    });
    await page.waitForFunction(() => card.backup && card.gain.value > 0.12, null, { timeout: 5000 });
    assert(await page.evaluate(() => card.main.textContent.includes("Echo backup")));
    await page.evaluate(() => {
      const p = card.player;
      p.state = "idle";
      card.hass = { ...hass, connected: true };
      card.ready -= 10000;
      card.render();
    });
    assert(await page.evaluate(() => card.backup));
    await page.evaluate(() => {
      card.player.state = "playing";
      card.render();
    });
    assert(await page.evaluate(() => card.backup));
    await page.evaluate(() => {
      card.stable -= 4000;
      card.render();
    });
    await page.waitForFunction(() => card.gain.value > 0.02 && card.gain.value < 0.1, null, {
      timeout: 6000,
    });
    await page.waitForFunction(() => !card.backup && card.gain.value === 0, null, { timeout: 7000 });
    await page.evaluate(() => {
      const p = card.player;
      p.state = "unavailable";
      card.render();
      p.state = "idle";
      card.render();
      card.ready -= 10000;
      card.render();
      card.render();
    });
    const plays = () => page.evaluate(() => calls.filter((x) => x[1] === "play_media").length);
    assert.equal(await plays(), 3);
    await page.evaluate(() => {
      card.player.attributes.group_members.push("media_player.other");
      card.render();
    });
    await click("noise");
    assert.equal(await plays(), 3);
    await page.evaluate(() => {
      const p = card.player;
      p.attributes.group_members.pop();
      p.state = "idle";
    });
    await click("noise");
    await page.evaluate(() => {
      const p = card.player;
      p.state = "playing";
      card.render();
      card.started -= 30000;
      p.state = "unavailable";
      card.render();
      p.state = "paused";
      card.render();
      card.ready = Date.now() - 10000;
      card.render();
    });
    assert(await page.evaluate(() => !card.owned && !card.ctx));
    await click("noise");
    await page.evaluate(() => {
      card.player.state = "playing";
      card.render();
      const id = Object.keys(hass.states).find((k) => k.endsWith("_alarm_ringing"));
      hass.states[id].state = "on";
      card.hass = hass;
    });
    assert.equal(await plays(), 5);
    assert(await page.evaluate(() => card.ctx && card.owned && card.deadline > Date.now()));
    await click("snooze");
    assert(
      await page.evaluate(() =>
        calls.some(
          ([d, s, data]) => d === "button" && s === "press" && data.entity_id.endsWith("_snooze_alarm"),
        ),
      ),
    );
    await page.evaluate(() => {
      const id = Object.keys(hass.states).find((k) => k.endsWith("_alarm_ringing"));
      hass.states[id].state = "off";
      card.hass = hass;
    });
    assert(await page.evaluate(() => card.owned && card.ctx && card.manual));
    await page.evaluate(() => {
      card.deadline = Date.now() - 1;
      card.render();
    });
    assert(
      await page.evaluate(
        () => !card.ctx && !card.owned && card.manual && calls.some((c) => c[1] === "media_stop"),
      ),
    );
    await page.waitForFunction(() => card.quietApplied === true, null, { timeout: 3000 });
    assert(
      await page.evaluate(
        () => ksSettings["notifications.volume"] === 0 && ksSettings["alarms.volume"] === 0.7,
      ),
    );
    assert(await page.evaluate(() => !hud.classList.contains("on") && hud.shadowRoot.querySelector(".pc").textContent === "0%"));
    await page.evaluate(() => showHud("mdi:music-note", 100));
    assert(await page.evaluate(() => hud.classList.contains("on")));
    const previews = await page.evaluate(() => calls.filter((c) => c[0] === "ks" && c[1] === "test").length);
    await page.evaluate(async () => {
      await card.act("tone:2");
      await card.act("home");
    });
    assert.equal(
      await page.evaluate(() => calls.filter((c) => c[0] === "ks" && c[1] === "test").length),
      previews,
    );
    await page.evaluate(async () => {
      card.selectNoise(4);
      card.player.attributes.media_content_id = "builtin://sound_effect/" + card.c.noise_url;
      if (!card.matching) throw Error("MA sound effect not detected");
      await card.act("day");
    });
    await page.waitForFunction(
      () => card.quietApplied === false && ksSettings["notifications.volume"] === 0.7,
      null,
      { timeout: 3000 },
    );
    assert(
      await page.evaluate(() => !card.manual && !card.ctx && !card.owned && card.c.restoreAudio === null),
    );
    assert(
      await page.evaluate(() =>
        calls.some(
          ([d, s, x]) =>
            d === "input_boolean" && s === "turn_off" && x.entity_id === "input_boolean.bedroom_audio_lock",
        ),
      ),
    );
    await page.waitForFunction(() => !ksMuted && !card.micBusy);
    assert(await page.evaluate(() => !hud.classList.contains("on") && hud.shadowRoot.querySelector(".pc").textContent === "100%"));
    await page.evaluate(() => showHud("mdi:account-voice", 55));
    assert(await page.evaluate(() => hud.classList.contains("on")));
    // The morning timer is independent of the noise session.
    await page.evaluate(() => card.act("sleep"));
    await page.waitForFunction(() => ksMuted && !card.micBusy);
    await page.evaluate(() => {
      if (card.deadline || !card.c.bothUpAt) throw Error("Expected a silent night");
      card.savePref("bothUpAt", Date.now() - 1);
      card.render();
    });
    await page.waitForFunction(() => !card.manual && !ksMuted && !card.c.bothUpAt);
    await page.evaluate(() => card.act("settings:Device"));
    await page.waitForFunction(() => card.muted === false);
    await click("mic");
    await page.waitForFunction(() => ksMuted && !card.micBusy);
    await page.evaluate(() => card.act("sleep"));
    await page.waitForFunction(() => card.c.restoreMic === true && !card.micBusy);
    await page.evaluate(() => card.act("day"));
    await page.waitForFunction(() => card.c.restoreMic === null && !card.micBusy);
    assert(await page.evaluate(() => ksMuted));
    await page.evaluate(() => card.act("sleep"));
    await page.waitForFunction(() => card.c.restoreMic === true && !card.micBusy);
    await page.evaluate(() => card.act("settings:Device"));
    await click("mic");
    assert(await page.evaluate(() => ksMuted && card.c.restoreMic === false));
    await page.evaluate(() => card.act("day"));
    await page.waitForFunction(() => !ksMuted && !card.micBusy);
    await page.evaluate(() => {
      card.c.auto_night = card.c.weekend_auto = true;
      card.c.night_start = 22;
      card.c.weekend_start = 0.5;
      card.c.weekend_until = 720;
      const active = (day, h, m = 0) => card.nightScheduled(new Date(2026, 11, day, h, m));
      if (!active(24, 22) || active(25, 22) || active(26, 0, 15) || !active(26, 0, 30) ||
          !active(27, 11, 30) || active(27, 12) || !active(27, 22) || active(28, 11))
        throw Error("Wrong schedule across weekend");
      if (card.nextMorning(new Date(2026, 11, 25, 20)).getHours() !== 12 ||
          card.nextMorning(new Date(2026, 11, 27, 20)).getHours() !== 11)
        throw Error("Wrong morning time");
      const now = new Date();
      const minutes = now.getHours() * 60 + now.getMinutes();
      card.c.night_start = card.c.weekend_start = ((minutes + 1439) % 1440) / 60;
      card.c.until = card.c.weekend_until = (minutes + 5) % 1440;
      card.render();
    });
    await page.waitForFunction(() => card.manual && ksMuted && !card.micBusy);
    const end = await page.evaluate(() => {
      card.touch = 0;
      card.view = "home";
      card.player.state = "idle";
      card.releaseSession(true);
      card.local = true;
      card.selectNoise(0);
      card.render();
      return card.c.bothUpAt;
    });
    await wake();
    await click("night");
    await page.waitForFunction(() => card.c.bedtimeDone && card.lastPanel === "sleep", null, {timeout:4000});
    assert(await page.evaluate((t) => card.ctx && card.manual && card.c.bothUpAt === t &&
      calls.some(([d,s,x]) => d === "light" && s === "turn_off" && x.entity_id.length === 3), end));
    await wake();
    await click("dashboard");
    assert.equal(await page.locator(".modeButton").innerText(), "End night mode");
    await page.evaluate(() => {
      card.c.until = card.c.weekend_until = new Date().getHours() * 60 + new Date().getMinutes();
      card.savePref("bothUpAt", Date.now() - 1);
      card.lastEnd = card.endMinute;
      card.render();
    });
    await page.waitForFunction(() => !card.manual && !ksMuted && !card.micBusy);
    assert(await page.evaluate(() => !card.c.bedtimeDone && !card.ctx));
    await click("night");
    await page.waitForFunction(() => card.c.bedtimeDone && card.lastPanel === "sleep", null, {timeout:4000});
    await wake();
    await click("day");
    assert(await page.evaluate(() => !card.manual && !card.ctx));
    const before = await plays();
    await page.evaluate(() => {
      card.local = false;
      card.player.attributes.media_content_id = card.c.noise_url;
      card.player.state = "playing";
      card.hold(true);
      card.render();
    });
    await click("night");
    await page.waitForFunction(() => card.c.bedtimeDone, null, {timeout:4000});
    assert.equal(await plays(), before);
    await wake();
    await click("day");
    await page.evaluate(() => card.act("sleep"));
    await wake();
    await click("dashboard");
    await click("settings");
    await click("day");
    assert(await page.evaluate(() => !card.manual && !card.c.bedtimeDone));
    assert.equal(await plays(), before);
    assert.deepEqual(errors, []);
    console.log("Bedside views, local audio, timer, Sonos recovery, pause, group guard and snooze passed");
  } finally {
    await browser.close();
  }
})();
