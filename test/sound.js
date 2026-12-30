const {chromium} = require("playwright");
const assert = require("node:assert/strict");
const {pathToFileURL} = require("node:url");
const path = require("node:path");
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage({viewport:{width:1280,height:800},hasTouch:true});
    const errors = [];
    p.on("pageerror", err => errors.push(err.message));
    p.setDefaultTimeout(4000);
    const url = pathToFileURL(path.join(__dirname,"index.html")).href;
    const slider = id => p.locator('.track[data-id="'+id+'"]');
    const set = async (id, fraction) => {
      const r = await slider(id).boundingBox();
      await p.touchscreen.tap(r.x+r.width*fraction, r.y+r.height/2);
    };
    await p.goto(url+"?kiosk&focus&notimers&many#settings-sound");
    await slider("voice_chimes.alert_volume").waitFor();
    const fits = async () => assert.ok(await p.locator(".body").evaluate(e=>e.scrollHeight<=e.clientHeight && e.scrollWidth<=e.clientWidth));
    await fits();
    assert.equal(await p.locator('[data-a="ks-stop"]').count(),0);
    assert.equal(await p.locator('.soundPair [data-a="ks-timer-test"]').count(),1);
    assert.equal(await p.locator('.soundPair [data-a="ks-test"]').count(),1);
    const tab = key => p.locator('.soundTabs [data-v="'+key+'"]').tap();
    await tab("speakers");
    await fits();
    await set("media_player.kitchen",0.22);
    assert.deepEqual(await p.evaluate(()=>calls.filter(c=>c[1]==="volume_set").at(-1)),
      ["media_player","volume_set",{entity_id:"media_player.kitchen",volume_level:0.22}]);
    await tab("levels");
    const toggle = p.locator('[data-k="timers.alarm_stream"]');
    await toggle.tap();
    assert.equal(await p.evaluate(()=>ksSettings["timers.alarm_stream"]),false);
    for (const [position, gain] of [[.05,1],[.25,6],[.5,25],[.99,98]]) {
      await set("voice_chimes.alert_volume",position);
      await p.waitForFunction(g=>ksSettings["voice_chimes.alert_volume"]===g && !card._ks.saving,gain);
    }
    await set("voice_chimes.alert_volume",.35);
    await p.waitForFunction(()=>ksSettings["voice_chimes.alert_volume"]===12 && !card._ks.saving);
    await toggle.tap();
    await p.waitForFunction(()=>ksSettings["timers.alarm_stream"] && !card._ks.saving);
    await p.locator('[data-a="ks-timer-test"]').tap();
    await p.waitForFunction(()=>calls.some(c=>c[1]==="test_timer"));
    await p.evaluate(()=>{card._ks.settings["alarms.volume"]=.2;card._refresh(true);});
    await p.getByText(/May be silent/).waitFor();
    assert.equal(await p.locator('.alarmLevels [aria-pressed=true]').count(),0);
    await fits();
    const gains=[.25,.4,.55,.7,.85,1];
    assert.equal(await p.locator(".alarmLevels button").count(),6);
    for (const [i,gain] of gains.entries()) {
      await p.locator(".alarmLevels button").nth(i).tap();
      await p.waitForFunction(g=>ksSettings["alarms.volume"]===g && !card._ks.saving,gain);
      assert.equal(await p.locator(".alarmLevels [aria-pressed=true]").innerText(),String(i+1));
    }
    await p.locator('[data-a="ks-test"]').tap();
    await p.waitForFunction(()=>calls.some(c=>c[1]==="test"));
    await fits();
    await tab("alerts");
    await set("alert_gain",.6);
    assert.equal(await p.evaluate(()=>EchoShow.prefs.get("alert_gain")),60);

    await fits();
    await set("ha.tap_sound_volume",.35);
    await set("notifications.volume",.2);
    await p.waitForFunction(()=>!card._ks.saving);
    assert.deepEqual(await p.evaluate(()=>[ksSettings["ha.tap_sound_volume"],ksSettings["notifications.volume"]]),[35,.2]);
    await tab("voice");
    await slider("voice_chimes.wake_volume").waitFor();
    await set("intercom.volume",.45);
    await p.waitForFunction(()=>!card._ks.saving);
    assert.deepEqual(await p.evaluate(()=>[ksSettings["intercom.volume"],ksSettings["intercom.ring_volume"]]),[45,.6]);
    await fits();
    await p.evaluate(()=>{card._name="Office Echo Show 8";card._soundPage="speakers";card._refresh(true);});
    await set("number.kitchen_echo_show_8_media_volume",.55);
    assert.equal(await p.evaluate(()=>calls.filter(c=>c[1]==="set_value").at(-1)[2].value),55);
    await p.evaluate(()=>{card._name="Kitchen Echo Show 8";card._hass.states["media_player.kitchen"].state="unavailable";card._refresh(true);});
    assert.match(await p.locator('.musicProblem').innerText(),/unavailable/);
    // A missing Sonos must never redirect the room slider to the separate local control.
    assert.equal(await p.locator(".settingsColumns section:first-child .track").count(),0);
    assert.equal(await p.locator(".settingsColumns section:nth-child(2)").getByText("Local music",{exact:true}).count(),1);
    await tab("levels");
    for (const dest of ["timers","alarms"]) {
      await p.locator('[data-a="soundOptions"][data-v="'+dest+'"]').tap();
      assert.equal(await p.evaluate(()=>card._tab),dest);
      await p.locator(".back").tap();
      await p.locator('.tab[data-t="sound"]').tap();
    }
    for (const [source,target] of [["general","voice"],["media","speakers"],["alerts","alerts"]]) {
      await p.locator(".back").tap();
      await p.locator('.tab[data-t="'+source+'"]').tap();
      await p.locator('[data-a="soundLink"]').tap();
      assert.equal(await p.locator('.soundTabs [aria-pressed=true]').getAttribute('data-v'),target);
    }
    await tab("levels");
    await p.evaluate(()=>{card._ksCall=()=>Promise.resolve({ok:false,message:"Test failure"});});
    await p.evaluate(async () => {
      card._ksSet("voice_chimes.alert_volume", 55);
      await card._ksSet("voice_chimes.alert_volume", 50);
    });
    await p.locator(".soundError").waitFor();
    assert.equal(await p.evaluate(()=>card._ks.settings["voice_chimes.alert_volume"]),12);
    assert.deepEqual(errors,[]);
    console.log("Sound controls, isolation, failed saves, placement and offline behavior passed");
  } finally { await b.close(); }
})();
