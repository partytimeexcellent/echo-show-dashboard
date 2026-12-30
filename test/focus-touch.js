const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage({
      viewport: { width: 1280, height: 800 },
      hasTouch: true,
    });
    const url =
      require("node:url").pathToFileURL(
        require("node:path").join(__dirname, "index.html"),
      ).href + "?focus&kiosk&radio#";
    p.setDefaultTimeout(2600);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    for (const v of [
      "climate",
      "weather",
      "media",
      "clock-alarms",
      "clock-stopwatch",
      "clock-timers",
      "settings-quick",
    ]) {
      await p.goto(url + v);
      await p.reload();
      await p.waitForTimeout(850);
      const sel = v === "settings-quick" ? "echo-show-settings " : "";
      const targets = p.locator(sel + ".btns .btn");
      assert.equal(await targets.count(), 5);
      for (const target of await targets.all()) {
        const box = await target.boundingBox();
        assert(box.width >= 79 && box.height >= 79);
        await target.tap({ trial: true });
      }
      console.log(v, "all targets clear");
      if (v === "climate") {
        for (const key of ["mode", "fan", "hold", "profile"]) {
          await p.locator('.horizonTools [data-v="' + key + '"]').tap();
          await p
            .locator('.row:not([hidden]) .chip[data-a="' + key + '"]')
            .first()
            .tap({ trial: true });
          await p.locator(".row:not([hidden]) [aria-label=Close]").tap();
        }
        await p.locator(".cool .plus").tap({ trial: true });
        await p.locator(".heat .minus").tap({ trial: true });
        await p.locator(".sg[data-tab=schedule]").tap();
        await p.locator(".srow").first().tap();
        await p.locator("[data-d=save]").waitFor();
      }
      if (v === "weather") {
        for (const mode of ["hourly", "daily"]) {
          await p.locator(".fc").tap();
          assert.equal(await p.evaluate(() => card._mode), mode);
        }
      }
      if (v === "clock-timers") {
        await p.locator(".tcol.paused .adjust").first().tap();
        assert.equal(await p.locator(".adj .finish").innerText(), "Paused");
        const apply = p.locator('[data-act="adj-apply"]');
        assert.equal(await apply.isEnabled(), false);
        await p.locator('[data-step="-5"]').tap();
        await p.locator('[data-step="1"]').tap();
        assert.equal(await p.locator(".adj .delta").innerText(), "−4 min");
        assert.equal(await apply.isEnabled(), true);
        await p.locator('[data-act="adj-cancel"]').tap();
        assert.equal(await p.locator(".adj").count(), 0);
        await p.locator(".tcol.active .adjust").first().tap();
        assert.match(await p.locator(".adj .finish").innerText(), /^Ends /);
        await p.locator('[data-step="-1"]').tap();
        assert.equal(await p.locator('[data-step="-5"]').isEnabled(), false);
        await p.touchscreen.tap(50, 300);
        assert.equal(await p.locator(".adj").count(), 0);
      }
      if (v === "clock-alarms") {
        await p.locator(".edit-alarms").tap({ trial: true });
        await p.locator(".add-alarm").tap({ trial: true });
      }
      if (v === "settings-quick") {
        const checkFit = async key => {
          const page = p.locator('echo-show-settings .body[data-page="' + key + '"]');
          await page.waitFor();
          if (key === "alarms") await page.locator(".pin").waitFor();
          const overflow = await page.evaluate(el => [el.scrollWidth - el.clientWidth, el.scrollHeight - el.clientHeight]);
          assert.deepEqual(overflow, [0, 0], key + " fits the test display");
        };
        await checkFit("quick");
        assert.ok(await p.locator(".rail").evaluate(el => el.scrollHeight <= el.clientHeight));
        for (const key of ["general", "display", "look", "weather", "timers", "alarms", "media", "alerts"]) {
          await p.locator('.tab[data-t="' + key + '"]').tap();
          await checkFit(key);
          if (key === "timers") {
            await p.locator(".editNames").tap();
            await checkFit("names");
            await p.locator(".back").tap();
          }
          if (key === "alarms") {
            await p.evaluate(() => {
              card._ks.sounds.push(...Array.from({ length: 16 }, (_, i) => "Tone " + i + ".wav"));
              card._refresh(true);
            });
            const grid = p.locator(".tgrid");
            const offset = await grid.evaluate(el => el.scrollTop = el.scrollHeight - el.clientHeight);
            assert.ok(offset > 0);
            await grid.locator(".tn").last().tap();
            assert.equal(await grid.evaluate(el => el.scrollTop), offset);
            await checkFit(key);
          }
          if (key === "media") {
            const local = p.locator('[data-a="mroom"]').first();
            assert.match(await local.innerText(), /This display/);
            await local.tap();
            assert.equal(await local.evaluate(el => el.classList.contains("sel")), true);
            const follow = p.locator('[data-k="media_follow"]');
            const before = await follow.getAttribute("data-v");
            await follow.tap();
            assert.notEqual(await follow.getAttribute("data-v"), before);
          }
          await p.locator(".back").tap();
        }
        await p.locator(".tab[data-t=general]").tap();
        await p.locator("echo-show-settings .hd .btn.active").tap();
      }
    }
    await p.goto(url + "settings-about");
    await p.reload();
    const about = p.locator('echo-show-settings .body[data-page="about"]');
    const actions = about.locator(".aboutActions button");
    await actions.last().waitFor();
    assert.deepEqual(await actions.evaluateAll(buttons => buttons.map(b => b.lastChild.textContent)), ["Reload page", "Clear cache", "Restart app", "Install 2026.10.19"]);
    const positions = () => actions.evaluateAll(buttons => buttons.map(b => b.getBoundingClientRect().top));
    const initial = await positions();
    for (const button of await actions.all()) {
      const box = await button.boundingBox();
      assert(box.height >= 64 && box.y >= 0 && box.y + box.height <= 800);
      await button.tap({ trial: true });
    }
    assert.equal(await about.evaluate(el => el.scrollTop), 0);
    await about.evaluate(el => { el.scrollTop = el.scrollHeight; });
    assert.ok(await about.evaluate(el => el.scrollTop > 0));
    assert.deepEqual(await positions(), initial);
    await about.locator('[data-a="ksupdate"]').tap();
    assert.equal(await actions.last().innerText(), "Tap again to confirm");
    assert.deepEqual(await positions(), initial);
    console.log("About actions stay reachable while details scroll");
    for (const [flags, count] of [["&notimers&many", 3], ["&many", 1]]) {
      await p.goto(url.split("#")[0] + flags + "#settings-quick");
      if (count === 1) await p.evaluate(() => {
        ksTimers.splice(1);
        EchoShow.timers.refresh();
      });
      const strip = p.locator("echo-show-settings .panel.withStrip echo-timer-overlay");
      await strip.waitFor();
      await p.waitForFunction(n => card.shadowRoot.querySelector("echo-timer-overlay").shadowRoot.querySelectorAll(".t").length === n, count);
      const bounds = await strip.boundingBox();
      assert.ok(bounds.y > 720 && bounds.y + bounds.height <= 800);
      assert.ok(!await p.locator(".hd .bdg").isVisible());
      await strip.locator(".t").first().tap();
      assert.equal(new URL(p.url()).hash, "#timers");
    }
    const empty = url.split("?")[0] + "?kiosk&notimers&noalarms#";
    await p.goto(empty + "clock-alarms");
    await p.reload();
    for (const [i, count] of [0, 5, 2].entries()) {
      await p.locator('[data-preset="' + i + '"]').tap();
      assert.equal(await p.locator(".dchip.on").count(), count);
      await p.locator("[data-s=cancel]").tap();
      assert.equal(await p.evaluate(() => kioskAlarms.length), 0);
    }
    await p.locator(".createAlarm").tap();
    await p.locator("[data-s=cancel]").tap();
    await p.locator('.sg[data-tab="timers"]').tap();
    await p.locator(".idleClock").waitFor();
    const keys = p.locator(".timeGrid button");
    assert.equal(await keys.count(), 8);
    for (const key of await keys.all()) await key.tap({ trial: true });
    await p.locator('.timeGrid [data-sec="300"]').tap();
    await p.locator(".timerArc").waitFor();
    assert.equal(await p.evaluate(() => ksTimers[0].total_seconds), 300);
    console.log("Empty clock pages and alarm drafts verified");
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})();
