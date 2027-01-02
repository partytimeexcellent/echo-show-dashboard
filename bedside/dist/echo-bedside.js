/*! Echo Bedside 1.11.0 */
(() => {
  const VERSION = "1.11.0";
  if (customElements.get("echo-bedside-display")) return;
  const esc = (s) =>
    String(s ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll('"', "&quot;");
  const btn = (id, label, cls = "") => `<button data-id="${id}" class="${cls}">${esc(label)}</button>`;
  const time = (t) => new Date(t).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  const day = (t) => new Date(t).toLocaleDateString("en-US", { weekday: "short" });
  const bad = (s) => !s || ["unknown", "unavailable"].includes(s.state);
  const conditions = (s) =>
    ({ partlycloudy: "Partly cloudy", "clear-night": "Clear", lightning: "Storms" })[s] ||
    s?.replaceAll("-", " ") ||
    "";
  const style = `
:host{display:block;height:100vh;background:black;color:#fff2df;font:500 4.5vh system-ui;position:relative;overflow:hidden;user-select:none}
main{height:100%;box-sizing:border-box;padding:3vh 5vh 4vh;display:flex;flex-direction:column;justify-content:space-between;--accent:#ffca92;background:radial-gradient(ellipse at top left,#403045,transparent 75%),#17141e}
.day{--accent:#add8ff;background:radial-gradient(ellipse at top left,#253d59,transparent 75%),#0e1423;color:#edf6ff}
header,footer,nav{display:flex;align-items:center;gap:2vh;justify-content:space-between}
button{font:inherit;color:inherit;background:#ffffff10;border:0;border-radius:4vh;min-height:13vh;padding:1vh 3vh;touch-action:manipulation;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
button:active{background:#ffffff35}
header button{background:transparent;max-width:49%}
footer button,nav button{flex:1;min-width:0}
footer button{height:18vh;font-size:5vh}
footer button:first-child{flex:3}
footer .player{flex:2}
.primary{background:var(--accent);color:#1a1420;font-weight:650}
article{text-align:center;font:500 min(40vh,21vw)/1 system-ui;letter-spacing:-.065em;font-variant-numeric:tabular-nums}
small{font:500 6vh system-ui;letter-spacing:.03em;margin-left:2vh}
aside{text-align:center;color:var(--accent);overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
aside button{background:none;font-size:5.5vh;max-width:100%}
.sleep{background:black;justify-content:center;gap:5vh;color:#ff925c;--accent:currentColor}
 .scroll{overflow-y:auto;flex:1;margin:2vh 0;scrollbar-width:thin}
 .entry{display:flex;align-items:center;gap:2vh;padding:1.5vh 0;border-bottom:1px solid #ffffff20}
 .entry button:first-child{flex:1;text-align:left}
 .entry .time{font-size:6vh}
 .entry label{flex:1}
 .entry span{color:var(--accent);min-width:12vh;text-align:right}
 .entry input{width:37vw}
 .entry button{min-width:14vh}
 .entry input[type=text]{background:#ffffff12;border:0;border-radius:2vh;padding:1vh;color:inherit;font:inherit}
 .muted{opacity:.6}
 .selected{color:var(--accent);background:#ffffff18}
 .delete{color:#ffa694}
 .editor strong{font-size:10vh;min-width:21vh;text-align:center}
 .editor button{flex:0 1 auto}
 .tabs button{min-height:11vh}
 .caption{font-size:3.6vh;opacity:.72;text-align:center}
 [hidden]{display:none!important}
output{position:absolute;bottom:2vh;left:50%;transform:translateX(-50%);border-radius:3vh;padding:2vh 4vh;background:#472d27;pointer-events:none;text-align:center}
output:empty{display:none}
.grid{display:grid;grid-template-columns:repeat(6,1fr);gap:1vh}
.grid div{background:#ffffff08;border-radius:3vh;text-align:center;padding:2vh 0;font-size:3.7vh}
b{display:block;font-size:6vh}
img{height:19vh;border-radius:2vh;vertical-align:middle;margin-right:3vh}
input{width:45vw;accent-color:var(--accent);height:9vh;vertical-align:middle}
`;
  const quietCss = `:host([low-light]){background:#000;color-scheme:dark}
:host([low-light]) main{--accent:#eb9566;--sun:#eb9566;--ink:var(--nightInk);--soft:var(--nightInk);--well:#170e09;--edge:#523121;background:black;color:var(--ink);text-shadow:none}
:host([low-light]) .panel{background:#000}
:host([low-light]) button,:host([low-light]) input,:host([low-light]) .entry,:host([low-light]) .wi{background:#130c08;color:var(--ink);border-color:#5b3826;-webkit-tap-highlight-color:transparent}
:host([low-light]) .wi{background:none;color:#b67450}
:host([low-light]) .sel,:host([low-light]) .active,:host([low-light]) .primary,:host([low-light]) .selected,:host([low-light]) .done,:host([low-light]) button:active{color:#ffad75;background:#452514}
:host([low-light]) .wheels:before{background:#27170d;border-color:#573221}
:host([low-light]) output{background:#130904;color:#954f32}
:host([low-light]) .scroll{scrollbar-color:#452514 black}
.quietSound{display:flex;align-items:center;gap:14px}
:host([low-light]) input[type=range]{background:transparent}
.scenePref span{overflow:hidden;text-overflow:ellipsis}
.previewTime{color:var(--nightInk)}
.quietPanel small{color:var(--nightInk);opacity:.86}
.previewTime{font-size:105px;line-height:1;letter-spacing:-4px}
.colorChoice{font-size:21px;gap:8px;padding:0 6px;height:74px;border:1px solid transparent}
.colorChoice i{height:23px;width:23px;border-radius:50%}
.colorChoice.active{border:2px solid var(--nightInk);color:var(--nightInk);background:#201915}
:host([low-light]) .quietPanel input::-webkit-slider-thumb{background:var(--nightInk)}
:host([low-light]) .quietPanel input::-webkit-slider-runnable-track{background:linear-gradient(90deg,var(--nightInk) 0 var(--percent),#49352b var(--percent) 100%)}
`;
  const clockColors = {
  Amber: "#ff925c",
  Red: "#fa6055",
  Rose: "#ea839a",
  Sage: "#8cb696",
  Ice: "#8eaec9",
  Pearl: "#bdb4a6",
};
const nightStyle = "* {\n  box-sizing: border-box;\n  -webkit-tap-highlight-color: transparent;\n}\n:host {\n  color-scheme: dark;\n  --ink: #faf6ee;\n  --soft: #c7d2e2;\n  --sun: #ffd496;\n  --edge: #ffffff16;\n  --well: #ffffff0b;\n  --blue: #91cdf9;\n}\n:host {\n  display: block;\n  position: relative;\n  height: 100vh;\n  background: #070a11;\n  margin: 0;\n  overflow: hidden;\n  color: var(--ink);\n  font:\n    500 25px -apple-system,\n    BlinkMacSystemFont,\n    \"Segoe UI\",\n    sans-serif;\n  user-select: none;\n}\nmain {\n  width: 960px;\n  height: 480px;\n  position: absolute;\n  left: 50%;\n  top: 50%;\n  transform-origin: center;\n  overflow: hidden;\n  background: #0b1323;\n}\ncanvas,\n#ui {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n}\nbutton,\ninput {\n  font: inherit;\n  color: inherit;\n  border: 0;\n  cursor: pointer;\n  touch-action: manipulation;\n  outline-offset: -4px;\n}\nbutton {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 12px;\n  background: none;\n  min-width: 60px;\n  min-height: 60px;\n  border-radius: 19px;\n  padding: 0 15px;\n  white-space: nowrap;\n}\nbutton:active {\n  background: #ffffff22;\n  transform: scale(0.97);\n}\nsvg {\n  width: 32px;\n  height: 32px;\n  flex-shrink: 0;\n  stroke: currentColor;\n  fill: none;\n  stroke-width: 1.85;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n}\n.top,\nheader,\n.row,\n.dock,\n.controls,\n.col,\n.between,\n.center {\n  display: flex;\n  align-items: center;\n}\n.between,\n.top,\nheader {\n  justify-content: space-between;\n}\n.top {\n  height: 92px;\n  padding: 10px 25px;\n  gap: 10px;\n}\n.top .date {\n  padding: 0 8px;\n  font-weight: 560;\n  letter-spacing: -0.5px;\n}\n.today {\n  margin-right: auto;\n}\n.top .weather {\n  gap: 10px;\n  padding: 0 18px;\n  font-size: 23px;\n  min-width: 210px;\n}\n.weather svg {\n  width: 45px;\n  height: 45px;\n}\n.weather strong {\n  font-size: 29px;\n}\n.weather span {\n  color: #e0e9f5;\n  margin-left: 1px;\n}\n.line {\n  height: 25px;\n  width: 1px;\n  background: #ffffff30;\n  margin: 0 8px;\n}\n.round {\n  border-radius: 50%;\n  padding: 0;\n  min-width: 62px;\n  height: 62px;\n}\n.top .homeMic svg {\n  width: 27px;\n  height: 27px;\n}\n.homeMic.silenced {\n  color: var(--sun);\n}\n.round svg {\n  width: 33px;\n  height: 33px;\n}\n.face {\n  position: absolute;\n  left: 0;\n  right: 0;\n  top: 73px;\n  pointer-events: none;\n  color: #fff7e9;\n  text-align: center;\n  font-size: 204px;\n  line-height: 1;\n  font-weight: 550;\n  letter-spacing: -6px;\n  font-variant-numeric: tabular-nums;\n  text-shadow: 0 4px 35px #07163344;\n}\n.face small {\n  font-size: 36px;\n  letter-spacing: 0;\n  position: absolute;\n  top: 143px;\n  margin-left: 23px;\n  font-weight: 530;\n}\n.homeActions {\n  position: absolute;\n  top: 270px;\n  left: 26px;\n  right: 26px;\n  display: flex;\n  justify-content: center;\n}\n.modeButton {\n  width: 274px;\n  height: 100%;\n  border-radius: 31px;\n  font-size: 24px;\n  line-height: 1.1;\n  box-shadow: 0 5px 18px #0c152a66;\n}\n.modeButton svg { width: 30px; height: 30px; }\n.next {\n  min-width: 316px;\n  max-width: 640px;\n  min-height: 65px;\n  border-radius: 36px;\n  font-size: 25px;\n  letter-spacing: -0.4px;\n  background: #07132977;\n  backdrop-filter: blur(20px);\n  padding: 0 20px;\n  color: #fff6e9;\n  gap: 13px;\n  border: 1px solid #fff2;\n}\n.next span {\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.next svg:first-child {\n  color: var(--sun);\n  width: 27px;\n}\n.next svg:last-child {\n  width: 21px;\n  opacity: 0.7;\n}\n.dock {\n  position: absolute;\n  left: 26px;\n  right: 26px;\n  bottom: 22px;\n  gap: 15px;\n  height: 95px;\n}\n.controls,\n.lampDock {\n  height: 100%;\n  background: linear-gradient(115deg, #17273df7, #101c30f7);\n  border: 1px solid #ffffff21;\n  border-radius: 31px;\n  box-shadow: 0 12px 35px #0003;\n}\n.controls {\n  flex: 1;\n  padding: 0 18px;\n  gap: 5px;\n}\n.play {\n  background: var(--sun);\n  color: #25202a;\n  min-width: 64px;\n  height: 64px;\n  border-radius: 50%;\n  padding: 0;\n}\n.play svg {\n  width: 30px;\n  height: 30px;\n  fill: currentColor;\n  stroke-width: 1;\n}\n.play:active,\n.primary:active {\n  background: #ffe5bc;\n}\n.picker {\n  width: 208px;\n  justify-content: space-between;\n  text-align: left;\n  line-height: 1.12;\n  font-weight: 590;\n  gap: 4px;\n  font-size: 25px;\n  padding: 0 10px 0 14px;\n}\n.picker svg {\n  width: 23px;\n  color: var(--soft);\n}\n.picker small {\n  display: block;\n  color: #adc0d7;\n  font-size: 18px;\n  font-weight: 500;\n  margin-top: 4px;\n}\n.vol {\n  display: flex;\n  gap: 10px;\n  align-items: center;\n  flex: 1;\n}\n.vol .icon {\n  min-width: 45px;\n  padding: 0;\n}\n.vol svg {\n  width: 29px;\n}\n.pct {\n  min-width: 56px;\n  text-align: right;\n  font-size: 23px;\n  font-variant-numeric: tabular-nums;\n}\ninput[type=\"range\"] {\n  appearance: none;\n  -webkit-appearance: none;\n  height: 62px;\n  width: 100%;\n  min-width: 60px;\n  background: transparent;\n  touch-action: pan-y;\n  margin: 0;\n}\ninput[type=\"range\"]::-webkit-slider-runnable-track {\n  height: 11px;\n  border-radius: 8px;\n  background: linear-gradient(90deg, var(--sun) 0 var(--percent), #71829a61 var(--percent) 100%);\n}\ninput[type=\"range\"]::-webkit-slider-thumb {\n  appearance: none;\n  width: 31px;\n  height: 31px;\n  border-radius: 50%;\n  margin-top: -10px;\n  background: #fff3d8;\n  box-shadow: 0 2px 7px #0005;\n}\n.lampDock {\n  display: flex;\n  align-items: center;\n  padding: 0 7px;\n  gap: 1px;\n}\n.lampDock .line {\n  margin: 0 1px;\n  height: 39px;\n}\n.lampDock .power {\n  width: 78px;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0;\n  font-size: 18px;\n  height: 78px;\n}\n.lampDock .power svg {\n  width: 36px;\n  height: 36px;\n}\n.lampDock .expand {\n  font-size: 23px;\n  padding: 0 12px;\n  gap: 5px;\n}\n.lampDock .expand svg {\n  width: 22px;\n}\n.lit {\n  color: var(--sun);\n  background: #ffc06a17;\n}\n.panel {\n  height: 480px;\n  background: linear-gradient(134deg, #182943f5, #0d182bf9 68%);\n  padding: 13px 31px 26px;\n  display: flex;\n  flex-direction: column;\n  gap: 15px;\n}\nheader {\n  height: 69px;\n  flex: none;\n}\nheader h1 {\n  font-size: 34px;\n  letter-spacing: -1px;\n  margin: 0;\n  font-weight: 610;\n}\nheader button {\n  font-size: 24px;\n  color: var(--soft);\n}\n.done {\n  font-weight: 600;\n  color: var(--sun);\n  background: #ffcc7e12;\n  padding: 0 23px;\n}\n.flex {\n  flex: 1;\n}\n.col {\n  flex-direction: column;\n}\n.row {\n  gap: 14px;\n}\n.center {\n  justify-content: center;\n}\n.pill,\n.tile,\n.cell {\n  background: var(--well);\n  border: 1px solid var(--edge);\n  border-radius: 23px;\n}\n.pill {\n  min-height: 64px;\n  padding: 0 22px;\n}\n.primary {\n  color: #1d2131;\n  background: var(--sun);\n  font-weight: 590;\n}\n.active {\n  background: #ffce8419;\n  color: var(--sun);\n  border-color: #ffd69785;\n}\n.bank {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 12px;\n  flex: 1;\n}\n.tile {\n  display: flex;\n  justify-content: flex-start;\n  align-items: center;\n  gap: 18px;\n  text-align: left;\n  position: relative;\n  overflow: hidden;\n  padding: 0 19px;\n}\n.tile svg {\n  width: 48px;\n  height: 48px;\n  stroke-width: 1.5;\n  color: var(--tint);\n}\n.tile span {\n  font-weight: 600;\n  font-size: 26px;\n}\n.tile small,\n.sub {\n  display: block;\n  font-size: 19px;\n  color: #aebfd4;\n  font-weight: 470;\n  margin-top: 4px;\n}\n.tile .mark {\n  position: absolute;\n  right: 15px;\n  top: 12px;\n  width: 23px;\n  height: 23px;\n  color: var(--sun);\n}\n.swatch {\n  background: radial-gradient(circle at 5% 85%, var(--wash), transparent 78%), #ffffff06;\n}\n.swatch.active {\n  background: #ffce8414;\n}\n.actionbar {\n  gap: 14px;\n  display: flex;\n  align-items: center;\n}\n.actionbar .vol {\n  padding: 0 16px;\n}\n.scene {\n  height: 169px;\n  flex: 1;\n  flex-direction: column;\n  gap: 10px;\n}\n.scene svg {\n  width: 56px;\n  height: 56px;\n}\n.scene small {\n  font-size: 19px;\n  color: #aebfd4;\n}\n.scene.lit small {\n  color: var(--sun);\n}\n.caption {\n  font-size: 20px;\n  color: var(--soft);\n}\n.now {\n  font-size: 86px;\n  font-weight: 550;\n  letter-spacing: -4px;\n  line-height: 1;\n}\n.current {\n  display: flex;\n  align-items: center;\n  gap: 19px;\n  height: 139px;\n}\n.current svg {\n  width: 106px;\n  height: 106px;\n}\n.current h2 {\n  font-size: 30px;\n  letter-spacing: -0.7px;\n  line-height: 1;\n  margin: 0 0 11px;\n}\n.wake {\n  padding: 15px 24px;\n  background: #334d6670;\n  border-radius: 22px;\n  margin-left: auto;\n  min-width: 294px;\n}\n.wake svg {\n  width: 29px;\n  height: 29px;\n  color: #b8dfff;\n}\n.wake .row {\n  gap: 10px;\n}\n.hours {\n  display: grid;\n  grid-template-columns: repeat(6, 1fr);\n  padding: 11px 2px 13px;\n  flex: 1;\n}\n.hours > div {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-direction: column;\n  border-right: 1px solid var(--edge);\n  font-size: 20px;\n  color: var(--soft);\n}\n.hours > div:last-child {\n  border: 0;\n}\n.hours svg {\n  width: 51px;\n  height: 51px;\n}\n.hours strong {\n  font-size: 29px;\n  color: var(--ink);\n}\n.chance {\n  font-size: 18px;\n  color: #a2d6fc;\n  display: flex;\n  gap: 4px;\n  align-items: center;\n}\n.chance svg {\n  width: 18px;\n  height: 19px;\n}\n.timer {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 14px;\n  flex: 1;\n}\n.setting {\n  min-height: 70px;\n  gap: 12px;\n  display: flex;\n  align-items: center;\n  padding: 0 21px;\n}\n.setting svg {\n  color: var(--soft);\n}\n.setting span {\n  margin-right: auto;\n}\n.setting button {\n  color: var(--sun);\n}\n.switch {\n  width: 65px;\n  height: 36px;\n  border-radius: 22px;\n  background: #566376;\n  display: inline-flex;\n  padding: 4px;\n}\n.switch:before {\n  content: \"\";\n  display: block;\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  background: #f6f8fa;\n}\n.on {\n  justify-content: flex-end;\n  background: var(--sun);\n}\n.on:before {\n  background: #1e2632;\n}\n.text {\n  height: 66px;\n  width: 100%;\n  padding: 10px 20px;\n  background: #ffffff10;\n  border-radius: 18px;\n  user-select: text;\n  cursor: text;\n}\n.text:focus {\n  outline: 2px solid var(--sun);\n}\n.editTime strong {\n  font-size: 64px;\n  letter-spacing: -3px;\n  font-variant-numeric: tabular-nums;\n  min-width: 100px;\n  text-align: center;\n}\n.days button {\n  font-size: 21px;\n  flex: 1;\n  padding: 0;\n}\n.hero {\n  height: 100%;\n  background: #000;\n  position: relative;\n  width: 100%;\n  display: block;\n  color: #a95632;\n  border-radius: 0;\n}\n.hero .face {\n  top: 108px;\n  font-size: 204px;\n}\n.hero .sleepLabel {\n  position: absolute;\n  top: 340px;\n  left: 0;\n  right: 0;\n  font-size: 28px;\n  text-align: center;\n}\n.hero:active {\n  background: #000;\n  transform: none;\n}\n.alarmRow {\n  display: flex;\n  align-items: center;\n  padding: 0 19px;\n  gap: 20px;\n  min-height: 101px;\n}\n.alarmRow button:first-child {\n  flex: 1;\n  justify-content: flex-start;\n  gap: 28px;\n  text-align: left;\n}\n.alarmRow strong {\n  font-size: 36px;\n  min-width: 176px;\n  letter-spacing: -1px;\n}\n.faint {\n  opacity: 0.53;\n}\n.stop {\n  color: #ffbba6;\n}\noutput {\n  position: absolute;\n  z-index: 4;\n  top: 89px;\n  left: 50%;\n  transform: translateX(-50%);\n  padding: 15px 24px;\n  border-radius: 18px;\n  font-size: 22px;\n  background: #243351;\n  color: #fff5e2;\n  box-shadow: 0 5px 20px #0003;\n  pointer-events: none;\n}\noutput:empty {\n  display: none;\n}\nbutton:focus:not(:focus-visible) {\n  outline: none;\n}\n.wheels .alarmRoll {\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  scroll-snap-type: y mandatory;\n  scrollbar-width: none;\n  user-select: none;\n  mask-image: linear-gradient(\n    transparent,\n    #0006 23%,\n    #0008 36%,\n    black 43% 57%,\n    #0008 64%,\n    #0006 77%,\n    transparent\n  );\n}\n.alarmRoll::-webkit-scrollbar {\n  display: none;\n}\n.alarmRoll,\n.alarmRoll .wi {\n  touch-action: pan-y !important;\n}\n.alarmRoll::before,\n.alarmRoll::after {\n  content: \"\";\n  display: block;\n  height: calc(2 * var(--wrow));\n}\n.alarmRoll .wi {\n  position: static;\n  scroll-snap-align: center;\n  will-change: auto;\n}\n.panel.editor {\n  padding: 8px 30px 15px;\n  gap: 10px;\n}\n.editor header {\n  height: 62px;\n}\n.wheels {\n  --wrow: 43px;\n  position: relative;\n  display: flex;\n  justify-content: center;\n  gap: 6px;\n  height: 215px;\n  align-items: center;\n}\n.wheels:before {\n  content: \"\";\n  position: absolute;\n  top: 84px;\n  left: 180px;\n  right: 180px;\n  border-radius: 14px;\n  height: 47px;\n  background: #acd3ff1d;\n  border: 1px solid #a4d9fb25;\n  pointer-events: none;\n}\n.wheel {\n  width: 159px;\n  height: 215px;\n  cursor: ns-resize;\n  position: relative;\n}\n.wi {\n  font-size: 38px;\n  font-variant-numeric: tabular-nums;\n  line-height: 43px;\n  height: 43px;\n  text-align: center;\n}\n.ampm .wi {\n  font-size: 31px;\n}\n.wi.sel {\n  color: var(--sun);\n  font-weight: 600;\n}\n.colon {\n  position: absolute;\n  left: 40%;\n  font-size: 34px;\n  top: 83px;\n  pointer-events: none;\n}\n.days {\n  gap: 9px;\n}\n.days button {\n  min-height: 58px;\n}\n.editor .text {\n  flex: 1;\n  min-width: 0;\n}\n.editor .pill {\n  min-height: 60px;\n}\n.editor .nameRow {\n  gap: 12px;\n}\n.editor:focus-within .text:focus {\n  background: #334969;\n}\n.editor.typing .nameRow {\n  position: absolute;\n  left: 25px;\n  right: 25px;\n  top: 80px;\n  background: #192e4b;\n  z-index: 5;\n  border-radius: 20px;\n  padding: 10px;\n}\n.editor.typing .wheels {\n  opacity: 0.3;\n}\n#keyboardDone {\n  display: none;\n}\n.typing #keyboardDone {\n  display: flex;\n}\n.date svg {\n  width: 18px;\n  opacity: 0.65;\n}\n.dimLight {\n  position: absolute;\n  right: 20px;\n  bottom: 16px;\n  color: #7e4329;\n  font-size: 21px;\n}\n.dimLight svg {\n  width: 25px;\n}\n.lampRow {\n  flex: 1;\n  padding: 0 23px 0 10px;\n  gap: 22px;\n}\n.lampRow button {\n  min-width: 224px;\n  justify-content: flex-start;\n}\n.outlook {\n  padding: 16px 20px;\n  color: var(--sun);\n  font-size: 23px;\n}\n.outlook .row {\n  color: var(--ink);\n  margin: 6px 0 9px;\n  gap: 12px;\n}\n.outlook svg {\n  width: 66px;\n  height: 66px;\n}\n.outlook strong {\n  font-size: 51px;\n}\n.top .weather {\n  font-size: 20px;\n  gap: 8px;\n  padding: 0 5px;\n}\n.plainDate {\n  font-size: 23px;\n  font-weight: 580;\n}\n.bedBtn,\n.direct {\n  background: #152943a8;\n  border: 1px solid #ffffff20;\n  color: var(--sun);\n  font-size: 22px;\n  border-radius: 32px;\n  gap: 8px;\n  padding: 0 17px;\n}\n.direct {\n  position: absolute;\n  right: 28px;\n  top: 280px;\n}\n.bedBtn svg,\n.direct svg {\n  width: 26px;\n}\n.dots {\n  font-size: 34px;\n}\n.split {\n  display: grid;\n  grid-template-columns: 238px 1fr;\n  gap: 25px;\n  flex: 1;\n}\n.rail,\n.stack {\n  display: flex;\n  flex-direction: column;\n  justify-content: space-evenly;\n}\n.rail {\n  gap: 5px;\n  border-right: 1px solid var(--edge);\n  padding-right: 17px;\n}\n.rail button {\n  justify-content: flex-start;\n  font-size: 22px;\n  flex: 1;\n  color: var(--soft);\n}\n.rail .active {\n  color: var(--sun);\n}\n.rail svg {\n  width: 28px;\n}\n.stack {\n  min-height: 350px;\n  font-size: 23px;\n  gap: 9px;\n}\n.stack .caption {\n  font-size: 19px;\n  line-height: 1.3;\n}\n.rangeLabel {\n  white-space: nowrap;\n  font-size: 23px;\n}\n.item {\n  flex: 1;\n  min-height: 78px;\n  justify-content: space-between;\n  padding: 0 21px;\n  font-size: 23px;\n}\n.item em {\n  margin-left: auto;\n  color: var(--sun);\n  font-style: normal;\n}\n.item svg {\n  width: 22px;\n  color: var(--soft);\n}\n.toneGrid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 10px;\n  flex: 1;\n  min-height: 0;\n}\n.tone {\n  font-size: 21px;\n  gap: 9px;\n  justify-content: flex-start;\n  padding: 0 14px;\n  border-radius: 18px;\n}\n.tone svg {\n  width: 23px;\n  color: #9ab4d0;\n}\n.tone.active svg,\n.bank .tile svg {\n  color: var(--sun);\n}\n.toneGrid.two {\n  grid-template-columns: repeat(2, 1fr);\n  overflow-y: auto;\n  grid-auto-rows: 74px;\n  scroll-snap-type: y mandatory;\n}\n.two .tone {\n  scroll-snap-align: start;\n  font-size: 24px;\n  padding: 0 24px;\n}\n.bank .tile span {\n  font-size: 23px;\n}\n.bank .tile svg {\n  width: 40px;\n}\n.scrollWx {\n  display: flex;\n  overflow-x: auto;\n  scroll-snap-type: x mandatory;\n  touch-action: pan-x;\n}\n.scrollWx > div {\n  min-width: 16.6667%;\n  scroll-snap-align: start;\n}\n.until {\n  font-size: 76px;\n  margin: 16px 40px;\n}\n.lampRow .swatchBtn {\n  min-width: 76px;\n  padding: 0;\n  gap: 4px;\n}\n.swatchBtn i {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n}\n.swatchBtn svg {\n  width: 20px;\n}\n.tint .pct {\n  min-width: 98px;\n}\n.tint input[data-range=\"warmth\"]::-webkit-slider-runnable-track {\n  background: linear-gradient(90deg, #fa9633, #ffe5b0, #fff, #b6e4ff);\n}\n.tint input[data-range=\"hue\"]::-webkit-slider-runnable-track {\n  background: linear-gradient(90deg, #f44, #ff4, #4f4, #4ff, #44f, #f4f, #f44);\n}\n.musicSplit {\n  display: grid;\n  grid-template-columns: 340px 1fr;\n  gap: 20px;\n  flex: 1;\n}\n.nowMusic,\n.mixes {\n  display: grid;\n  gap: 10px;\n}\n.nowMusic {\n  place-items: center;\n  padding: 16px;\n  background: linear-gradient(145deg, #564053, #233c58);\n}\n.nowMusic strong {\n  font-size: 32px;\n}\n.mixes {\n  grid-template-columns: 1fr 1fr;\n}\n.mix {\n  font-size: 22px;\n}\n.stack .row:has([data-action=\"sky0\"]) {\n  gap: 3px;\n  font-size: 19px;\n}\n.stack .row:has([data-action=\"sky0\"]) button {\n  min-height: 50px;\n  padding: 0 14px;\n}\n.plainDate {\n  white-space: nowrap;\n}\n.top .weather {\n  font-size: 19px;\n}\n.library {\n  overflow-y: auto;\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 12px;\n  align-content: start;\n  flex: 1;\n}\n.library button,\n.mix,\n.nowMusic strong,\n.nowMusic .caption {\n  white-space: normal;\n  overflow: hidden;\n  overflow-wrap: anywhere;\n  max-height: 82px;\n  line-height: 1.13;\n}\n.scenes {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  grid-auto-rows: 102px;\n}\n.scenes button {\n  max-height: none;\n}\n.musicSplit {\n  grid-template-columns: 320px minmax(0, 1fr);\n  min-height: 0;\n}\n.nowMusic {\n  min-width: 0;\n  grid-template-rows: 24px 68px 30px 68px;\n  text-align: center;\n}\n.nowMusic strong {\n  font-size: 26px;\n}\n.mixes {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  grid-template-rows: repeat(3, 1fr);\n}\n.toneGrid,\n.stack {\n  overflow-y: auto;\n}\n.stack {\n  min-height: 0;\n}\n.skies {\n  gap: 3px;\n  font-size: 19px;\n}\n.skies button {\n  min-height: 48px;\n}\n.stack .pill {\n  min-height: 58px;\n}\n.split {\n  min-height: 0;\n}\n.scheduleRow {\n  display: grid;\n  grid-template-columns: 206px 1fr 1fr;\n  align-items: center;\n  text-align: center;\n  gap: 14px;\n  padding: 14px 12px;\n  flex: 1;\n  font-size: 23px;\n}\n.scheduleRow.labels {\n  flex: none;\n  color: var(--soft);\n  font-size: 21px;\n  padding-block: 0;\n}\n.scheduleRow > button {\n  padding: 0;\n  justify-content: flex-start;\n}\n.timeStep {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  font-size: 26px;\n  font-variant-numeric: tabular-nums;\n}\n.timeStep button {\n  padding: 0;\n  min-width: 68px;\n  font-size: 32px;\n  color: var(--sun);\n}\n\n.top .lampDock{height:60px;background:#152943a8;border-radius:30px;gap:0;box-shadow:none}\n.top .lampDock .power{height:52px;min-height:52px;width:54px;min-width:54px;flex-direction:row;font-size:0;gap:0;border-radius:26px}\n.top .lampDock .power svg{width:29px}\n.top .lampDock .expand{font-size:20px;padding:0 9px}\n.top{gap:9px}\n.top .weather{min-width:0;font-size:23px;gap:10px;margin:auto}\n.top .weather span{font-size:17px}\n.top .weather svg:nth-of-type(2){margin-left:12px}\n.top .lampDock .line{display:none}\n\n.dock.thirds{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px;height:104px;bottom:18px}\n.thirds .modeButton{width:100%;font-size:25px}\n.thirds .controls{display:grid;grid-template-columns:62px minmax(0,1fr) 54px;grid-template-rows:50px 46px;gap:0 6px;padding:2px 13px;align-content:center}\n\n.thirds .controls .play{grid-row:1/3;height:62px;width:62px;min-width:62px}\n\n.thirds .controls input{grid-column:2/4;grid-row:2;height:46px;width:calc(100% - 10px);margin:0 5px;transform:translateY(-3px)}\n.thirds .controls .pct{grid-column:3;grid-row:1;padding:0;min-width:0;min-height:48px;font-size:20px;color:#ccdaeb}\n.thirds .controls .picker{grid-column:2;grid-row:1;width:100%;padding:0 0 0 6px;min-height:48px;justify-content:flex-start;gap:4px;font-size:21px}\n.thirds .controls .picker svg{width:19px}\n.thirds .lampDock{overflow:hidden;padding:0;gap:0}\n.thirds .lampDock .power,.thirds .lampDock .expand{height:100%;background:none;border:0;border-radius:0}\n.thirds .lampDock .power{width:auto;flex:1;flex-direction:row;gap:14px;font-size:26px;font-weight:600}\n.thirds .lampDock .power.lit{color:#ffda98;background:linear-gradient(115deg,#594535,#3c302b)}\n.thirds .lampDock .power svg{width:42px;height:42px}\n.thirds .lampDock small{display:block;font-size:19px;text-align:left;margin-top:2px;font-weight:500}\n.thirds .lampDock .expand{width:84px;border-left:1px solid #ffffff24}\n.thirds .lampDock .expand svg{width:32px}\n\n.thirds .controls .picker.long{font-size:18px}\n.thirds .power.lit svg{fill:#ffe5a626}\n.thirds .lampDock button:active{background:#ffffff22}\n\n/* One-tap night controls stay readable independently of the sleeping clock. */\n.quickControls {\n  display: grid;\n  height: 100%;\n  padding: 18px 22px;\n  grid-template-rows: 132px 164px 120px;\n  gap: 14px;\n  --tint: #271a15;\n  --bright: var(--nightInk);\n}\n@supports (color: color-mix(in srgb, red, black)) {\n  .quickControls {\n    --tint: color-mix(in srgb, var(--nightInk) 15%, #080708);\n    --bright: color-mix(in srgb, var(--nightInk) 74%, #fff1d9);\n  }\n}\n.quietTop, .quietActions {\n  display: grid;\n  grid-template-columns: 1fr 1fr 132px;\n  gap: 14px;\n}\n:host([low-light]) .quickControls button {\n  background: var(--tint);\n  border-radius: 30px;\n  color: var(--bright);\n  padding: 0 12px;\n  font-size: 30px;\n  font-weight: 600;\n  line-height: 1.1;\n}\n.quickControls svg { width: 94px; height: 94px; stroke-width: 2; }\n:host([low-light]) .quickControls .quietExit,\n:host([low-light]) .quickControls .glowing,\n:host([low-light]) .quickControls button:active {\n  background: var(--nightInk);\n  color: #160d0a;\n}\n.quietExit svg { width: 86px; height: 86px; stroke-width: 2.8; }\n:host([low-light]) .quickControls .quietRest {\n  background: transparent;\n  font-size: 94px;\n  letter-spacing: -5px;\n  line-height: 1;\n  font-weight: 500;\n}\n.quietRest small { font-size: 30px; letter-spacing: 0; margin-left: 12px; }\n.quietAlarm svg { width: 70px; height: 70px; }\n.quietAlarm span { font-size: 46px; letter-spacing: -1px; }\n.quietAlarm sup { font-size: 24px; align-self: flex-start; margin-top: 20px; }\n.quietActions { grid-template-columns: repeat(3, minmax(0, 1fr)); }\n.quietPlay svg { fill: currentColor; }\n.quickControls .quietSound { gap: 24px; padding: 0 14px; }\n:host([low-light]) .quickControls input[type=range] { height: 112px; flex: 1; }\n:host([low-light]) .quickControls input[type=range]::-webkit-slider-runnable-track { height: 20px; border-radius: 12px; }\n:host([low-light]) .quickControls input[type=range]::-webkit-slider-thumb { width: 56px; height: 56px; margin-top: -18px; box-shadow: none; background: var(--bright); }\n.quickControls .pct { font-size: 38px; color: var(--bright); min-width: 102px; text-align: center; }\n:host([low-light]) .quickControls .quietRest:active { background: var(--tint); color: var(--bright); }\n";
function landscape(canvas, phase) {
  const ctx = canvas.getContext("2d");
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  let seed = 9193;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let g = ctx.createLinearGradient(0, 0, 0, 480);
  const colors = {
    Dawn: ["#322e57", "#835976", "#f4aa7d", "#ffdb9e", "#343552"],
    Day: ["#123765", "#3378a2", "#87bfd1", "#cde1ee", "#395987"],
    Evening: ["#242a50", "#75486b", "#df785d", "#ffac75", "#442944"],
  }[phase];
  [
    [0, "#0c192f"],
    [0.38, "#233f60"],
    [0.645, "#547894"],
    [0.76, "#a88b86"],
    [1, "#142639"],
  ].forEach(([v, c], i) => g.addColorStop(v, colors?.[i] || c));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 960, 480);
  const glow = ctx.createRadialGradient(790, 347, 0, 790, 347, 426);
  glow.addColorStop(0, "#ffca9eaa");
  glow.addColorStop(0.7, "#c4827d0c");
  glow.addColorStop(1, "#ffa27800");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 960, 480);
  for (let j = 0; j < 275; j++) {
    let x = rnd() * 960,
      y = rnd() * 323,
      r = rnd() ** 4 * 1.2 + 0.24;
    ctx.fillStyle = "rgba(221,238,255," + (0.15 + rnd() * 0.68) * (1 - y / 400) + ")";
    ctx.beginPath();
    ctx.arc(x, y, phase === "Day" ? 0 : r, 0, 7);
    ctx.fill();
  }
  for (let i = 0; i < 100; i++) {
    const x = rnd() * 960,
      y = 245 + rnd() * 106;
    ctx.fillStyle = "rgba(255,228,218," + rnd() * 0.09 + ")";
    ctx.beginPath();
    ctx.ellipse(x, y, 30 + rnd() * 180, rnd() * 1.9, 0.015, 0, 7);
    ctx.fill();
  }
  if (colors) {
    ctx.fillStyle = "#ffe8b8";
    ctx.beginPath();
    ctx.arc(phase === "Evening" ? 780 : 170, phase === "Day" ? 140 : 224, 27, 0, 7);
    ctx.fill();
  }
  function ridge(edge, color, rough, trees) {
    const heights = [];
    function split(x1, y1, x2, y2, gain) {
      if (x2 - x1 < 2) {
        heights[x1] = y1;
        return;
      }
      const x = Math.floor((x1 + x2) / 2),
        y = (y1 + y2) / 2 + (rnd() - 0.5) * gain;
      split(x1, y1, x, y, gain * 0.61);
      split(x, y, x2, y2, gain * 0.61);
    }
    for (let j = 0; j < edge.length - 1; j++) split(...edge[j], ...edge[j + 1], rough);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 480);
    heights.forEach((y, x) => ctx.lineTo(x, y));
    ctx.lineTo(960, 480);
    ctx.fill();
    if (trees)
      for (let i = 0; i < 570; i++) {
        let x = (rnd() * 959) | 0,
          y = heights[x] + 4,
          h = (0.13 + rnd() ** 3) * trees * (0.35 + Math.abs(x - 480) / 610);
        ctx.beginPath();
        ctx.moveTo(x, y - h);
        for (let j = 1; j <= 12; j++) {
          let w = (h * 0.16 * j) / 12;
          ctx.lineTo(x + w * (0.6 + rnd() * 0.6), y - h + (j * h) / 12);
          ctx.lineTo(x + w * 0.42, y - h + ((j - 0.2) * h) / 12);
        }
        ctx.lineTo(x - h * 0.16, y);
        for (let j = 11; j >= 1; j--) {
          let w = (h * 0.16 * j) / 12;
          ctx.lineTo(x - w * 0.35, y - h + ((j + 0.4) * h) / 12);
          ctx.lineTo(x - w * (0.5 + rnd() * 0.6), y - h + (j * h) / 12);
        }
        ctx.fill();
      }
  }
  ridge(
    [
      [0, 250],
      [108, 296],
      [219, 242],
      [355, 320],
      [566, 338],
      [657, 296],
      [773, 243],
      [802, 251],
      [861, 221],
      [960, 263],
    ],
    "#465b75",
    25,
  );
  ridge(
    [
      [0, 231],
      [88, 269],
      [160, 297],
      [231, 279],
      [423, 357],
      [608, 348],
      [766, 299],
      [818, 313],
      [960, 254],
    ],
    "#344963",
    18,
  );
  ridge(
    [
      [0, 262],
      [146, 295],
      [291, 352],
      [474, 381],
      [666, 349],
      [858, 316],
      [960, 290],
    ],
    "#253d55",
    16,
    16,
  );
  ridge(
    [
      [0, 282],
      [69, 309],
      [158, 341],
      [343, 389],
      [503, 402],
      [691, 376],
      [840, 352],
      [960, 317],
    ],
    "#182e46",
    15,
    37,
  );
  ridge(
    [
      [0, 325],
      [114, 363],
      [218, 389],
      [452, 409],
      [718, 407],
      [841, 373],
      [960, 340],
    ],
    "#0c1c30",
    10,
    61,
  );
  let shade = ctx.createLinearGradient(0, 280, 0, 480);
  shade.addColorStop(0, "#07152600");
  shade.addColorStop(1, "#060e1dfa");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 280, 960, 200);
}
const shapes = {
  play: '<path d="M7 4l13 8-13 8Z"/>',
  pause: '<path d="M6 5h4v14H6zm8 0h4v14h-4z"/>',
  mic: '<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M9 22h6"/>',
  micOff: '<path d="M3 3l18 18M9 4a3 3 0 0 1 6 1v6M9 9v3a3 3 0 0 0 4.8 2.4M5 10v2a7 7 0 0 0 11.8 5.1M19 10v2l-.3 2M12 19v3M9 22h6"/>',
  micUnknown: '<path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M9 22h6M9 5a3 3 0 1 1 4.5 2.6Q12 8.4 12 10M12 13v.2"/>',
  close: '<path d="M5 5l14 14M19 5L5 19"/>',
  palette: '<path d="M12 2a10 10 0 100 20c2 0 2.8-1.8 1.6-3.3-1.3-1.7-.4-3.7 1.8-3.7H18c3 0 4-2 4-4.5C22 6 17.5 2 12 2Z"/><path d="M6.5 12h.1M9 7.5h.1M14 6.5h.1M18 10h.1" stroke-width="3"/>',
  gear: '<path d="M10 2h4l.6 2.3 1.9.8 2.1-1.2 2.7 2.9-1.2 2 .8 1.9 2.1.5v3.6l-2.3.6-.8 1.7 1 2.1-2.7 2.6-2.2-1-1.7.7-.6 2.2h-3.5l-.6-2.2-1.9-.8-2.1 1.1-2.7-2.7 1.2-2.1-.8-1.9-2.2-.6V11l2.3-.7.7-1.8-1-2L6 3.8l2 1.2 1.6-.7z" transform="translate(1 .2) scale(.92)"/><circle cx="12" cy="12" r="3.45"/>',
  moon: '<path d="M20.8 14.1A9 9 0 019.9 3.2a9.1 9.1 0 1010.9 10.9Z"/><path d="M16 3v5m-2.5-2.5h5M21 9v2m-1-1h2"/>',
  arrow: '<path d="m9 5 7 7-7 7"/>',
  up: '<path d="m5 15 7-7 7 7"/>',
  down: '<path d="m5 9 7 7 7-7"/>',
  alarm: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M2 6l4-4m12 0 4 4M6 19l-2 3m14-3 2 3"/>',
  lamp: '<path d="M3 14 7 3h10l4 11ZM12 14v7m-5 0h10m0-7v4"/>',
  volume: '<path d="M3 9h4l5-4v14l-5-4H3zM16 8q3.5 4 0 8m3-11q6 7 0 14"/>',
  mute: '<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  timer: '<circle cx="12" cy="13.5" r="8"/><path d="M10 2h4m-2 0v3m6 2 2-2m-8 5v4l3 1"/>',
  white: '<path d="M2 11v2m4-7v12m4-15v18m4-14v10m4-12v14m4-9v4"/>',
  brown: '<path d="M1 12c3-12 8-12 11 0s8 12 11 0M1 17c3-8 7-8 10 0m2-10c3 8 7 8 10 0"/>',
  pink: '<path d="M2 6q5-5 10 0t10 0M2 12q5-5 10 0t10 0M2 18q5-5 10 0t10 0"/>',
  ocean:
    '<path d="M2 16C9 15 7 3 16 3q5 0 6 5c-6-4-10 4-4 7m-16 5q3 2 6-1 4 4 8 0 3 3 6 1M4 16c5 0 6-4 7-6"/>',
  river: '<path d="m2 10 6-7 5 6m-2-3 4-4 7 8M2 11h13c6 0 4 3 0 3-8 0-11 3 1 4q7 .5 2 4M3 15q-6 6 6 7"/>',
  storm:
    '<path d="M6 14a4 4 0 0 1 0-8 6 6 0 0 1 11.6 1A4 4 0 0119 15h-2M13 10l-5 7h5l-2 6 6-9h-5M5 17l-1 2m15-1-1 2"/>',
  drop: '<path d="M12 2C7 9 5 11 5 15a7 7 0 0 0 14 0c0-4-2-6-7-13Z"/>',
  sun: '<circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
  book: '<path d="M12 6Q6 2 2 4v15q5-2 10 2 5-4 10-2V4q-5-2-10 2v15"/>',
};
const I = (name, cls = "") =>
  '<svg class="' + cls + '" viewBox="0 0 24 24" aria-hidden="true">' + shapes[name] + "</svg>";
function weather(type = "rain") {
  const sky =
    type === "clear"
      ? '<path fill="#ffe2a5" d="M31 2a14 14 0 1 0 14 17A14 14 0 0 1 31 2Z"/>'
      : '<circle cx="36" cy="15" r="11" fill="#ffd28c"/>';
  return (
    '<svg viewBox="0 0 56 50" aria-hidden="true" style="stroke:none">' +
    (type === "part" || type === "clear" ? sky : "") +
    (type === "clear"
      ? ""
      : '<path fill="#92b0d2" d="M9 32C-1 30 3 16 11 16 12 2 33 1 36 16 51 13 53 32 40 32Z"/><path fill="#e1ebf8" d="M16 35C5 33 7 21 17 21c4-14 25-11 25 1 12-1 13 13 3 13Z"/>') +
    (type === "rain"
      ? '<path d="M20 39l-3 6m13-6-4 8m14-8-3 6" stroke="#80d7ff" stroke-width="3.8" stroke-linecap="round"/>'
      : "") +
    "</svg>"
  );
}
const sounds = [
  ["white", "SleepTone", "White noise", "#ffda9d"],
  ["brown", "Brown noise", "Deep & soft", "#ebad88"],
  ["pink", "Pink noise", "Balanced", "#f2adc9"],
  ["storm", "Storm", "Distant thunder", "#c5bcff"],
  ["ocean", "Ocean", "Rolling waves", "#8bceff"],
  ["river", "River", "Flowing water", "#8bdbc9"],
];
function TimeWheel(o) {
  const el = (this.el = document.createElement("div"));
  el.className = "wheel alarmRoll" + (o.cls ? " " + o.cls : "");
  const n = o.values.length,
    base = o.loop === false ? 0 : n * 2;
  const rows = Array.from({ length: base ? 5 * n : n }, (_, i) => {
    const row = document.createElement("div");
    row.className = "wi";
    row.textContent = o.values[i % n];
    el.appendChild(row);
    return row;
  });
  let selected,
    mouse,
    moved = false,
    last = o.index;
  const height = () => rows[0].offsetHeight;
  const index = () => Math.min(rows.length - 1, Math.max(0, Math.round(el.scrollTop / height())));
  this.value = () => index() % n;
  function select(i) {
    if (selected === rows[i]) return;
    selected?.classList.remove("sel");
    selected = rows[i];
    selected.classList.add("sel");
    if (last !== i % n) {
      last = i % n;
      if (o.onChange) o.onChange(last);
    }
  }
  function jump(i) {
    el.scrollTop = height() * i;
    select(i);
  }
  this.init = () => jump(base + o.index);
  function settle() {
    if (mouse || !el.isConnected) return;
    const i = index();
    if (base && (i < n || i >= 4 * n)) jump(base + (i % n));
    else select(i);
  }
  this.settle = settle;
  if ("onscrollend" in el) el.addEventListener("scrollend", settle);
  else {
    let idle;
    el.addEventListener(
      "scroll",
      () => {
        clearTimeout(idle);
        idle = setTimeout(settle, 160);
      },
      { passive: true },
    );
  }
  // Mouse dragging is not a browser scrolling gesture. Touch never takes
  // this path, and a simple tap selects the row directly.
  el.addEventListener("pointerdown", (ev) => {
    moved = false;
    if (ev.pointerType === "mouse" && ev.button === 0) mouse = { y: ev.clientY, top: el.scrollTop };
  });
  el.addEventListener("pointermove", (ev) => {
    if (!mouse || ev.pointerType !== "mouse") return;
    const dy = ((mouse.y - ev.clientY) * el.offsetHeight) / el.getBoundingClientRect().height;
    if (!moved && Math.abs(dy) < 4) return;
    if (!moved) {
      el.setPointerCapture(ev.pointerId);
      el.style.scrollSnapType = "none";
      moved = true;
    }
    el.scrollTop = mouse.top + dy;
  });
  function release() {
    if (!mouse) return;
    mouse = null;
    if (moved) {
      const i = index();
      el.style.scrollSnapType = "";
      jump(i);
    }
  }
  el.addEventListener("pointerup", release);
  el.addEventListener("pointercancel", release);
  el.addEventListener("pointerleave", () => {
    if (!moved) mouse = null;
  });
  el.addEventListener("click", (ev) => {
    if (!moved && ev.target.classList.contains("wi")) jump(rows.indexOf(ev.target));
  });
}

const lampIds = ["left", "middle", "right"].map((side) => "light." + side + "_bed_lamp");
function mountEditor(card) {
  const d = card.draft,
    root = card.main;
  const wheels = [
    new TimeWheel({ values: Array.from({ length: 12 }, (_, i) => i + 1), index: (d.hr + 11) % 12 }),
    new TimeWheel({ values: Array.from({ length: 60 }, (_, i) => String(i).padStart(2, "0")), index: d.min }),
    new TimeWheel({ values: ["AM", "PM"], index: +(d.hr >= 12), loop: false, cls: "ampm" }),
  ];
  wheels.forEach((w) => {
    root.querySelector(".wheels").appendChild(w.el);
    w.init();
  });
  card.readTime = () => {
    d.hr = ((wheels[0].value() + 1) % 12) + 12 * wheels[2].value();
    d.min = wheels[1].value();
  };
  const field = root.querySelector(".text");
  field.onfocus = () => root.querySelector(".editor").classList.add("typing");
  field.onblur = () => root.querySelector(".editor")?.classList.remove("typing");
  field.onkeydown = (e) => {
    if (e.key === "Enter") field.blur();
  };
}
function nightPage(
  card,
  { view, nightMode, playing, dateLabel, summary, face, hours, wake, weatherState, temp, now, a },
) {
  const choice = card.choice,
    vol = card.vol;
  const states = (card.lamps || lampIds).map((id) => card.h.states[id]);
  const lights = states.map((s) => s?.state === "on"),
    levels = states.map((s) => Math.round(((s?.attributes.brightness ?? 255) * 100) / 255));
  const timerText = () => "Until " + minutesText(card.endMinute).replace(":00", "");
  const allPower = () => lights.some(Boolean);
  const btn = (id, t, c = "", label = "") =>
    '<button data-id="' +
    id +
    '" class="' +
    c +
    '" ' +
    (label ? 'aria-label="' + label + '"' : "") +
    ">" +
    t +
    "</button>";
  function playButton() {
    return btn("noise", I(playing ? "pause" : "play"), "play", playing ? "Pause" : "Play");
  }
  function slider(name, value, label, muteButton = false) {
    return (
      '<input type="range" min="0" max="100" value="' +
      value +
      '" style="--percent:' +
      value +
      '%" data-range="' +
      name +
      '" aria-label="' +
      label +
      '">' +
      (muteButton
        ? btn("mute", value + "%", "pct", value ? "Mute night sound" : "Restore night sound volume")
        : '<span class="pct" id="' + name + '">' + value + "%</span>")
    );
  }
  function volume() {
    return (
      '<div class="vol">' +
      btn("mute", I(vol ? "volume" : "mute"), "icon", "Mute or unmute") +
      slider("volume", vol, "Night sound volume") +
      "</div>"
    );
  }
  const head = (title, back = "home", done = "Done") =>
    "<header><h1>" + title + "</h1>" + btn(back, done, "done") + "</header>";
  const panel = (content) => '<div class="panel">' + content + "</div>";
  const pill = (id, t, c = "") => btn(id, t, "pill " + c);

  const icon = (s) =>
    weather(
      /rain|pour|lightning/.test(s)
        ? "rain"
        : /clear|sun/.test(s)
          ? "clear"
          : s === "partlycloudy"
            ? "part"
            : "cloud",
    );
  const current = bad(weatherState) ? null : { ...weatherState.attributes, condition: weatherState.state };
  const wakeLabel = a.next ? "Wake " + time(a.next) : "Morning";
  const compact =
    icon(current?.condition) + temp(current) + " <span>Now</span>" +
    icon(wake?.condition) + temp(wake) + (a.next ? " <span>Wake</span>" : " <span>AM</span>");
  function modeButton(dim = false) {
    const ready = nightMode && c.bedtimeDone;
    const label = card.startingBedtime ? "Getting ready…" : ready ? "End night mode"
      : nightMode ? "Lights off &amp; start sounds" : "Start night mode";
    const icon = I(ready ? "sun" : "moon");
    const action = ready ? "day" : "night";
    if (dim) return btn(action, icon, "quietMode", label);
    return btn(action, icon + label.replace(" &amp; start ", " &amp;<br>start "), "modeButton primary");
  }
  function home() {
    const name = card.backup ? "Echo backup" : sounds[choice][1],
      on = allPower(),
      next = esc(summary.replace(/^Next alarm +/, ""));
    return (
      '<div class="top"><div class="today">' +
      '<span class="plainDate">' +
      dateLabel +
      "</span>" +
      "</div>" +
      btn("weather", compact, "weather", "Weather now and " + wakeLabel) +
      btn("sonos", I(card.bedroomLocked ? "moon" : "volume") + " Sonos", "bedBtn") +
      btn("mic", I(card.muted == null ? "micUnknown" : card.muted ? "micOff" : "mic"),
        "round homeMic" + (card.muted ? " silenced" : ""),
        card.muted == null ? "Check microphone" : nightMode
          ? "Night mode · Turn microphone " + (c.restoreMic ? "on" : "off") + " when night mode ends"
          : card.muted ? "Microphone muted · Unmute" : "Microphone on · Mute") +
      btn("settings", I("gear"), "round", "Settings") +
      "</div>" +
      face +
      '<div class="homeActions">' +
      btn("alarms", I("alarm") + "<span>" + next + "</span>" + I("arrow"), "next", esc(summary)) +
      "</div>" +
      '<div class="dock thirds"><div class="controls">' +
      playButton() +
      btn("sounds", "<div>" + name + "</div>" + I("up"), name.length > 10 ? "picker long" : "picker") +
      slider("volume", vol, "Night sound volume", true) +
      '</div><div class="lampDock">' +
      btn("power", I("lamp") + "<span>Lamps<small>" + (on ? "On" : "Off") + "</small></span>",
        on ? "power lit" : "power", on ? "Turn off all lamps" : "Turn on all lamps") +
      btn("lamps", I("up"), "expand", "Lamp controls and scenes") +
      "</div>" + modeButton() + "</div>"
    );
  }
  function soundPanel() {
    const cards = sounds
      .map(([key, title, sub, tint], j) =>
        btn(
          "sound" + j,
          I(key) +
            "<span>" +
            title +
            "<small>" +
            sub +
            "</small></span>" +
            (choice === j ? I("check", "mark") : ""),
          "tile swatch " + (j === choice ? "active" : ""),
        ).replace("<button", '<button style="--tint:' + tint + ";--wash:" + tint + '1a"'),
      )
      .join("");
    return (
      head("Night sounds") +
      '<div class="bank">' +
      cards +
      '</div><div class="actionbar">' +
      playButton() +
      volume() +
      pill("sonos", "Sonos") +
      "</div>"
    );
  }
  function lamps() {
    return (
      toolHead("Bedroom lamps", pill("shade:3", "Color & warmth") + pill("scenes", "Scenes", "active")) +
      ["Left", "Middle", "Right"]
        .map(
          (n, i) =>
            '<div class="row cell lampRow">' +
            btn(
              "lamp" + i,
              I("lamp") + n + " · " + (lights[i] ? "On" : "Off"),
              "pill " + (lights[i] ? "lit" : ""),
            ) +
            slider("level" + i, lights[i] ? levels[i] : 0, n + " brightness") +
            btn(
              "shade:" + i,
              '<i style="background:rgb(' +
                (states[i]?.attributes.rgb_color || [255, 202, 136]).join(",") +
                ')"></i>' +
                I("arrow"),
              "swatchBtn",
              n + " color",
            ) +
            "</div>",
        )
        .join("") +
      '<div class="row">' +
      [
        pill("read", I("book") + "Read", "flex"),
        pill("relax", "Relax", "flex"),
        pill("nightlight", I("moon") + "Nightlight", "flex"),
        pill("power", allPower() ? "All off" : "All on", "flex primary"),
      ].join("") +
      "</div>"
    );
  }
  function outlook(title, f) {
    const detail = [];
    if (f?.apparent_temperature != null)
      detail.push("Feels like " + Math.round(f.apparent_temperature) + "°");
    if (f?.precipitation_probability != null) detail.push(f.precipitation_probability + "% chance of rain");
    return (
      '<div class="cell flex outlook">' +
      title +
      '<div class="row">' +
      icon(f?.condition) +
      "<strong>" +
      temp(f) +
      "</strong>" +
      esc(f ? conditions(f.condition) : "Unavailable") +
      '</div><div class="caption">' +
      esc(detail.join(" · ") || " ") +
      "</div></div>"
    );
  }
  const c = card.c,
    pins = c.pins || [],
    saved = c.savedScenes || [];
  const row = (...parts) => '<div class="row">' + parts.join("") + "</div>";
  const range = (name, key, val, attribute = "") =>
    row(
      '<span class="rangeLabel">' + name + "</span>",
      slider(key, val, name).replace("<input", "<input " + attribute),
    );
  const toolHead = (name, extra, back = "home") =>
    "<header><h1>" +
    name +
    "</h1>" +
    extra +
    btn(back, back === "home" ? "Done" : "Back", "done") +
    "</header>";
  const selected = (key, t, on) => pill(key, (on ? I("check") : "") + t, "flex " + (on ? "active" : ""));
  const pair = (...opts) => row(...opts.map(([k, t, on]) => selected(k, t, on)));
  if (view === "schedule") {
    const step = (id, minutes, delta) =>
      '<div class="timeStep">' + pill(id + ":-" + delta, "−") +
      "<strong>" + minutesText(minutes) + "</strong>" + pill(id + ":" + delta, "+") + "</div>";
    const period = (weekend) => {
      const enabled = weekend ? c.weekend_auto : c.auto_night;
      const key = weekend ? "weekend_start" : "night_start";
      return '<div class="scheduleRow cell">' +
        btn("scheduleToggle:" + (weekend ? "weekend_auto" : "auto_night"),
          '<i class="switch ' + (enabled !== false ? "on" : "") + '"></i>' +
          (weekend ? "Fri – Sat" : "Sun – Thu"), "", "Toggle automatic " + (weekend ? "weekends" : "weeknights")) +
        step("hour:" + key, c[key] * 60, 1) +
        step(weekend ? "weekendUntil" : "until", card.morningMinute(weekend), 15) + "</div>";
    };
    return panel(
      head("Night mode schedule", "settings:Display", "Back") +
      '<div class="scheduleRow labels"><span>Auto nights</span><span>Starts</span><span>Ends</span></div>' +
      period(false) + period(true) +
      '<div class="caption">Nights are listed by bedtime. Friday night ends on Saturday morning.</div>',
    );
  }
  if (view === "tones")
    return panel(
      head("Alarm sound", "settings:Alarms", "Back") +
        range("Alarm volume", "alarm", Math.round(card.ks["alarms.volume"] * 100), 'data-alarm="1"').replace(
          'min="0"',
          'min="5"',
        ) +
        '<div class="toneGrid">' +
        ["", ...card.tones]
          .map((name, i) => {
            const active = card.ks["alarms.tone"] === name;
            return btn(
              "tone:" + i,
              I(active ? "check" : "volume") + esc(name.replace(/^Echo |\.wav$/g, "") || "Built-in"),
              "cell tone " + (active ? "active" : ""),
            );
          })
          .join("") +
        '</div><div class="caption">' +
        (nightMode
          ? "Preview muted during night mode. Tap to select for all alarms."
          : "Tap to select and preview for all alarms.") +
        "</div>",
    );
  if (view === "settings") {
    const tab = card.tab,
      ks = card.ks;
    const sw = (id, label, on) =>
      '<div class="setting cell"><span>' +
      label +
      "</span>" +
      btn(id, '<i class="switch ' + (on ? "on" : "") + '"></i>', "", "Toggle " + label) +
      "</div>";
    const device = (name, key) => {
      const entity = card.clock.entity("switch", key);
      return entity ? sw("device:" + key, name, card.h.states[entity].state === "on") : "";
    };
    const media = card.clock.entity("number", "media_volume");
    const pref = (name, key, min = 0) =>
      range(name, key, c[key], 'data-pref="' + key + '"').replace('min="0"', 'min="' + min + '"');
    let body;
    if (tab === "Display")
      body =
        pill("schedule", "Night mode schedule" + I("arrow")) +
        pill("nightScenes", I("lamp") + "<span>Lamp scene · " + esc(card.nightScene.name) + "</span>" + I("arrow"), "scenePref") +
        pair(["screen:0", "Dim clock", !card.blank], ["screen:1", "Black screen", card.blank]) +
        pill("clockLevel", I("palette") + "Clock style · " + esc(c.clockColor || "Amber") + " · " + card.dim + "%" + I("arrow")) +
        (nightMode
          ? pill("day", I("sun") + "End night mode now · Scheduled " + minutesText(card.endMinute))
          : '<div class="caption">Night mode ends at ' + minutesText(card.endMinute) + "</div>");
    if (tab === "Alarms")
      body =
        pill("alarms", "Alarm schedule") +
        (ks
          ? pill(
              "tones",
              "Alarm sound · " + esc((ks["alarms.tone"] || "Built-in").replace(/^Echo |\.wav$/g, "")) + " ›",
              "active",
            ) +
            pill("snoozeLength", "Snooze · " + ks["alarms.snooze_minutes"] + " min") +
            sw("ease", "Gradual volume", ks["alarms.ease_in"])
          : pill("settings:Alarms", "Refresh alarm preferences"));
    if (tab === "Sound")
      body =
        pair(
          [card.local ? "output" : "noop", "Bedroom Sonos", !card.local],
          [card.local ? "noop" : "output", "Echo", card.local],
        ) +
        pref("Starting volume", "noise_volume") +
        (!card.local
          ? sw("pref:auto_backup", "Echo backup if Wi-Fi drops", c.auto_backup) +
            (c.auto_backup ? pref("Backup volume", "backup_volume") : "")
          : "");
    if (tab === "Device")
      body =
        '<div class="row skies">' +
        ["Auto", "Dawn", "Day", "Evening", "Dusk"]
          .map((k) => btn("sky:" + k, k, (c.sky || "Auto") === k ? "active" : ""))
          .join("") +
        "</div>" +
        (card.manual
          ? c.restoreMic == null || card.muted !== true
            ? '<div class="caption">Checking microphone…</div>'
            : sw("mic", "Enable mic when night mode ends", !c.restoreMic)
          : card.muted == null
            ? pill("mic", "Check microphone")
            : sw("mic", "Microphone", !card.muted)) +
        device("Auto brightness", "adaptive_brightness") +
        device("Kiosk screensaver", "screensaver") +
        (media
          ? range("Echo speaker", "echo", +card.h.states[media].state, 'data-device="' + esc(media) + '"')
          : "");
    return panel(
      head("Settings") +
        '<div class="split"><div class="rail">' +
        [
          ["Display", "moon", "Night mode"],
          ["Alarms", "alarm", "Alarms"],
          ["Sound", "white", "Night sounds"],
          ["Device", "gear", "Device"],
        ]
          .map(([id, icon, label]) => btn("settings:" + id, I(icon) + label, id === tab ? "active" : ""))
          .join("") +
        '</div><div class="stack">' +
        body +
        "</div></div>",
    );
  }
  if (view === "sonos") {
    if (card.bedroomLocked)
      return panel(
        head("Bedroom sleeping") +
          '<div class="flex center col">' +
          I("moon") +
          '<h2>Bedroom audio locked</h2><div class="caption">Night sounds and scheduled alarms remain available.</div></div>' +
          pill("sounds", "Night sounds", "active"),
      );
    const p = card.player,
      attrs = card.noisePlayer?.attributes;
    return panel(
      toolHead("Bedroom Sonos", pill("pinList", "Edit shortcuts", "active")) +
        '<div class="musicSplit"><div class="nowMusic cell"><div class="caption">' +
        (card.grouped ? "Grouped" : esc(p?.state || "Offline")) +
        "</div><strong>" +
        esc(playing ? sounds[choice][1] : attrs?.media_title || p?.attributes.media_title || "Ready") +
        '</strong><div class="caption">' +
        esc(attrs?.media_artist || "") +
        "</div>" +
        row(
          btn("media_previous_track", "❮"),
          btn("media_play_pause", I(p?.state === "playing" ? "pause" : "play"), "play"),
          btn("media_next_track", "❯"),
        ) +
        '</div><div class="mixes">' +
        Array.from({ length: 6 }, (_, i) =>
          btn(pins[i] ? "playlist:" + i : "pinList", esc(pins[i]?.name || "+ Playlist"), "cell mix"),
        ).join("") +
        "</div></div>" +
        range("Sonos volume", "volume", card.vol),
    );
  }
  if (view === "pinList")
    return panel(
      head("Choose playlists · " + pins.length + "/6", "sonos", "Back") +
        '<div class="library">' +
        (card.fetching
          ? "Loading Music Assistant…"
          : card.library
              ?.map((x, j) =>
                selected(
                  "pin:" + j,
                  esc(x.name),
                  pins.some((y) => y.uri === x.uri),
                ),
              )
              .join("") || "No named playlists found") +
        "</div>" +
        row(
          card.offset ? pill("pinList:" + (card.offset - 50), "Previous") : "",
          '<span class="caption flex">Tap to pin or unpin. Changes save immediately.</span>',
          card.more ? pill("pinList:" + (card.offset + 50), "Next") : "",
        ),
    );
  if (view === "shade") {
    const attr = states[card.bulb === 3 ? 0 : card.bulb]?.attributes || {},
      hs = attr.hs_color || [0, 100];
    const field = (label, key, n, unit) =>
      range(label, key, Math.round(n)).replace(/>\d+%<\/span>/, ">" + unit + "</span>");
    const auto =
      card.h.states[card.adaptive]?.state === "on" &&
      !card.targets.some((k) => card.h.states[card.adaptive]?.attributes.manual_control?.includes(k));
    return panel(
      head("Lamp color & warmth", "lamps", "Back") +
        row(
          ...["Left", "Middle", "Right", "All"].map((n, i) =>
            pill("shade:" + i, n, "flex " + (card.bulb === i ? "active" : "")),
          ),
        ) +
        row(
          pill("tint:0", "Warmth", "flex " + (!card.colorTab ? "active" : "")),
          pill("tint:1", "Color", "flex " + (card.colorTab ? "active" : "")),
          pill("resume", auto ? "✓ Adaptive" : "Resume Auto", "flex " + (auto ? "active" : "")),
        ) +
        '<div class="tint">' +
        (card.colorTab
          ? field("Hue", "hue", hs[0] / 3.6, Math.round(hs[0]) + "°") +
            range("Saturation", "sat", Math.round(hs[1]))
          : field(
              "Warmth",
              "warmth",
              ((attr.color_temp_kelvin || 2700) - 2000) / 45.35,
              (attr.color_temp_kelvin || 2700) + " K",
            ) + '<div class="caption">Warm white to daylight · Manual until off or Resume Auto</div>') +
        "</div>" +
        range("Brightness", "intensity", levels[card.bulb === 3 ? 0 : card.bulb]),
    );
  }
  if (view === "nightScenes") {
    const currentKey = card.nightScene.key;
    return panel(
      head("Night lamp scene", "settings:Display", "Back") +
      '<div class="caption">Choose the dim screen shortcut. Selecting a scene here leaves the lights unchanged.</div>' +
      '<div class="library scenes">' +
      card.nightScenes.map((scene, index) => {
        const selected = scene.key === currentKey;
        return btn("pickNightScene:" + index,
          (selected ? I("check") : "") + "<span>" + esc(scene.name) +
          '<small class="sub">' + scene.detail + "</small></span>", "cell" + (selected ? " active" : ""));
      }).join("") + "</div>",
    );
  }
  if (view === "scenes")
    return panel(
      toolHead(
        "Light scenes",
        (saved.length ? pill("manage", card.manage ? "Finish" : "Manage") : "") +
          pill("saveScene", "+ Save current", "active"),
        "lamps",
      ) +
        '<div class="library scenes">' +
        [...saved, ...sceneList]
          .map((s, j) => {
            const remove = card.manage && j < saved.length;
            return btn(
              (remove ? "deleteScene:" : "scene:") + j,
              "<span>" +
                esc(s.name) +
                '<small class="sub">' +
                (remove
                  ? card.askDelete === j
                    ? "Tap again to delete"
                    : "Delete"
                  : j < saved.length
                    ? "Saved on Echo"
                    : "Preset") +
                "</small></span>",
              "cell " + (remove ? "stop" : j < saved.length ? "active" : ""),
            );
          })
          .join("") +
        "</div>",
    );
  if (view === "nameScene")
    return panel(
      head("Save current lamps", "scenes", "Cancel") +
        '<div class="flex col center"><input class="text sceneName" maxlength="26" placeholder="Scene name" aria-label="Scene name"><p class="caption">Saves all three lamps, including off states, on this display.</p></div>' +
        pill("storeScene", "Save scene", "primary"),
    );
  if (view === "level")
    return panel(
      head("Clock style", "settings:Display", "Back") +
        '<div class="flex center col"><div class="previewTime" style="opacity:' + card.dim / 100 + '">' +
        time(now) +
        "</div></div>" +
        row(
          ...Object.entries(clockColors).map(([name, color]) =>
            btn(
              "clockColor:" + name,
              '<i style="background:' + color + '"></i>' + name,
              "colorChoice flex " + ((c.clockColor || "Amber") === name ? "active" : ""),
            ),
          ),
        ) +
        '<div class="quietPanel" style="height:auto;padding:0"><div class="quietSound" style="height:83px">' +
        I("sun") +
        slider("brightnessNight", card.dim, "Night brightness")
          .replace('min="0"', 'min="3"')
          .replace("<input", '<input data-pref="night_brightness"') +
        "</div></div>",
    );
  if (view === "quiet") {
    const next = a.until > now ? a.until : a.next;
    const [digits, period] = time(now).split(" ");
    const rest = card.blank ? "Black screen" : "Dim clock";
    const sound = sounds[choice][1];
    const source = card.backup ? "Echo backup" : card.local ? "Echo" : "Sonos";
    const scene = esc(card.nightScene.name);
    const alarm = next ? time(next) : a.unknown ? "?" : "—";
    const status = a.stale ? "Last known " : a.until > now ? "Snoozed until " : "";
    return (
      '<section class="quietPanel quickControls">' +
      '<div class="quietTop">' +
      btn("rest", '<span>' + digits + '<small>' + period + '</small></span>', "quietRest", rest) +
      btn("alarms", I("alarm") + "<span>" + alarm + "</span>" +
        (a.stale ? "<sup>?</sup>" : a.until > now ? "<sup>zZ</sup>" : ""),
        "quietAlarm", "Adjust alarms · " + status + (next ? alarm : a.unknown ? "Check alarms" : "No alarm")) +
      btn("dashboard", I("close"), "quietExit", "Exit to full dashboard") +
      '</div><div class="quietActions">' +
      btn("nightLamp", I("lamp"), "nightLamp" + (card.nightSceneOn ? " glowing" : ""),
        (card.nightSceneOn ? "Turn off " : "Activate ") + scene) +
      btn("noise", I(playing ? "pause" : "play"), "quietPlay",
        (playing ? "Stop " : "Play ") + sound + " · " + source) +
      modeButton(true) +
      '</div><div class="quietSound">' +
      slider("volume", vol, "Night sound volume") +
      "</div></section>"
    );
  }
  if (view === "home") return home();
  if (view === "lamps") return panel(lamps());
  if (view === "sounds") return panel(soundPanel());
  if (view === "weather")
    return panel(
      toolHead("Weather", row(btn("wx:-1", "‹", "cell"), "Hourly", btn("wx:1", "›", "cell"))) +
        '<div class="row">' +
        outlook("Now · " + time(now), current) +
        outlook(wakeLabel, wake) +
        '</div><div class="hours cell scrollWx">' +
        hours
          .filter((f) => Date.parse(f.datetime) > now)
          .slice(0, 30)
          .map(
            (f) =>
              "<div>" +
              (new Date(f.datetime).getHours() === 0 ? day(f.datetime) + " " : "") +
              time(f.datetime).replace(":00", "") +
              icon(f.condition) +
              "<strong>" +
              temp(f) +
              '</strong><span class="chance">' +
              I("drop") +
              (f.precipitation_probability ?? "–") +
              "%</span></div>",
          )
          .join("") +
        "</div>",
    );
  if (view === "edit") {
    const d = card.draft;
    const days = [...DAY_KEYS.slice(1), "sun"];
    const pattern =
      d.days.length === 0 ? "wk" : d.days.length === 5 ? "we" : d.days.length === 2 ? "all" : "once";
    return (
      '<div class="panel editor"><header>' +
      btn("alarms", "Cancel") +
      "<h1>" +
      (d.original ? "Edit" : "New") +
      " alarm</h1>" +
      btn("save", "Save", "done") +
      '</header><div class="wheels"><span class="colon">:</span></div><div class="row days">' +
      days.map((k) => pill("daychip:" + k, DAY_SHORT[k], d.days.includes(k) ? "active" : "")).join("") +
      '</div><div class="row nameRow"><input class="text" data-label="1" aria-label="Alarm name" placeholder="Alarm name" enterkeyhint="done" maxlength="40" value="' +
      esc(d.label) +
      (card.lowLight ? '" readonly tabindex="-1">' : '">') +
      pill("days:" + pattern, { wk: "Weekdays", we: "Weekends", all: "Daily", once: "Once" }[pattern]) +
      (d.original
        ? pill(d.removing ? "remove" : "confirmDelete", d.removing ? "Confirm delete" : "Delete", "stop")
        : "") +
      "</div></div>"
    );
  }
}
const adaptive = "switch.adaptive_lighting_adaptive_lighting_1";
const weekendCutoff = "input_datetime.bedside_weekend_both_up";
const cutoffEntity = "input_datetime.bedside_sound_cutoff";
const minutesText = (m) => time(new Date(2000, 0, 1, 0, m));
const sceneList = [
  ["Read", 80, 3700],
  ["Relax", 30, 2400],
  ["Nightlight", 4, 2000],
  ["Candlelight", 12, [28, 92]],
  [
    "Sunset",
    32,
    [
      [14, 95],
      [34, 95],
      [335, 72],
    ],
  ],
  [
    "Lagoon",
    35,
    [
      [201, 92],
      [174, 75],
      [224, 85],
    ],
  ],
  ["Lavender", 22, [275, 54]],
  ["Focus", 100, 5000],
  ["Rose glow", 18, [340, 75]],
].map(([name, brightness_pct, tint]) => ({
  name,
  lamps: lampIds.map((_, i) => ({
    brightness_pct,
    ...(typeof tint === "number"
      ? { color_temp_kelvin: tint }
      : { hs_color: Array.isArray(tint[0]) ? tint[i] : tint }),
  })),
}));
function lampSnapshot(s) {
  if (bad(s)) throw Error("Wait for all lamps to connect");
  if (s.state !== "on") return null;
  const a = s.attributes;
  return {
    brightness: a.brightness ?? 255,
    ...(a.color_mode === "color_temp" && a.color_temp_kelvin
      ? { color_temp_kelvin: a.color_temp_kelvin }
      : a.xy_color
        ? { xy_color: a.xy_color }
        : a.hs_color
          ? { hs_color: a.hs_color }
          : {}),
  };
}
function skyPhase(card, date) {
  if (card.c.sky && card.c.sky !== "Auto") return card.c.sky;
  const sun = card.h.states["sun.sun"],
    el = sun?.attributes.elevation;
  if (el != null && !bad(sun))
    return el < -3 ? "Dusk" : el > 12 ? "Day" : sun.attributes.rising ? "Dawn" : "Evening";
  const h = date.getHours();
  return h < 5 || h >= 20 ? "Dusk" : h < 8 ? "Dawn" : h < 17 ? "Day" : "Evening";
}

  // Kiosk Satellite event protocol, independent of dashboard navigation.
function alarmRequest(hass, kiosk, data, script) {
  var req = {
    action: data.action,
    time: data.time || "",
    days: data.days || [],
    label: data.label || "",
    kiosk: kiosk,
  };
  if (script) {
    // A script made from Kiosk Satellite's blueprint: works for non-admin dashboard users.
    return hass
      .callWS({
        type: "call_service",
        domain: "script",
        service: String(script).replace(/^script\./, ""),
        service_data: req,
        return_response: true,
      })
      .then(
        function (r) {
          return (r && r.response) || { ok: false, error: "no response" };
        },
        function (e) {
          return { ok: false, error: (e && e.message) || "script failed" };
        },
      );
  }
  req.id = Date.now() + "-" + Math.floor(Math.random() * 1e6);
  return new Promise(function (resolve) {
    var done = false,
      unsub = null;
    var timer = setTimeout(function () {
      finish({ ok: false, error: "timeout" });
    }, 8000);
    function finish(r) {
      if (done) return;
      done = true;
      clearTimeout(timer);
      if (unsub) {
        try {
          var u = unsub();
          if (u && u.catch) u.catch(function () {});
        } catch (e) {
          /* ignore */
        }
      }
      resolve(r);
    }
    hass.connection
      .subscribeEvents(function (ev) {
        if (ev && ev.data && ev.data.id === req.id) finish(ev.data);
      }, "kiosk_satellite_alarm_result")
      .then(function (u) {
        unsub = u;
        if (done) {
          return u();
        }
        return hass.callWS({ type: "fire_event", event_type: "kiosk_satellite_alarm", event_data: req });
      })
      .catch(function (e) {
        finish({ ok: false, refused: true, error: (e && e.message) || "refused" });
      });
  });
}

var DAY_KEYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
var DAY_SHORT = { sun: "Sun", mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri", sat: "Sat" };
var DAY_LETTER = ["S", "M", "T", "W", "T", "F", "S"];

function daysOf(a) {
  return a && a.days && a.days !== "once" && a.days.length ? a.days : [];
}

function parseNextRing(s) {
  var m = /(\d{4})-(\d{2})-(\d{2})\D+(\d{1,2}):(\d{2})/.exec(s || "");
  return m ? new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]).getTime() : 0;
}

class AlarmClient {
  constructor(host) {
    this.host = host;
  }
  configure(c) {
    this.disconnect();
    this.name = c.kiosk;
    this.device =
      c.device ||
      String(c.kiosk || "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "_");
    this.script = c.alarm_script;
    this.key = "bedside.alarms:" + this.device;
    this.list = null;
    try {
      this.list = JSON.parse(localStorage.getItem(this.key));
    } catch {}
    this.stale = true;
    if (this.host.isConnected && this.host.h) this.connect(this.host.h);
  }
  connect(h) {
    this.h = h;
    if (this.connection === h.connection || !h.connection || !this.device) return;
    this.disconnect();
    this.connection = h.connection;
    this.refreshAlarms();
    if (h.user?.is_admin !== false)
      this.unsubscribe = h.connection
        .subscribeEvents(() => {
          clearTimeout(this.eventTimer);
          this.eventTimer = setTimeout(() => this.refreshAlarms(), 650);
        }, "esphome.kiosk_satellite_alarm")
        .catch(() => null);
  }
  disconnect() {
    this.generation = (this.generation || 0) + 1;
    this.connection = null;
    this.unsubscribe?.then((fn) => fn?.()).catch(() => {});
    this.unsubscribe = null;
    clearTimeout(this.eventTimer);
    this.loading = false;
  }
  entity(domain, suffix) {
    const stem = this.device + "_" + suffix;
    const id = domain + "." + stem;
    if (this.h.states[id] && this.h.states[id].state !== "unavailable") return id;
    return Object.keys(this.h.states).find((k) => {
      if (!k.startsWith(domain + ".") || this.h.states[k].state === "unavailable") return false;
      const base = k.replace(/_\d+$/, "");
      return base === id || base.endsWith("_" + stem);
    });
  }
  async request(data) {
    if (!this.name || this.h.connected === false) throw Error("Check the bedroom kiosk connection");
    const result = await alarmRequest(this.h, this.name, data, this.script);
    if (!result?.ok) throw Error(result?.error || "Alarm request failed");
    return result;
  }
  async refreshAlarms() {
    if (this.loading || !this.connection || this.host.view === "edit") return;
    const gen = this.generation;
    this.loading = true;
    try {
      const { alarms } = await this.request({ action: "list" });
      if (gen !== this.generation) return;
      if (!Array.isArray(alarms)) throw Error("Invalid alarm list");
      this.list = alarms.sort((a, b) => a.time.localeCompare(b.time));
      this.stale = false;
      try {
        localStorage.setItem(this.key, JSON.stringify(alarms));
      } catch {}
    } catch {
      if (gen === this.generation) this.stale = true;
    } finally {
      if (gen === this.generation) {
        this.loading = false;
        this.host.render();
      }
    }
  }
  bedsideAlarm() {
    const state = (domain, suffix) => this.h.states[this.entity(domain, suffix)]?.state;
    const enabled = (this.list || []).filter((a) => a.on);
    const next = enabled
      .map((a) => parseNextRing(a.next_ring))
      .filter((t) => t > Date.now())
      .sort((a, b) => a - b)[0];
    return {
      next,
      unknown: !this.list || (!!enabled.length && !next),
      stale: this.h.connected === false || this.stale,
      ringing: state("binary_sensor", "alarm_ringing") === "on",
      until: Date.parse(state("sensor", "alarm_snoozed_until")),
      snooze: this.entity("button", "snooze_alarm"),
      stop: this.entity("button", "stop_alarm"),
      skip: this.entity("button", "skip_next_alarm"),
    };
  }
  async save(draft, remove) {
    const { original, days, label } = draft;
    const next = { time: draft.hhmm(), days, label: label.trim() };
    if (original && !this.list.includes(original)) throw Error("Alarms changed. Reopen this alarm.");
    if (remove) return this.request({ action: "delete", time: original.time, label: original.label || "" });
    if (!original) return this.request({ ...next, action: "set" });
    if (
      original.time === next.time &&
      daysOf(original).join() === days.join() &&
      (original.label || "") === next.label
    )
      return;
    if (this.list.some((a) => a !== original && a.time === next.time && daysOf(a).join() === days.join()))
      throw Error("That alarm already exists");
    // The kiosk has no edit command. Restore the old alarm when replacement fails.
    const restore = { time: original.time, label: original.label || "", days: daysOf(original) };
    await this.request({ action: "delete", time: original.time, label: restore.label });
    try {
      await this.request({ ...next, action: "set" });
    } catch (e) {
      try {
        await this.request({ ...restore, action: "set" });
        if (!original.on) await this.request({ ...restore, action: "turn_off" });
      } catch {
        throw Error("Check the alarm on the device. Restore failed.");
      }
      throw Error("Save failed. Original alarm restored.");
    }
  }
}

  class BedsideControls extends HTMLElement {
  get lamps() { return this.c.lamps || lampIds; }
  get adaptive() { return this.c.adaptive_lighting ?? adaptive; }
  cutoffId(weekend) {
    return weekend ? this.c.weekend_end_helper ?? weekendCutoff : this.c.weekday_end_helper ?? cutoffEntity;
  }
  morningMinute(weekend) {
    const value = this.h?.states[this.cutoffId(weekend)]?.state;
    if (!/^\d\d:\d\d/.test(value || "")) return (weekend ? this.c.weekend_until : this.c.until) ?? 660;
    return Number(value.slice(0, 2)) * 60 + Number(value.slice(3, 5));
  }
  weekendMorning(date) {
    return [0, 6].includes(date.getDay());
  }
  // Associate late-night and post-midnight starts with the same wake date.
  nightScheduled(date) {
    const minute = date.getHours() * 60 + date.getMinutes();
    const today = this.weekendMorning(date);
    const tomorrow = this.weekendMorning(new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1));
    const start = (wk) => 60 * (wk ? this.c.weekend_start : this.c.night_start);
    const enabled = (wk) => (wk ? this.c.weekend_auto : this.c.auto_night) !== false;
    if (minute < this.morningMinute(today) && enabled(today) &&
        (start(today) >= 720 || minute >= start(today))) return true;
    return enabled(tomorrow) && start(tomorrow) >= 720 && minute >= start(tomorrow);
  }
  nextMorning(now = new Date()) {
    const day = new Date(now);
    day.setHours(0, this.morningMinute(this.weekendMorning(now)), 0, 0);
    if (day <= now) {
      day.setDate(day.getDate() + 1);
      day.setHours(0, this.morningMinute(this.weekendMorning(day)), 0, 0);
    }
    return day;
  }
  get endMinute() {
    return this.morningMinute(this.weekendMorning(this.nextMorning()));
  }
  nextEnd() {
    return this.nextMorning().getTime();
  }
  get targets() {
    return this.bulb === 3 ? this.lamps : [this.lamps[this.bulb ?? 0]];
  }
  async manualLight(ids, manual_control) {
    if (this.h.states[this.adaptive]?.state === "on")
      await this.call("adaptive_lighting", "set_manual_control", this.adaptive, { lights: ids, manual_control });
  }
  get nightScenes() {
    return [
      ...["Left", "Middle", "Right"].map((name, index) => ({
        key: "single:" + index,
        name: name + " lamp",
        detail: "3% · Warm white",
        lamps: this.lamps.map((_, i) => i === index ? { brightness_pct: 3, color_temp_kelvin: 2000 } : undefined),
      })),
      ...(this.c.savedScenes || []).map(s => ({ ...s, key: "saved:" + s.name, detail: "Saved scene" })),
      ...sceneList.map(s => ({ ...s, key: "preset:" + s.name, detail: "All lamps · " + s.lamps[0].brightness_pct + "%" })),
    ];
  }
  get nightScene() {
    const scenes = this.nightScenes;
    return scenes.find(s => s.key === this.c.nightSceneKey) || scenes[0];
  }
  get nightSceneOn() {
    const scene = this.nightScene;
    return this.c.activeNightScene === scene.key &&
      scene.lamps.some((v, i) => v && this.h.states[this.lamps[i]]?.state === "on");
  }
  async toggleNightScene() {
    if (!this.lowLight || this.view !== "quiet" || !this.manual || this.sceneBusy) return;
    if (this.h.connected === false) throw Error("Lamps unavailable");
    const scene = this.nightScene, off = this.nightSceneOn;
    this.sceneBusy = true;
    try {
      await this.applyLamps(off ? scene.lamps.map(v => v ? null : undefined) : scene.lamps);
      this.savePref("activeNightScene", off || !this.manual || !scene.lamps.some(Boolean) ? null : scene.key);
    } finally {
      this.sceneBusy = false;
    }
  }
  async applyLamps(values) {
    if (values.some((x, i) => x !== undefined && bad(this.h.states[this.lamps[i]])))
      throw Error("Lamp unavailable");
    const on = this.lamps.filter((id, i) => values[i]),
      off = this.lamps.filter((id, i) => values[i] === null);
    if (on.length) await this.manualLight(on, true);
    if (off.length) {
      await this.call("light", "turn_off", off);
      await this.manualLight(off, false);
    }
    await Promise.all(on.map((id) => this.call("light", "turn_on", id, values[this.lamps.indexOf(id)])));
  }
  async loadLibrary(offset = 0) {
    if (this.fetching) return;
    this.fetching = true;
    this.render();
    try {
      const { response } = await this.h.callWS({
        type: "call_service",
        domain: "music_assistant",
        service: "get_library",
        service_data: {
          config_entry_id: this.c.ma_config_entry || this.h.entities?.[this.c.noise_ma]?.config_entry_id,
          media_type: "playlist",
          limit: 50,
          offset,
          order_by: "sort_name",
        },
        return_response: true,
      });
      const items = response.items || [];
      this.more = items.length === 50;
      this.offset = offset;
      this.library = items.filter((x) => x.name?.trim() && x.uri).map(({ uri, name }) => ({ uri, name }));
    } finally {
      this.fetching = false;
      this.render();
    }
  }
  async extra(id) {
    const [op, v] = id.split(":"),
      i = Number(v),
      c = this.c,
      saved = c.savedScenes || [],
      pins = c.pins || [];
    if (op === "noop") return true;
    if (op === "nightLamp") {
      await this.toggleNightScene();
    } else if (op === "nightScenes") {
      this.view = "nightScenes";
    } else if (op === "pickNightScene") {
      const scene = this.nightScenes[i];
      if (scene.key !== this.nightScene.key) this.savePref("activeNightScene", null);
      this.savePref("nightSceneKey", scene.key);
      this.view = "settings";
      this.tab = "Display";
    } else if (op === "schedule") {
      this.view = "schedule";
    } else if (op === "scheduleToggle") {
      if (v === "auto_night" && this.prefs.weekend_auto == null)
        this.savePref("weekend_auto", c.weekend_auto);
      this.savePref(v, c[v] === false);
    } else if (op === "wx") {
      const strip = this.main.querySelector(".hours");
      strip.scrollBy({ left: i * strip.clientWidth * 0.83, behavior: "smooth" });
    } else if (op === "screen") {
      this.savePref("blank", (this.blank = !!i));
    } else if (op === "sky") this.savePref("sky", v);
    else if (op === "until" || op === "weekendUntil") {
      const weekend = op === "weekendUntil";
      const entity = this.cutoffId(weekend);
      const m = i === 0 ? 660 : (this.morningMinute(weekend) + i + 1440) % 1440;
      if (this.h.states[entity])
        await this.call("input_datetime", "set_datetime", entity, {
          time: String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0") + ":00",
        });
      this.savePref(weekend ? "weekend_until" : "until", m);
    } else if (op === "shade") {
      this.bulb = i;
      this.view = "shade";
      this.colorTab = this.h.states[this.targets[0]]?.attributes.color_mode === "xy";
    } else if (op === "tint") this.colorTab = !!i;
    else if (op === "resume") {
      await this.manualLight(this.targets, false);
      await this.call("adaptive_lighting", "apply", this.adaptive, {
        lights: this.targets,
        turn_on_lights: false,
        transition: 1,
      });
      this.note("Adaptive Lighting resumed");
    } else if (op === "scenes") {
      this.view = "scenes";
      this.manage = false;
      this.askDelete = null;
    } else if (op === "manage") {
      this.manage = !this.manage;
      this.askDelete = null;
    } else if (op === "saveScene") {
      this.snapshot = this.lamps.map((key) => lampSnapshot(this.h.states[key]));
      this.view = "nameScene";
    } else if (op === "storeScene") {
      const name = this.main.querySelector(".sceneName").value.trim();
      if (!name || [...sceneList, ...saved].some((s) => s.name.toLowerCase() === name.toLowerCase()))
        throw Error("Choose a unique name");
      this.savePref("savedScenes", [{ name, lamps: this.snapshot }, ...saved]);
      this.view = "scenes";
      this.manage = false;
    } else if (op === "deleteScene") {
      if (this.askDelete === i) {
        if (this.c.nightSceneKey === "saved:" + saved[i].name) {
          this.savePref("nightSceneKey", null);
          this.savePref("activeNightScene", null);
          this.note("Night shortcut reset to Left lamp");
        }
        this.savePref(
          "savedScenes",
          saved.filter((_, j) => j !== i),
        );
        this.askDelete = null;
      } else this.askDelete = i;
    } else if (op === "scene") {
      const scene = [...saved, ...sceneList][i];
      await this.applyLamps(scene.lamps);
      this.note(scene.name);
    } else if (op === "pinList") {
      this.view = "pinList";
      await this.loadLibrary(i || 0);
    } else if (op === "pin") {
      const item = this.library[i],
        exists = pins.some((x) => x.uri === item.uri);
      if (!exists && pins.length >= 6) throw Error("Uncheck a playlist to free a shortcut");
      this.savePref("pins", exists ? pins.filter((x) => x.uri !== item.uri) : [...pins, item]);
    } else if (op === "playlist") {
      if (this.bedroomLocked) throw Error("Bedroom audio locked");
      if (this.grouped || this.offline || bad(this.noisePlayer)) throw Error("Check Bedroom Sonos");
      if (this.owned || this.ctx || this.matching) await this.endNoise();
      await this.call("music_assistant", "play_media", c.noise_ma, {
        media_id: pins[i].uri,
        media_type: "playlist",
        enqueue: "replace",
      });
      await this.call("media_player", "repeat_set", c.noise_ma, { repeat: "off" });
    } else return false;
    return true;
  }
  savePref(key, value) {
    this.c[key] = this.prefs[key] = value;
    try {
      localStorage.setItem(this.prefsKey, JSON.stringify(this.prefs));
    } catch {
      this.note("Changes apply until reload");
    }
  }
  refreshMic() {
    if (this.h.connected === false) {
      this.muted = this.micSignal = null;
      return;
    }
    const state = this.h.states[this.clock.entity("switch", "vs_mute")]?.state;
    if (state === "on" || state === "off") {
      if (state !== this.micSignal) this.muted = state === "on";
      this.micSignal = state;
    } else {
      if (this.micSignal) this.muted = this.micSignal = null;
      if (this.muted == null && !this.micBusy && !this.manual && this.c.restoreMic == null &&
          this.h.services?.shell_command?.echo_kiosk && !(Date.now() < this.nextMicRead)) {
        this.nextMicRead = Date.now() + 30000;
        this.alarmSettings({}, "mic").catch(() => {});
      }
    }
  }
  syncMic() {
    const night = !!this.manual;
    if (this.micBusy || this.h.connected === false || !this.h.services?.shell_command?.echo_kiosk ||
        (night ? this.micApplied : this.c.restoreMic == null) || Date.now() < this.micRetry) return;
    this.micBusy = true;
    this.applyMic(night).then(() => {
      this.micApplied = night && !!this.manual;
      this.micRetry = 0;
    }).catch(() => {
      this.micRetry = Date.now() + 15000;
      this.note("Check microphone · retrying");
    }).finally(() => {
      this.micBusy = false;
      if (this.isConnected && night !== !!this.manual) this.syncMic();
    });
  }
  async applyMic(night) {
    const current = await this.alarmSettings({}, "mic");
    if (typeof current?.muted !== "boolean") throw Error("Mic state unavailable");
    if (night !== !!this.manual) return;
    if (night && this.c.restoreMic == null) this.savePref("restoreMic", current.muted);
    const muted = night || this.c.restoreMic;
    if (current.muted !== muted) await this.alarmSettings({ muted }, "mic_set");
    if (!night) this.savePref("restoreMic", null);
  }
  syncQuiet() {
    const night = !!this.manual,
      snapshot = this.c.restoreAudio;
    if (
      this.quietBusy ||
      this.h.connected === false ||
      !this.h.services?.shell_command?.echo_kiosk ||
      Date.now() < this.quietRetry
    )
      return;
    if (night === this.quietApplied || (!night && !snapshot)) return;
    this.quietBusy = true;
    this.quietTransition(night, snapshot)
      .then(() => {
        this.quietApplied = night && !!this.c.restoreAudio;
        this.quietRetry = 0;
      })
      .catch(() => {
        this.quietRetry = Date.now() + 30000;
        this.note(night ? "Check night audio · retrying" : "Restoring audio · retrying");
      })
      .finally(() => {
        this.quietBusy = false;
        if (this.isConnected && !!this.manual !== night) this.syncQuiet();
      });
  }
  // The shared dashboard resource lazily appends its HUD to document.body.
  // Catch the matching HA echo before paint, including a reused, already visible HUD.
  silenceAssistantHud(value) {
    this.clearHudWatch?.();
    const body = document.body;
    const observer = new MutationObserver(() => {
      const hud = body.querySelector(":scope > echo-volume-hud");
      if (!hud) return;
      watch(hud);
      const root = hud.shadowRoot;
      if (hud.classList.contains("on") && root?.querySelector('ha-icon[icon="mdi:account-voice"]') &&
          root.querySelector(".pc")?.textContent === Math.round(value) + "%") {
        hud.classList.remove("on");
        this.clearHudWatch();
      }
    });
    const watch = (hud) => {
      observer.observe(hud, { attributes: true, attributeFilter: ["class"] });
      if (hud.shadowRoot) observer.observe(hud.shadowRoot, { childList: true, subtree: true });
    };
    observer.observe(body, { childList: true });
    const hud = body.querySelector(":scope > echo-volume-hud");
    if (hud) watch(hud);
    const timer = setTimeout(() => this.clearHudWatch?.(), 10000);
    this.clearHudWatch = () => {
      clearTimeout(timer);
      observer.disconnect();
      this.clearHudWatch = null;
    };
  }
  async quietTransition(night, snapshot) {
    const assistant = this.clock.entity("number", "assistant_volume");
    if (night && !snapshot) {
      await this.alarmSettings();
      if (!this.manual) return;
      const levels = Object.fromEntries(
        Object.entries(this.ks).filter(
          ([k, v]) =>
            typeof v === "number" &&
            /^(voice_chimes\..+_volume|notifications\.volume|intercom\.(ring_)?volume|ha\.tap_sound_volume)$/.test(
              k,
            ),
        ),
      );
      if (this.ks["timers.alarm_stream"] === true) levels["timers.alarm_stream"] = true;
      const value = assistant ? Number(this.h.states[assistant].state) : null;
      snapshot = { levels, assistant: Number.isFinite(value) ? value : null };
      this.savePref("restoreAudio", snapshot);
      if (!JSON.parse(localStorage.getItem(this.prefsKey))?.restoreAudio)
        throw Error("Cannot store audio levels");
    }
    const data = night
      ? Object.fromEntries(
          Object.entries(snapshot.levels).map(([k, v]) => [k, typeof v === "boolean" ? false : 0]),
        )
      : snapshot.levels;
    if (night) await this.alarmSettings({}, "stop");
    if (assistant && snapshot.assistant != null) {
      const value = night ? 0 : snapshot.assistant;
      this.silenceAssistantHud(value);
      await this.call("number", "set_value", assistant, { value });
    }
    if (Object.keys(data).length) await this.alarmSettings(data);
    if (!night) this.savePref("restoreAudio", null);
  }
  async alarmSettings(data, op = data ? "set" : "get") {
    if (!this.h.services?.shell_command?.echo_kiosk) return;
    if (op === "test" && this.manual) return;
    const r = await this.h.callWS({
      type: "call_service",
      domain: "shell_command",
      service: "echo_kiosk",
      service_data: { kiosk: this.c.kiosk, op, data: data || {} },
      return_response: true,
    });
    const reply = JSON.parse(r.response.stdout);
    if (!reply.ok) throw Error("Check Kiosk Satellite alarm settings");
    if (typeof reply.muted === "boolean") this.muted = reply.muted;
    if (reply.sounds) this.tones = reply.sounds;
    if (reply.settings) this.ks = { ...this.ks, ...reply.settings };
    if (op === "set" && data["alarms.tone"] != null && this.ks["alarms.tone"] !== data["alarms.tone"])
      throw Error("Tone was not saved");
    this.render();
    return reply;
  }
  async changeInput(el) {
    const key = el.dataset.pref,
      value = Number(el.value);
    if (el.dataset.label || el.classList.contains("sceneName")) return;
    const k = el.dataset.range;
    if (["intensity", "warmth", "hue", "sat"].includes(k)) {
      const ids = this.targets;
      const values = this.lamps.map((id) => {
        if (!ids.includes(id)) return undefined;
        if (k === "intensity") return value ? { brightness_pct: value } : null;
        if (k === "warmth") return { color_temp_kelvin: Math.round(2000 + 45.35 * value) };
        const hs = this.h.states[id]?.attributes.hs_color || [0, 100];
        return { hs_color: k === "hue" ? [value * 3.6, hs[1] || 100] : [hs[0], value] };
      });
      await this.applyLamps(values);
      this.render();
      return;
    }
    if (el.dataset.range?.startsWith("level")) {
      const id = this.lamps[+el.dataset.range.slice(-1)];
      await this.applyLamps(
        this.lamps.map((x) => (x === id ? (value ? { brightness_pct: value } : null) : undefined)),
      );
      if (value) this.savePref(id, value);
    } else if (el.dataset.alarm) await this.alarmSettings({ "alarms.volume": Math.max(0.05, value / 100) });
    else if (el.dataset.device) await this.call("number", "set_value", el.dataset.device, { value });
    else if (key) {
      this.savePref(key, value);
      if (key === "night_brightness") this.dim = value;
      if (key === "noise_volume") this.level = value;
      if (key === "backup_volume") this.backupLevel = value;
    } else await this.volume(value);
    this.render();
  }
  async control(id) {
    const [action, arg] = id.split(":");
    const index = Number(arg),
      a = this.clock.list?.[index],
      draft = this.draft;
    if (action === "tones") this.view = "tones";
    else if (action === "tone" || action === "listen") {
      const tone = ["", ...this.tones][index];
      if (action === "tone") {
        await this.alarmSettings({ "alarms.tone": tone });
        await this.alarmSettings({ tone: tone || "builtin" }, "test");
      } else await this.alarmSettings({ tone: tone || "builtin" }, "test");
    } else if (action === "quiet") await this.alarmSettings({}, "stop");
    else if (action === "settings") {
      this.view = "settings";
      this.tab = arg || "Display";
      if (this.tab === "Alarms") this.alarmSettings().catch(() => {});
      if (this.tab === "Device" && !this.manual) {
        this.muted = null;
        this.alarmSettings({}, "mic").catch(() => this.note("Mic unavailable"));
      }
    } else if (action === "mic") {
      if (this.h.connected === false) return this.note("Microphone offline");
      if (this.micBusy) return this.note("Checking microphone…");
      if (this.manual) {
        if (this.c.restoreMic == null || !this.muted) return this.note("Checking night mute…");
        this.savePref("restoreMic", !this.c.restoreMic);
        this.note(this.c.restoreMic ? "Mic will stay muted after night mode" : "Mic will turn on when night mode ends");
      } else if (this.muted == null) await this.alarmSettings({}, "mic");
      else {
        this.micBusy = true;
        try {
          await this.alarmSettings({ muted: !this.muted }, "mic_set");
        } finally {
          this.micBusy = false;
          this.syncMic();
        }
      }
    } else if (action === "snoozeLength") {
      const values = [5, 9, 10, 15, 20, 30];
      await this.alarmSettings({
        "alarms.snooze_minutes": String(
          values[(values.indexOf(Number(this.ks["alarms.snooze_minutes"])) + 1) % values.length],
        ),
      });
    } else if (action === "ease") {
      await this.alarmSettings({ "alarms.ease_in": !this.ks["alarms.ease_in"] });
    } else if (action === "pref") {
      this.savePref(arg, !this.c[arg]);
    } else if (action === "device") {
      const entity = this.clock.entity("switch", arg);
      await this.call("switch", "toggle", entity);
    } else if (action === "hour") {
      const [, key, step] = id.split(":");
      if (key === "night_start" && this.prefs.weekend_start == null)
        this.savePref("weekend_start", this.c.weekend_start);
      this.savePref(key, (this.c[key] + Number(step) / 4 + 24) % 24);
    } else if (action === "reloadAlarms") await this.clock.refreshAlarms();
    else if (action === "edit") {
      const [hr, min] = (a?.time || "07:00").split(":").map(Number);
      this.draft = {
        hr,
        min,
        label: a?.label || "",
        days: [...daysOf(a)],
        original: a,
        hhmm() {
          return [this.hr, this.min].map((n) => String(n).padStart(2, "0")).join(":");
        },
      };
      this.view = "edit";
    } else if (action === "step") {
      const [, part, delta] = id.split(":");
      const max = part === "hr" ? 24 : 60;
      draft[part] = (draft[part] + Number(delta) + max) % max;
    } else if (action === "days") {
      draft.days =
        arg === "wk"
          ? DAY_KEYS.slice(1, 6)
          : arg === "we"
            ? ["sun", "sat"]
            : arg === "all"
              ? [...DAY_KEYS]
              : [];
    } else if (action === "daychip") {
      draft.days = DAY_KEYS.filter((day) =>
        day === arg ? !draft.days.includes(day) : draft.days.includes(day),
      );
    } else if (action === "confirmDelete") draft.removing = true;
    else if (action === "askSkip") this.askSkip = this.alarm.next;
    else if (action === "cancelSkip") this.askSkip = null;
    else if (["toggle", "save", "remove", "skip"].includes(action)) {
      if (this.alarmBusy || this.clock.stale || this.clock.loading)
        throw Error("Wait for a current alarm list");
      this.alarmBusy = true;
      try {
        if (action === "toggle")
          await this.clock.request({
            action: a.on ? "turn_off" : "turn_on",
            time: a.time,
            label: a.label || "",
          });
        else if (action === "skip") {
          if (!this.askSkip || this.askSkip !== this.alarm.next) throw Error("Next alarm changed");
          await this.call("button", "press", this.alarm.skip);
          this.askSkip = null;
        } else await this.clock.save(draft, action === "remove");
        this.view = "alarms";
      } finally {
        this.alarmBusy = false;
        await this.clock.refreshAlarms();
      }
    } else return false;
    return true;
  }
  panel(view, a, now, head, row) {
    const chip = (id, text, on) => btn(id, text, on ? "selected" : "");
    if (view === "alarms") {
      const mins = Math.ceil((a.next - now) / 60000);
      let title = a.next ? "Wake in " + Math.floor(mins / 60) + "h " + (mins % 60) + "m" : "Alarms";
      let items = (this.clock.list || [])
        .map((alarm, i) => {
          const days = daysOf(alarm);
          const label = [
            alarm.label,
            days.length === 7
              ? "Daily"
              : days.length === 5 && days.every((d) => !["sun", "sat"].includes(d))
                ? "Weekdays"
                : days.length === 2 && days.includes("sun") && days.includes("sat")
                  ? "Weekends"
                  : days.map((k) => DAY_SHORT[k]).join(" ") || "Once",
          ]
            .filter(Boolean)
            .join(" · ");
          return (
            '<div class="entry">' +
            btn(
              "edit:" + i,
              time(new Date("2000-01-01T" + alarm.time)) + "   " + label,
              alarm.on ? "" : "muted",
            ) +
            chip("toggle:" + i, alarm.on ? "On" : "Off", alarm.on) +
            "</div>"
          );
        })
        .join("");
      return (
        head(title) +
        '<div class="scroll">' +
        (this.clock.stale
          ? btn("reloadAlarms", this.clock.loading ? "Checking alarms…" : "Last known alarms · Retry")
          : "") +
        (items || "<aside>No alarms yet</aside>") +
        "</div>" +
        (this.askSkip
          ? row(btn("cancelSkip", "Cancel"), btn("skip", "Skip " + time(this.askSkip) + " once", "delete"))
          : row(
              btn("edit:new", "New alarm", "primary"),
              a.skip && a.next && btn("askSkip", "Skip next"),
              this.lowLight ? btn("rest", "Sleep") : btn("settings:Alarms", "Settings"),
            ))
      );
    }
    return "";
  }
}

  class Bedside extends BedsideControls {
    constructor() {
      super();
      const root = this.attachShadow({ mode: "open" });
      root.innerHTML = "<style>" + style + "</style><main></main><output></output>";
      this.main = root.querySelector("main");
      this.clock = new AlarmClient(this);
      this.output = root.querySelector("output");
      this.view = "home";
      this.touch = Date.now();
      this.hours = [];
      this.sheet = root.querySelector("style");
      const lowStyle = document.createElement("style");
      lowStyle.textContent = quietCss;
      root.appendChild(lowStyle);
      this.canvas = document.createElement("canvas");
      this.canvas.width = 1920;
      this.canvas.height = 960;
      this.resize = new ResizeObserver(() => this.fit());
      this.main.onclick = (e) => {
        if (this.lastPanel === "edit") this.readTime?.();
        const id = this.main.dataset.id || e.target.closest("button")?.dataset.id;
        if (id) this.act(id).catch((e) => this.note(e.message));
      };
      root.addEventListener("pointerdown", () => {
        if (this.lastPanel !== "sleep") this.touch = Date.now();
      });
      root.addEventListener("input", () => (this.touch = Date.now()));
      this.main.onpointerdown = (e) => {
        if (this.shadowRoot.activeElement?.dataset.label && !e.target.dataset.label)
          this.shadowRoot.activeElement.blur();
        this.drag = e.target.type === "range";
      };
      this.main.onpointerup = this.main.onpointercancel = () => (this.drag = false);
      this.main.onchange = (e) => this.changeInput(e.target).catch((err) => this.note(err.message));
      this.main.oninput = (e) => {
        const input = e.target;
        if (input.dataset.range === "brightnessNight")
          this.main.querySelector(".previewTime").style.opacity = input.value / 100;
        if (input.dataset.range) input.style.setProperty("--percent", input.value + "%");
        if (input.dataset.range || input.dataset.pref || input.dataset.device || input.dataset.alarm)
          input.nextElementSibling.textContent =
            input.dataset.range === "warmth"
              ? Math.round(2000 + input.value * 45.35) + " K"
              : input.dataset.range === "hue"
                ? Math.round(input.value * 3.6) + "°"
                : input.value + "%";
        if (input.dataset.label) this.draft.label = input.value;
      };
      this.main.onkeydown = (e) => e.stopPropagation();
    }
    setConfig(c) {
      this.c = {
        audio_lock: "input_boolean.bedroom_audio_lock",
        night_start: 22,
        motion: "automation.bedside_lamps_after_both_up",
        auto_backup: true,
        backup_volume: c.noise_volume ?? 15,
        kiosk: "Bedroom Echo Show 5",
        night_brightness: 35,
        noise_volume: 15,
        fade_seconds: 6,
        ...c,
      };
      if (c.lamps != null && (!Array.isArray(c.lamps) || c.lamps.length !== 3 ||
          new Set(c.lamps).size !== 3 || !c.lamps.every(id => typeof id === "string" && /^light\.[a-z0-9_]+$/.test(id))))
        throw Error("Set lamps to three distinct light entities in left, middle, right order");
      this.prefsKey = "bedside.v1:" + (c.device || c.kiosk || c.player);
      this.prefs = {};
      try {
        this.prefs = JSON.parse(localStorage.getItem(this.prefsKey)) || {};
      } catch {}
      Object.assign(this.c, this.prefs);
      c = this.c;
      c.weekend_start ??= c.night_start;
      c.weekend_auto ??= c.auto_night !== false;
      this.clock.configure(c);
      this.originalNoise = { noise_url: c.noise_url, noise_loop: c.noise_loop, loop_frames: c.loop_frames };
      this.selectNoise(c.choice || 0);
      this.manual = c.night_hold;
      this.deadline = c.cutoff || 0;
      if (this.c.noise_loop !== this.cachedUrl) {
        this.loopBytes = null;
        this.cachedUrl = this.c.noise_loop;
      }
      if (this.cachedUrl) this.preloadLoop();
      this.local = c.noise_output === "echo" || !c.noise_url;
      this.level = Math.max(0, Math.min(100, this.c.noise_volume));
      this.backupLevel = Math.max(0, Math.min(100, c.backup_volume ?? this.level));
      this.dim = this.c.night_brightness;
      this.blank = !!c.blank;
      this.subscribe();
    }
    set hass(h) {
      const reconnect = this.h?.connected === false && h.connected !== false;
      const first = !this.h;
      this.h = h;
      if (first) this.subscribe();
      if (this.isConnected) this.clock.connect(h);
      if (reconnect) {
        this.clock.refreshAlarms();
        this.subscribe();
      }
      this.render();
    }
    getCardSize() {
      return 12;
    }
    fit() {
      this.main.style.transform = this.modern
        ? "translate(-50%,-50%) scale(" + Math.min(this.clientWidth / 960, this.clientHeight / 480) + ")"
        : "";
    }
    soundUrl(key) {
      const path = "/local/sounds/" + key + ".mp3";
      const base = this.c.sound_base_url || (location.protocol === "file:" ? "" : location.origin);
      return base.replace(/\/$/, "") + path;
    }
    selectNoise(i) {
      this.choice = i;
      const path = "/local/sounds/" + sounds[i][0] + ".mp3";
      Object.assign(
        this.c,
        i
          ? { noise_url: this.soundUrl(sounds[i][0]), noise_loop: path, loop_frames: true }
          : this.originalNoise,
      );
      if (this.cachedUrl !== this.c.noise_loop) {
        this.loopBytes = null;
        this.cachedUrl = this.c.noise_loop;
      }
    }
    cutoff(t) {
      this.deadline = t;
      this.savePref("cutoff", t);
    }
    get bedroomLocked() {
      return !!this.manual || this.h?.states?.[this.c.audio_lock]?.state === "on";
    }
    // Night mode owns the lock until it ends. During the day an explicit HA
    // lock is respected. Persist a pending release across a disconnected morning.
    syncAudioLock() {
      const id = this.c.audio_lock,
        state = this.h?.states?.[id];
      const want = this.manual ? "on" : this.c.releasePending ? "off" : null;
      if (!want || this.lockWriting || this.h?.connected === false || bad(state)) return;
      if (state.state === want) {
        if (want === "off") this.savePref("releasePending", false);
        return;
      }
      if (Date.now() < this.lockRetry) return;
      this.lockRetry = Date.now() + 5000;
      this.lockWriting = true;
      return this.call("input_boolean", "turn_" + want, id)
        .catch(() => this.note("Bedroom audio lock · retrying"))
        .finally(() => {
          this.lockWriting = false;
        });
    }
    get bridgeActive() {
      const raw = this.h.states[this.c.bridge_session || "input_text.office_bridge_session"]?.state;
      try {
        return !!JSON.parse(raw)?.phase;
      } catch {
        return false;
      }
    }
    async waitForBedroom() {
      // The Office guard returns the borrowed queue and restores native volume.
      // Never write volume or replace a queue while the bridge is restoring.
      const limit = Date.now() + 45000;
      if (this.bridgeActive) this.note("Waiting for Office to return Bedroom Sonos");
      while (
        this.bridgeActive ||
        this.grouped ||
        this.noisePlayer?.attributes.group_members?.length > 1 ||
        this.h.states[this.c.bridge_control || "script.office_bridge_control"]?.state === "on"
      ) {
        if (!this.manual || Date.now() > limit) return false;
        await new Promise((resolve) => setTimeout(resolve, 400));
      }
      return !!this.manual;
    }
    async endNightMode() {
      this.hold(false);
      this.view = "home";
      this.lowLight = false;
      this.syncQuiet();
      this.syncMic();
      try {
        if (this.owned || this.ctx || this.matching) await this.endNoise();
        else this.cutoff(0);
      } finally {
        this.syncAudioLock();
      }
    }
    hold(value) {
      if (!value && this.c.activeNightScene) this.savePref("activeNightScene", null);
      if (!value || !this.manual) this.savePref("bedtimeDone", false);
      // The morning deadline survives silence, alarms and page reloads.
      this.savePref("bothUpAt", value ? this.nextEnd() : 0);
      if (value !== null) {
        this.lockRetry = 0;
        this.savePref("releasePending", !value);
      }
      this.manual = value;
      this.quietRetry = this.micRetry = 0;
      this.savePref("night_hold", value);
      if (value != null) this.savePref("resumeMotion", !value);
      this.syncMotion();
    }
    syncMotion() {
      const id = this.c.motion;
      if (!this.c.resumeMotion || this.manual || this.h.connected === false ||
          bad(this.h.states[id]) || this.motionWriting || Date.now() < this.motionRetry) return;
      this.motionWriting = true;
      this.call("automation", "turn_on", id)
        .then(() => this.savePref("resumeMotion", false))
        .catch(() => {
          this.motionRetry = Date.now() + 15000;
          this.note("Motion lighting · retrying");
        })
        .finally(() => (this.motionWriting = false));
    }
    connectedCallback() {
      this.resize.observe(this);
      if (this.h && this.c) this.clock.connect(this.h);
      this.subscribe();
      this.tick = setInterval(() => this.render(), 1000);
      this.refresh = setInterval(() => {
        if (this.h?.connected !== false && this.h) this.clock.refreshAlarms();
      }, 300000);
      this.render();
    }
    disconnectedCallback() {
      this.clearHudWatch?.();
      this.resize.disconnect();
      clearInterval(this.tick);
      clearInterval(this.refresh);
      clearTimeout(this.toast);
      this.unsubscribe();
      this.releaseSession(true);
      this.clock.disconnect();
    }
    unsubscribe() {
      for (const sub of this.sub || []) sub.then((fn) => fn?.()).catch(() => {});
      this.sub = null;
      this.generation = (this.generation || 0) + 1;
    }
    subscribe() {
      this.unsubscribe();
      if (!this.isConnected || !this.h?.connection || !this.c.weather) return;
      const generation = this.generation;
      this.sub = ["hourly", "daily"]
        .filter((type) => {
          const flags = this.h.states[this.c.weather]?.attributes.supported_features;
          return flags == null || flags & (type === "hourly" ? 2 : 1);
        })
        .map((type) => {
          const promise = this.h.connection.subscribeMessage(
            (msg) => {
              if (generation === this.generation) {
                if (type === "daily") this.daily = msg.forecast || [];
                else this.hours = msg.forecast || [];
                this.render();
              }
            },
            { type: "weather/subscribe_forecast", forecast_type: type, entity_id: this.c.weather },
          );
          promise.catch(() => {});
          return promise;
        });
    }
    note(msg) {
      this.output.textContent = msg;
      clearTimeout(this.toast);
      this.toast = setTimeout(() => (this.output.textContent = ""), 4000);
    }
    get player() {
      return this.h.states[this.c.player];
    }
    get grouped() {
      return this.player?.attributes.group_members?.length > 1;
    }
    get noisePlayer() {
      return this.c.noise_ma ? this.h.states[this.c.noise_ma] : this.player;
    }
    get matching() {
      const attrs = this.noisePlayer?.attributes;
      if (!this.choice && this.c.noise_ma && this.c.noise_title && attrs?.media_title === this.c.noise_title)
        return true;
      return (
        !!this.c.noise_url &&
        [
          this.c.noise_id,
          "builtin://sound_effect/" + this.c.noise_url,
          this.c.noise_url,
          this.c.noise_url.replace(/^http:/, "x-rincon-mp3radio:"),
          this.c.noise_url.replace(/^x-rincon-mp3radio:/, "http:"),
        ]
          .filter(Boolean)
          .includes(attrs?.media_content_id)
      );
    }
    get offline() {
      return this.h.connected === false || bad(this.player);
    }
    call(domain, service, entity_id, data = {}) {
      if (!entity_id || this.h.connected === false) throw Error("Home Assistant unavailable");
      if (domain === "media_player" && (this.grouped || this.offline))
        throw Error(this.grouped ? "Ungroup bedroom Sonos first" : "Sonos unavailable");
      return this.h.callService(domain, service, { entity_id, ...data });
    }
    media(action, data) {
      return this.call("media_player", action, this.c.player, data);
    }
    preloadLoop() {
      if (!this.loopBytes) {
        const url = this.cachedUrl;
        this.loopBytes = fetch(url, { signal: AbortSignal.timeout(30000) })
          .then((response) => {
            if (!response.ok) throw Error("Loop unavailable");
            return response.arrayBuffer();
          })
          .catch(() => {
            if (this.cachedUrl === url) this.loopBytes = null;
            return null;
          });
      }
      return this.loopBytes;
    }
    async loopBuffer(ctx, src) {
      if (this.cachedUrl) {
        try {
          const bytes = await this.preloadLoop();
          if (!bytes) throw Error("No recording");
          // The station uses raw 48 kHz CBR frames. Give the decoder ten frames
          // of real history on each side, then loop only the central 180 seconds.
          if (this.c.loop_frames) {
            const duration = 180;
            if (bytes.byteLength !== duration * 16000) throw Error("Incomplete SleepTone");
            const guard = 3840,
              raw = new Uint8Array(bytes);
            const padded = new Uint8Array(raw.length + guard * 2);
            padded.set(raw.subarray(-guard));
            padded.set(raw, guard);
            padded.set(raw.subarray(0, guard), raw.length + guard);
            const buffer = await ctx.decodeAudioData(padded.buffer);
            if (Math.abs(buffer.duration - (duration + 0.48)) > 0.03) throw Error("Unexpected duration");
            src.loopStart = 0.24;
            src.loopEnd = duration + 0.24;
            return buffer;
          }
          return await ctx.decodeAudioData(bytes.slice(0));
        } catch {
          if (this.ctx === ctx) this.note("SleepTone unavailable · using generated noise");
        }
      }
      const buffer = ctx.createBuffer(1, ctx.sampleRate * 12, ctx.sampleRate);
      const samples = buffer.getChannelData(0);
      for (let i = 0; i < samples.length; i++) samples[i] = 2 * Math.random() - 1;
      return buffer;
    }
    async startLocal(standby = false) {
      this.gain = null;
      const ctx = (this.ctx = new AudioContext());
      try {
        await ctx.resume();
        if (ctx !== this.ctx) return;
        if (this.choice >= 3) {
          // Decode only two 30 s windows at once. A 15 min stereo float buffer alone takes 346 MB.
          const bytes = await this.preloadLoop();
          if (ctx !== this.ctx) return;
          if (bytes?.byteLength !== 14400000) throw Error("Missing ambience");
          const gain = ctx.createGain();
          this.gain = gain.gain;
          gain.gain.value = 0;
          gain.connect(ctx.destination);
          let cursor = 0,
            when = 0;
          const queue = async () => {
            if (ctx !== this.ctx) return;
            const chunk = new Uint8Array(480000 + 7680),
              raw = new Uint8Array(bytes);
            const start = (cursor + raw.length - 3840) % raw.length;
            const first = raw.subarray(start, start + chunk.length);
            chunk.set(first);
            chunk.set(raw.subarray(0, chunk.length - first.length), first.length);
            const buffer = await ctx.decodeAudioData(chunk.buffer);
            if (ctx !== this.ctx) return;
            if (Math.abs(buffer.duration - 30.48) > 0.03) throw Error("Incomplete ambience");
            const node = ctx.createBufferSource();
            node.buffer = buffer;
            node.connect(gain);
            node.onended = () => queue().catch(() => this.note("Ambience unavailable"));
            when = Math.max(when, ctx.currentTime + 0.05);
            node.start(when, 0.24, 30);
            when += 30;
            cursor = (cursor + 480000) % raw.length;
          };
          await queue();
          if (ctx !== this.ctx) return;
          if (!standby)
            this.gain.linearRampToValueAtTime(this.level / 100, ctx.currentTime + this.c.fade_seconds);
          await queue();
          if (ctx === this.ctx && standby && this.lost && Date.now() - this.lost >= 3000)
            this.fadeBackup(true);
          return;
        }
        const src = ctx.createBufferSource();
        src.buffer = await this.loopBuffer(ctx, src);
        if (ctx !== this.ctx) return;
        this.loopSource = src;
        src.loop = true;
        const gain = ctx.createGain();
        this.gain = gain.gain;
        this.gain.setValueAtTime(0, ctx.currentTime);
        if (!standby)
          this.gain.linearRampToValueAtTime(this.level / 100, ctx.currentTime + this.c.fade_seconds);
        src.connect(gain).connect(ctx.destination);
        src.start(0, src.loopStart);
        if (standby && this.lost && Date.now() - this.lost >= 3000) this.fadeBackup(true);
      } catch (err) {
        if (ctx === this.ctx) this.stopLocal(true);
        throw err;
      }
    }
    stopLocal(immediate = false) {
      const ctx = this.ctx;
      if (!ctx) return;
      this.ctx = null;
      this.loopSource = null;
      this.backup = false;
      if (immediate || !this.gain || ctx.state !== "running") {
        ctx.close();
        return;
      }
      this.gain.cancelAndHoldAtTime(ctx.currentTime);
      this.gain.linearRampToValueAtTime(0, ctx.currentTime + 1);
      setTimeout(() => ctx.close(), 1100);
    }
    async volume(n) {
      n = Math.min(100, Math.max(0, n));
      if (
        ["home", "sounds", "quiet"].includes(this.view) &&
        !this.backup &&
        !this.owned &&
        !(this.local ? this.ctx : this.matching && this.noisePlayer?.state === "playing")
      ) {
        this.level = n;
        this.savePref("noise_volume", n);
      } else if ((this.local || this.backup) && this.view !== "sonos") {
        if (this.backup) this.backupLevel = n;
        else this.level = n;
        if (this.ctx && this.gain) {
          this.gain.cancelScheduledValues(this.ctx.currentTime);
          this.gain.setTargetAtTime(n / 100, this.ctx.currentTime, 0.04);
        }
      } else {
        await this.media("volume_set", { volume_level: n / 100 });
        if (this.matching) {
          this.level = n;
          this.savePref("noise_volume", n);
        }
      }
      this.render();
    }
    play(url, type = "music") {
      return this.media("play_media", { media_content_id: url, media_content_type: type });
    }
    async playNoise() {
      const { noise_ma: ma, noise_url: url } = this.c;
      if (!ma) return this.play(url);
      if (this.grouped || this.offline || bad(this.noisePlayer)) throw Error("Bedroom queue unavailable");
      const session = this.session;
      const previous = this.noisePlayer.attributes.repeat;
      await this.call("music_assistant", "play_media", ma, {
        media_id: url,
        media_type: "track",
        enqueue: "replace",
      });
      if (!session || this.session !== session || this.grouped || this.offline) return;
      this.previousRepeat ??= previous || "off";
      await this.call("media_player", "repeat_set", ma, { repeat: "one" });
    }
    restoreRepeat() {
      if (
        !this.c.noise_ma ||
        this.previousRepeat == null ||
        this.offline ||
        this.grouped ||
        bad(this.noisePlayer)
      )
        return;
      const value = this.previousRepeat;
      this.previousRepeat = null;
      if (value !== "one" && this.noisePlayer.attributes.repeat === "one")
        this.call("media_player", "repeat_set", this.c.noise_ma, { repeat: value }).catch(() =>
          this.note("Check Music Assistant repeat"),
        );
    }
    async noise() {
      if (this.busy) return;
      if (this.local) {
        if (this.ctx) {
          this.stopLocal();
          this.cutoff(0);
        } else {
          await this.startLocal();
          this.cutoff(this.deadline || this.nextEnd());
        }
        return;
      }
      if (this.backup || this.lost || (this.matching && this.noisePlayer?.state === "playing")) {
        await this.endNoise();
        return;
      }
      if (this.bridgeActive) throw Error("Office still using Sonos");
      if (!this.c.noise_url) throw Error("Set noise_url first");
      if (this.owned || this.offline || this.grouped) throw Error("Check bedroom Sonos");
      this.busy = true;
      // Unlock Web Audio in the initiating tap, before asynchronous HA calls.
      const session = (this.session = {});
      if (this.c.auto_backup !== false)
        this.startLocal(true).catch(() => this.note("Echo backup unavailable"));
      try {
        await this.media("volume_set", { volume_level: this.level / 100 });
        if (this.session !== session) return;
        await this.playNoise();
        if (this.session !== session) return;
        this.confirmed = false;
        this.retried = false;
        this.lost = 0;
        this.ready = 0;
        this.owned = true;
        this.started = Date.now();
        this.cutoff(this.deadline || this.nextEnd());
      } catch (error) {
        if (this.session === session) this.releaseSession(true);
        throw error;
      } finally {
        this.busy = false;
      }
    }
    releaseSession(immediate = false) {
      if (!immediate) this.restoreRepeat();
      this.session = null;
      if (!this.local || immediate) this.stopLocal(immediate);
      this.stable = 0;
      this.owned = false;
      this.lost = 0;
      this.confirmed = false;
    }
    async endNoise() {
      this.ignoreUntil = Date.now() + 8000;
      if (this.local) this.stopLocal();
      this.releaseSession();
      this.cutoff(0);
      if (
        !this.local &&
        this.matching &&
        !this.offline &&
        !this.grouped &&
        this.noisePlayer?.state === "playing"
      )
        await this.call("media_player", "media_stop", this.c.noise_ma || this.c.player);
    }
    // Keep Sonos volume unchanged. A second failure can reverse the Echo fade.
    fadeBackup(on) {
      if (!this.ctx || !this.gain || !!this.backup === on) return;
      this.backup = on;
      if (on) this.ctx.resume().catch(() => this.note("Echo audio suspended"));
      const t = this.ctx.currentTime;
      this.gain.cancelAndHoldAtTime(t);
      this.gain.linearRampToValueAtTime(on ? this.backupLevel / 100 : 0, t + (on ? 2 : 6));
    }
    recover(now) {
      if (!this.owned) return;
      if (!this.offline && (this.grouped || this.player.attributes.is_volume_muted)) {
        this.releaseSession();
        return;
      }
      if (this.offline || bad(this.noisePlayer)) {
        if (this.confirmed) {
          this.lost ||= now;
        }
        this.ready = this.stable = 0;
        if (this.lost && now - this.lost >= 3000) this.fadeBackup(true);
        return;
      }
      if (
        this.matching &&
        this.noisePlayer?.state === "playing" &&
        (!this.c.noise_ma || this.player.state === "playing")
      ) {
        this.confirmed = true;
        this.ready = 0;
        if (this.lost) {
          this.stable ||= now;
          if (now - this.stable < 3000) return;
          this.fadeBackup(false);
          this.retried = false;
          this.lost = 0;
        }
        return;
      }
      this.stable = 0;
      if (!this.confirmed && now - this.started < 8000) return;
      if (!this.confirmed && this.noisePlayer.state === "playing")
        this.note("Check noise_id in the card configuration");
      const state =
        this.c.noise_ma && this.player.state !== "playing" ? this.player.state : this.noisePlayer.state;
      if (
        !this.lost ||
        !["idle", "buffering"].includes(state) ||
        (!this.matching && this.noisePlayer.attributes.media_content_id)
      ) {
        this.releaseSession();
        return;
      }
      if (now - this.lost >= 3000) this.fadeBackup(true);
      // An empty media ID is ambiguous. Keep backup but never start unidentified media.
      if (!this.matching || state !== "idle" || this.retried || (!this.backup && now - this.lost > 300000)) {
        this.ready = 0;
        return;
      }
      this.ready ||= now;
      if (now - this.ready >= 8000) {
        this.retried = true;
        this.playNoise().catch((e) => this.note(e.message));
      }
    }
    async act(id) {
      const c = this.c,
        a = this.alarm;
      this.touch = Date.now();

      if (id === "wake") {
        this.lowLight = true;
        this.view = "quiet";
        this.render();
        return;
      }
      if (id === "rest" || id === "dashboard") {
        this.view = "home";
        this.lowLight = false;
        if (id === "rest") this.touch = 0;
        this.render();
        return;
      }
      if (this.lowLight && id === "home") id = "quiet";
      if (id.startsWith("clockColor:")) {
        const name = id.split(":")[1];
        if (Object.hasOwn(clockColors, name)) this.savePref("clockColor", name);
        this.render();
        return;
      }
      if (id === "clockLevel") {
        this.view = "level";
        this.render();
        return;
      }
      if (await this.extra(id)) {
        this.render();
        return;
      }
      if (["quiet", "home", "lamps", "sounds", "weather", "sonos", "alarms"].includes(id)) {
        this.askSkip = null;
        this.view = id;
        if (id === "alarms" && this.clock.stale) this.clock.refreshAlarms();
      } else if (id === "power" || /^lamp[012]$/.test(id)) {
        const ids = id === "power" ? this.lamps : [this.lamps[+id.slice(-1)]];
        const on = ids.some((key) => this.h.states[key]?.state === "on");
        if (on) {
          await this.call("light", "turn_off", ids);
          await this.manualLight(ids, false);
        } else {
          await this.manualLight(ids, false);
          await this.call("light", "turn_on", ids);
        }
      } else if (["read", "relax", "nightlight"].includes(id)) {
        await this.applyLamps(sceneList[["read", "relax", "nightlight"].indexOf(id)].lamps);
      } else if (id === "mute") {
        if (this.vol) this.previousVolume = this.vol;
        await this.volume(this.vol ? 0 : this.previousVolume || this.level || 5);
      } else if (/^sound[0-5]$/.test(id)) {
        if (this.busy) return;
        const i = +id.slice(-1);
        if (i !== this.choice) {
          const deadline = this.deadline;
          if (this.owned || this.ctx || this.matching) await this.endNoise();
          this.selectNoise(i);
          this.savePref("choice", i);
          this.cutoff(deadline || 0);
        }
        await this.noise();
      } else if (await this.control(id)) {
        this.render();
        return;
      } else if (id === "sleep") {
        this.hold(true);
        this.touch = 0;
        this.view = "home";
      } else if (id === "day") {
        await this.endNightMode();
      } else if (id === "blank") this.savePref("blank", (this.blank = !this.blank));
      else if (id === "dim")
        this.savePref("night_brightness", (this.dim = this.dim >= 60 ? 10 : +this.dim + 10));
      else if (id === "noise") await this.noise();
      else if (id === "output") {
        if (this.busy || this.ctx || this.owned || (this.matching && this.noisePlayer?.state === "playing"))
          throw Error("Stop white noise before switching");
        this.local = !this.local;
        this.savePref("noise_output", this.local ? "echo" : "sonos");
        this.cutoff(0);
      } else if (id === "plus" || id === "minus") await this.volume(this.vol + (id === "plus" ? 2 : -2));
      else if (id === "stop" || id === "snooze") await this.call("button", "press", a[id]);
      else if (id.startsWith("media_")) {
        if (this.bedroomLocked && !(id === "media_play_pause" && this.player?.state === "playing"))
          throw Error("Only night sounds during night mode");
        await this.media(id);
        this.releaseSession();
      } else if (id.startsWith("fav")) {
        if (this.bedroomLocked) throw Error("Bedroom sleeping");
        const f = c.favorites[+id.slice(3)];
        await this.play(f.url, f.type);
        this.releaseSession();
        this.cutoff(0);
      } else if (id === "night") {
        if (this.startingBedtime || this.busy || (this.manual && c.bedtimeDone)) return;
        this.startingBedtime = true;
        try {
          // Scheduled entry has already saved the microphone and morning deadline.
          if (!this.manual) this.hold(true);
          this.syncQuiet();
          this.syncMic();
          const sent = this.syncAudioLock();
          this.render();
          if (sent) await sent;
          if (!this.local && !(await this.waitForBedroom())) {
            if (this.manual) this.note("Waiting for Bedroom Sonos · try again");
            return;
          }
          if (!this.manual) return;
          if (!this.owned && !this.ctx && !(this.matching && this.noisePlayer?.state === "playing"))
            await this.noise();
          if (!this.manual) return;
          if (c.night) await this.call("homeassistant", "turn_on", c.night);
          if (!this.manual) return;
          const lamps = this.lamps.filter(id => !bad(this.h.states[id]));
          if (lamps.length) {
            await this.call("light", "turn_off", lamps);
            await this.manualLight(lamps, false);
          }
          if (!this.manual) return;
          this.savePref("bedtimeDone", true);
          this.touch = 0;
          this.lowLight = false;
          this.view = "home";
        } finally {
          this.startingBedtime = false;
          this.render();
        }
      } else if (id === "morning") {
        if (c.morning) await this.call("homeassistant", "turn_on", c.morning);
        await this.endNightMode();
      } else if (id === "light") await this.call("light", "toggle", c.light);
      else if (id === "brighter" || id === "dimmer")
        await this.call("light", "turn_on", c.light, { brightness_step_pct: id === "brighter" ? 10 : -10 });
      else if (c[id]) await this.call("homeassistant", "turn_on", c[id]);
      this.render();
    }
    render() {
      if (!this.isConnected || !this.h || !this.c) return;
      const now = Date.now(),
        date = new Date(now),
        hr = date.getHours() + date.getMinutes() / 60,
        c = this.c;
      const a = this.clock.bedsideAlarm(),
        p = this.player,
        attrs = p?.attributes || {};
      const scheduled = this.nightScheduled(date);
      if (this.manual) {
        if (!c.bothUpAt || (c.bothUpAt > now && this.lastEnd != null && this.lastEnd !== this.endMinute))
          this.savePref("bothUpAt", this.nextEnd());
        if (now >= c.bothUpAt)
          this.endNightMode().catch(() => this.note("Check bedroom playback"));
      }
      if (scheduled && (this.scheduled === false || this.manual == null)) this.hold(true);
      if (!scheduled && this.manual === false) this.hold(null);
      if (this.scheduled == null && this.manual) this.touch = 0;
      this.scheduled = scheduled;
      this.refreshMic();
      this.syncMotion();
      this.syncMic();
      this.syncAudioLock();
      this.syncQuiet();
      if (
        this.manual &&
        this.h.connected !== false &&
        this.h.states[c.motion]?.state === "on" &&
        !(now < this.pauseRetry)
      ) {
        this.pauseRetry = now + 15000;
        this.call("automation", "turn_off", c.motion).catch(() => this.note("Could not pause motion lights"));
      }
      if (a.ringing && !this.alarm?.ringing) {
        this.lowLight = false;
        this.view = "home";
      }
      if (!a.ringing && this.alarm?.ringing) {
        this.touch = 0;
        this.clock.refreshAlarms();
      }
      this.alarm = a;
      if (
        !this.local &&
        !this.owned &&
        !this.busy &&
        !(now < this.ignoreUntil) &&
        this.noisePlayer?.state === "playing" &&
        !this.matching
      ) {
        const id = this.noisePlayer.attributes.media_content_id?.replace(/^builtin:\/\/sound_effect\//, "");
        const index = sounds.findIndex(
          ([key], i) =>
            id &&
            (i
              ? id === this.soundUrl(key)
              : id === this.originalNoise.noise_url),
        );
        if (index >= 0) {
          this.selectNoise(index);
          this.savePref("choice", index);
        }
      }
      if (this.lastEnd != null && this.endMinute !== this.lastEnd && this.deadline > now)
        this.cutoff(this.nextEnd());
      this.lastEnd = this.endMinute;
      // Adopt the active bedroom loop after a dashboard reload without restarting Sonos.
      if (
        !(now < this.ignoreUntil) &&
        !this.local &&
        this.matching &&
        this.noisePlayer?.state === "playing" &&
        !this.busy &&
        !this.owned &&
        !this.offline &&
        !this.grouped &&
        !attrs.is_volume_muted
      ) {
        if (!this.deadline) this.cutoff(this.nextEnd());
        if (this.deadline > now && !this.stopping) {
          this.session = {};
          this.owned = true;
          this.confirmed = true;
          this.started = now;
          if (c.auto_backup !== false && !this.ctx)
            this.startLocal(true).catch(() => this.note("Echo backup unavailable"));
        }
      }
      if (this.deadline && now >= this.deadline && !this.stopping) {
        if (this.local || (!this.offline && !bad(this.noisePlayer) && !this.grouped)) {
          this.stopping = true;
          this.endNoise()
            .catch((e) => {
              this.cutoff(Date.now() + 15000);
              this.note(e.message);
            })
            .finally(() => (this.stopping = false));
        } else if (this.ctx) this.stopLocal();
      } else if (!this.stopping) this.recover(now);
      const night = this.manual ?? scheduled;

      if (now - this.touch > 90000 && !["alarms", "edit", "nameScene"].includes(this.view))
        this.view = "home";

      if (
        this.lowLight &&
        (!night ||
          (!this.drag && this.view !== "edit" && now - this.touch > (this.view === "alarms" ? 45000 : 20000)))
      ) {
        this.view = "home";
        this.lowLight = false;
        this.touch = 0;
      }
      const asleep = night && this.view === "home" && now - this.touch > 12000;
      const view = a.ringing ? "ring" : asleep ? "sleep" : this.view;
      const [digits, period] = time(now).split(" ");
      const face = "<article>" + digits + "<small>" + period + "</small></article>";
      const next =
        a.until > now
          ? "Snoozed until " + time(a.until)
          : a.next
            ? "Next alarm   " + day(a.next) + " · " + time(a.next)
            : a.unknown
              ? "Alarm status unavailable"
              : "No alarm set";
      const summary = next + (a.stale ? " · Last known" : "");
      const head = (title) => "<header><small>" + esc(title) + "</small>" + btn("home", "Done") + "</header>";
      const row = (...items) => "<nav>" + items.join("") + "</nav>";
      const local = (this.local || this.backup) && view !== "sonos";
      const active = local ? !!this.ctx : this.matching && this.noisePlayer?.state === "playing";
      this.vol =
        !active && ["home", "sounds", "quiet"].includes(view)
          ? this.level
          : local
            ? this.backup
              ? this.backupLevel
              : this.level
            : Math.round((attrs.volume_level ?? 0) * 100);
      const hours = this.hours.filter((f) => Date.parse(f.datetime) > now - 3600000);
      const weather = this.h.states[c.weather];
      const morning = new Date(now);
      morning.setHours(7, 0, 0, 0);
      if (morning <= now) morning.setDate(morning.getDate() + 1);
      const wake = hours.find((f) => Math.abs(Date.parse(f.datetime) - (a.next || +morning)) <= 1800000);
      const temp = (f) => (f?.temperature != null ? Math.round(f.temperature) + "°" : "—");
      const dateLabel = date.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      });
      let html = "";
      this.main.className = view === "sleep" ? "sleep" : hr >= 7 && hr < 17 && !night ? "day" : "";
      const dark = this.lowLight || (night && view === "ring");
      this.toggleAttribute("low-light", dark);
      const ink = clockColors[c.clockColor] || clockColors.Amber;
      this.main.style.setProperty("--nightInk", ink);
      this.main.style.color = view === "sleep" ? ink : "";
      this.main.style.opacity = view === "quiet" ? 1 : dark
        ? Math.min(0.65, Math.max(0.17, this.dim / 100))
        : view === "sleep"
          ? Math.max(0.03, Math.min(1, this.dim / 100))
          : 1;
      this.main.dataset.id = view === "sleep" ? "wake" : "";
      const modern = !["sleep", "ring", "alarms"].includes(view);
      if (view === "home") {
        const phase = skyPhase(this, date);
        if (this.drawn !== phase) {
          landscape(this.canvas, phase);
          this.drawn = phase;
        }
      }
      if (this.modern !== modern) {
        this.modern = modern;
        this.sheet.textContent = modern ? nightStyle : style;
        this.fit();
      }
      if (modern) {
        html = nightPage(this, {
          view,
          nightMode: night,
          playing: active,
          dateLabel,
          summary,
          face: '<div class="face">' + digits + "<small>" + period + "</small></div>",
          hours,
          wake,
          weatherState: weather,
          temp,
          now,
          a,
        });
      } else if (view === "sleep") html = this.blank ? "" : face + "<aside>" + esc(summary) + "</aside>";
      else if (view === "ring")
        html =
          "<aside>Wake up · " +
          dateLabel +
          "</aside>" +
          face +
          "<footer>" +
          (a.snooze ? btn("snooze", "Snooze", "primary") : "") +
          (a.stop ? btn("stop", "Stop") : "") +
          "</footer>";
      else if (["alarms", "edit", "settings"].includes(view)) html = this.panel(view, a, now, head, row);
      if (
        this.html !== html &&
        (!this.drag || view === "ring") &&
        !(view === "edit" && this.shadowRoot.activeElement?.dataset.label)
      ) {
        const pos = this.main.querySelector(".scroll,.library")?.scrollTop || 0;
        const wx = this.main.querySelector(".scrollWx")?.scrollLeft || 0;
        this.main.innerHTML = html;
        if (view === "home") {
          const ui = document.createElement("div");
          ui.id = "ui";
          ui.append(...Array.from(this.main.childNodes));
          this.main.append(this.canvas, ui);
        }
        if (view === "edit") mountEditor(this);
        if (wx && view === "weather") this.main.querySelector(".scrollWx").scrollLeft = wx;
        const scroller = this.main.querySelector(".scroll,.library");
        if (scroller && this.lastPanel === view) scroller.scrollTop = pos;
        this.lastPanel = view;
        this.html = html;
      }
    }
  }
  customElements.define("echo-bedside-display", Bedside);
})();
