const { chromium } = require("playwright");
const { pathToFileURL } = require("node:url");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch();
  try {
    const p = await browser.newPage({viewport:{width:962,height:602}});
    const errors = [];
    p.on("pageerror", e => errors.push(e.message));
    await p.goto(pathToFileURL(__dirname+"/index.html")+"#media");
    await p.waitForFunction(() => window.card?._rooms.some(r => r.local));
    const shot = name => p.screenshot({path:__dirname+"/screenshots/mix-"+name+".png"});
    await p.evaluate(() => {
      const st = card._hass.states;
      const players = ["Kitchen","Living Room","Bedroom","Garage"].map((name,i)=>{
        const entity = "media_player."+name.toLowerCase().replace(" ","_")+"_sonos";
        const src = st[i ? "media_player.living_room" : "media_player.kitchen"];
        st[entity] = {...src,entity_id:entity,attributes:{...src.attributes,group_members:[entity],volume_level:[.42,.28,.18,.25][i]}};
        return {name,entity,ma_entity:entity+"_ma"};
      });
      card._raw = {...card._raw,players,default_player:players[0].entity,
        group_sets:[[0,1,3].map(i=>players[i].entity)]};
      card._applyProfile(null);
      card._sel=0; card._manual=true; card._paint();
      window.joins = [];
      card._hass.callService = (domain,service,data) => { if(service==="join") joins.push(data); return Promise.resolve(); };
    });
    await p.locator(".np .chip").click();
    await shot("quick");
    assert.equal(await p.locator(".quick .sname").count(),5);
    await p.locator(".manage").click();
    await shot("full");
    assert.deepEqual(await p.locator('.gbtn:visible:not(:disabled)').evaluateAll(els=>els.map(e=>e.dataset.i)),["1","3"]);
    const result = await p.evaluate(() => {
      const out=[];
      for (let i=0;i<5;i++) {
        card._sel=i;
        for (let j=0;j<5;j++) card._toggleGroup(j);
        card._groupAll();
        out.push(joins.splice(0));
      }
      card._sel=0;
      card._pendGroup={};
      return out;
    });
    const ids = ["kitchen","living_room","bedroom","garage"].map(r=>"media_player."+r+"_sonos");
    result.forEach((requests,i)=>{
      if(i===2||i===4) return assert.deepEqual(requests,[]);
      const others = ids.filter((_,j)=>j!==i&&j!==2);
      assert.deepEqual(requests,[...others.map(id=>[id]),others].map(group_members=>({entity_id:ids[i],group_members})));
    });
    const blocked = await p.evaluate(ids=>{
      const st=card._hass.states;
      st[ids[1]].attributes.group_members=[ids[1],ids[2]];
      st[ids[3]].state="unavailable";
      card._toggleGroup(1); card._groupAll();
      st[ids[1]].attributes.group_members=[ids[1]];
      st[ids[0]].attributes.group_members=[ids[0],"media_player.outside"];
      card._toggleGroup(1); card._groupAll();
      st[ids[0]].attributes.group_members=[ids[0]];
      st[ids[0]+"_ma"]={state:"idle",attributes:{group_members:[ids[0]+"_ma",ids[2]+"_ma"]}};
      card._groupAll();
      delete st[ids[0]+"_ma"];
      st[ids[3]].state="idle";
      for(const id of ids.slice(0,2)) st[id].attributes.group_members=ids.slice(0,2);
      card._renderSpeakers(false);
      return joins;
    },ids);
    assert.deepEqual(blocked,[]);
    assert.equal(await p.locator('.speakerNow .vv').textContent(),"35%");
    await shot("group");
    await p.evaluate(()=>card._rootEl.classList.add("withStrip"));
    await shot("strip");
    assert(await p.locator(".slist").evaluate(el=>el.scrollHeight<=el.clientHeight+1));
    await p.locator('.srow.loc .sname').click();
    await p.locator('.idle [data-act="speakers"]').click();
    await shot("echo");
    assert.equal(await p.locator(".gbtn:visible,.wide:visible").count(),0);
    await p.locator('.speakerHead [data-act="close"]').click();
    await p.locator(".idle .chip").click();
    await p.locator('.quick .srow[data-i="2"] .sname').click();
    await p.locator('.idle [data-act="speakers"]').click();
    assert.equal(await p.locator(".gbtn:visible:not(:disabled),.wide:visible").count(),0);
    assert.deepEqual(errors,[]);
    console.log("Quick switch, mixer, five rooms, both join directions, mixed groups, strip and display passed");
  } finally { await browser.close(); }
})();
