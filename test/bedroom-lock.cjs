const { chromium } = require("playwright");
const fs = require("fs"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({ args: ["--mute-audio"] });
  try {
    for (const name of ["office", "kitchen"]) {
      const html = fs.readFileSync(__dirname + "/index.html", "utf8");
      const bundle = fs.readFileSync(__dirname + "/../dist/echo-show-dashboard.js");
      const p = await b.newPage({ viewport: { width: 960, height: 600 } });
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      await p.route("http://localhost/**", (route) =>
        route.fulfill(
          route.request().url().endsWith(".js")
            ? { body: bundle, contentType: "text/javascript" }
            : { body: html, contentType: "text/html" },
        ),
      );
      await p.goto("http://localhost/#media");
      await p.waitForFunction(() => window.card?._rooms?.length, null, { timeout: 4500 });

      const outcome = await p.evaluate((name) => {
        const st = card._hass.states,
          lock = {key: "input_boolean.bedroom_audio_lock"};

        const players = ["kitchen", "living_room", "bedroom", "garage"].map((room) => {
          const entity = "media_player." + room + "_sonos";
          for (const id of [entity, entity + "_ma"])
            st[id] = {
              entity_id: id,
              attributes: { friendly_name: room, group_members: [id], volume_level: 0.2 },
              state: "idle",
            };
          return { entity, ma_entity: entity + "_ma", name: room };
        });
        const bed = players[2].entity;
        st[lock.key] = { state: "off" };
        card._raw = { ...card._raw, players, default_player: players[0].entity, group_sets: null, bedroom_lock:{required:true}, office_bridge:name==="office"?{helper:"input_text.session",controller:"office_bridge_control",leader:bed,legacy:[],external:[]}:null };
        card._applyProfile(null);
        card._sel = 2;
        card._manual = true;
        card._paint();
        card._openSpeakers(false);
        st[lock.key] = { state: "on" };
        card._update(false);
        card._renderSpeakers(false);
        let joined = [], sent = [];
        card._hass.callService = (d, s, data) => {
          sent.push(s);
          if (s === "join") joined.push(...data.group_members);
          return Promise.resolve();
        };
        card._sendService("music_assistant","play_media",{entity_id:bed+"_ma"});
        card._sendService("media_player","volume_set",{entity_id:bed});
        card._sendService("script","office_bridge_control",{command:"start"});
        card._groupAll();
        const sel = card._room().entity,
          caption = card._spEl.querySelector('.srow[data-i="2"] .s').textContent;
        const deny = (entity_id, other = {}) =>
          card._guard.deny({
            type: "call_service",
            domain: "music_assistant",
            service: "play_media",
            service_data: { entity_id, ...other },
          });
        const check = [
          sent.every(s => s === "join"),
          deny(bed),
          deny(bed + "_ma"),
          deny("media_player.kitchen_living_room_bedroom"),
          deny(players[0].entity, { group_members: [bed] }),
          deny("media_player.bedroom_echo_show_5"),
          !deny(players[0].entity),
        ];
        st[players[0].entity].attributes.group_members.push(bed);
        check.push(deny(players[0].entity + "_ma"));
        st[lock.key] = { state: "off" };
        card._update(false);
        card._renderSpeakers(false);
        check.push(
          !deny(bed),
          card._available(card._rooms[2]),
          !card._spEl.querySelector('.srow[data-i="2"]').hasAttribute("inert"),
        );
        card._sendService("media_player","media_play",{entity_id:bed});
        check.push(sent.includes("media_play"));
        delete st[lock.key];
        check.push(deny(bed));
        return { joined, sel, caption, check };
      }, name);
      console.log(name, JSON.stringify(outcome), errors);
      assert.equal(outcome.sel, "media_player.kitchen_sonos");
      assert.match(outcome.caption, /sleeping/);
      assert(!outcome.joined.includes("media_player.bedroom_sonos"));
      assert(outcome.joined.length > 0);
      assert(outcome.check.every(Boolean));
      assert.deepEqual(errors, []);
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
