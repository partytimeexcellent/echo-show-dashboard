const {chromium} = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage({viewport:{width:962,height:602},hasTouch:true});
    p.setDefaultTimeout(4000);
    const url = require("node:url").pathToFileURL(__dirname+"/index.html").href;
    const open = async v => {
      await p.goto(url+"?kiosk#"+v);
      await p.reload();
      await p.waitForTimeout(850);
    };
    const tap = async (selector,x,y) => {
      const r = await p.locator(selector).boundingBox();
      await p.touchscreen.tap(r.x+r.width*x,r.y+r.height*y);
    };
    await open("climate-day");
    assert.deepEqual(await p.locator(".pedit .wi.sel").allTextContents(),["6","30","AM"]);
    await tap(".pedit .wheel:nth-child(2)",.5,.7);
    await p.locator('[data-d="save"]').tap();
    await p.waitForFunction(()=>calls.some(c=>c[1]==="echo_climate_set"));
    const week = await p.evaluate(()=>calls.find(c=>c[1]==="echo_climate_set")[2].data.week);
    assert.equal(week.fri[0].t,"06:35");
    assert.equal(week.fri[1].t,"08:30");
    await open("media");
    await p.evaluate(()=>{
      const ids=["media_player.kitchen","media_player.living_room"];
      ids.forEach((id,i)=>Object.assign(card._hass.states[id].attributes,{group_members:ids,volume_level:[.2,.4][i]}));
      card._paintVolumes();
      calls.length=0;
    });
    const main = '.vtrack[data-vol=main]:visible input.nativeRange';
    assert.equal(await p.locator(main).inputValue(),"30");
    await tap(main,.45,.5);
    const changes = await p.evaluate(()=>calls.filter(c=>c[1]==="volume_set").map(c=>c[2].volume_level));
    assert.deepEqual(changes,[.3,.6]);
    console.log("Five-minute schedule and proportional group volume passed");
  } finally {await b.close();}
})();
