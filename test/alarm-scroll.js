const { chromium } = require("playwright");
const assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch();
  try {
    const p = await browser.newPage({ viewport: { width: 962, height: 602 }, hasTouch: true });
    p.setDefaultTimeout(4000);
    const cdp = await p.context().newCDPSession(p);
    await p.goto(require("node:url").pathToFileURL(__dirname + "/index.html").href + "?kiosk#clock-alarms");
    await p.locator('.arow[data-k="0"]').click();
    const wheels = p.locator(".sheet .alarmRoll");
    const read = () => wheels.evaluateAll(ws => ws.map(w => {
      const box = w.getBoundingClientRect();
      const row = w.querySelector(".sel");
      const r = row.getBoundingClientRect();
      if (Math.abs(r.y + r.height/2 - box.y - box.height/2) > 1.1) throw Error("Selection off center");
      return row.textContent;
    }));
    await p.waitForTimeout(350);
    assert.deepEqual(await read(), ["6","30","AM"]);
    for (const w of (await wheels.all()).slice(0,2)) {
      const r = await w.boundingBox();
      const touch = (type, offset) => cdp.send("Input.dispatchTouchEvent", {
        type, touchPoints: type === "touchEnd" ? [] : [{x:r.x+r.width/2,y:r.y+r.height*(.75-offset)}]
      });
      await touch("touchStart",0);
      for (let i=1; i<=12; i++) await touch("touchMove",i/24);
      await p.waitForTimeout(160);
      await touch("touchEnd");
      await p.waitForTimeout(550);
    }
    const [hour, minute] = await read();
    assert.notEqual(hour,"6");
    assert.notEqual(minute,"30");
    // Force a wrap at the end of the repeated rows and tap the next value.
    await wheels.nth(1).evaluate(w => w.scrollTop = w.scrollHeight);
    await p.waitForTimeout(400);
    assert.equal((await read())[1],"59");
    for (const i of [1,2]) {
      const r = await wheels.nth(i).boundingBox();
      await p.touchscreen.tap(r.x+r.width/2,r.y+r.height*.7);
    }
    await p.waitForTimeout(250);
    assert.deepEqual(await read(),[hour,"00","PM"]);
    await p.locator('.sbtn.save').tap();
    await p.waitForFunction(t=>kioskAlarms.some(a=>a.time===t), (+hour%12+12)+":00");
    await p.evaluate(()=>card._config.time_format="24");
    await p.locator(".add-alarm").click();
    await p.waitForTimeout(300);
    assert.equal(await wheels.count(),2);
    await wheels.first().evaluate(w=>w.scrollTop=0);
    await p.waitForTimeout(400);
    assert.equal((await read())[0],"00");
    console.log("Native hour/minute touch, wrap, PM, save and 24-hour display passed");
  } finally { await browser.close(); }
})();
