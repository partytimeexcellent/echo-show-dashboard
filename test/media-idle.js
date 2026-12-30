// Run the actual idle callbacks against controlled playback and elapsed time.
const {chromium} = require("playwright");
const assert = require("node:assert/strict");
const {pathToFileURL} = require("node:url");
(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    await page.goto(pathToFileURL(__dirname + "/index.html") + "?echo_display=Kitchen#media");
    await page.waitForFunction(() => window.card?._built);
    const results = await page.evaluate(async () => {
      const routes = [], checks = {};
      const weather = "/echo-show/weather";
      history.pushState = (_,__,path) => routes.push(path);
      DASH.views.find(v => v.cards[0].type === "custom:echo-media-card").path = "media";
      card._raw.idle_path = card._config.idle_path = weather;
      const dest = async () => {
        let next;
        await EchoShow.idleReturn(card, path => next = path);
        return next;
      };
      const kitchen = card._hass.states["media_player.kitchen"];
      const living = card._hass.states["media_player.living_room"];
      let now = Date.now();
      Date.now = () => now;
      const tick = seconds => { now += seconds*1000; card._idleCheck(); };
      kitchen.state = "playing"; living.state = "idle";
      checks.playing = await dest() === "/echo-show/media";
      card._manual = true; card._sel = 1;
      tick(5);
      checks.manual = card._sel === 1;
      tick(200);
      checks.defaultRoom = card._room().entity === kitchen.entity_id && !routes.length;
      kitchen.state = "idle"; tick(5);
      kitchen.state = "buffering"; tick(5);
      checks.gap = !routes.length && await dest() === "/echo-show/media";
      for (const state of ["paused", "idle"]) {
        kitchen.state = "playing"; tick(200);
        kitchen.state = state; tick(0); tick(179);
        checks[state + "Wait"] = !routes.length;
        tick(1);
        checks[state + "Return"] = routes.length === 1 && routes.pop() === weather;
      }
      kitchen.state = "playing"; tick(5);
      kitchen.state = "idle"; tick(0); tick(120);
      card._touch(); tick(179);
      checks.touchExtends = !routes.length;
      tick(1);
      checks.touchReturn = routes.pop() === weather;
      living.state = "playing";
      checks.unrelated = await dest() === weather;
      kitchen.attributes.group_members = [living.entity_id,kitchen.entity_id];
      checks.group = await dest() === "/echo-show/media";
      kitchen.attributes.group_members = [kitchen.entity_id];
      EchoShow.prefs.set("media_room", living.entity_id);
      checks.override = await dest() === "/echo-show/media";
      return checks;
    });
    console.log(results);
    assert.deepEqual(errors, []);
    assert(Object.values(results).every(Boolean));
  } finally { await browser.close(); }
})();
