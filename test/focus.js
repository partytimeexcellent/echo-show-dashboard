// Exercise Focus in the real bundle with the current Kiosk Satellite bridge.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    async function open(view, flags = "") {
      await page.goto(
        pathToFileURL(path.join(__dirname, "index.html")).href + "?kiosk&focus" + flags + "#" + view,
      );
      await page.reload();
      await page.waitForTimeout(700);
    }
    const click = (selector) => page.locator(selector).first().click();
    const shot = (name) =>
      page.screenshot({ path: path.join(__dirname, "screenshots", "focus-" + name + ".png") });
    await open("weather", "&notimers");
    assert.equal(await page.locator(".now .place").count(), 0);
    const date = await page.locator(".now span").boundingBox();
    const time = await page.locator(".now time").boundingBox();
    const navigation = await page.locator(".btns").boundingBox();
    assert.ok(date.x + date.width < time.x && time.x + time.width < navigation.x);
    assert.match(await page.locator(".now time em").innerText(), /AM|PM/);
    await click("button.temp");
    await click('.pop .row[data-i="1"]');
    assert.equal(await page.evaluate(()=>card._sourceIndex), 1);
    await click("button.temp");
    await click('.pop .row[data-i="0"]');
    for (const theme of ["ocean", "ember", "vapor", "midnight"]) {
      await page.evaluate((theme) => EchoShow.prefs.set("theme", theme), theme);
      assert.equal(await page.locator(".facts .item").count(), 6);
      assert.ok((await page.locator(".focusSky").getAttribute("data-scene")).toLowerCase().includes(theme));
      await shot(theme);
      const combinations = await page.evaluate(() => {
        const sky = card.shadowRoot.querySelector(".focusSky");
        const moon = states["sensor.test_moon"];
        const phases = new Set();
        for (const elevation of [30, -25, 2, -2]) {
          const sun = S("sun.sun", elevation > 0 ? "above_horizon" : "below_horizon", {
            elevation,
            rising: elevation === 2,
          });
          for (const condition of ["sunny", "partlycloudy", "cloudy", "rainy", "lightning", "fog", "snowy"]) {
            EchoFocus.landscape(sky, { states: { "sun.sun": sun } }, condition, moon, true);
            if (!sky.querySelector("path") || /NaN|undefined/.test(sky.innerHTML)) throw Error(sky.dataset.scene);
            const layer = sky.parentElement.querySelector(".precipLayer");
            const wet = ["rainy", "lightning", "snowy"].includes(condition);
            if (!!layer !== wet) throw Error("Stale precipitation " + sky.dataset.scene);
            if (wet) {
              const tiles = layer.querySelectorAll("svg");
              if (tiles.length !== (condition === "snowy" ? 4 : 2) || !Array.from(tiles).every(t => t.isEqualNode(tiles[0])))
                throw Error("Mismatched precipitation tiles");
              if (layer.querySelector(".showers, .flakes, .hail").getAnimations().length !== 1)
                throw Error("Precipitation animation missing");
            }
            phases.add(sky.dataset.scene);
          }
        }
        for (const condition of ["rainy", "pouring", "lightning-rainy", "snowy", "snowy-rainy", "hail"]) {
          EchoFocus.landscape(sky, hass, condition, moon, true);
          const track = sky.parentElement.querySelector(".showers, .flakes, .hail");
          const expected = condition === "hail" ? "hail" : condition.startsWith("snowy") ? "flakes" : "showers";
          if (!track.classList.contains(expected)) throw Error("Wrong precipitation type");
          const motion = track.getAnimations()[0];
          motion.pause();
          const duration = motion.effect.getTiming().duration;
          const tile = track.firstElementChild;
          const snow = expected === "flakes";
          if (snow) {
            track.parentElement.style.transition = "none";
            track.parentElement.style.setProperty("--precip-angle", "48deg");
            const radii = tile.querySelector("path").getAttribute("d").match(/a[0-9]+/g);
            if (new Set(radii).size < 3) throw Error("Missing snow size variation");
          }
          motion.currentTime = 0;
          const start = tile.getScreenCTM();
          const seam = tile.nextElementSibling.getScreenCTM();
          if (snow && (Math.abs(start.a * start.c + start.b * start.d) > .001 ||
              Math.abs(Math.hypot(start.a, start.b) - Math.hypot(start.c, start.d)) > .001))
            throw Error("Wind distorted snowflakes");
          motion.currentTime = duration / 2;
          const mid = tile.getScreenCTM();
          const dx = mid.e - start.e, dy = mid.f - start.f;
          if (!(dy > 0) || Math.abs(dx / dy - (snow ? Math.tan(48 * Math.PI / 180) : 6 / 17)) > .001)
            throw Error("Wrong precipitation direction");
          if (Math.hypot(start.e + 2 * dx - seam.e, start.f + 2 * dy - seam.f) > .1)
            throw Error("Precipitation loop jumps");
        }
        EchoFocus.landscape(sky, hass, "rainy", moon, false);
        if (sky.parentElement.querySelector(".showers").getAnimations().length)
          throw Error("Weather animation disabled but rain is moving");
        card._renderFx();
        return phases.size;
      });
      assert.equal(combinations, 28);
    }
    // Home Assistant can reuse a detached card without any state changes.
    const resumed = await page.evaluate(() => {
      const parent = card.parentNode;
      card.remove();
      EchoShow.prefs.set("theme", "vapor");
      parent.appendChild(card);
      return card._fxEl.firstChild.dataset.scene;
    });
    assert.match(resumed, /Vapor/);
    assert.equal(await page.locator(".vaporClouds path").count(), 3);
    await shot("vapor-clouds");
    await page.evaluate(() => EchoShow.prefs.set("theme", "midnight"));
    // A second visit can reuse the 1280 × 800 terrain without freezing clouds.
    await page.waitForFunction(() => {
      const sky = card._fxEl.firstChild;
      delete sky.dataset.scene;
      card._renderFx();
      return !!sky.querySelector("image");
    });
    await page.waitForFunction(() => card._fxEl.querySelector("image")?.getBBox().width === 1280);
    const angles = await page.evaluate(() => {
      EchoShow.prefs.set("weather_animations", true);
      const w = states["weather.home"];
      const original = { state: w.state, attributes: w.attributes };
      for (const condition of ["snowy", "snowy-rainy"]) {
        w.state = condition;
        let previous, speed = 0;
        for (const wind_speed of [0, 10, 24, 35, 60]) {
          w.attributes = { ...original.attributes, wind_speed, wind_speed_unit: "mph" };
          card._renderFx();
          const slant = card._fxEl.querySelector(".snowDrift");
          const motion = slant.firstElementChild.getAnimations()[0];
          const tilt = parseFloat(slant.style.getPropertyValue("--precip-angle"));
          const vertical = motion.playbackRate * Math.cos(tilt * Math.PI / 180) / motion.effect.getTiming().duration;
          if (previous && (motion !== previous || Math.abs(motion.currentTime - 3000) > 1))
            throw Error("Snow jumped when wind changed");
          if (wind_speed === 60 ? Math.abs(vertical - speed) > 1e-9 : vertical <= Math.max(speed, 1 / 14000))
            throw Error("Unexpected snow speed");
          motion.currentTime = 3000;
          previous = motion;
          speed = vertical;
        }
      }
      const result = ["rainy", "snowy", "snowy-rainy", "hail"].map(condition => {
        w.state = condition;
        let track;
        return [[0,"mph"], [3,"mph"], [10,"mph"], [16.09,"km/h"], [4.47,"m/s"],
          [8.69,"kn"], [25,"mph"], [60,"mph"], [null,"mph"]].map(([wind_speed, wind_speed_unit]) => {
          w.attributes = { ...original.attributes, wind_speed, wind_speed_unit };
          card._renderFx();
          const slant = card._fxEl.querySelector(".precipSlant");
          if (track && track !== slant.firstElementChild) throw Error("Wind restarted precipitation");
          track = slant.firstElementChild;
          return parseFloat(slant.style.getPropertyValue("--precip-angle"));
        });
      });
      Object.assign(w, original);
      card._renderFx();
      return result;
    });
    for (const series of angles) assert.deepEqual(series, [0, 6, 20, 20, 20, 20, 48, 48, 19.44]);
    const rainIcons = await page.evaluate(() => {
      const conditions = ["rainy", "pouring", "lightning-rainy", "snowy-rainy"];
      const results = [];
      for (const mode of ["daily", "hourly"]) {
        const key = card._forecastEntity() + "|" + mode;
        const original = card._forecasts[key];
        card._mode = mode;
        const group = mode === "daily" ? 1 : card._config.hourly_group || 2;
        card._forecasts[key] = original.map((r, i) => ({
          ...r, datetime: new Date(Date.now() + i * 3600000 * (mode === "daily" ? 24 : 1)).toISOString(),
          condition: conditions[Math.floor(i / group) % conditions.length],
        }));
        card._renderChart();
        const icons = card._scrollEl.firstChild.querySelectorAll(":scope > svg");
        results.push(conditions.map((_, i) => {
          const lines = [...icons[i].querySelectorAll("line")];
          return lines.every(l => +l.getAttribute("x2") > +l.getAttribute("x1") &&
            +l.getAttribute("y2") > +l.getAttribute("y1")) ? lines.length : -1;
        }));
        if (icons[0].querySelector('[style*="filter"]')) throw Error("Filtered rain icon");
        card._forecasts[key] = original;
      }
      card._mode = "daily";
      card._renderChart();
      return results;
    });
    assert.deepEqual(rainIcons, [[3, 5, 1, 2], [3, 5, 1, 2]]);
    // Daily highs and lows must still vary in a mild week. Check the rendered
    // SVG after theme styling, including sparse data and equivalent Celsius input.
    const gradients = await page.evaluate(() => {
      const entity = card._forecastEntity();
      const key = entity + "|daily";
      const original = card._forecasts[key];
      const attrs = card._state(entity).attributes;
      const unit = attrs.temperature_unit;
      function colors(high, low, celsius = false) {
        attrs.temperature_unit = celsius ? "°C" : "°F";
        const convert = t => t == null || !celsius ? t : (t - 32) * 5 / 9;
        card._forecasts[key] = original.map((row, i) => ({
          ...row, temperature: convert(high[i]), templow: convert(low[i]),
        }));
        card._renderChart();
        const svg = card._scrollEl.firstChild;
        const stops = id => Array.from(svg.querySelectorAll(id + " stop"), stop => stop.getAttribute("stop-color"));
        return {
          high: stops("#ewcHi"), low: stops("#ewcLo"),
          points: Array.from(svg.querySelectorAll(":scope > circle"), c => c.getAttribute("fill")),
        };
      }
      const highs = [50, 51, 52, 46, 49, 54, 53], lows = [44, 40, 39, 34, 42, 41, 37];
      const result = [
        colors(highs, lows), colors(highs, lows, true),
        colors([15, 25, 31, 32, 33, 36, 40], [-5, 3, 8, 15, 20, 25, 28]),
        colors([81, 87, 94, 96, 98, 102, 108], [55, 61, 65, 70, 73, 77, 80]),
        colors([50, null, 54, 52, 53, 51, 55], [40, 41, null, 45, 42, 44, 43]),
      ];
      attrs.temperature_unit = unit;
      card._forecasts[key] = original;
      card._renderChart();
      return result;
    });
    assert.deepEqual(gradients[0], gradients[1]);
    for (const { high, low, points } of gradients) {
      assert.equal(new Set(high).size, high.length);
      assert.equal(new Set(low).size, low.length);
      assert.deepEqual([...high, ...low].sort(), points.sort());
    }
    assert.equal(gradients[0].points.length, 14);
    assert.equal(gradients[4].points.length, 12);
    assert.equal(await page.locator(".weather .seg").count(), 0);
    const dailyChart = await page.evaluateHandle(() => card._scrollEl.firstChild);
    await click(".fc");
    assert.equal(await page.evaluate(() => card._mode), "hourly");
    const hourlyColors = await page.locator("#ewcHi stop").evaluateAll(stops => stops.map(s => s.getAttribute("stop-color")));
    assert.ok(new Set(hourlyColors).size > 4);
    assert.ok(await page.locator(".scroller svg").count());
    await click(".fc");
    assert.equal(await page.evaluate(() => card._mode), "daily");
    assert.ok(await page.evaluate(chart => chart === card._scrollEl.firstChild, dailyChart));
    await dailyChart.dispose();
    assert.match(await page.locator(".facts").innerText(), /32/);
    await open("settings-look", "&notimers");
    assert.equal(await page.locator(".hd .bdg").innerText(), "");

    const checkAlignment = async () => {
      const centers = await page.locator(".hd .btns .btn svg").evaluateAll(icons => icons.map(icon => {
        const r = icon.getBoundingClientRect();
        return r.y + r.height / 2;
      }));
      assert.equal(centers.length, 5);
      assert.ok(Math.max(...centers) - Math.min(...centers) < 1);
    };
    await checkAlignment();
    await open("settings-look");
    assert.equal(await page.locator(".th .pv svg.focusSky").count(), 4);
    assert.equal(await page.locator(".hd .bdg").isVisible(), false);
    assert.equal(await page.locator(".panel.withStrip echo-timer-overlay .t").count(), 2);
    await checkAlignment();
    await shot("themes");
    const preview = await page.locator(".th .pv svg.focusSky").first().elementHandle();
    assert.equal(await page.evaluate(() => {
      const root = document.querySelector("echo-show-settings").shadowRoot;
      root.querySelector('.th[data-v="ocean"]').click();
      return root.querySelector('[role="status"]').textContent;
    }), "Applying Ocean…");
    await page.waitForSelector('.th.sel[data-v="ocean"]');
    assert.equal(await page.locator(".themeNotice").innerText(), "Ocean applied");
    await shot("theme-feedback");
    await click('.chip[data-k="theme_night"][data-v="ember"]');
    await page.waitForSelector('.chip.sel[data-k="theme_night"][data-v="ember"]');
    assert.equal(await page.evaluate(() => EchoShow.theme().id), "ocean");
    assert.equal(await page.locator(".themeNotice").innerText(), "Preference saved");
    assert.ok(await preview.evaluate(el => el.isConnected));
    await preview.dispose();
    await page.waitForSelector(".themeNotice", { state: "detached" });
    await click('.th[data-v="ocean"]');
    assert.equal(await page.locator(".themeNotice").count(), 0);
    await click('.chip[data-k="theme_night"][data-v=""]');
    await page.waitForSelector('.chip.sel[data-k="theme_night"][data-v=""]');
    await click('.th[data-v="midnight"]');
    await page.waitForSelector('.th.sel[data-v="midnight"]');
    await click('echo-show-settings .back');
    await click('.tab[data-t="timers"]');
    await click('[data-a="editNames"]');
    await page.locator(".timerNames input").first().fill("Soup");
    await click('[data-a="moveDown"]');
    assert.equal(await page.locator(".timerNames input").nth(1).inputValue(), "Soup");
    await page.locator('[data-a="moveUp"]').nth(1).click();
    await click('[data-a="saveNames"]');
    assert.equal(await page.evaluate(() => EchoShow.prefs.get("timer_names")[0]), "Soup");
    await open("timers", "&notimers");
    // The focus fixture adds one timer, even on a fresh kiosk.
    await page.evaluate(() => {
      ksTimers = [];
      ksChanged();
    });
    await page.waitForSelector(".idleClock");
    await shot("idle");
    await click(".corner.plus");
    await page.locator(".tname").fill("Soup");
    for (const digit of ["9", "3", "0"]) await page.getByRole("button", { name: digit, exact: true }).click();
    assert.equal(await page.locator(".digits").textContent(), "00 : 09 : 30");
    await shot("keypad");
    await click(".go");
    await page.waitForSelector(".tcol");
    assert.deepEqual(await page.evaluate(() => [ksTimers[0].name, ksTimers[0].total_seconds]), ["Soup", 570]);
    await click('.timeFoot .seeHistory');
    assert.match(await page.locator(".historyList").innerText(), /Soup/);
    await click(".recallTitle button");
    await page.evaluate(() => {
      ksAdd("later", 1200, 1080, true);
      ksAdd("earlier", 600, 360, true);
      ksChanged();
    });
    await page.waitForFunction(() => card.shadowRoot.querySelectorAll(".tcol").length === 3);
    assert.deepEqual(await page.locator(".tcol .nm").allTextContents(), ["Earlier", "Soup", "Later"]);
    const arcs = await page
      .locator(".timerArc")
      .evaluateAll((list) => list.map((a) => parseFloat(a.getAttribute("stroke-dasharray"))));
    assert.ok(arcs[0] < arcs[1] && arcs[1] < arcs[2]);
    await shot("three");
    await page.evaluate(() => {
      ksAdd("fish", 60, 0, false, true);
      ksAdd("bread", 60, 0, false, true);
      ksChanged();
    });
    await page.waitForSelector(".finishedRow");
    assert.equal(await page.locator(".finishedRow").count(), 2);
    await shot("finished");
    await click('[data-finish="stop"]');
    await page.waitForFunction(
      () =>
        card.shadowRoot.querySelector("echo-timer-overlay").shadowRoot.querySelectorAll(".finishedRow").length ===
        1,
    );
    await click('[data-finish="more"]');
    await page.waitForFunction(() => ksTimers.length === 4);
    assert.equal(await page.evaluate(() => ksTimers.filter((t) => t.active && t.total_seconds === 60).length), 1);
    await open("notify");
    await page.evaluate(() =>
      echoNotify.show({ title: "Garage door open", message: "Check garage", severity: "minor" }),
    );
    await page.waitForSelector("echo-notify-layer nav button");
    await shot("inbox");
    await page.locator("echo-notify-layer nav button").last().click();
    assert.match(await page.locator(".beacon .title").innerText(), /Garage/);
    await click('[data-act="dismiss"]');
    assert.equal(await page.evaluate(() => echoNotify.list().length), 1);
    await open("weather", "&ringing");
    await page.waitForSelector("[data-press]");
    await shot("alarm");
    await page.evaluate(() => {
      states["binary_sensor.kitchen_" + D + "_alarm_ringing"].state = "off";
      states["sensor.kitchen_" + D + "_alarm_snoozed_until"].state = new Date(Date.now() + 600000).toISOString();
      card.hass = hass;
    });
    await page.waitForSelector(".snooze");
    await shot("snooze");
    await open("media", "&radio&notimers");
    await page.evaluate(() => {
      card._manual = true;
      card._sel = 1;
      card._paint();
    });
    const bars = page.locator(".idle .soundBars");
    const frame = () => bars.evaluate(canvas => canvas.toDataURL());
    const firstFrame = await frame();
    await page.waitForFunction(d => card.shadowRoot.querySelector(".soundBars").toDataURL() !== d, firstFrame);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForFunction(() => !card._soundMotion);
    const frozen = await frame();
    await page.waitForTimeout(200);
    assert.ok(await frame() === frozen, "reduced motion stops the waveform");
    await page.emulateMedia({ reducedMotion: "no-preference" });
    for (const source of ["lib", "spot"]) {
      await click('.idle [data-source="' + source + '"]');
      assert.equal(await page.evaluate(() => card._br.tab), source);
      await page.evaluate(() => card._closeOverlays());
    }
    await open("media", "&radio");
    async function checkPlayerAlignment() {
      const play = await page.locator(".np .tb.big").boundingBox();
      for (const selector of [".src", ".ttl", ".by", ".alb"]) {
        const line = page.locator(".np .meta " + selector);
        if (!await line.isVisible()) continue;
        const box = await line.boundingBox();
        assert.ok(Math.abs(box.x + box.width / 2 - play.x - play.width / 2) < 1, selector);
        assert.equal(await line.evaluate(el => getComputedStyle(el).textAlign), "center");
      }
      assert.equal(await page.locator(".np .art").evaluate(el => getComputedStyle(el, "::before").content), "none");
    }
    await checkPlayerAlignment();
    await page.evaluate(() => {
      const st = states["media_player.kitchen"];
      Object.assign(st.attributes, { media_title: "KEXP", media_artist: "90.3 FM", media_album_name: "",
        media_content_type: "radio", media_duration: null, supported_features: 12 });
      card._paint();
    });
    await page.waitForSelector(".np.liveRadio");
    await checkPlayerAlignment();
    await click('.mediaTools [data-act="browse"]');
    await page.waitForSelector(".browse .tile");
    assert.equal(await page.locator(".browse .tile .more").count(), 0);
    assert.ok(await page.locator(".mini [data-act=playpause]").count());
    await shot("radio");
    for (const view of ["weather", "clock-timers", "clock-alarms", "clock-stopwatch", "media", "climate", "climate-schedule"]) {
      await open(view);
      const dot = page.locator('.btn[data-i="3"] .esrun');
      for (const [action, color] of [["heating", "rgb(255, 122, 61)"], ["cooling", "rgb(74, 168, 255)"], ["idle", null]]) {
        await page.evaluate((action) => {
          const t = states["climate.thermostat"];
          states["climate.thermostat"] = { ...t, attributes: { ...t.attributes, hvac_action: action } };
          card.hass = { ...hass, states: { ...states } };
        }, action);
        assert.equal(await dot.isVisible(), !!color, view + " " + action);
        if (color) assert.equal(await dot.evaluate(el => getComputedStyle(el).backgroundColor), color, view);
      }
    }
    assert.deepEqual(errors, []);
    console.log("Focus integration checks passed");
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
