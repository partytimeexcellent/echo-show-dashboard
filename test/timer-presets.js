const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage({viewport:{width:1280,height:800},hasTouch:true});
    p.setDefaultTimeout(3500);
    const open = async v => {
      await p.goto(require("node:url").pathToFileURL(__dirname+"/index.html").href+"?kiosk&notimers&noothers#"+v);
      await p.reload();
      await p.waitForTimeout(750);
    };
    const el = s => p.locator(s);
    const shot = async name => {if(process.env.SHOTS) await p.screenshot({path:process.env.SHOTS+name+".png"});};
    p.on("pageerror",e=>{throw e});
    await open("clock-timers");
    await shot("home");
    assert.equal(await el(".sg").count(),3);
    await el(".volQuick").tap();
    await shot("vol");
    await el(".timerVolume input").fill("50");
    await el(".timerVolume .save").tap();
    await p.waitForFunction(()=>ksSettings["voice_chimes.alert_volume"]===25);
    await el('[data-name=Potato]').tap();
    await el(".timerArc").waitFor();
    assert.equal(await p.evaluate(()=>ksTimers[0].total_seconds),720);
    await p.waitForTimeout(600); await shot("running");
    assert.ok((await el(".seg").boundingBox()).y >= 0);
    const hour=el('.quick [data-sec="3600"]'), add=el(".fastRow .plus");
    const rect=await hour.boundingBox();
    assert.ok(rect.x+rect.width <= (await add.boundingBox()).x);
    await hour.tap({trial:true});
    await el(".seeHistory").tap();
    await shot("history");
    assert.match(await el(".historyList").innerText(),/Potato/);
    await el(".recallTitle button").tap();
    await add.tap();
    await p.waitForTimeout(500); await shot("new");
    for (const key of await el(".timeGrid button,.namedGrid button").all()) await key.tap({trial:true});
    await el("[data-act=add-close]").tap();
    await el('.sg[data-tab=alarms]').tap();
    await el(".avol.on").waitFor();
    await p.waitForTimeout(500); await shot("alarm");
    const r=await el(".avol .vtrack").boundingBox();
    for (const [i,v] of [15,25,40,55,70,85,100].entries()){
      await p.touchscreen.tap(r.x+2+(r.width-4)*i/6,r.y+r.height/2);
      await el(".avol.on:not(.wait)").waitFor();
      await p.waitForFunction(n=>ksSettings["alarms.volume"]===n/100,v);
      assert.equal(await el(".avol .vv").textContent(),i?i+" / 6":"Mute");
      if(i===3) await shot("alarm");
    }
    await open("settings-timers");
    await shot("settings");
    await el(".presetList button").first().tap();
    await shot("edit");
    await el(".presetEditor input").fill("Soup");
    for(const k of [8,0,0]) await el(".keys button").getByText(new RegExp("^"+k+"$")).tap();
    await el(".presetEditor .save").tap();
    await el("[data-a=editTimes]").tap();
    await el(".nums input").first().fill("2");
    await el(".presetEditor .save").tap();
    await open("clock-timers");
    assert.equal(await el("[data-name=Soup]").getAttribute("data-sec"),"480");
    assert.equal(await el(".timeGrid button").first().getAttribute("data-sec"),"120");
    console.log("Timer layout, volume, alarm steps and preset persistence passed");
  } finally {await b.close();}
})();
