// Simulated HA only. Run with node test/speaker-bridge.js after building.
const { chromium } = require("playwright");
const { pathToFileURL } = require("node:url");
const assert = require("node:assert/strict");
const profile = {
  helper:"input_text.bridge_session", controller:"test_bridge", guard:"automation.bridge_guard",
  leader:"media_player.bedroom_sonos",
  legacy:["media_player.kitchen_sonos","media_player.living_room_sonos","media_player.garage_sonos"],
  external:["media_player.office_echo_show_8","media_player.receiver","media_player.tv"],
  outputs:[{entity:"media_player.receiver",name:"Receiver"},{entity:"media_player.tv",name:"TV"}]
};
(async () => {
 const browser = await chromium.launch();
 try {
  const p = await browser.newPage({viewport:{width:962,height:602}});
  const errors = [];
  p.on("pageerror",e=>errors.push(e.message));
  await p.goto(pathToFileURL(__dirname+"/index.html")+"#media");
  await p.waitForFunction(()=>window.card?._built);
  await p.evaluate(cfg=>{

    const st=card._hass.states;
    const mk=(entity_id,state,attributes={})=>st[entity_id]={entity_id,state,attributes};
    const players=["Kitchen","Living Room","Bedroom","Garage"].map(name=>{
      const entity="media_player."+name.toLowerCase().replace(" ","_")+"_sonos";
      mk(entity,"idle",{volume_level:.26,group_members:[entity]});
      mk(entity+"_ma","idle",{group_members:[]});
      return {name,entity,ma_entity:entity+"_ma"};
    });
    for(const id of cfg.external)mk(id,"idle",{volume_level:.15,friendly_name:id===cfg.external[0]?"Office Echo Show 8":"Network",group_members:[]});
    mk(cfg.guard,"on");mk(cfg.helper,"");
    card._raw={...card._raw,players,office_bridge:cfg,group_sets:[cfg.legacy],local_name:"Office Echo Show 8",default_player:cfg.legacy[0]};
    card._localSlug="office_echo_show_8";card._applyProfile(null);card._sel=0;card._manual=true;
    window.cmds=[];
    card._hass.callService=async(d,s,data)=>{cmds.push([d,s,data])};
    window.session=(phase)=>{
      const b=cfg.leader+"_ma", k=cfg.legacy[0]+"_ma";
      mk(cfg.helper,phase?JSON.stringify({phase,src:k,start:42}):"");
      mk(b,phase?"playing":"idle",{group_members:phase?[b,k,cfg.external[0]]:[],media_title:"Test signal"});
      card._update(true);
    };
    card._paint();card._openSpeakers();
  },profile);
  async function shot(key) {
   await p.screenshot({path:__dirname+"/screenshots/bridge-"+key+".png"});
   assert(await p.locator(".spk .slist").evaluate(el=>el.scrollHeight<=el.clientHeight+1));
  }
  await shot("ready");
  const res=await p.evaluate(async cfg=>{
    const r=card._roomOf(cfg.external[0]);
    card._st(cfg.leader).state="playing";await card._toggleGroup(r.i);
    const blocked=cmds.length===0;
    card._st(cfg.leader).state="idle";await card._toggleGroup(r.i);
    session("silent");
    const silent=card._volTargets("main").map(r=>r.entity);
    card._toggleMute("main");
    const direct=card._volTargets("r2");
    return {blocked,cmds,silent,direct:direct.length};
  },profile);
  assert(res.blocked);
  assert.equal(res.cmds[0][2].command,"start");
  assert.deepEqual(res.silent,[profile.legacy[0],profile.external[0]]);
  assert.equal(res.direct,0);
  assert(!res.cmds.some(c=>c[2].entity_id===profile.leader));
  await shot("silent");
  assert.equal(await p.locator(".protected .vol:visible").count(),0);
  await p.getByRole("button",{name:"Enable audio · Bedroom"}).click();
  await p.waitForTimeout(520);
  assert.equal(await p.evaluate(()=>cmds.at(-1)[2].command),"audible");
  assert.equal(await p.evaluate(()=>{session("audible");return card._volTargets("main").length}),3);
  await p.locator('[data-act="ungroup-all"]').click();
  assert.equal(await p.evaluate(()=>cmds.at(-1)[2].command),"end");
  await p.evaluate(()=>{session("");card._openSpeakers(true)});
  await shot("quick");
  assert.deepEqual(errors,[]);
  console.log("Guard, routing, hidden bridge volume, speaker controls and fit passed");
 } finally {await browser.close()}
})();
