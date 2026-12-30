// Exercise touch before release, with HA feedback deliberately delayed.
const {chromium} = require("playwright");
const assert = require("node:assert/strict");

(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage({viewport:{width:962,height:602},hasTouch:true});
    p.setDefaultTimeout(3500);
    const url = require("node:url").pathToFileURL(__dirname+"/index.html").href;
    const cdp = await p.context().newCDPSession(p);
    const open = async v => {
      await p.goto(url+"?kiosk&notimers&echo_display=Kitchen%20Echo%20Show%208#"+v);
      await p.reload();
      await p.waitForTimeout(850);
      await p.evaluate(()=>{ calls.length = 0; });
    };
    const drag = async (selector, check) => {
      const r = await p.locator(selector).boundingBox();
      const touch = (type, x) => cdp.send("Input.dispatchTouchEvent", {
        type, touchPoints:type === "touchEnd" ? [] : [{x:r.x+r.width*x,y:r.y+r.height/2}]
      });
      await touch("touchStart",.2);
      await check(20);
      await touch("touchMove",.55);
      await p.waitForTimeout(145);
      await check(55);
      await touch("touchMove",.7);
      await touch("touchEnd");
      await check(70);
    };
    const hud = () => p.locator("echo-volume-hud.on .pc").textContent();
    await open("settings-quick");
    await p.evaluate(()=>{
      card._es.devices[0].music_player="local";
      card._refresh(true);
      kioskSatellite.setBrightness=async v=>{calls.push(["local","brightness",v]);return true;};
    });
    await drag('.track[data-kind="light"]',async n=>{
      assert.equal(await p.evaluate(()=>calls.filter(c=>c[1]==="brightness").at(-1)?.[2]),n/100);
    });
    assert.equal(await p.evaluate(()=>calls.some(c=>c[0]==="light")),false);
    await p.evaluate(()=>{kioskSatellite.setBrightness=async()=>false;});
    await drag('.track[data-kind="light"]',async n=>{
      assert.equal(await p.evaluate(()=>calls.filter(c=>c[0]==="light").at(-1)?.[2].brightness_pct),n);
    });
    const music = async n=>{
      assert.equal(await p.evaluate(()=>calls.filter(c=>c[1]==="set_value").at(-1)?.[2].value),n);
      assert.equal(await hud(),n+"%");
    };
    await drag('.track[data-id$="_media_volume"]',music);
    await open("media");
    await p.evaluate(()=>{ card._sel=2; card._manual=true; card._paint(); });
    await drag('.vtrack[data-vol=main]:visible',music);
    await p.evaluate(()=>{ card._sel=0; card._manual=true; card._paint(); });
    await drag('.vtrack[data-vol=main]:visible',async n=>{
      assert.equal(await p.evaluate(()=>calls.filter(c=>c[1]==="volume_set").at(-1)?.[2].volume_level),n/100);
      assert.equal(await hud(),n+"%");
    });
    console.log("Live touch, local brightness, HA fallback, music commands and HUD passed");
  } finally {await b.close();}
})();
