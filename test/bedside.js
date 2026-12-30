const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 960, height: 480 } });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(pathToFileURL(__dirname + "/index.html") + "#bedside");
    const click = (id) =>
      page.locator('echo-bedside-card main [data-id="' + id + '"]').click({ timeout: 3000 });
    await page.waitForFunction(() => window.card?.alarm?.next, null, { timeout: 5000 });
    for (const id of ["alarms", "weather", "room", "audio", "sonos"]) {
      if (id === "sonos") await click("audio");
      await click(id);
      assert(await page.evaluate(() => card.main.scrollHeight <= card.main.clientHeight + 1), id);
      await click("home");
    }
    await click("sleep");
    assert(await page.evaluate(() => card.main.classList.contains("sleep")));
    await page.mouse.click(430, 225);
    await click("audio");
    await click("output");
    await click("noise");
    assert(
      await page.evaluate(() => {
        card.hass = { ...hass, connected: false };
        return card.ctx.state === "running";
      }),
    );
    await click("timer30");
    assert(
      await page.evaluate(() => {
        card.deadline = Date.now() - 1;
        card.render();
        card.hass = { ...hass, connected: true };
        return !card.ctx;
      }),
    );
    await click("output");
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
      const id = Object.keys(hass.states).find((k) => k.endsWith("_alarm_ringing"));
      hass.states[id].state = "on";
      card.hass = hass;
    });
    assert.equal(await plays(), 4);
    assert(await page.evaluate(() => !card.ctx && !card.owned));
    await click("snooze");
    assert(
      await page.evaluate(() =>
        calls.some(
          ([d, s, data]) => d === "button" && s === "press" && data.entity_id.endsWith("_snooze_alarm"),
        ),
      ),
    );
    assert.deepEqual(errors, []);
    console.log("Bedside views, local audio, timer, Sonos recovery, pause, group guard and snooze passed");
  } finally {
    await browser.close();
  }
})();
