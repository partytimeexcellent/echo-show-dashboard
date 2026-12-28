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
        await p.locator(".tab[data-t=look]").tap();
        await p.locator(".back").tap();
        await p.locator(".tab[data-t=general]").tap();
        await p.locator("echo-show-settings .hd .btn.active").tap();
      }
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
    const keys = p.locator(".durationKeys button");
    assert.equal(await keys.count(), 8);
    for (const key of await keys.all()) await key.tap({ trial: true });
    await p.locator('.durationKeys [data-sec="300"]').tap();
    await p.locator(".timerArc").waitFor();
    assert.equal(await p.evaluate(() => ksTimers[0].total_seconds), 300);
    console.log("Empty clock pages and alarm drafts verified");
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})();
