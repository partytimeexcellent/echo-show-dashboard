// Replay compressed HA updates in Chromium. Optional first argument is a previous
// standalone HTML file. Timings cover state merging only, not transport or paint.
const {chromium} = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage();
    const current = path.join(__dirname,"../dist/echo-show.html");
    for (const file of [process.argv[2],current].filter(Boolean)) {
      const text = fs.readFileSync(file,"utf8");
      const source = text.slice(text.indexOf("var states = {}"),text.indexOf("// ---------- the rest of hass"));
      const results = await p.evaluate(code => {
        // Keep the production merge logic. Emulate publication at the end
        // of each burst and count the number of new state dictionaries.
        const run = new Function("count",code+`
          const timings={states:1};
          function changed() {}
          for(let i=0;i<2333;i++) states["sensor.s"+i]={state:"0",attributes:{a:1,b:2}};
          let hass={states},copies=0;
          const events=Array.from({length:count},(_,i)=>({c:{["sensor.s"+i]:{"+":{s:"1",a:{b:3}}}}}));
          const original=states, times=[];
          for (let i=0;i<51;i++) {
            const start=performance.now();
            for (const event of events) {
              const old=states;
              onEntities(event);
              if(old!==states)copies++;
            }
            times.push(performance.now()-start);
            hass={states};
            if(typeof pending!=="undefined")pending=new Set();
          }
          return {count,copies:copies/51,median:times.slice(6).sort((a,b)=>a-b)[22],
            stable:original["sensor.s0"].attributes.b===2 && original["sensor.s0"].state==="0",
            merged:events.every((_,i)=>states["sensor.s"+i].attributes.b===3 && states["sensor.s"+i].state==="1")};
        `);
        return [run(1),run(8)];
      },source);
      for(const r of results) {
        console.log(path.basename(file),r.count,"messages:",r.copies,"copies,",r.median.toFixed(2),"ms");
        assert.ok(r.stable && r.merged);
        if(file===current)assert.equal(r.copies,1);
      }
    }
  } finally {await b.close();}
})();
