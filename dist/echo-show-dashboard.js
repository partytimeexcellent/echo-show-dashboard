/*!
 * Echo Show Dashboard 2.8.3
 * https://github.com/partytimeexcellent/echo-show-dashboard
 * echo-focus 1.3.8, echo-show-common 3.4.0, echo-weather-card 2.5.5, echo-clock-card 4.4.0, ../legacy/echo-bedside-card 1.1.0, echo-media-card 2.3.2, echo-climate-card 2.3.0, echo-notify 2.1.0
 * License: MIT
 * Built from src/ by build.js. Edit the files in src/, not this one.
 */

/* ===== echo-focus.js ===== */
// Focus landscape artwork and shared presentation helpers. All SVG is generated locally.
(function () {
  "use strict";
  var VERSION = "1.3.8";
  const css = {"base":":host {\n  --accent: var(--es-acc, #ffda97);\n  --ink: var(--es-on-acc, #111d2c);\n  --glass: rgba(5, 14, 29, 0.68);\n  --line: 1px solid #ffffff24;\n  color: #fffaf5;\n  font-family: var(--es-font, Roboto, \"Helvetica Neue\", Arial, sans-serif);\n}\n.root {\n  background: var(--es-bg, #101d2e);\n  letter-spacing: -0.035vh;\n}\n.root .content {\n  padding: 3vh 2.8vw 2.5vh;\n}\n.focusSky {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  pointer-events: none;\n}\n.root .btns,\n.root .seg {\n  display: flex;\n  gap: 0.45vh;\n  background: var(--glass);\n  border: var(--line);\n  border-radius: 6vh;\n  padding: 0.6vh;\n  box-sizing: border-box;\n  height: 8.4vh;\n  align-items: center;\n}\n.root .btns {\n  position: absolute;\n  right: 2.8vw;\n  top: 3vh;\n  z-index: 3;\n  margin: 0;\n  max-width: 32vw;\n}\n.root .btns .btn,\n.root .seg .sg {\n  min-width: 0;\n  height: 7vh;\n  border-radius: 5vh;\n  padding: 0 1.7vh;\n  flex: auto;\n  white-space: nowrap;\n  background: transparent;\n  color: #fff;\n  font-size: 2.9vh;\n}\n.root .btns .btn ha-icon {\n  width: 4.2vh;\n  height: 4.2vh;\n  --mdc-icon-size: 4.2vh;\n  color: inherit;\n}\n.root .btns .bdg {\n  display: none;\n}\n.root .btns .active {\n  background: rgba(var(--es-acc-rgb), 0.18);\n  color: var(--accent);\n}\n.root .seg .sg.sel,\n.root .focusPrimary {\n  background: var(--accent);\n  color: var(--ink);\n  font-weight: 600;\n}\n.root .top {\n  justify-content: flex-start;\n}\n.root button {\n  font: inherit;\n  border: 0;\n  cursor: pointer;\n}\n.root [role=\"button\"]:active,\n.root button:active {\n  filter: brightness(1.25);\n}\n@media (prefers-reduced-motion: no-preference) {\n  .moving .breeze {\n    /* One design pixel per step, instead of repainting subpixel drift at 60 Hz. */\n    animation: drifting 38s steps(58) infinite alternate;\n  }\n  .moving + .precipLayer .showers {\n    animation: falling 1.65s linear infinite;\n  }\n  .moving + .precipLayer .flakes {\n    animation: falling 11s linear infinite;\n  }\n  .moving + .precipLayer .hail {\n    animation: falling 1.2s linear infinite;\n  }\n  @keyframes drifting {\n    to {\n      transform: translateX(58px);\n    }\n  }\n  @keyframes falling {\n    from {\n      transform: translate3d(0, var(--tile-shift, -50%), 0);\n    }\n    to {\n      transform: translate3d(0, 0, 0);\n    }\n  }\n}\n.root.withStrip .content {\n  padding-bottom: 10vh;\n}\n.root.stripTop .content {\n  padding-bottom: 2vh;\n}\n.root.stripTop .top {\n  margin-bottom: 10vh;\n}\n.root.weather.stripTop .top {\n  margin-bottom: 0;\n  height: 46vh;\n  grid-template-rows: 8vh 29vh 8vh;\n}\n.root.weather.stripTop .hero {\n  margin-top: 8vh;\n}\n.root.media.stripTop .main {\n  margin-top: 9vh;\n}\n.root.media.stripTop .np .hdr {\n  top: -9vh;\n}\n.root.media.stripTop .idle .hdr {\n  transform: translateY(-9vh);\n}\n.root .seg .sg {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.root .btns .btn,\n.root .btns .btn ha-icon {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.root .btns .btn.active {\n  color: var(--accent);\n}\n/* When the strip is disabled, keep the configured navigation countdown. */\n.root:not(.withStrip) .btns .btn:has(.bdg:not(:empty)) {\n  padding: 0 1vh;\n  flex-direction: column;\n}\n.root:not(.withStrip) .btns .btn:has(.bdg:not(:empty)) ha-icon {\n  --mdc-icon-size: 3vh;\n  height: 3vh;\n}\n.root:not(.withStrip) .btns .bdg:not(:empty) {\n  display: block;\n  margin: 0;\n  font-size: 2.5vh;\n  line-height: 1;\n}\n/* Keep the five frequent targets at least 80px square on the Show 8. */\n.root .btns {\n  top: 1.7vh;\n  right: 2.2vw;\n  max-width: 36vw;\n  height: 11.3vh;\n  gap: 0.45vh;\n  padding: 0.45vh;\n  border-radius: 6vh;\n}\n.root .btns .btn {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 10.5vh;\n  height: 10vh;\n  padding: 0;\n  box-sizing: border-box;\n  touch-action: manipulation;\n}\n.root .btns .btn svg,\n.root .btns .btn ha-icon {\n  width: 5.45vh;\n  height: 5.45vh;\n  --mdc-icon-size: 5.45vh;\n  pointer-events: none;\n}\n.root .btns .esrun {\n  top: 1vh !important;\n  left: 73% !important;\n  width: 1.7vh !important;\n  height: 1.7vh !important;\n}\n\n/* Keep the selected band stationary while the compositor scrolls the text. */\n.wheels .alarmRoll {\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  scroll-snap-type: y mandatory;\n  scrollbar-width: none;\n  user-select: none;\n  mask-image: linear-gradient(transparent, #0006 23%, #0008 36%, black 43% 57%, #0008 64%, #0006 77%, transparent);\n}\n.alarmRoll::-webkit-scrollbar { display:none; }\n.alarmRoll, .alarmRoll .wi { touch-action: pan-y !important; }\n.alarmRoll::before, .alarmRoll::after {\n  content: \"\";\n  display: block;\n  height: calc(2 * var(--wrow));\n}\n.alarmRoll .wi {\n  position: static;\n  scroll-snap-align: center;\n  will-change: auto;\n}\n","weather":".weather .top {\n  height: 38vh;\n  flex: none;\n  border: 0;\n  padding: 0;\n  display: grid;\n  grid-template-columns: auto 1fr auto;\n  grid-template-rows: 8.4vh 21.5vh 8vh;\n  margin: 0;\n}\n.weather .now {\n  position: absolute;\n  right: 39.6vw;\n  top: 2vh;\n  height: 10.5vh;\n  z-index: 1;\n  white-space: nowrap;\n  flex-direction: row;\n  gap: 2vh;\n  align-items: center;\n  justify-content: flex-start;\n}\n.now time {\n  font-variant-numeric: tabular-nums;\n}\n.root.weather button.temp {\n  background: none;\n  border: 0;\n  padding: 0;\n  color: inherit;\n  font-family: inherit;\n  cursor: pointer;\n  font-size: 24.5vh;\n  transform: translateY(-3.6vh);\n  letter-spacing: -1.3vh;\n  font-weight: 400;\n  line-height: 1;\n}\n.root.weather button.temp.wide {\n  font-size: 19vh;\n}\n.root.weather.stripTop button.temp {\n  transform: none;\n  font-size: 18vh;\n}\n.weather .hero {\n  grid-row: 1/3;\n  align-self: center;\n  margin-top: 8.3vh;\n  grid-column: 1/4;\n  display: flex;\n  align-items: center;\n  gap: 4vh;\n}\n.hero strong {\n  display: block;\n  font-size: 6.2vh;\n  line-height: 1.12;\n  letter-spacing: -0.22vh;\n}\n.hero small {\n  display: block;\n  color: var(--accent);\n  font-size: 4.35vh;\n  margin-top: 1vh;\n}\n.weather .facts {\n  grid-row: 3;\n  display: flex;\n  justify-content: space-between;\n  grid-column: 1/4;\n  align-items: center;\n}\n.weather .item {\n  font-size: clamp(2.9vh, 2.52vw, 4.1vh);\n  font-weight: 550;\n  gap: 0.7vh;\n}\n.weather .item svg {\n  width: 5.4vh;\n  height: 5.4vh;\n}\n.weather .fc {\n  margin: 1vh -0.9vw 0;\n  border: var(--line);\n  border-radius: 3.7vh;\n  background:\n    linear-gradient(120deg, #ffffff09, #0001), rgba(var(--es-shade-rgb), 0.65);\n  overflow: hidden;\n}\n.weather .scroller {\n  inset: 1.6vh 0.7vw 1.4vh;\n}\n.weather .empty {\n  font-size: 4vh;\n  text-align: center;\n  margin-top: 16vh;\n}\n.weather echo-timer-overlay {\n  --focus-offset: 12vh;\n}\n\n.weather .now,\n.root.weather button.temp:disabled {\n  cursor: default;\n  opacity: 1;\n}\n.weather .now time {\n  font-size: 5.55vh;\n  font-weight: 550;\n  letter-spacing: -0.15vh;\n}\n.weather .now time em {\n  font: 550 3.7vh/1 sans-serif;\n  letter-spacing: 0;\n  margin-left: 1vh;\n}\n.weather .now span {\n  font-size: 3.55vh;\n  opacity: 0.98;\n  border-right: 1px solid #ffffff59;\n  padding-right: 2vh;\n  white-space: nowrap;\n}\n.weather .pop .panel {\n  background: var(--es-bg);\n  border: 1px solid #ffffff40;\n  border-radius: 4vh;\n  padding: 3vh 4vh;\n}\n.weather .pop h2 {\n  font-size: 4.5vh;\n  font-weight: 550;\n}\n.weather .pop .row {\n  min-height: 11vh;\n}\n.weather .pop .sel {\n  color: var(--es-acc);\n  background: rgba(var(--es-acc-rgb), 0.12);\n}\n\n/* Clip precipitation to the sky and fade before the forecast. */\n.weather .precipLayer {\n  position: absolute;\n  inset: 0 0 auto;\n  height: 52.5%;\n  overflow: hidden;\n  pointer-events: none;\n  mask-image: linear-gradient(to bottom, #000 48%, transparent 82%),\n    linear-gradient(to right, transparent 20%, #000 65%);\n  mask-composite: intersect;\n}\n/* Tilt the entire precipitation track so particles follow the wind.\n   Extra width on the left keeps the masked sky full at the maximum tilt. */\n.weather .precipSlant {\n  height: 100%;\n  width: 120%;\n  margin-left: -20%;\n  transform-origin: left top;\n  transform: skewX(var(--precip-angle, 19.44deg));\n}\n@media (prefers-reduced-motion: no-preference) {\n  .weather .moving + .precipLayer .precipSlant {\n    transition: transform 1.2s ease-in-out;\n  }\n}\n.weather .precipSlant > div {\n  height: 200%;\n}\n.weather .precipLayer svg {\n  display: block;\n  width: 100%;\n  height: 50%;\n  overflow: hidden;\n}\n\n/* Rotate instead of shearing round flakes. Center three tiles over the\n   visible sky (20–100%); a fourth slides in over one animation cycle. */\n.weather .precipSlant.snowDrift {\n  position: absolute;\n  left: 15%;\n  top: -100%;\n  margin-left: 0;\n  width: 90%;\n  height: 300%;\n  transform-origin: center;\n  transform: rotate(calc(0deg - var(--precip-angle, 19.44deg)));\n}\n.weather .snowDrift > .flakes {\n  height: calc(400% / 3);\n  --tile-shift: -25%;\n}\n.weather .snowDrift svg {\n  height: 25%;\n}\n","clock":".timepage .focusSky {\n  /* Reframe the 16:10 artwork without elongating the sun or moon. */\n  width: 119%;\n  height: 119%;\n  left: -14%;\n  opacity: 0.54;\n}\n.timepage.resting .focusSky,\n.timepage[data-tab=\"alarms\"] .focusSky {\n  opacity: 1;\n}\n.timepage[data-tab=\"stopwatch\"] .focusSky {\n  display: none;\n}\n.timepage .top {\n  width: 64vw;\n}\n.timepage .seg {\n  background: none;\n  border: 0;\n  padding: 0;\n  gap: 1vh;\n}\n.timepage .seg .sg {\n  background: #09152680;\n  padding: 0 1.8vh;\n  font-size: 3vh;\n  height: 7.8vh;\n}\n.timepage .sg .bdg {\n  top: 0.35vh;\n  right: 1vh;\n}\n.timepage .tbl {\n  left: auto;\n  right: 9vh;\n}\n.timepage .focusTimers {\n  flex-direction: column;\n  gap: 0;\n}\n.focusTimers button {\n  background: none;\n  color: inherit;\n}\n.running,\n.idleClock {\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  align-items: center;\n  gap: 4%;\n}\n.timerFace {\n  width: 43%;\n  position: relative;\n  display: grid;\n  place-items: center;\n  max-height: 100%;\n  aspect-ratio: 1;\n}\n.timerFace svg {\n  position: absolute;\n  width: 100%;\n  height: 100%;\n  color: #ffffff70;\n}\n.wallTime {\n  font-size: 10vh;\n  font-weight: 550;\n  letter-spacing: -0.6vh;\n}\n.wallTime small {\n  font-size: 3.4vh;\n  display: block;\n  text-align: center;\n  color: var(--accent);\n  letter-spacing: 0.12em;\n}\n.liveList,\n.historyList {\n  overflow: auto;\n  min-height: 0;\n  max-height: 100%;\n  flex: 1;\n  scrollbar-width: none;\n}\n.liveList,\n.liveList *,\n.historyList,\n.historyList * {\n  touch-action: pan-y !important;\n}\n.tcol {\n  padding: 1.25vh 0.8vh 1.65vh;\n}\n.rowTop,\n.rowControls,\n.fastRow,\n.quick,\n.alarmJump,\n.nextSummary,\n.shortcuts > div,\n.entryTitle,\n.units {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.rowTop {\n  font-size: 4.1vh;\n  font-weight: 600;\n  gap: 1vh;\n}\n.rowTop .nm {\n  color: var(--tone);\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.rowTop .nm:before {\n  content: \"• \";\n  font-size: 0.85em;\n}\n.rowTop .sub,\n.main.many .rowTop .sub {\n  font-size: 2.75vh;\n  margin: 0;\n  font-weight: 400;\n  opacity: 0.9;\n}\n.rowControls {\n  margin: 1.1vh 0 1.6vh;\n}\n.rowControls .ring {\n  width: auto;\n  height: auto;\n}\n.rowControls .clock,\n.main.many .rowControls .clock {\n  font-size: 8.3vh;\n  font-weight: 550;\n  letter-spacing: -0.4vh;\n}\n.rowControls .clock.long,\n.main.many .rowControls .clock.long {\n  font-size: 5.8vh;\n}\n.timepage .rowControls .ctl {\n  flex-direction: row-reverse;\n  gap: 1vh;\n}\n.timepage .rowControls .rb {\n  height: 7.5vh;\n  width: 7.5vh;\n  border-radius: 6vh;\n  background: #ffffff0d;\n}\n.rowControls .rb ha-icon {\n  width: 3.6vh;\n  height: 3.6vh;\n  --mdc-icon-size: 3.6vh;\n}\n.rowControls .ctl .minute {\n  width: 13vh;\n  font-size: 2.8vh;\n}\n.rowControls .ctl .pause,\n.rowControls .ctl .play {\n  color: var(--ink);\n  background: var(--tone);\n}\n.progress {\n  background: #ffffff21;\n  border-radius: 1vh;\n  overflow: hidden;\n}\n.progress div {\n  height: 0.85vh;\n  background: var(--tone);\n  border-radius: inherit;\n}\n.fastRow {\n  height: 11.5vh;\n  flex: none;\n  border-top: var(--line);\n  border-bottom: var(--line);\n  gap: 1vh;\n}\n.quick {\n  overflow: auto;\n  scrollbar-width: none;\n  flex: 1;\n}\n.quick,\n.quick * {\n  touch-action: pan-x !important;\n}\n.quick button {\n  flex: 1;\n  min-width: 14vh;\n  white-space: nowrap;\n  font-size: 3vh;\n  height: 7vh;\n  border-right: var(--line);\n}\n.fastRow .plus {\n  position: static;\n  width: 26vh;\n  height: 7.8vh;\n  border-radius: 6vh;\n  font-size: 3.4vh;\n  box-shadow: none;\n}\n.focusTimers .alarmJump {\n  height: 8.2vh;\n  font-size: 2.9vh;\n  gap: 2vh;\n}\n.alarmJump b,\n.shortcuts strong,\n.historyList h2,\n.ends {\n  color: var(--accent);\n}\n.nextSummary {\n  gap: 1.5vh;\n}\n.idleClock {\n  flex-direction: column;\n  justify-content: center;\n  align-items: start;\n  font-size: 4vh;\n  margin-left: 2vh;\n}\n.idleClock .wallTime {\n  font-size: 18.5vh;\n  letter-spacing: -1vh;\n  line-height: 1;\n}\n.idleClock small {\n  display: inline;\n  font-size: 6vh;\n  letter-spacing: 0;\n  margin-left: 1.5vh;\n}\n.shortcuts {\n  padding: 1vh 2vh 3vh;\n}\n.shortcuts strong,\n.historyList h2 {\n  font-size: 2.7vh;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n}\n.shortcuts > div,\n.historyList > div {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  margin-top: 2vh;\n  gap: 2vh;\n}\n.shortcuts button,\n.historyList button {\n  min-width: 0;\n  position: relative;\n  text-align: left;\n  font-size: 3.7vh;\n  border-right: var(--line);\n  padding-right: 11vh;\n}\n.shortcuts span,\n.historyList span {\n  display: block;\n  text-overflow: ellipsis;\n  overflow: hidden;\n  white-space: nowrap;\n}\n.shortcuts b,\n.historyList b {\n  display: block;\n  font-size: 6vh;\n  letter-spacing: -0.25vh;\n}\n.shortcuts i,\n.historyList i {\n  position: absolute;\n  right: 4vh;\n  top: 3vh;\n  background: #ffffff12;\n  color: var(--accent);\n  border-radius: 50%;\n  font-style: normal;\n  padding: 1.3vh;\n  font-size: 3vh;\n}\n.historyList {\n  background: var(--glass);\n  border-radius: 4vh;\n  padding: 3vh;\n  font-size: 3.6vh;\n}\n.timepage .focusTimers .tile.add {\n  display: grid;\n  grid-template-columns: 54% 42%;\n  background: none;\n  box-shadow: none;\n  border: 0;\n  padding: 1vh;\n  align-items: stretch;\n}\n.entry,\n.pad {\n  min-width: 0;\n  min-height: 0;\n}\n.entry {\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: 1vh;\n}\n.entryTitle {\n  font-size: 4.3vh;\n  font-weight: bold;\n}\n.entryTitle button {\n  width: 7vh;\n  height: 7vh;\n  border-radius: 50%;\n  background: #ffffff1a;\n}\n.digits {\n  text-align: center;\n  font-size: 11vh;\n  font-weight: 600;\n  letter-spacing: -0.4vh;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.units,\n.ends {\n  justify-content: space-around;\n  text-align: center;\n  font-size: 3vh;\n}\n.names button,\n.entry .tname,\n.pad button {\n  background: #ffffff12;\n  border-radius: 2vh;\n  font-size: 3vh;\n  color: white;\n  height: 7.2vh;\n}\n.entry .tname {\n  box-sizing: border-box;\n  width: 100%;\n  margin: 0;\n  border: var(--line);\n}\n.entry .chip.sel {\n  background: rgba(var(--es-acc-rgb), 0.19);\n  color: var(--accent);\n  border-color: var(--accent);\n}\n.names,\n.pad {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 1.3vh;\n}\n.names button {\n  overflow: hidden;\n  display: block;\n  text-overflow: ellipsis;\n}\n.pad {\n  background: var(--glass);\n  padding: 3vh;\n  border: var(--line);\n  border-radius: 4vh;\n  grid-template-rows: repeat(5, 1fr);\n}\n.pad button {\n  font-size: 5.5vh;\n  height: auto;\n  font-weight: 550;\n}\n.pad button:nth-child(10),\n.pad button:nth-child(12) {\n  font-size: 3.4vh;\n  color: var(--accent);\n}\n.pad .go {\n  grid-column: 1/4;\n  width: auto;\n  font-size: 4vh;\n  margin: 0;\n}\n.pad .go:disabled {\n  opacity: 0.45;\n}\n.timepage .p-sw {\n  display: none;\n  position: relative;\n}\n.timepage[data-tab=\"stopwatch\"] .p-sw {\n  display: grid;\n  grid-template-columns: 51% 46%;\n  grid-template-rows: 39% 61%;\n  gap: 0 3%;\n}\n.timepage .swl {\n  align-items: start;\n  gap: 3vh;\n}\n.timepage .swd {\n  font-size: 13.6vh;\n  font-weight: 550;\n  letter-spacing: -0.6vh;\n}\n.timepage .swd.long {\n  font-size: 10.7vh;\n}\n.timepage .swb {\n  flex-direction: row-reverse;\n  width: 100%;\n  justify-content: end;\n  gap: 2vh;\n}\n.swb .circ {\n  height: 9vh;\n  width: 28vh;\n  border-radius: 6vh;\n  font-size: 3.9vh;\n}\n.swb .circ.green {\n  background: var(--accent);\n  color: var(--ink);\n}\n.timepage .swr {\n  grid-row: 2;\n  background: none;\n  border: none;\n  border-top: var(--line);\n  border-radius: 0;\n}\n.dialWatch {\n  grid-area: 1/2/3/3;\n  align-self: center;\n  width: 100%;\n  color: #132c43;\n  fill: currentColor;\n  text-anchor: middle;\n  font: bold 12px Arial;\n  filter: drop-shadow(0 1vh 2vh #0006);\n}\n.timepage .anext {\n  height: 21vh;\n  gap: 6vh;\n  color: white;\n  font-size: 5.4vh;\n}\n.anext strong {\n  font-size: 15vh;\n  letter-spacing: -0.8vh;\n}\n.anext strong span {\n  display: inline;\n  font-size: 5vh;\n  letter-spacing: 0;\n}\n.anext small,\n.anext div span {\n  display: block;\n  font-size: 3.3vh;\n}\n.anext small {\n  text-transform: uppercase;\n  letter-spacing: 0.12em;\n  color: var(--accent);\n}\n.timepage .alist {\n  grid-template-columns: 1fr;\n  gap: 0;\n  background: rgba(var(--es-shade-rgb), 0.8);\n  border-radius: 2.5vh;\n}\n.timepage .aw,\n.timepage .aw .arow {\n  border-radius: 0;\n  border: 0;\n  border-bottom: var(--line);\n}\n.timepage .aw .arow {\n  background: var(--es-base);\n  padding: 2.1vh 2.6vh;\n}\n.arow .ab {\n  display: flex;\n  align-items: center;\n  gap: 3vh;\n}\n.timepage .alist .arow .tm {\n  font-size: 6.5vh;\n  min-width: 29vh;\n  font-weight: 500;\n}\n.timepage .alist .arow .lb {\n  font-size: 3.7vh;\n}\n.timepage .arow .sw.on {\n  background: var(--accent);\n}\n.timepage .avol {\n  order: 4;\n  margin: 2vh 0;\n}\n.timepage .afoot {\n  order: 5;\n}\n.anext strong {\n  white-space: nowrap;\n  font-weight: 550;\n  letter-spacing: -0.6vh;\n}\n.anext strong span {\n  display: inline !important;\n}\n.timepage .alarmJump {\n  justify-content: space-between;\n}\n.timepage .main:has(.add) + .others {\n  display: none;\n}\n.timepage .main:has(.add) .entry {\n  overflow: auto;\n}\n.timepage .main:has(.add) .entry > * {\n  flex-shrink: 0;\n}\n.anext strong small {\n  display: inline;\n  font-size: 5vh;\n  letter-spacing: 0;\n  margin-left: 1vh;\n}\n.timepage[data-tab=\"timers\"]:not(.resting) .focusSky {\n  opacity: 0.33;\n}\n.timepage .entry .tname {\n  font: inherit;\n  font-size: 3.1vh;\n}\n.timepage .liveList .ring {\n  display: flex;\n  align-items: center;\n}\n.timepage .main:has(.add) {\n  min-height: 0;\n}\n.timepage .rowControls .rb ha-icon {\n  align-items: center;\n  justify-content: center;\n  display: flex;\n}\n.timepage .top {\n  width: 57vw;\n}\n.timepage .seg .sg {\n  padding: 0 1.55vh;\n}\n.timepage .alarmTools {\n  display: flex;\n  order: 4;\n  gap: 5vh;\n  align-items: center;\n  margin: 2vh 0;\n}\n.timepage .alarmTools .avol {\n  order: 0;\n  flex: 1;\n  margin: 0;\n}\n.timepage .add-alarm {\n  margin-left: auto;\n  height: 9vh;\n  background: var(--accent);\n  color: var(--ink);\n  font-weight: 600;\n  font-size: 3.6vh;\n  border-radius: 5vh;\n  padding: 0 5.5vh;\n}\n.timepage .avol .vtrack {\n  background: none;\n  border: none;\n  overflow: visible;\n  margin: 0 11vh 0 2vh;\n  height: 7vh;\n}\n.timepage .avol .vtrack:before,\n.timepage .avol .vfill {\n  content: \"\";\n  position: absolute;\n  inset: calc(50% - 0.5vh) 0 auto;\n  height: 1vh;\n  border-radius: 1vh;\n  background: #ffffff33;\n}\n.timepage .avol .vfill {\n  background: var(--accent);\n}\n.timepage .avol .vv {\n  right: -10vh;\n  font-size: 3vh;\n}\n.timepage .avol .vl {\n  font-size: 3.35vh;\n  color: white;\n}\n.timepage .alist {\n  background: none;\n  border-radius: 0;\n}\n.timepage .alist .aw .arow {\n  background: var(--es-base);\n  padding: 2.6vh 1vh;\n}\n.timepage .alist .arow .lb {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.weekdays {\n  display: flex;\n  gap: 0.7vh;\n  margin-right: 4vh;\n  font-size: 2.8vh;\n}\n.weekdays span {\n  width: 5.7vh;\n  height: 5.7vh;\n  display: grid;\n  place-items: center;\n  border-radius: 50%;\n  background: #ffffff0a;\n  color: #ffffff87;\n}\n.weekdays .chosen {\n  color: var(--accent);\n  background: rgba(var(--es-acc-rgb), 0.15);\n}\n.timepage .arow.off .weekdays {\n  opacity: 0.55;\n}\n.timepage .arow .sw.on:after {\n  background: var(--ink);\n}\n.timepage[data-tab=\"stopwatch\"] .p-sw {\n  grid-template-rows: 45% 55%;\n}\n.timepage .swl {\n  gap: 2vh;\n  justify-content: center;\n}\n.timepage .swd {\n  font-size: 16vh;\n  font-weight: 550;\n}\n.timepage .swd span,\n.swStatus,\n.timepage .lap.best {\n  color: #82e6d7;\n}\n.swStatus {\n  font-size: 3.4vh;\n  white-space: pre;\n}\n.timepage .swb .circ {\n  border: 0;\n  box-shadow: none;\n  background: #ffffff15;\n  color: white;\n}\n.timepage .swb [data-sw=\"right\"] {\n  color: #102739;\n  background: #82e6d7;\n}\n.timepage .swb .circ:after {\n  display: none;\n}\n.timepage .swr .lh,\n.timepage .lap {\n  display: grid;\n  grid-template-columns: 23% 30% 19% 28%;\n  text-transform: none;\n  letter-spacing: 0;\n  font-size: 3vh;\n  padding-left: 0;\n  padding-right: 0;\n}\n.timepage .swr .lh {\n  opacity: 0.8;\n}\n.timepage .swr .laps {\n  padding: 0;\n}\n.timepage .swr .lh span:last-child,\n.timepage .lap span:last-child {\n  text-align: right;\n}\n.timepage .lap.worst {\n  color: #ffa27d;\n}\n.timepage .dialWatch {\n  width: 97%;\n  justify-self: end;\n}\n.timepage .main:has(.add) .digits {\n  font-size: 13vh;\n  line-height: 1.07;\n}\n.timepage .alarmTools .edit-alarms {\n  position: static;\n  height: 8vh;\n  color: var(--accent);\n  border-radius: 5vh;\n}\n.timepage .timerFace svg {\n  color: #fffc;\n  overflow: visible;\n}\n.timepage .alarmTools {\n  gap: 2.5vh;\n}\n.timepage .swb {\n  justify-content: flex-end;\n}\n.timepage .anext {\n  padding-top: 1.5vh;\n}\n/* Between timers the horizon stays open, with one-tap durations below. */\n.timepage.resting .idleClock {\n  margin: 0 1.5vh;\n  gap: 1.2vh;\n  align-items: flex-start;\n  justify-content: center;\n}\n.todayDate {\n  font-size: 3.9vh;\n  font-weight: 480;\n  color: #fffef5;\n  letter-spacing: -0.05vh;\n}\n.timepage.resting .wallTime {\n  font-size: clamp(13vh, 13.5vw, 22vh);\n  font-weight: 500;\n  letter-spacing: -1.3vh;\n  line-height: 1;\n}\n.timepage.resting:has(.others:not(:empty)) .wallTime {\n  font-size: 15vh;\n}\n.idleClock .alarmJump {\n  height: 6.6vh;\n  border: none;\n  justify-content: start;\n  font-size: 3.1vh;\n  padding: 0;\n  gap: 1.2vh;\n}\n.idleClock .alarmJump .nextSummary:not(:empty) + b {\n  font-size: 0;\n}\n.idleClock .alarmJump .nextSummary:not(:empty) + b:after {\n  content: \"›\";\n  font-size: 4vh;\n}\n.startLine {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin: 1vh 1.5vh 2vh;\n}\n.startLine h2 {\n  font-size: 4.6vh;\n  font-weight: 550;\n  margin: 0;\n  letter-spacing: -0.11vh;\n}\n.startLine .corner.plus,\n.timepage .createAlarm {\n  position: static;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 1.5vh;\n  background: var(--accent);\n  color: var(--ink);\n  border: 0;\n  border-radius: 6vh;\n  width: 34vh;\n  height: 9.8vh;\n  font-size: 3.9vh;\n  font-weight: 600;\n}\n.timepage .p-alarms:has(.quiet) :is(.anext, .add-alarm, .afoot) {\n  display: none;\n}\n.timepage .alist.quiet {\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  justify-content: center;\n  padding: 0 1vw;\n  gap: 5vh;\n  overflow: auto;\n}\n.quietMorning {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 2.6vh;\n}\n.quietMorning h2 {\n  margin: 0;\n  font-size: 9.1vh;\n  line-height: 1.12;\n  font-weight: 550;\n  letter-spacing: -0.33vh;\n}\n.alarmNow {\n  font-size: 4.8vh;\n  color: var(--accent);\n  font-weight: 550;\n}\n.alarmNow small,\n.alarmPresets small {\n  margin-left: 1vh;\n  font-size: 0.6em;\n}\n.alarmPresets {\n  display: flex;\n  gap: 2.4vh;\n  padding-top: 3vh;\n  border-top: var(--line);\n}\n.alarmPresets button {\n  display: grid;\n  grid-template-columns: 1fr auto;\n  align-items: center;\n  text-align: left;\n  gap: 1.3vh;\n  flex: 1;\n  color: white;\n  background: linear-gradient(140deg, #ffffff13, #ffffff05);\n  border-radius: 3vh;\n  padding: 2.6vh 3.2vh;\n}\n.alarmPresets span {\n  font-size: 3.2vh;\n  color: var(--accent);\n}\n.alarmPresets b {\n  font-size: 6vh;\n  line-height: 1;\n  letter-spacing: -0.1vh;\n}\n.alarmPresets svg {\n  grid-column: 2;\n  grid-row: 1/3;\n  opacity: 0.7;\n}\n.timepage .p-alarms:has(.quiet) .alarmTools {\n  margin: 0 1vw 1vh;\n}\n\n/* Timer adjustment */\n.timepage .rowControls .rb.adjust {\n  width: 13vh;\n  font-size: 2.8vh;\n  font-weight: 550;\n  border: 1px solid #ffffff26;\n  background: #09152699;\n  color: var(--tone);\n}\n.timepage dialog.adj {\n  margin: auto;\n  padding: 0;\n  width: 83vh;\n  max-width: 94vw;\n  border-radius: 4vh;\n  border: 1px solid #ffffff40;\n  background: var(--es-bg, #101d2e);\n  color: inherit;\n  box-shadow: 0 3vh 10vh #0009;\n}\n.adj::backdrop {\n  background: #020713b8;\n}\n.adjustBody {\n  padding: 4vh;\n  background: radial-gradient(ellipse at 50% -50%, color-mix(in srgb, var(--tone) 23%, transparent), transparent 69%);\n  text-align: center;\n}\n#adjustTitle {\n  font-size: 4.5vh;\n  font-weight: 550;\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  color: var(--tone);\n}\n.adj .big {\n  font-size: 13vh;\n  font-weight: 550;\n  font-variant-numeric: tabular-nums;\n  line-height: 1.18;\n  letter-spacing: -0.55vh;\n}\n.adjustInfo {\n  font-size: 3.3vh;\n  margin: 0.7vh 0 3.8vh;\n}\n.adjustInfo .delta {\n  color: var(--tone);\n}\n.adjustInfo .finish {\n  margin-left: 2vh;\n  padding-left: 2vh;\n  border-left: 1px solid #ffffff50;\n}\n.adjustSteps,\n.adjustActions {\n  display: flex;\n  gap: 1.4vh;\n}\n.adj .adjustBody button {\n  flex: 1;\n  background: #ffffff13;\n  border-radius: 6vh;\n  font-size: 3.2vh;\n  font-weight: 550;\n  height: 8.8vh;\n}\n.adj .adjustActions button {\n  height: 9.5vh;\n  font-size: 3.6vh;\n}\n.adj button[data-act=\"adj-apply\"] {\n  background: var(--tone);\n  color: var(--ink);\n}\n.adj .adjustBody button:disabled {\n  opacity: 0.36;\n}\n.adj .atrack {\n  appearance: none;\n  margin: 1.5vh 0 2vh;\n  width: 100%;\n  height: 9vh;\n  background: linear-gradient(#ffffff90, #ffffff90) center / 2px 2.5vh no-repeat;\n  touch-action: none;\n}\n.atrack::-webkit-slider-runnable-track {\n  height: 1vh;\n  border-radius: 1vh;\n  background: linear-gradient(to right, #ffffff30 var(--start), var(--tone) var(--start) var(--end), #ffffff30 var(--end));\n}\n.atrack::-webkit-slider-thumb {\n  appearance: none;\n  width: 5vh;\n  height: 5vh;\n  margin-top: -2vh;\n  border-radius: 50%;\n  background: var(--tone);\n  box-shadow: 0 0.4vh 1vh #0005;\n}\n\n/* One-tap timer controls */\n.timepage.resting .wallTime {font-size:16.4vh;line-height:1;letter-spacing:-.8vh}\n.timepage.resting .todayDate {font-size:3.45vh}\n.timepage.resting .idleClock {gap:.35vh}\n.timepage.resting .startLine {margin:0 1.5vh 1.7vh;gap:2.4vh}\n.startLine h2 {margin-right:auto}\n.focusTimers .editQuick {width:auto;height:8vh;padding:0 2.5vh;color:var(--accent);font-weight:550;font-size:3vh;border:1px solid #ffffff30;border-radius:6vh;background:#10142155}\n.namedGrid,.timeGrid{display:grid;gap:1.25vh;margin:0 1.5vh;grid-template-columns:repeat(3,minmax(0,1fr))}\n.timeGrid{grid-template-columns:repeat(8,minmax(0,1fr));margin-top:1.9vh}\n.focusTimers .namedGrid button,.focusTimers .timeGrid button{display:flex;align-items:center;justify-content:space-between;border-radius:2.35vh;height:10.2vh;padding:0 2.4vh;background:linear-gradient(120deg,rgba(var(--es-acc-rgb),.19),#ffffff0d);box-shadow:inset 0 0 0 1px #ffffff16;font-size:3.9vh;font-weight:550;gap:.7vh}\n.namedGrid span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.namedGrid b{font-variant-numeric:tabular-nums;color:var(--accent,var(--es-acc));font-weight:550;letter-spacing:-.1vh}\n.focusTimers .timeGrid button{padding:0;height:10.4vh;justify-content:center;background:#ffffff10;font-size:2.85vh;font-weight:450;align-items:baseline;line-height:10.4vh}\n.timeGrid b{font-size:4.45vh;font-weight:600}\n.timepage .focusTimers .tile.add{display:grid;grid-template-columns:52% 44%;width:100%;height:100%;gap:4%;padding:0 1vh;box-sizing:border-box}\n.timepage .entry{padding:0;gap:1.6vh;justify-content:flex-start}\n.timepage .entryTitle{height:8vh;line-height:1;display:flex;flex:none}\n.timepage .add .namedGrid,.timepage .add .timeGrid{margin:0;gap:1.4vh;grid-template-columns:repeat(2,minmax(0,1fr))}\n.timepage .add .namedGrid button{height:10.8vh;font-size:3.4vh;padding:0 1.7vh}\n.timepage .add .timeGrid{grid-template-columns:repeat(4,minmax(0,1fr));margin-top:1.2vh}\n.timepage .add .timeGrid button{font-size:2.7vh;height:11.6vh;line-height:11.6vh}\n.timepage .add .timeGrid b{font-size:4.3vh}\n.hint{font-size:2.7vh;opacity:.75;margin-top:1vh}\n.customTimer{display:flex;flex-direction:column;gap:.75vh;min-height:0;min-width:0;padding-left:4vh;border-left:1px solid #ffffff26}\n.customTimer .entryTitle button{color:white;background:#ffffff19;border-radius:50%}\n.timepage .main:has(.add) .customTimer .digits{font-size:9vh;line-height:1;letter-spacing:-.2vh}\n.customTimer .units{padding:0 3vh;display:grid;grid-template-columns:repeat(3,1fr);font-size:2.55vh;opacity:.78}\n.customTimer .ends{color:var(--accent);font-size:2.6vh;display:block;text-align:center}\n.customTimer .tname{max-width:100%;width:100%;height:6.9vh;flex:none;border-radius:1.8vh}\n.customTimer .pad{flex:1;padding:0;margin-top:.5vh;background:none;border:0;gap:1.05vh;grid-template-rows:repeat(5,minmax(0,1fr))}\n.customTimer .pad button{background:#ffffff13;font-size:4.2vh;padding:0;min-height:0}\n.customTimer .pad .go{background:var(--accent);color:var(--ink);font-size:3.8vh}\n.customTimer .pad button:nth-child(10){font-size:3vh}\n.timepage .focusTimers .timeGrid button,.timepage .add .timeGrid button{line-height:1;align-items:center;}\n.timepage .add .timeGrid button{height:11.6vh}\n.timepage .timeGrid button b{line-height:1}\n.timepage .timeGrid button span{padding-top:.8vh}\n.timepage .add .pad .go{width:100%;max-width:none}\n.timepage .avol.low .vl,.timepage .avol.low .vv{color:#ffae87}\n.timepage .avol .vv{font-weight:600}\n.timepage .focusTimers .volQuick{display:flex;align-items:center;justify-content:center;gap:1vh;white-space:nowrap}\n.volQuick svg{height:3.6vh;width:3.6vh}\n.timepage .fastRow{display:grid;grid-template-columns:17vh minmax(0,1fr) 21vh;gap:1.4vh;align-items:center}\n.timepage .fastRow .quick{min-width:0;display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:0;overflow:visible}\n.timepage .fastRow .quick button{font-size:2.95vh;min-width:0;width:100%;height:8vh;padding:0}\n.timepage .fastRow .quick button:last-child{border:0}\n.timepage .fastRow .plus,.timepage .fastRow .volQuick{width:100%;min-width:0;box-sizing:border-box;padding:0;position:static}\n.timepage .fastRow .volQuick{gap:.5vh}\n.timepage .timeFoot{display:flex;align-items:center;gap:4vh;padding:1.15vh 0 0}\n.timepage .timeFoot .alarmJump{flex:1;justify-content:space-between;min-width:0}\n.timepage .seeHistory{display:inline-flex;gap:1vh;align-items:center;background:none;border-color:transparent;color:#f5f5ff;padding:0 1.25vh;font-size:3vh}\n.seeHistory ha-icon{--mdc-icon-size:3.6vh;color:var(--accent)}\n.timepage .entryTitle .seeHistory{margin-left:auto;margin-right:1.4vh}\n.timepage .avol .grip{position:absolute;top:50%;height:3.4vh;width:3.4vh;border-radius:50%;background:white;transform:translate(-50%,-50%);pointer-events:none;box-shadow:0 .25vh 1vh #0005}\n.timepage .recall{background:linear-gradient(125deg,#243040,#101929 76%);border:1px solid #ffffff45;border-radius:4vh;color:white;width:84vw;max-height:78vh;padding:3.5vh 4vh;box-shadow:0 4vh 15vh #0009;overflow:hidden}\n.recall::backdrop{background:#0208179e;backdrop-filter:blur(6px)}\n.recallTitle{display:flex;justify-content:space-between;align-items:center;font-size:4.5vh;font-weight:600}\n.recallTitle button{height:7vh;width:7vh;border-radius:50%;background:#ffffff18;display:grid;place-items:center}\n.recall .historyList{background:none;padding:0;max-height:67vh;overflow:auto;border-radius:0}\n.recall .historyList h2{color:var(--accent);font-weight:600;margin:2.2vh 0 1vh}\n.recall .historyList button{padding:1.7vh 2vh;border:0;border-radius:2.2vh;display:grid;grid-template-columns:1fr auto;align-items:center;background:#ffffff0c;min-height:10vh;font-size:3.4vh}\n.recall .historyList b{font-size:3.5vh;color:var(--accent);letter-spacing:0}\n.recall .historyList span{font-weight:550}\n.recall .historyList i{display:none}\n.recall .historyList>div{gap:1.3vh;margin:1.5vh 0 3vh}\n\n.timepage .recall.timerVolume {width:68vh;padding:3vh 4vh;background:linear-gradient(125deg,#243040,#101929 76%);border:1px solid #ffffff45;border-radius:4vh;color:white;box-shadow:0 4vh 15vh #0009;text-align:center;font-size:3vh}\n.timepage .recall.timerVolume::backdrop{background:#020817ab}\n.timepage .recall.timerVolume h2{font-size:4vh;margin:0 0 2vh}\n.timepage .recall.timerVolume strong{display:block;font-size:5.5vh;font-variant-numeric:tabular-nums;margin-top:1vh}\n.timepage .recall.timerVolume button{background:#ffffff16;color:white;font:inherit;min-height:8vh;border:0;border-radius:2vh}\n.timepage .recall.timerVolume button.save{background:var(--es-acc);color:#101929;font-weight:600}\n.timepage .recall.timerVolume button:disabled{opacity:.45}\n.timepage .recall.timerVolume input{width:92%;height:8vh;accent-color:var(--accent);margin:2vh 0 4vh;touch-action:none}\n.timepage .recall.timerVolume div{display:grid;grid-template-columns:1fr 1fr;gap:2vh}\n\n/* Keep dialog focus restoration from scrolling the landscape and navigation. */\n.root.timepage { overflow: clip; }\n","climate":".climate:not([data-tab=\"now\"]) .focusSky {\n  display: none;\n}\n.climate .top {\n  width: 64vw;\n  gap: 1.3vh;\n}\n.climate .house {\n  position: static;\n  max-width: 19vh;\n  background: var(--glass);\n}\n.climate .seg .sg {\n  padding: 0 1.45vh;\n  font-size: 2.75vh;\n}\n.climate.dirty .house,\n.climate.dirty .sg ha-icon {\n  display: none;\n}\n.climate.dirty .tright {\n  right: auto;\n  position: static;\n}\n.climate .p-now {\n  flex-direction: column;\n  gap: 0;\n}\n.climate .dialw,\n.climate .dial,\n.climate .mid,\n.climate .side {\n  display: contents;\n}\n.climate .dial .glow {\n  display: none;\n}\n.climate .big {\n  position: absolute;\n  left: 1vw;\n  top: 2vh;\n  font-size: 20vh;\n  font-weight: 500;\n  letter-spacing: -1.2vh;\n}\n.climate .big sup {\n  font-size: 9vh;\n  top: 0;\n}\n.climate .act,\n.climate .roomlbl,\n.climate .status {\n  position: absolute;\n  left: 22vw;\n  top: 3vh;\n  font-size: 4.5vh;\n  letter-spacing: 0;\n  text-transform: capitalize;\n  font-weight: 600;\n  opacity: 1;\n}\n.climate .roomlbl {\n  top: 9vh;\n  font-size: 3.3vh;\n  font-weight: 400;\n}\n.climate .status {\n  top: 14.5vh;\n  max-width: 44vw;\n  font-weight: 400;\n  padding: 0;\n  background: none;\n  border: 0;\n  text-transform: none;\n}\n.climate .status .si {\n  display: none;\n}\n.climate .status .t1 {\n  font-size: 3vh;\n}\n.climate .status .t2 {\n  font-size: 2.5vh;\n}\n.climate .rooms {\n  position: absolute;\n  top: 2vh;\n  right: 0;\n  width: 26vw;\n  max-height: 22vh;\n  overflow: auto;\n  display: block;\n  border-radius: 3vh;\n  background: var(--glass);\n}\n.climate .rooms .room {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1vh;\n  background: none;\n  padding: 0.9vh 2.4vh;\n  border-radius: 0;\n  border: none;\n  border-bottom: var(--line);\n}\n.climate .rooms .rn {\n  font-size: 2.8vh;\n}\n.climate .rooms .rv {\n  font-size: 3.8vh;\n  margin: 0;\n}\n.climate .rooms .dead .rv {\n  font-size: 2.1vh;\n}\n.climate .sps,\n.climate .offmsg {\n  position: absolute;\n  top: 26vh;\n  margin: 0;\n  left: 0;\n  width: 100%;\n  justify-content: center;\n  gap: 5vh;\n  font-size: 3vh;\n  text-align: center;\n}\n.climate .sp {\n  font-size: 5vh;\n  height: 8vh;\n  gap: 2vh;\n  font-weight: 600;\n  padding: 0 4vh;\n  border-radius: 5vh;\n}\n.climate .sp small {\n  font-size: 2.8vh;\n}\n.climate .pm {\n  width: 8vh;\n  height: 8vh;\n  top: 26vh;\n  bottom: auto;\n}\n.climate .pm.minus {\n  left: 18%;\n}\n.climate .pm.plus {\n  right: 18%;\n}\n.climate .dial > svg {\n  top: 35vh;\n  left: 2%;\n  width: 96%;\n  height: 14vh;\n  touch-action: none !important;\n}\n.climate .p-now:before {\n  content: \"\";\n  position: absolute;\n  top: 24.8vh;\n  height: 25.3vh;\n  left: 0;\n  right: 0;\n  border-radius: 3vh;\n  background: rgba(var(--es-shade-rgb), 0.84);\n  border: var(--line);\n  pointer-events: none;\n}\n.climate .p-now .side {\n  display: grid;\n  position: absolute;\n  top: 51.5vh;\n  bottom: 0;\n  width: 100%;\n  grid-template-columns: 1fr 1fr;\n  gap: 1vh 2vh;\n  overflow: auto;\n  align-content: start;\n}\n.climate .side .row {\n  min-width: 0;\n}\n.climate .side .row .lbl {\n  min-width: 11vh;\n  width: 11vh;\n  font-size: 2.1vh;\n}\n.climate .side .row .chip {\n  height: 6.4vh;\n  padding: 0 0.4vh;\n  font-size: 2.4vh;\n}\n.climate .side .row .chip ha-icon {\n  display: none;\n}\n.climate .today {\n  grid-column: 1/-1;\n  padding: 0.6vh 1.3vh;\n}\n.climate .today .lbl {\n  display: none;\n}\n.climate .tbar {\n  height: 4.1vh;\n}\n.climate .side,\n.climate .rooms,\n.climate .rooms * {\n  touch-action: pan-y !important;\n}\n.climate .p-sched .sbar,\n.climate .pcard,\n.climate .panel {\n  border-radius: 2.1vh;\n}\n\n.climate .pm,\n.climate .pm ha-icon {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.climate .status {\n  max-height: 9vh;\n}\n.climate .roomlbl {\n  max-width: 42vw;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.climate .p-now .side * {\n  touch-action: pan-y !important;\n}\n.climate .dial > svg * {\n  touch-action: none !important;\n}\n.climate .rooms:empty {\n  display: none;\n}\n.climate .readouts .rooms {\n  background: rgba(4, 14, 28, 0.8);\n}\n.climate[data-tab=\"now\"] .top {\n  position: static;\n}\n.climate[data-tab=\"now\"] .seg {\n  position: absolute;\n  bottom: 2.5vh;\n  left: 3vw;\n  right: 3vw;\n  z-index: 2;\n  background: none;\n  border: 0;\n  border-radius: 0;\n  border-top: var(--line);\n  justify-content: space-between;\n  padding: 1.6vh 0 0;\n}\n.climate[data-tab=\"now\"] .sg[data-tab=\"now\"] {\n  display: none;\n}\n.climate[data-tab=\"now\"] .seg .sg {\n  flex: 1;\n  font-size: 3.45vh;\n  gap: 1vh;\n}\n.climate[data-tab=\"now\"] .seg .sg:first-of-type + .sg {\n  background: #ffffff10;\n  color: var(--accent);\n}\n.climate .p-now .big {\n  top: 4vh;\n  font-size: 24vh;\n  left: 0;\n}\n.climate .p-now .act,\n.climate .p-now .roomlbl,\n.climate .p-now .status {\n  left: 26vw;\n}\n.climate .p-now .act {\n  top: 5vh;\n  font-size: 5vh;\n}\n.climate .p-now .roomlbl {\n  top: 12vh;\n  font-size: 3.45vh;\n}\n.climate .p-now .status {\n  top: 18vh;\n  max-width: 40vw;\n}\n.climate .rooms {\n  top: 4vh;\n  max-height: 25vh;\n}\n.climate .rooms .room {\n  padding: 1.3vh 2.6vh;\n}\n.climate .rooms .rn {\n  font-size: 3.35vh;\n}\n.climate .rooms .rv {\n  font-size: 4.3vh;\n}\n.climate .p-now:before {\n  top: 31vh;\n  height: 33vh;\n}\n.climate .sps {\n  top: 33vh;\n  justify-content: space-between;\n  pointer-events: none;\n}\n.climate .target {\n  width: 25%;\n  text-align: center;\n  pointer-events: auto;\n}\n.climate .target.heat {\n  color: #ffa472;\n}\n.climate .target.cool {\n  color: #90d5ff;\n  margin-left: auto;\n}\n.climate .target small {\n  font-size: 3.4vh;\n  font-weight: 550;\n}\n.climate .steps {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 2vh;\n}\n.climate .target .sp {\n  color: inherit;\n  background: none;\n  border: 0;\n  padding: 0;\n  font-size: 7vh;\n  line-height: 1.1;\n  height: 10vh;\n}\n.climate .steps .pm {\n  position: static;\n  width: 8vh;\n  height: 8vh;\n  font-size: 5vh;\n  line-height: 1;\n  color: inherit;\n}\n.climate .dial > svg {\n  top: 48vh;\n  height: 15vh;\n}\n.climate .offmsg {\n  top: 28vh;\n  display: none;\n}\n.climate .p-now .side {\n  inset: 0;\n  overflow: visible;\n  display: block;\n  pointer-events: none;\n}\n.horizonTools {\n  display: flex;\n  justify-content: center;\n  gap: 1vh;\n  position: absolute;\n  left: 25%;\n  right: 25%;\n  top: 36.7vh;\n}\n.climate .side button {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.65vh;\n  background: #ffffff14;\n  color: white;\n  border-radius: 6vh;\n  padding: 0 1.65vh;\n  min-height: 8vh;\n  font-size: 2.95vh;\n  white-space: nowrap;\n  pointer-events: auto;\n}\n.horizonTools svg {\n  width: 3.25vh;\n  height: 3.25vh;\n}\n.climate .side .row[hidden] {\n  display: none;\n}\n.climate .side .row:not([hidden]) {\n  position: absolute;\n  bottom: 54vh;\n  left: 8%;\n  right: 8%;\n  background: var(--es-base);\n  border: 1px solid #ffffff45;\n  box-shadow: 0 2vh 8vh #0009;\n  z-index: 5;\n  display: flex;\n  gap: 2vh;\n  border-radius: 3vh;\n  align-items: center;\n  padding: 3vh;\n  pointer-events: auto;\n}\n.climate .side .row .lbl {\n  width: auto;\n  font-size: 3vh;\n  color: var(--accent);\n}\n.climate .side .row .chip {\n  font-size: 3.1vh;\n  height: 9vh;\n  padding: 0 1.4vh;\n}\n.climate .side .row button {\n  width: 8vh;\n  font-size: 4.5vh;\n}\n.climate .side .today {\n  position: absolute;\n  top: 65.6vh;\n  left: 1%;\n  width: 98%;\n  padding: 0;\n  background: none;\n  border: none;\n  pointer-events: auto;\n}\n.climate .side .tbar {\n  height: 3.6vh;\n}\n.climate .sedit {\n  width: 12vh;\n  flex-basis: 12vh;\n  color: var(--accent);\n  font-size: 2.8vh;\n  gap: 0.65vh;\n}\n.climate:not([data-tab=\"now\"]) .top {\n  width: 58vw;\n}\n.climate:not([data-tab=\"now\"]) .seg .sg {\n  padding: 0 1vh;\n}\n.climate.withStrip:not(.stripTop)[data-tab=\"now\"] .seg {\n  bottom: 10.5vh;\n}\n.climate.withStrip .side .today {\n  display: none;\n}\n.climate .side .row:not([hidden]) {\n  top: 8vh;\n  bottom: auto;\n}\n.climate .side .row .chips {\n  display: flex;\n  gap: 1vh;\n  flex-wrap: wrap;\n}\n.climate .side .row .chip {\n  min-width: 13vh;\n}\n.climate .side .horizonTools button {\n  font-size: 2.8vh;\n}\n.climate .side .horizonTools button[data-v=\"fan\"] svg {\n  display: none;\n}\n.climate .srow .sedit {\n  opacity: 1;\n}\n/* Horizon detail pages */\n.climate[data-tab=\"now\"] :is(.sectionBack, .sectionTitle),\n.climate:not([data-tab=\"now\"]) .top :is(.house, .seg) {\n  display: none !important;\n}\n.climate .sectionBack {\n  display: grid;\n  place-items: center;\n  border-radius: 50%;\n  background: #ffffff13;\n  color: white;\n  width: 8vh;\n  height: 8vh;\n}\n.climate .sectionTitle {\n  font-size: 4.7vh;\n  letter-spacing: -0.15vh;\n  margin-left: 1vh;\n}\n.climate.dirty .sectionTitle {\n  font-size: 4vh;\n}\n.climate .tright {\n  margin-left: auto;\n}\n.climate .save,\n.climate .sbtn.ok,\n.climate .tg.on {\n  background: var(--accent);\n  color: var(--ink);\n}\n.climate .tg.on:after {\n  background: var(--ink);\n}\n.climate .side .row:not([hidden]) {\n  position: fixed;\n  inset: 50% auto auto 50%;\n  transform: translate(-50%, -50%);\n  width: 67vw;\n  flex-direction: column;\n  align-items: stretch;\n  padding: 4vh;\n  gap: 4vh;\n  box-shadow: 0 0 0 150vmax #020918ab;\n  z-index: 16;\n}\n.climate .side .row .lbl {\n  font-size: 3.8vh;\n  text-transform: none;\n  letter-spacing: 0;\n  color: white;\n  opacity: 1;\n  font-weight: 550;\n}\n.climate .side .row button {\n  position: absolute;\n  right: 2vh;\n  top: 2vh;\n  border-radius: 50%;\n}\n.climate .side .row .chips .chip {\n  flex: 1;\n  min-width: 14vh;\n}\n.climate .p-sched .dl {\n  width: 10vh;\n  font-size: 3.4vh;\n  font-weight: 550;\n}\n.climate .p-sched .ax {\n  font-size: 2.35vh;\n  opacity: 0.84;\n}\n.climate .p-sched .sbar {\n  height: 91%;\n}\n.climate .sseg b {\n  font-size: 2.7vh;\n}\n.climate .sseg i {\n  font-size: 2.2vh;\n  opacity: 0.9;\n}\n.climate .legend {\n  font-size: 2.5vh;\n  justify-content: space-between;\n  opacity: 1;\n  flex-wrap: wrap;\n}\n.climate .legend i {\n  border-radius: 50%;\n}\n.climate .sheet .sbox {\n  width: 100%;\n  height: 100%;\n  max-height: none;\n  border: 0;\n  border-radius: 0;\n  background: var(--es-bg);\n  padding: 1vh 2vw;\n}\n.climate .shd {\n  display: flex;\n  gap: 2vh;\n  padding: 2vh 1vh 3vh;\n}\n.climate .shd h2 {\n  order: -1;\n  flex: 1;\n  font-size: 4.8vh;\n  font-weight: 550;\n}\n.climate .shd .sbtn {\n  padding: 2vh 3vh;\n}\n.climate .shd .sbtn:not(.ok) {\n  background: #ffffff16;\n  color: white;\n}\n.climate .sbody {\n  height: 56vh;\n  padding: 0 1vh;\n  gap: 3.5vh;\n}\n.climate .plist {\n  gap: 1.5vh;\n}\n.climate .pitem {\n  box-sizing: border-box;\n  padding: 0.5vh 1.2vh;\n  flex-shrink: 0;\n  min-height: 8.6vh;\n}\n.climate .pitem .pt {\n  font-size: 3.55vh;\n  font-weight: 500;\n}\n.climate .pitem .pp {\n  font-size: 2.9vh;\n}\n.climate .padd {\n  margin-top: auto;\n  flex: none;\n  height: 8vh;\n  color: var(--accent);\n  background: rgba(var(--es-acc-rgb), 0.1);\n  font-size: 3vh;\n}\n.climate .pedit {\n  background: #ffffff08;\n  border: var(--line);\n  border-radius: 3vh;\n  padding: 2.2vh 3vh;\n  gap: 1.2vh;\n  overflow: auto;\n}\n.climate .pedit .wheels {\n  --wrow: 6vh;\n  --ww: 17vh;\n  --wfs: 5.3vh;\n}\n.climate .pchips .chip {\n  flex: 1;\n  min-width: 12vh;\n  font-size: 2.85vh;\n  height: 8vh;\n  padding: 0;\n}\n.climate .pchips ha-icon {\n  display: none;\n}\n.climate .dayCopy {\n  border-top: var(--line);\n  padding-top: 3vh;\n  margin: 3vh 1vh 0;\n}\n.climate .copy {\n  display: grid;\n  grid-template-columns: repeat(7, 1fr);\n  gap: 2vh;\n}\n.climate .copy strong {\n  grid-column: 1 / 5;\n  grid-row: 1;\n  font-size: 3.8vh;\n}\n.climate .copy .chip {\n  grid-row: 1;\n  height: 7vh;\n  font-size: 2.8vh;\n}\n.climate .copy .dchip {\n  grid-row: 2;\n  width: 100%;\n  height: 8vh;\n  border-radius: 2vh;\n  font-size: 3vh;\n}\n.climate .hb {\n  flex: 1;\n  min-height: 0;\n  padding: 1vh;\n  gap: 5vh;\n}\n.climate .hcol {\n  gap: 2.5vh;\n  overflow: auto;\n  touch-action: pan-y !important;\n}\n.climate .hcol:first-child {\n  flex: 0 0 39vh;\n  border: var(--line);\n  background: #ffffff09;\n  border-radius: 3vh;\n  padding: 3vh;\n}\n.climate .hnow {\n  align-items: flex-start;\n  flex-direction: column;\n  margin-bottom: 3vh;\n}\n.climate .hnow b {\n  font-size: 5.5vh;\n  font-weight: 550;\n}\n.climate .hcol .chip,\n.climate .opt .chips .chip {\n  height: 8vh;\n  font-size: 3vh;\n  flex: 1;\n}\n.climate .hrow,\n.climate .opts .opt {\n  padding: 2.4vh 0;\n  border: none;\n  border-bottom: var(--line);\n  border-radius: 0;\n  background: none;\n}\n.climate :is(.hrow, .opts) .o1 {\n  font-size: 3.5vh;\n}\n.climate :is(.hrow, .opts) .o2,\n.climate .hnote {\n  font-size: 2.55vh;\n  opacity: 0.78;\n}\n.climate .opts {\n  flex-direction: column;\n  grid-column: 1/-1;\n  grid-row: 1/-1;\n  gap: 0;\n  padding: 0 3vh;\n}\n.climate .opts .opt.wide {\n  flex: 1.55;\n  border: none;\n}\n.climate .opts .chips {\n  padding-top: 2vh;\n}\n.climate[data-tab=\"comfort\"] .p-comfort {\n  display: grid;\n  grid-template-columns: 39vh 1fr;\n  grid-template-rows: minmax(0, 1fr) 9vh;\n  gap: 2.2vh 4vh;\n}\n.climate .profileList,\n.climate .profileDetail {\n  display: flex;\n  flex-direction: column;\n  gap: 2vh;\n  overflow: auto;\n  touch-action: pan-y !important;\n}\n.climate .p-comfort button {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 1vh;\n  min-height: 8vh;\n  background: #ffffff10;\n  color: white;\n  border-radius: 2vh;\n  font-size: 3vh;\n  padding: 0 2.4vh;\n}\n.climate .profileList button {\n  flex: 1;\n  justify-content: start;\n  padding: 0 2vh;\n}\n.climate .profileList span {\n  margin-left: auto;\n  font-size: 2.8vh;\n}\n.climate .p-comfort [aria-pressed=\"true\"],\n.climate .profileHeading button {\n  background: rgba(var(--es-acc-rgb), 0.16);\n  color: var(--accent);\n}\n.climate .profileDetail {\n  background: #ffffff08;\n  border: var(--line);\n  border-radius: 3vh;\n  padding: 3vh 4vh;\n  justify-content: space-between;\n}\n.climate .profileHeading,\n.climate .profileFoot {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.climate .profileHeading,\n.climate .profileDetail strong {\n  font-size: 3.9vh;\n  font-weight: 550;\n}\n.climate .targets,\n.climate .sensors {\n  display: flex;\n  gap: 1.6vh;\n}\n.climate .sensors {\n  flex-wrap: wrap;\n}\n.climate .sensors button {\n  flex: 1;\n}\n.climate .adjust {\n  display: grid;\n  flex: 1;\n  grid-template-columns: 9vh 18vh 9vh;\n  text-align: center;\n  justify-content: center;\n  align-items: center;\n  gap: 1vh;\n  color: #ffab82;\n}\n.climate .adjust span {\n  grid-column: 1/-1;\n  font-size: 3.3vh;\n}\n.climate .adjust b {\n  font-size: 7vh;\n}\n.climate .adjust.high {\n  color: #98d3ff;\n}\n.climate .adjust button {\n  font-size: 4.6vh;\n}\n.climate .profileDetail p,\n.climate .profileFoot {\n  font-size: 2.8vh;\n  color: #ffffffcc;\n  margin: 0;\n}\n.climate .profileFoot {\n  grid-column: 1/-1;\n}\n.climate[data-tab=\"insights\"] .p-ins {\n  display: grid;\n  grid-template-columns: 1.5fr 1fr;\n  grid-template-rows: 60% 1fr;\n  gap: 2.3vh;\n}\n.climate .icol {\n  display: contents;\n}\n.climate .p-ins .panel {\n  padding: 2.4vh 3vh;\n  background: #ffffff09;\n  min-height: 0;\n  overflow: auto;\n}\n.climate :is(.p-ins, .hcol, .pedit) .lbl {\n  font-size: 3.45vh;\n  letter-spacing: -0.05vh;\n  text-transform: none;\n  font-weight: 550;\n  color: white;\n  opacity: 1;\n}\n.climate .chart .ch {\n  display: contents;\n}\n.climate .p-ins .chart {\n  display: grid;\n  grid-template-columns: repeat(5, auto);\n  grid-template-rows: auto minmax(0, 1fr) auto;\n  gap: 0.6vh;\n}\n.climate .chart .lbl,\n.climate .chart svg,\n.climate .chart .loading {\n  grid-column: 1/-1;\n}\n.climate .chart svg,\n.climate .chart .loading {\n  grid-row: 2;\n  height: 100%;\n  margin: 0;\n}\n.climate .key {\n  grid-row: 3;\n  font-size: 2.1vh;\n  opacity: 0.9;\n}\n.climate .bars {\n  height: 23vh;\n  margin: 3vh 0 1vh;\n}\n.climate .bar .bl,\n.climate .bar .bv {\n  font-size: 2.45vh;\n  opacity: 0.9;\n}\n.climate .ist {\n  margin-top: 2vh;\n}\n.climate .ist span,\n.climate .frow {\n  font-size: 2.55vh;\n  opacity: 0.86;\n}\n.climate .fbar {\n  height: 1.6vh;\n  margin: 2.4vh 0;\n}\n.climate .fbar div {\n  background: var(--accent);\n}\n.climate .fdone {\n  height: 7.8vh;\n  font-size: 2.7vh;\n}\n\n.climate .chart svg text {\n  font-size: 16px !important;\n  fill: #ffffffbf !important;\n}\n.climate .side.choosing:before {\n  content: \"\";\n  position: fixed;\n  inset: 0;\n  z-index: 15;\n  pointer-events: auto;\n}\n.climate .p-comfort .profileList *,\n.climate .profileDetail *,\n.climate .hcol * {\n  touch-action: pan-y !important;\n}\n.climate .p-comfort .loading {\n  grid-column: 1/-1;\n}\n","media":".media .np {\n  padding: 10vh 1.4vh 13vh;\n  gap: 6vw;\n}\n.media .art {\n  width: 35vw;\n  height: 35vw;\n  margin: 0;\n  border-radius: 1.3vh;\n  overflow: visible;\n  isolation: isolate;\n}\n.media.withStrip .art {\n  width: 32vw;\n  height: 32vw;\n}\n.media .art img {\n  border-radius: inherit;\n  box-shadow: 1vh 1vh 2vh #0006;\n}\n.media .np .hdr {\n  position: absolute;\n  left: 0;\n  top: 0.4vh;\n  width: 60vw;\n}\n.media .np .hdr .ib {\n  display: none;\n}\n.media .info {\n  justify-content: center;\n  gap: 3.4vh;\n}\n.media .meta {\n  align-items: center;\n  text-align: center;\n  flex: none;\n}\n.media .src {\n  color: var(--accent);\n  font-size: 2.5vh;\n  font-weight: 650;\n  opacity: 1;\n}\n.media .ttl {\n  font-size: 6.9vh;\n  text-wrap: balance;\n  max-width: 100%;\n  font-weight: 650;\n  letter-spacing: -0.25vh;\n  line-height: 1.08;\n}\n.media .by {\n  font-size: 4.5vh;\n  margin-top: 1.4vh;\n}\n.media .alb {\n  opacity: 0.76;\n  font-size: 3.3vh;\n}\n.media .tb.big {\n  background: var(--accent);\n  height: 13vh;\n  width: 13vh;\n}\n.media .np .vol,\n.mediaTools {\n  position: absolute;\n  bottom: 1.4vh;\n  right: 1vh;\n  width: 43%;\n  height: 8vh;\n}\n.mediaTools {\n  left: 1vh;\n  right: auto;\n  display: flex;\n  align-items: center;\n  gap: 1.3vh;\n  width: 54%;\n}\n.mediaTools > div {\n  font-size: 3vh;\n  display: flex;\n  gap: 1.2vh;\n  align-items: center;\n  background: #ffffff12;\n  border-radius: 6vh;\n  padding: 2vh 2.6vh;\n  cursor: pointer;\n}\n.mediaTools ha-icon {\n  width: 3.8vh;\n  height: 3.8vh;\n  --mdc-icon-size: 3.8vh;\n}\n.mediaTools > div:first-child {\n  background: rgba(var(--es-acc-rgb), 0.14);\n  color: var(--accent);\n}\n.media .np:after {\n  content: \"\";\n  position: absolute;\n  bottom: 11vh;\n  left: 0;\n  right: 0;\n  border-top: var(--line);\n}\n.media .idle .hdr {\n  width: 63vw;\n}\n.media .ov {\n  background: var(--es-bg);\n  z-index: 8;\n  border-radius: 3.2vh;\n}\n.media .grid {\n  grid-template-columns: repeat(5, minmax(0, 1fr));\n  gap: 3vh;\n}\n.media .tile .tt {\n  font-size: 2.95vh;\n  font-weight: 550;\n}\n.media .tile .ts {\n  font-size: 2.4vh;\n}\n.media .sh {\n  font-size: 3.7vh;\n  text-transform: none;\n  letter-spacing: 0;\n  opacity: 1;\n  font-weight: 600;\n}\n.media .tile.round .ti {\n  border-radius: 50%;\n  background: #ffffff15;\n}\n.media .tile.round img {\n  object-fit: contain;\n}\n.media .tile .more {\n  background: #09121bea;\n}\n.media .trow {\n  border-bottom: var(--line);\n}\n.mini:not(:empty) {\n  display: flex;\n  align-items: center;\n  gap: 1.4vh;\n  margin-top: 1.4vh;\n  padding: 1vh 2vh;\n  border-radius: 2vh;\n  background: rgba(var(--es-acc-rgb), 0.12);\n  font-size: 2.9vh;\n}\n.mini [data-act=\"close\"] {\n  flex: 1;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.mini b {\n  margin-right: 2vh;\n}\n.mini button {\n  border-radius: 50%;\n  width: 7vh;\n  height: 7vh;\n  color: var(--accent);\n  background: #ffffff15;\n  display: grid;\n  place-items: center;\n}\n.mini ha-icon {\n  --mdc-icon-size: 4vh;\n}\n.media .np .prog.hide {\n  display: none;\n}\n.media.withStrip .info {\n  gap: 2vh;\n}\n.media.withStrip .ttl {\n  font-size: 6.4vh;\n}\n.media .idle .hdr {\n  width: 55vw;\n}\n.media .idle {\n  padding: 0 1vh;\n  background: radial-gradient(\n    ellipse at 6% 10%,\n    rgba(var(--es-acc-rgb), 0.19),\n    transparent 65%\n  );\n}\n.media .idle .ibody {\n  padding: 0;\n  gap: 4vw;\n}\n.media .idle .hero {\n  position: relative;\n  flex: 0 0 39vw;\n  height: 75vh;\n  display: flex;\n  flex-direction: column;\n  gap: 2vh;\n}\n.media .idle .hdr,\n.media .idle .qf,\n.media .idle .vol,\n.media .idle .acts,\n.media .welcome {\n  position: relative;\n  z-index: 1;\n}\n.media .soundscape {\n  position: absolute;\n  inset: -22vh -12vw -11vh -5vw;\n  pointer-events: none;\n  mask-image: linear-gradient(\n    to right,\n    #000 20%,\n    rgba(0, 0, 0, 0.94) 40%,\n    rgba(0, 0, 0, 0.72) 56%,\n    rgba(0, 0, 0, 0.36) 72%,\n    rgba(0, 0, 0, 0.09) 88%,\n    transparent 100%\n  );\n}\n.media .soundscape svg {\n  width: 100%;\n  height: 100%;\n  display: block;\n}\n/* Keep waveform updates in a narrow layer above the static 700 × 890 scene. */\n.media .soundscape .soundWave {\n  position: absolute;\n  left: 0;\n  width: 100%;\n  top: calc(100% * 520 / 890);\n  height: calc(100% * 140 / 890);\n  will-change: transform;\n}\n.media .welcome {\n  margin: 4vh 0 auto;\n  text-shadow: 0 0.4vh 2vh #16142966;\n}\n.media .welcome span {\n  display: block;\n  font-size: 2.6vh;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.18em;\n  color: var(--accent);\n  margin-bottom: 1.2vh;\n}\n.media .welcome strong {\n  display: block;\n  font-size: 8.6vh;\n  line-height: 1.02;\n  letter-spacing: -0.36vh;\n  font-weight: 600;\n  white-space: pre-line;\n}\n.media .idle .acts {\n  display: flex;\n  gap: 1.5vh;\n}\n.media .idle .acts button {\n  height: 8.5vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 1.1vh;\n  border-radius: 7vh;\n  font-size: 3.1vh;\n  font-weight: 550;\n  background: #ffffff16;\n  color: white;\n  padding: 0;\n  flex: 1;\n}\n.media .idle .acts button:first-child {\n  background: var(--accent);\n  color: var(--ink);\n}\n.media .idle .acts button:last-child {\n  flex: 0 0 8.5vh;\n}\n.media .idle .acts svg,\n.media .idle .acts ha-icon {\n  width: 4vh;\n  height: 4vh;\n  --mdc-icon-size: 4vh;\n  color: #51df92;\n}\n.media .idle .acts svg {\n  color: inherit;\n}\n.media .idle .vol {\n  margin: 0;\n  width: 100%;\n}\n.media.withStrip .idle .hero {\n  height: 64vh;\n}\n.media.withStrip .welcome {\n  margin-top: 1vh;\n}\n.media.withStrip .welcome strong {\n  font-size: 7vh;\n}\n.media.withStrip .soundscape {\n  inset: -19vh -12vw -8vh -5vw;\n}\n.media.withStrip .soundscape .soundBars {\n  top: calc(100% * 517 / 890);\n  height: calc(100% * 112 / 890);\n}\n.media .idle:not(.hasq) .soundscape {\n  left: -35vw;\n  right: -35vw;\n  mask-image: none;\n}\n.media .idle .qf {\n  width: 49vw;\n  position: relative;\n  padding-bottom: 10vh;\n}\n.media .qh .sh {\n  font-size: 5vh;\n  letter-spacing: -0.15vh;\n}\n.media .qh .all {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  justify-content: center;\n  font-size: 3vh;\n  opacity: 1;\n  background: #ffffff10;\n  border-radius: 6vh;\n  height: 8vh;\n  padding: 0;\n}\n\n.media .chip {\n  max-width: 90%;\n}\n.media .qfg {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 1.8vh 2.5vh;\n}\n.media .qfg .tile {\n  min-width: 0;\n}\n.media .station .ti img {\n  object-fit: contain;\n}\n.media .qf .ti:before,\n.media .qf .ti:after {\n  display: none;\n}\n.media .qfg .ti {\n  width: 21vh;\n  height: 21vh;\n  padding: 0;\n  margin: auto;\n  box-shadow: 0 0.8vh 2vh #0003;\n}\n.media .qfg .tt,\n.media .qfg .ts {\n  display: block;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  overflow: hidden;\n  text-align: center;\n  font-size: 3vh;\n  margin: 0.7vh 0 0;\n}\n.media .qfg .ts {\n  font-size: 2.35vh;\n  opacity: 0.78;\n  margin: 0;\n}\n.media.withStrip .qfg .ti {\n  width: 16vh;\n  height: 16vh;\n}\n.media .vtrack,\n.media .slist .vtrack {\n  border: 0;\n  background: transparent;\n  overflow: visible;\n  margin: 0 12vh 0 2vh;\n  height: 7vh;\n}\n.media .vtrack:before,\n.media .vtrack .vfill {\n  content: \"\";\n  position: absolute;\n  inset: calc(50% - 0.48vh) 0 auto;\n  height: 0.96vh;\n  border-radius: 2vh;\n  background: #ffffff35;\n}\n.media .vtrack .vfill {\n  background: var(--accent);\n}\n.media .vtrack .vv {\n  right: -11vh;\n  font-size: 3vh;\n}\n.media .vtrack .vlab {\n  top: -1vh;\n  bottom: auto;\n}\n.media .np.liveRadio .tp {\n  justify-content: center;\n  gap: 3.4vh;\n}\n.media .np.liveRadio .tp .dis {\n  display: none;\n}\n.media .ov {\n  border: 0;\n  border-radius: 0;\n  background:\n    linear-gradient(140deg, rgba(var(--es-acc-rgb), 0.13), transparent 60%),\n    var(--es-bg);\n}\n.media .browse .tab {\n  background: none;\n  border: none;\n  border-radius: 0;\n  font-size: 3.6vh;\n  padding: 0 2vh;\n}\n.media .browse .tab.sel {\n  background: none;\n  color: var(--accent);\n  box-shadow: inset 0 -0.5vh var(--accent);\n}\n.media .mini {\n  border-top: var(--line);\n  background: none;\n  border-radius: 0;\n}\n.media .mini .toQueue {\n  width: auto;\n  padding: 0 3vh;\n  border-radius: 5vh;\n  color: white;\n}\n\n.media .idle {\n  background: none;\n}\n.media .main.isidle:before {\n  position: absolute;\n  content: \"\";\n  inset: -15vh -10vw;\n  background: radial-gradient(\n    ellipse at 4% 18%,\n    rgba(var(--es-acc-rgb), 0.19),\n    transparent 60%\n  );\n  pointer-events: none;\n}\n.media:has(.ov:not(.hidden)) .btns {\n  visibility: hidden;\n}\n.media .ovh > .ib[data-act=\"close\"] {\n  order: -1;\n  margin: 0 2vh 0 0;\n}\n.media .ovh h2 {\n  font-weight: 600;\n  font-size: 4.6vh;\n}\n.media .ovh .tab ha-icon {\n  display: none;\n}\n.media .np.noart .art img {\n  display: none;\n}\n.media .np.noart .art:after {\n  content: attr(data-initial);\n  position: absolute;\n  inset: 0;\n  display: grid;\n  place-items: center;\n  border-radius: inherit;\n  box-shadow: 1vh 1vh 2vh #0006;\n  background:\n    radial-gradient(circle at 48% 130%, var(--es-base) 48%, transparent 48.3%),\n    radial-gradient(circle at 70% 36%, var(--accent) 24%, transparent 24.3%),\n    linear-gradient(145deg, #182238, rgba(var(--es-acc-rgb), 0.45)),\n    var(--es-base);\n  font-size: 27vh;\n  font-weight: 650;\n  color: #fff9;\n}\n\n.media .np .bar .pf {\n  background: var(--accent);\n}\n.media .np .times {\n  opacity: 0.82;\n  font-size: 2.65vh;\n}\n.media .liveRadio .art img {\n  object-fit: contain;\n  background: var(--es-base);\n}\n.media .grid.stationShelf {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  grid-template-rows: repeat(2, minmax(0, 1fr));\n  align-content: center;\n  gap: 1.6vh 3vw;\n  padding: 0 9vw;\n}\n.media .stationShelf .station {\n  text-align: center;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n}\n.media .stationShelf .ti {\n  padding: 0;\n  height: calc(100% - 8.7vh);\n  aspect-ratio: 1;\n  border-radius: 2vh;\n  box-shadow: 0 0.6vh 1.8vh #0003;\n}\n.media .stationShelf .tt,\n.media .stationShelf .ts {\n  max-width: 100%;\n  white-space: nowrap;\n  display: block;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.media .stationShelf .tt {\n  font-size: 3.15vh;\n  margin-top: 0.8vh;\n}\n.media .stationShelf .ts {\n  opacity: 0.82;\n  font-size: 2.5vh;\n  margin: 0;\n}\n\n/* Speaker mixer and quick room picker share the same stable room order. */\n.media .ov.spk {\n  inset: -3vh -2.8vw -2.5vh;\n  padding: 2.6vh 3vw 2vh;\n  background: radial-gradient(ellipse at 4% -20%, rgba(var(--es-acc-rgb),.23), transparent 57%), var(--es-bg);\n}\n.media.withStrip .ov.spk {bottom:0;padding-bottom:.5vh}\n.spk button {font:inherit;color:inherit;background:none;border:none;padding:0;cursor:pointer;letter-spacing:inherit}\n.spk button[hidden] {display:none}\n.speakerPanel {display:flex;flex-direction:column;min-height:0;height:100%}\n.spk .speakerHead,.spk .speakerNow,.spk .srow,.spk .sname,.spk .wide,.spk .gbtn,.spk .manage,.speakerCover {\n  display:flex;align-items:center\n}\n.speakerHead {gap:2.3vh;min-height:10vh;margin-bottom:2vh}\n.speakerHead h2 {margin:0 auto 0 0;font-size:5.45vh;letter-spacing:-.21vh}\n.spk .ib,.spk .wide,.spk .gbtn,.spk .manage {\n  border-radius:6vh;justify-content:center;gap:1.1vh;height:7.7vh;\n  background:#ffffff12;border:var(--line);font-size:2.75vh;font-weight:550;white-space:nowrap\n}\n.spk .ib {width:7.7vh;margin:0}\n.spk svg {width:3.45vh;height:3.45vh;flex-shrink:0}\n.spk .wide {padding:0 3vh}\n.spk .wide:last-child {background:none}\n.spk .wide:disabled,.spk .busy,.spk .na {opacity:.42;pointer-events:none}\n.speakerNow {\n  border:var(--line);background:linear-gradient(112deg,#ffffff17,#ffffff08);\n  height:17.7vh;flex:none;border-radius:3vh;padding:0 3vh 0 2vh;gap:2.8vh\n}\n.speakerCover {\n  background:#111c2d70 center/cover;width:13.6vh;height:13.6vh;justify-content:center;\n  color:var(--accent);border-radius:1.7vh;box-shadow:0 .8vh 2vh #0003;flex:none\n}\n.speakerCover svg {width:6vh;height:6vh}\n.speakerCover.hasArt svg,.spk .vlab {display:none}\n.speakerMeta,.roomText {min-width:0;flex:1;text-align:left}\n.spk .s,.spk .n,.songTitle,.groupCaption {display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}\n.groupCaption {text-transform:uppercase;font-size:2.15vh;letter-spacing:.26vh;font-weight:700;color:var(--accent)}\n.songTitle {font-size:4.15vh;font-weight:650;margin-top:.35vh;letter-spacing:-.13vh}\n.spk .s {font-size:2.4vh;color:#ffffffc9;font-weight:450;margin-top:.4vh}\n.speakerNow .vol {flex:0 0 42%}\n.spk .slist {margin:0;display:flex;flex-direction:column}\n.spk .srow {flex:1 0 10vh;border-bottom:var(--line);box-sizing:border-box;gap:2.5vh}\n.spk .srow:last-child {border:none}\n.spk .sname {height:100%;width:49vh;gap:1.65vh;padding-left:1.6vh;min-width:0}\n.spk .roomGlyph svg {width:4.3vh;height:4.3vh}\n.spk .n {font-size:3.45vh;font-weight:600;letter-spacing:-.08vh}\n.spk .selected .sname,.spk .gbtn.on,.spk .manage {color:var(--accent)}\n.spk .chosen {display:none}\n.spk .selected .chosen {display:flex}\n.spk:not(.quick) .roomText {flex:0 1 auto}\n.spk .roomGlyph svg:last-child,.spk .sounding .roomGlyph svg:first-child {display:none}\n.spk .sounding .roomGlyph svg:last-child {display:block}\n@media (prefers-reduced-motion: no-preference) {\n  .spk .sounding .roomGlyph {animation: speakerPulse .85s ease-in-out infinite alternate}\n  @keyframes speakerPulse {to {transform: scaleY(.58)}}\n}\n.spk .srow .vol {flex:1;min-width:0}\n.spk .vol .ib {background:#ffffff0e;border:0;width:7vh;height:7vh}\n.spk .vol .vtrack {margin:0 12vh 0 2.5vh;height:8vh}\n.spk .vtrack:after {position:absolute;content:\"\";width:3vh;height:3vh;left:var(--level);top:50%;transform:translate(-50%,-50%);background:var(--accent);border-radius:50%;pointer-events:none}\n.spk .vtrack.muted:after {background:#b4bdcc}\n.spk .vtrack .vv {font-weight:550}\n.spk .gslot {flex:0 0 19vh}\n.spk.noGroups .gslot {display:none}\n.spk .gbtn {width:100%;height:7vh;font-size:2.62vh}\n.spk .gbtn.fixed {background:none;border:none;color:#ffffffb8}\n.spk .gbtn.on,.spk .manage {background:rgba(var(--es-acc-rgb),.1);border-color:rgba(var(--es-acc-rgb),.3)}\n.media .ov.spk.quick {background:#03091780;box-shadow:none;padding:0}\n.media:has(.spk.quick:not(.hidden)) .btns {visibility:visible;pointer-events:none;opacity:.44}\n.dismissQuick {position:absolute;inset:0}\n.quick .speakerPanel {\n  position:absolute;top:2.7vh;bottom:4vh;left:2.5vw;height:auto;\n  padding:1.6vh 3vh 3vh;width:59vh;border-radius:4vh;border:1px solid #ffffff40;\n  background:linear-gradient(145deg,rgba(var(--es-acc-rgb),.14),transparent 58%),var(--es-bg);\n  box-shadow:0 2vh 8vh #0008;box-sizing:border-box\n}\n.quick .speakerHead {margin:0}\n.quick .speakerHead h2 {font-size:4.3vh}\n.quick .sname {width:100%;padding:0 1vh}\n.quick .srow {border-top:var(--line);border-bottom:0}\n.quick .manage {margin-top:1.7vh;flex-shrink:0}\n\n/* The Office test profile adds two network outputs. Seven touch rows still fit\n   the 8-inch display with its timer strip present. */\n.spk.expanded .speakerHead {min-height:8vh;margin-bottom:1.1vh}\n.spk.expanded .speakerHead h2 {font-size:4.7vh}\n.spk.expanded .speakerNow {height:14.5vh}\n.spk.expanded .speakerCover {height:11.5vh;width:11.5vh}\n.spk.expanded .songTitle {font-size:3.6vh}\n.spk.expanded .srow {flex-basis:8.5vh}\n.spk.expanded .n {font-size:3.15vh}\n.spk.expanded .s {font-size:2.15vh;margin-top:.1vh}\n.spk.expanded .gslot {flex-basis:21.5vh}\n.spk.expanded .gbtn {height:6.8vh}\n.spk.expanded .srow.protected .vol {visibility:hidden}\n.spk.expanded .srow.protected .s {color:var(--accent);font-weight:600}\n.spk.expanded .srow.protected .gbtn {color:var(--accent)}\n.spk.expanded .srow.protected .roomGlyph {color:var(--accent)}\n.spk.expanded .srow.protected .roomGlyph svg:last-child {animation:none}\n.spk.expanded button:disabled:not(.fixed) {opacity:.52}\n.spk.expanded.quick .speakerPanel {bottom:1.2vh;top:1.2vh}\n.spk.expanded.quick .speakerHead h2 {font-size:4vh}\n","settings":".panel {\n  height: 100vh;\n  width: 100vw;\n  border-radius: 0;\n  border: none;\n  background: var(--es-bg);\n  flex-direction: row-reverse;\n}\n.rail {\n  background: #0611203d;\n  padding: 3.5vh 2vh;\n  border-left: 1px solid #ffffff19;\n}\n.rail h1 {\n  font-weight: 600;\n  margin-bottom: 2.5vh;\n}\n.tab {\n  border-radius: 5vh;\n  height: 7.5vh;\n  font-size: 3.25vh;\n}\n.tab.sel,\n.chip.sel {\n  background: var(--es-acc);\n  color: var(--es-on-acc);\n  font-weight: 600;\n}\n.hd h2 {\n  font-size: 5.2vh;\n  letter-spacing: -0.16vh;\n  font-weight: 550;\n}\n.side {\n  min-width: 0;\n}\n.body,\n.hd {\n  padding-left: 4vh;\n  padding-right: 4vh;\n}\n.row {\n  background: none;\n  border-bottom: 1px solid #ffffff1c;\n  border-radius: 0;\n  padding: 0 1vh;\n}\n.row .t {\n  font-size: 3.25vh;\n}\n.row .t small,\n.note {\n  font-size: 2.55vh;\n  opacity: 0.78;\n}\n.sec {\n  font-size: 2.5vh;\n  opacity: 1;\n  color: var(--es-acc);\n  font-weight: 550;\n}\n.sw.on:after {\n  background: var(--es-on-acc);\n}\n.themes {\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n}\n.th {\n  height: 24vh;\n  background: var(--es-base);\n}\n.th.sel {\n  border-color: var(--es-acc);\n}\n.th .pill,\n.th .bar {\n  display: none;\n}\n.th .pv {\n  bottom: 10vh;\n}\n.th .pv svg {\n  width: 100%;\n  height: 100%;\n}\n.th .nm {\n  font-weight: 600;\n  font-size: 3.3vh;\n}\n.th .nm small {\n  font-weight: 400;\n  font-size: 2.25vh;\n}\n.th .ck {\n  bottom: 5vh;\n  color: var(--es-acc);\n}\n.panel {\n  background:\n    radial-gradient(\n      ellipse at 84% 5%,\n      rgba(var(--es-acc-rgb), 0.13),\n      transparent 56%\n    ),\n    var(--es-bg);\n}\n.panel .rail {\n  display: none;\n}\n.panel.quick .rail {\n  display: flex;\n  flex-basis: 49%;\n  margin: 16vh 2vw 4vh 0;\n  padding: 0 2.6vw 0 4vw;\n  background: none;\n  border-right: none;\n}\n.rail h1,\n.quick .back {\n  display: none;\n}\n.quick .hd {\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  padding: 3vh 3.6vw;\n}\n.quick .body {\n  margin-top: 16vh;\n  padding: 0 3.6vw;\n}\n.quick .tab {\n  color: white;\n  border-bottom: 1px solid #ffffff24;\n  border-radius: 0;\n  height: 8.6vh;\n  font-size: 3.6vh;\n  padding: 0;\n}\n.quick .tab + .tab {\n  margin: 0;\n}\n.quick .tab:after {\n  content: \"›\";\n  margin-left: auto;\n  opacity: 0.65;\n}\n.quick .tab:last-child {\n  border: none;\n}\n.quick .tab ha-icon {\n  color: var(--es-acc);\n  margin-right: 2.5vh;\n}\n.quick .tab:nth-child(3n + 1) ha-icon {\n  color: #83dacc;\n}\n.quick .tab:nth-child(3n) ha-icon {\n  color: #b7abed;\n}\n.deviceName {\n  font-size: 2.6vh;\n  text-transform: uppercase;\n  color: var(--es-acc);\n  letter-spacing: 0.1em;\n  font-weight: 600;\n}\n.quick h3 {\n  font-size: 6vh;\n  letter-spacing: -0.2vh;\n  margin: 1vh 0 3vh;\n}\n.shortcuts {\n  display: flex;\n  gap: 1vh;\n  margin-bottom: 2vh;\n}\n.shortcuts .tl {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: start;\n  text-align: center;\n  border: none;\n  background: none;\n  padding: 0;\n  gap: 0.6vh;\n  min-width: 0;\n}\n.shortcuts .tl .n {\n  font-size: 3.1vh;\n  white-space: normal;\n}\n.shortcuts .tl .s {\n  font-size: 2.45vh;\n  white-space: normal;\n}\n.quick [data-a=\"clean\"] {\n  margin-top: 4vh;\n  border: none;\n  border-top: 1px solid #ffffff27;\n  background: none;\n  border-radius: 0;\n}\n.quick [data-a=\"clean\"] .n {\n  font-size: 3.4vh;\n}\n.back {\n  cursor: pointer;\n  display: grid;\n  place-items: center;\n  background: #ffffff16;\n  width: 8vh;\n  height: 8vh;\n  border-radius: 50%;\n  margin-right: 2vh;\n}\n.panel:not(.quick) .body {\n  padding: 0 4vw 4vh;\n}\n.panel:not(.quick) .hd {\n  padding: 3vh 4vw;\n}\n.panel:not(.quick) .themes {\n  gap: 2vh;\n}\n.panel:not(.quick) .th {\n  height: 29vh;\n}\n.panel:not(.quick) .th .pv {\n  bottom: 11vh;\n}\n.quick .body .tl[data-a=\"clean\"] {\n  display: flex;\n  flex-direction: row;\n  gap: 2vh;\n  align-items: center;\n}\n.hd .btns {\n  display: flex;\n  align-items: center;\n  gap: 0.45vh;\n  background: #071222bb;\n  border-radius: 6vh;\n  padding: 0.45vh;\n  border: 1px solid #ffffff24;\n}\n.hd .btn {\n  display: grid;\n  place-items: center;\n  position: relative;\n  width: 10.5vh;\n  height: 10vh;\n  border-radius: 5vh;\n  cursor: pointer;\n}\n.hd .btn.active {\n  background: rgba(var(--es-acc-rgb), 0.16);\n  color: var(--es-acc);\n}\n.hd .btn svg,\n.hd .btn ha-icon {\n  width: 5.45vh;\n  height: 5.45vh;\n  --mdc-icon-size: 5.45vh;\n}\n.quick .hd {\n  padding: 1.7vh 2.2vw 1.7vh 3.6vw;\n}\n.panel:not(.quick) .hd {\n  padding: 1.7vh 2.2vw 2vh 4vw;\n}\n.quick .body .tl[data-a=\"clean\"] {\n  justify-content: flex-start;\n  text-align: left;\n}\n.quick .tab svg {\n  width: 3.9vh;\n  height: 3.9vh;\n  margin-right: 2.6vh;\n  color: var(--es-acc);\n}\n.quick .tab:nth-child(3n + 1) svg {\n  color: #83dacc;\n}\n.quick .tab:nth-child(3n) svg {\n  color: #b7abed;\n}\n.panel {\n  background:\n    radial-gradient(\n      ellipse at 0 0,\n      rgba(var(--es-acc-rgb), 0.15),\n      transparent 57%\n    ),\n    var(--es-bg);\n}\n.panel button {\n  font: inherit;\n  cursor: pointer;\n  border: 0;\n  color: inherit;\n}\n.panel button:disabled {\n  opacity: 0.35;\n  cursor: default;\n}\n.quick .fallbackClose {\n  display: grid;\n}\n.shortcuts .tl {\n  height: auto;\n  color: white;\n  font: inherit;\n}\n.shortcuts .disc {\n  display: grid;\n  place-items: center;\n  width: 10vh;\n  height: 10vh;\n  border-radius: 50%;\n  background: #ffffff19;\n}\n.shortcuts .disc svg {\n  width: 5.2vh;\n  height: 5.2vh;\n}\n.shortcuts .on .disc {\n  background: var(--es-acc);\n  color: var(--es-on-acc);\n}\n.shortcuts .tl .n {\n  font-size: 3.25vh;\n}\n.shortcuts .tl .s {\n  margin-top: 0;\n  opacity: 0.85;\n}\n.sl > svg,\n[data-a=\"clean\"] > svg {\n  width: 4vh;\n  height: 4vh;\n  margin-right: 2vh;\n  color: var(--es-acc);\n}\n.sl {\n  gap: 0;\n  min-height: 8vh;\n}\n.sl .lb {\n  font-size: 3.15vh;\n}\n.body .track {\n  height: 3.8vh;\n  border: none;\n  background: #ffffff26;\n  overflow: visible;\n  margin-right: 12vh;\n}\n.track:before {\n  content: \"\";\n  position: absolute;\n  inset: -1.7vh 0;\n}\n.track .fill {\n  background: var(--es-acc);\n  border-radius: 4vh;\n  transform: none !important;\n  width: var(--level);\n}\n.track .fill:after {\n  content: \"\";\n  position: absolute;\n  right: -1.8vh;\n  width: 3.8vh;\n  height: 3.8vh;\n  background: white;\n  border-radius: 50%;\n  box-shadow: 0 2px 7px #0005;\n}\n.body .track .v {\n  right: -12vh;\n  color: var(--es-acc);\n  font-size: 3.2vh;\n}\n.quick .sl {\n  flex-wrap: wrap;\n  margin: 3.8vh 0;\n  row-gap: 1.6vh;\n}\n.quick .sl .lb {\n  flex: auto;\n  font-size: 3.6vh;\n}\n.quick .track {\n  flex: 0 0 100%;\n  margin: 0;\n}\n.quick .track .v {\n  right: 0;\n  top: -6vh;\n  bottom: auto;\n  font-size: 3.6vh;\n}\n.quick .body .tl[data-a=\"clean\"] {\n  margin-top: 4vh;\n  padding: 1.5vh 0;\n  height: 11vh;\n  gap: 0;\n}\n.quick [data-a=\"clean\"] svg:last-child {\n  margin-left: auto;\n  color: #ffffff9c;\n}\n.quick [data-a=\"clean\"] .s {\n  font-size: 2.55vh;\n  opacity: 0.8;\n}\n.body .sec {\n  margin: 3.5vh 0 1.3vh;\n  font-size: 2.45vh;\n  letter-spacing: 0.1em;\n}\n.body .sec:first-child {\n  margin-top: 0.8vh;\n}\n.body .tiles {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0 5vw;\n}\n.body .tiles .tl,\n.body .row {\n  min-height: 10.7vh;\n  height: auto;\n  flex-direction: row;\n  align-items: center;\n  justify-content: start;\n  padding: 0.9vh 0.5vh;\n  border: 0;\n  border-bottom: 1px solid #ffffff20;\n  border-radius: 0;\n  background: none;\n  margin: 0;\n}\n.tiles .tl ha-icon {\n  margin-right: 2vh;\n  color: var(--es-acc);\n  opacity: 1;\n}\n.tiles .tl .n {\n  font-size: 3.2vh;\n}\n.tiles .tl .s,\n.body .row small {\n  font-size: 2.45vh;\n  opacity: 0.74;\n  color: white;\n}\n.tiles .tl[data-a=\"toggle\"]:after,\n.tiles .tl[data-a=\"mic\"]:after {\n  content: \"\";\n  margin-left: auto;\n  width: 9vh;\n  height: 5vh;\n  border-radius: 4vh;\n  flex: none;\n  background:\n    radial-gradient(circle at 2.5vh, white 1.92vh, transparent 2vh), #ffffff30;\n}\n.tiles .tl.on[data-a]:after {\n  background:\n    radial-gradient(circle at 6.5vh, var(--es-on-acc) 1.92vh, transparent 2vh),\n    var(--es-acc);\n}\n.body .chip,\n.body .bt,\n.body .tn {\n  height: 7.8vh;\n  font-size: 2.95vh;\n  border-radius: 4vh;\n  border-color: transparent;\n}\n.body .chip.sel,\n.body .bt.go,\n.body .tn.sel {\n  background: var(--es-acc);\n  color: var(--es-on-acc);\n}\n.body .row.sel {\n  color: var(--es-acc);\n}\n.body .row.sel .r {\n  color: inherit;\n}\n.body .row[data-a=\"mroom\"],\n.body .row[data-a=\"wsource\"] {\n  padding-left: 2vh;\n  padding-right: 2vh;\n}\n.body .row[data-a=\"mroom\"].sel,\n.body .row[data-a=\"wsource\"].sel {\n  background: rgba(var(--es-acc-rgb), 0.12);\n  border-radius: 2vh;\n  border-color: transparent;\n}\n.body .row[data-a=\"wsource\"] .r {\n  font-size: 4vh;\n}\n.body:is([data-page=\"about\"], [data-page=\"names\"]) {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) 36vw;\n  align-items: start;\n  gap: 4vw;\n}\n.body .aboutDetails .info {\n  grid-template-columns: minmax(0, 1fr);\n  row-gap: 0;\n}\n.aboutDetails .kv span:last-child {\n  word-break: normal;\n}\n.aboutActions,\n.nameTools {\n  position: sticky;\n  top: 0;\n  border-left: 1px solid #ffffff24;\n  padding-left: 4vw;\n}\n.panel :is(.aboutActions, .nameTools) button,\n.panel button.settingsAction {\n  display: flex;\n  align-items: center;\n  gap: 2vh;\n  width: 100%;\n  min-height: 10vh;\n  padding: 1vh 3vh;\n  border-radius: 3vh;\n  margin-top: 1.6vh;\n  font-size: 3.45vh;\n  font-weight: 500;\n  background: #ffffff10;\n}\n.aboutActions ha-icon,\n.settingsAction ha-icon {\n  color: var(--es-acc);\n  --mdc-icon-size: 4.2vh;\n  width: 4.2vh;\n  height: 4.2vh;\n}\n.panel .aboutActions .install,\n.panel .nameTools [data-a=\"saveNames\"] {\n  justify-content: center;\n  background: var(--es-acc);\n  color: var(--es-on-acc);\n  padding-inline: 1vh;\n  font-weight: 600;\n}\n.aboutActions button:active,\n.settingsAction:active {\n  filter: brightness(1.3);\n}\n.body :is(.editNames, .soundLink) svg {\n  color: var(--es-acc);\n}\n.timerNames > div {\n  display: flex;\n  align-items: center;\n  gap: 2vh;\n  font-size: 3vh;\n}\n.timerNames button {\n  display: grid;\n  place-items: center;\n  background: #ffffff10;\n  border-radius: 5vh;\n  height: 8vh;\n  padding: 0 2.5vh;\n}\n.timerNames {\n  margin: 1vh 0;\n}\n.timerNames > div {\n  height: 10vh;\n  border-bottom: 1px solid #ffffff20;\n}\n.timerNames span {\n  font-variant-numeric: tabular-nums;\n  opacity: 0.75;\n}\n.timerNames button {\n  width: 8vh;\n  padding: 0;\n}\n.timerNames [data-a=\"moveUp\"] svg {\n  transform: rotate(180deg);\n}\n.timerNames input {\n  flex: 1;\n  min-width: 0;\n  font: inherit;\n  color: white;\n  background: #04102299;\n  border-radius: 2vh;\n  border: 1px solid #ffffff26;\n  padding: 1.5vh 2vh;\n}\n.panel.withStrip:not(.stripTop) {\n  padding-bottom: 10vh;\n}\n.panel.stripTop echo-timer-overlay {\n  top: 14vh;\n}\n.panel.stripTop .hd {\n  margin-bottom: 8vh;\n}\n.panel.quick.stripTop .rail,\n.panel.quick.stripTop .body {\n  margin-top: 23vh;\n}\n/* Reserve the strip without pushing the last Settings row off the Show 8. */\n.panel.quick.withStrip .rail {\n  margin-bottom: 0;\n}\n.panel.quick.withStrip .tab {\n  height: 7.9vh;\n}\n.panel.quick.withStrip .sl {\n  margin-block: 3.4vh;\n}\n.panel.withStrip:not(.quick) .body {\n  padding-bottom: 0;\n}\n.withStrip .body:is([data-page=\"general\"], [data-page=\"display\"], [data-page=\"alarms\"]) .sec {\n  margin-block: 0.7vh;\n}\n.withStrip .body:is([data-page=\"general\"], [data-page=\"display\"]) .chip {\n  height: 6.6vh;\n}\n.withStrip .body[data-page=\"alarms\"] .note {\n  margin-block: 0.7vh;\n}\n.withStrip .settingsColumns .sl {\n  margin-bottom: 0.7vh;\n}\n.withStrip .settingsColumns .tgrid {\n  max-height: 48vh;\n}\n.withStrip .settingsColumns .tgrid:has(+ .btns) {\n  max-height: 37vh;\n}\n.panel.withStrip .hd .bdg,\n.hd .bdg:empty {\n  display: none;\n}\n.hd .bdg {\n  position: absolute;\n  bottom: -0.15vh;\n  font-size: 2.2vh;\n  line-height: 1;\n  font-variant-numeric: tabular-nums;\n}\n.body .info {\n  column-gap: 6vw;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.body .kv {\n  gap: 2vh;\n  font-size: 2.8vh;\n  align-items: center;\n  overflow-wrap: anywhere;\n  padding: 1.6vh 0;\n}\n.body .kv span:last-child {\n  text-align: right;\n}\n.body details {\n  margin-top: 5vh;\n  font-size: 3vh;\n}\n.body summary {\n  cursor: pointer;\n  padding: 2vh 0;\n  color: var(--es-acc);\n}\n\n.settingsColumns {\n  align-items: start;\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 4vw;\n}\n.settingsColumns section {\n  min-width: 0;\n}\n.settingsColumns section + section {\n  border-left: 1px solid #ffffff21;\n  padding-left: 4vw;\n}\n.settingsColumns .row {\n  padding: 1.55vh 0;\n  gap: 1vh;\n}\n.settingsColumns .t {\n  overflow-wrap: anywhere;\n}\n.settingsColumns .row .t small {\n  line-height: 1.35;\n  margin-top: 0.8vh;\n}\n.settingsColumns .sw {\n  margin-left: 1vh;\n}\n.settingsColumns .tiles {\n  grid-template-columns: minmax(0, 1fr);\n}\n.settingsColumns .chip {\n  padding-inline: 1.65vh;\n}\n.settingsColumns .sl .lb {\n  flex-basis: 18vh;\n}\n.settingsColumns .slrow .lb {\n  display: none;\n}\n.settingsColumns .slrow .bt {\n  padding-inline: 1.8vh;\n}\n.settingsColumns .tiles .tl[data-a=\"clean\"]::after {\n  content: \"›\";\n  margin-left: auto;\n  font-size: 4vh;\n  color: var(--es-acc);\n}\n.body[data-page=\"general\"] .chips {\n  flex-direction: column;\n}\n.body[data-page=\"general\"] .chip {\n  height: 7.25vh;\n  justify-content: center;\n}\n.body:is([data-page=\"display\"], [data-page=\"general\"]) .sec:not(:first-child) {\n  margin-top: 2.2vh;\n}\n.body[data-page=\"display\"] .chips {\n  gap: 1vh;\n}\n.body[data-page=\"display\"] .chip {\n  height: 7.25vh;\n  font-size: 2.8vh;\n}\n.body[data-page=\"alarms\"] .sec:not(:first-child) {\n  margin-top: 1.7vh;\n}\n.body[data-page=\"alarms\"] .chips {\n  flex-wrap: nowrap;\n  gap: 0.7vh;\n}\n.body[data-page=\"alarms\"] .chip {\n  flex: 1 1 0;\n  padding: 0;\n  justify-content: center;\n  height: 7vh;\n  font-size: 2.65vh;\n}\n.settingsColumns .tgrid {\n  grid-template-columns: repeat(2,minmax(0,1fr));\n  gap: 0.9vh;\n  max-height: 54.4vh;\n  overflow-y: auto;\n}\n.settingsColumns .tn {\n  height: 7vh;\n  border-radius: 2vh;\n  font-size: 2.85vh;\n}\n.settingsColumns .tn.sel ha-icon {\n  color: inherit;\n}\n.settingsColumns .note {\n  line-height: 1.3;\n  margin: 1.5vh 0;\n}\n.body[data-page=\"alarms\"] .row {\n  min-height: 8vh;\n  padding-block: 1vh;\n  margin-top: 1vh;\n  border: none;\n}\n.shortcutPreview {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0,1fr));\n  gap: 1.5vh;\n  font-size: 3.5vh;\n  margin-bottom: 3vh;\n}\n.shortcutPreview span {\n  padding: 2.4vh 0;\n  overflow-wrap: anywhere;\n  border-bottom: 1px solid #ffffff20;\n}\n.settingsAction:is(.editNames, .soundLink) {\n  justify-content: space-between;\n}\n:is(.editNames, .soundLink) svg {\n  width: 4vh;\n  height: 4vh;\n}\n.settingsColumns .alarm {\n  margin: 3vh 0;\n}\n.settingsColumns .row[data-a=\"wsource\"] .r {\n  white-space: nowrap;\n}\n\n/* Keep playback and forecast switches in reach with long source lists. */\n.body:is([data-page=\"media\"], [data-page=\"weather\"]) .settingsColumns section + section {\n  position: sticky;\n  top: 0;\n}\n.settingsColumns .tgrid:has(+ .btns) {\n  max-height: 44vh;\n}\n\n.th:not(.sel) .ck {\n  display: none;\n}\n.themeNotice {\n  position: fixed;\n  z-index: 5;\n  top: 7.5vh;\n  left: 46%;\n  transform: translate(-50%, -50%);\n  padding: 1.3vh 2.4vh;\n  border: 1px solid var(--es-acc);\n  border-radius: 4vh;\n  background: var(--es-base);\n  color: var(--es-acc);\n  font-size: 3vh;\n  font-weight: 600;\n  pointer-events: none;\n}\n\n/* Ten Settings destinations remain reachable above a three-timer strip. */\n.quick .tab { height: 7.9vh; }\n.panel.quick.withStrip .tab { height: 7.25vh; }\n.soundTabs {\n  display: flex;\n  width: fit-content;\n  gap: .4vh;\n  border-radius: 5vh;\n  padding: .5vh;\n  background: #04081766;\n  margin: 0 0 2.7vh;\n}\n.panel .soundTabs button, .panel .soundAction {\n  font-size: 3vh;\n  font-weight: 550;\n  border-radius: 4vh;\n  color: white;\n  padding: 0 3vh;\n  height: 7.7vh;\n  background: transparent;\n  border: none;\n}\n.soundTabs button[aria-pressed=true] {\n  color: var(--es-on-acc);\n  background: var(--es-acc);\n}\n.panel .soundAction {\n  background: #ffffff16;\n  color: var(--es-acc);\n  margin-right: 1.3vh;\n  margin-top: .8vh;\n}\n.body[data-page=sound] .sl {\n  display: grid;\n  grid-template-columns: 5.6vh 1fr;\n  grid-template-rows: 5.2vh 6.8vh;\n  margin: 0 0 1vh;\n}\n.body[data-page=sound] .sl .lb {\n  font-size: 3.4vh;\n  font-weight: 550;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  padding-right: 11vh;\n}\n.body[data-page=sound] .track { grid-column: 1 / -1; margin: 0 1.8vh; }\n.body[data-page=sound] .track .v { right: -1.8vh; top: -6.3vh; bottom:auto; font-size: 3.4vh; }\n.body[data-page=sound] .row { margin-bottom: 1vh; }\n.body[data-page=sound] .note { margin:0 0 2.1vh; line-height:1.3; font-size: 2.55vh; opacity:.83; overflow-wrap:anywhere; }\n.musicProblem, .soundError { padding: 1vh 0; font-size: 3vh; color: var(--es-acc); }\n.soundError .soundAction { margin-left: 2vh; }\n\n.panel .soundTabs { width:100%; box-sizing:border-box; }\n.panel .soundTabs button { flex:auto; white-space:nowrap; }\n.body[data-page=sound] .sec { font-size:2.35vh; margin:1.5vh 0 1.4vh; }\n.body[data-page=sound] .sec:first-child { margin-top:0; }\n.body[data-page=sound] .row { min-height:8vh; }\n.body[data-page=sound] .soundAction { margin:0; }\n.body[data-page=sound] .settingsColumns { margin-top:3vh; }\n.soundInfo { border-top:1px solid #ffffff20; margin-top:2vh; padding-top:1vh; }\n.panel .soundPair { display:flex; align-items:center; justify-content:space-between; margin-bottom:3.5vh; }\n.soundPair .summaryLabel { display:flex; align-items:center; gap:1.5vh; font-size:4.3vh; font-weight:550; }\n.soundPair .summaryLabel svg { color:var(--es-acc); width:4vh; }\n.panel .soundPair .soundAction { min-width:22vh; padding:0 2.4vh; }\n.body[data-page=sound] .soundPair ~ .row { min-height:14vh; box-sizing:border-box; margin-bottom:3vh; }\n.sixLevels { display:flex; justify-content:space-between; align-items:center; font-size:3.4vh; height:5.2vh; font-weight:550; }\n.sixLevels strong { font-weight:550; color:var(--es-acc); }\n.body[data-page=sound] .sixLevels + .alarmLevels { margin-top:0; margin-bottom:.1vh; }\n.alarmLevels {\n  display:grid;\n  grid-template-columns:repeat(6,minmax(0,1fr));\n  gap:.75vh;\n  flex:1;\n  margin:.7vh 0 1.3vh;\n}\n.panel .alarmLevels button {\n  border-radius:1.8vh;\n  height:7.7vh;\n  font-size:3.2vh;\n  font-weight:600;\n  background:#ffffff16;\n}\n.panel .alarmLevels button[aria-pressed=true] {\n  background:var(--es-acc);\n  color:var(--es-on-acc);\n}\n\n/* One-tap timer controls */\n.presetList span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.presetList b{font-variant-numeric:tabular-nums;color:var(--accent,var(--es-acc));font-weight:550;letter-spacing:-.1vh}\n.presetList{display:grid;gap:1.1vh}\n.panel .presetList button{display:flex;align-items:center;gap:2vh;min-width:0;padding:0 2.5vh;height:9vh;border-radius:2.5vh;font-size:3.6vh;background:#ffffff11}\n.presetList b{margin-left:auto;color:var(--es-acc)}\n.presetList svg{width:3vh;opacity:.8}\n.body[data-page=timers] .sl{display:flex;flex-direction:column;align-items:stretch;gap:2vh}\n.body[data-page=timers] .sl .lb{flex:auto}\n.body[data-page=timers] .sl svg{display:none}\n.body[data-page=timers] .soundAction{margin-bottom:1.5vh}\n.body[data-page=alarms] .sec {margin-bottom:1.1vh}\n.body[data-page=timers] .track {margin-left:1.6vh}\n\n.presetEditor {width:68vh;padding:3vh 4vh;background:linear-gradient(125deg,#243040,#101929 76%);border:1px solid #ffffff45;border-radius:4vh;color:white;box-shadow:0 4vh 15vh #0009;text-align:center;font-size:3vh}\n.presetEditor::backdrop{background:#020817ab}\n.presetEditor h2{font-size:4vh;margin:0 0 2vh}\n.presetEditor strong{display:block;font-size:5.5vh;font-variant-numeric:tabular-nums;margin-top:1vh}\n.presetEditor button{background:#ffffff16;color:white;font:inherit;min-height:8vh;border:0;border-radius:2vh}\n.presetEditor button.save{background:var(--es-acc);color:#101929;font-weight:600}\n.presetEditor button:disabled{opacity:.45}\n.presetHeading{display:flex;align-items:center;justify-content:space-between;margin-bottom:1vh}\n.panel .presetHeading .editNames{background:#ffffff16;border:0;border-radius:5vh;font-weight:600;width:auto;padding:0 2vh;min-height:6.5vh;font-size:2.8vh;color:var(--es-acc)}\n.panel .presetList button{height:8.5vh}\n.presetEditor input{width:100%;box-sizing:border-box;height:7vh;background:#ffffff12;color:white;font:inherit;text-align:center;border:1px solid #fff4;border-radius:1.5vh}\n.presetEditor .units{font-size:2.3vh;color:var(--es-acc)}\n.presetEditor .keys,.presetEditor .nums,.presetEditor .actions{display:grid;grid-template-columns:repeat(3,1fr);gap:1vh;margin-top:2vh}\n.presetEditor .nums{grid-template-columns:repeat(4,minmax(0,1fr))}\n.presetEditor .actions{grid-template-columns:1fr 1.5fr}\n/* Preserve the padded touch area around the thin visible track. */\n.body .track input.nativeRange {\n  top: -1.7vh;\n  height: calc(100% + 3.4vh);\n}\n","alerts":":host(:not(.finished)) {\n  top: auto;\n  bottom: 1vh;\n  left: 2.8vw;\n  right: 2.8vw;\n}\n:host(:not(.finished)) .box {\n  max-width: none;\n  display: flex;\n  align-items: center;\n  gap: 3vh;\n  padding: 0 2vh;\n  box-shadow: none;\n  border-radius: 2vh;\n  background: #051123d9;\n  font-size: 3vh;\n}\n.box .t {\n  flex: 1;\n  gap: 1.6vh;\n  min-width: 0;\n  position: relative;\n  border: none !important;\n  height: 6.4vh;\n  padding: 0.5vh 0;\n  color: var(--es-acc);\n}\n.box .t:nth-child(2) {\n  color: #79e1d4;\n}\n.box .t:nth-child(3) {\n  color: #bba2ff;\n}\n.box .nm {\n  font-size: 3vh;\n  font-weight: 550;\n  opacity: 1;\n  flex: 1;\n}\n.box .tm {\n  font-size: 4.6vh;\n  color: white;\n  letter-spacing: -0.15vh;\n  font-weight: 550;\n}\n.box i {\n  position: absolute;\n  bottom: 0;\n  height: 0.5vh;\n  background: currentColor;\n  border-radius: 1vh;\n}\n:host(.finished) {\n  position: fixed;\n  inset: 0;\n  display: grid;\n  place-items: center;\n  background: #020817b5;\n  backdrop-filter: blur(8px);\n  z-index: 900;\n}\n:host(.finished) .box {\n  width: 74vw;\n  max-width: none;\n  padding: 4vh;\n  border: 2px solid var(--es-acc);\n  font-size: 4vh;\n  cursor: default;\n}\n.finishTitle {\n  font-size: 4.4vh;\n  color: var(--es-acc);\n  margin-bottom: 3vh;\n}\n.doneList {\n  overflow: auto;\n  max-height: 53vh;\n}\n.doneList,\n.doneList * {\n  touch-action: pan-y !important;\n}\n.finishedRow {\n  display: flex;\n  gap: 2vh;\n  align-items: center;\n  border-top: 1px solid #ffffff26;\n  padding: 3vh 0;\n}\n.finishedRow strong {\n  flex: 1;\n  font-size: 6.4vh;\n  overflow-wrap: anywhere;\n}\n.box button {\n  font: inherit;\n  padding: 2vh 4vh;\n  border-radius: 6vh;\n  border: 0;\n  background: #ffffff18;\n  color: white;\n}\n.box button:last-child {\n  color: var(--es-on-acc);\n  background: var(--es-acc);\n}\n.box > button {\n  width: 100%;\n}\n.snooze {\n  display: flex;\n  align-items: center;\n  gap: 2vh;\n  height: 7.4vh;\n}\n.snooze button {\n  font-size: 2.8vh;\n  padding: 1vh 2.5vh;\n}\n:host(.custom.top-right:not(.finished)),\n:host(.custom.top-left:not(.finished)) {\n  top: 12vh;\n  bottom: auto;\n}\n:host(.custom:not(.finished)) .box {\n  width: fit-content;\n  min-width: 36vw;\n  max-width: 100%;\n}\n:host(.custom.top-right) .box,\n:host(.custom.bottom-right) .box {\n  margin-left: auto;\n}\n.wrap .panel {\n  flex-direction: row;\n  border: 2px solid var(--c);\n  background: radial-gradient(ellipse at top right, var(--c22), transparent 64%), var(--es-base, #101d2e);\n  max-height: 87vh;\n}\n.beacon {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n  min-width: 0;\n  padding: 2vh;\n}\n.beacon .bar {\n  display: none;\n}\n.beacon .ic {\n  border-radius: 50%;\n  width: 10vh;\n  height: 10vh;\n  background: var(--c14);\n  box-shadow: 0 0 0 1.1vh var(--c14);\n}\n.beacon .hd {\n  gap: 3vh;\n}\n.beacon .title {\n  font-size: 5.3vh;\n  letter-spacing: -0.1vh;\n  font-weight: 600;\n}\n.beacon .kick {\n  font-size: 2.7vh;\n}\n.beacon .body {\n  font-size: 3.45vh;\n  overflow-wrap: anywhere;\n}\n.wrap nav {\n  width: 26vw;\n  flex: none;\n  overflow: auto;\n  max-height: 80vh;\n  padding: 2.4vh;\n  background: #02081355;\n  border-right: 1px solid #ffffff26;\n}\n.wrap nav,\n.wrap nav * {\n  touch-action: pan-y !important;\n}\n.wrap nav button {\n  display: block;\n  text-align: left;\n  border: 1px solid transparent;\n  border-radius: 2vh;\n  background: none;\n  color: white;\n  font: 500 3.1vh/1.28 inherit;\n  font-family: inherit;\n  font-size: 3.1vh;\n  padding: 2vh;\n  width: 100%;\n  cursor: pointer;\n}\n.wrap nav button.picked {\n  border-color: var(--tone);\n  background: #ffffff0d;\n}\n.wrap nav small {\n  display: block;\n  color: var(--tone);\n  text-transform: uppercase;\n  letter-spacing: 0.1em;\n  font-size: 2.3vh;\n  margin-bottom: 1vh;\n}\n"};
  let serial = 0;

  const lunarNames = [
    "New moon",
    "Waxing crescent",
    "First quarter",
    "Waxing gibbous",
    "Full moon",
    "Waning gibbous",
    "Last quarter",
    "Waning crescent",
  ];
  const fractions = [0, 0.22, 0.5, 0.78, 1, 0.78, 0.5, 0.22];
  function moonIcon(i, size) {
    const id = "moonTone" + ++serial,
      f = fractions[i],
      rx = Math.abs(1 - 2 * f) * 10;
    const shift = i === 1 || i === 7 ? -3 : i === 2 || i === 6 ? -4 : 0;
    const shape =
      i === 0
        ? '<circle cx="12" cy="12" r="9.8" stroke-dasharray="3.15 3"/>'
        : i === 4
          ? '<circle cx="12" cy="12" r="10"/><path d="M6 12a6 6 0 0 0 3 5.2"/>'
          : '<path d="M12 2A10 10 0 0 1 12 22A' +
            rx +
            " 10 0 0 " +
            Number(f > 0.5) +
            ' 12 2Z" transform="' +
            (i > 4 ? "translate(24 0) scale(-1 1)" : "") +
            " translate(" +
            shift +
            ' 0)"/>';
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" role="img" aria-label="${lunarNames[i]}"><defs><linearGradient id="${id}" x2=".28" y2="1"><stop stop-color="#f5efff"/><stop offset="1" stop-color="#a499ff"/></linearGradient></defs><g fill="none" stroke="url(#${id})" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${shape}</g></svg>`;
  }
  function lunarDisc(i, size, x = 0, y = 0) {
    const f = fractions[i],
      rx = Math.abs(1 - 2 * f) * 46;
    const path =
      "M50 4A46 46 0 0 1 50 96A" + rx + " 46 0 0 " + Number(f > 0.5) + " 50 4Z";
    return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 100 100" role="img" aria-label="${lunarNames[i]}"><circle cx="50" cy="50" r="46" fill="#223451" stroke="#91a7cc" stroke-width="2.5"/><path d="${path}" fill="#fff4cf" transform="${i > 4 ? "translate(100) scale(-1 1)" : ""}"/><g fill="#7686a6" opacity=".19"><circle cx="33" cy="39" r="9"/><circle cx="60" cy="65" r="10"/><circle cx="68" cy="33" r="6"/><circle cx="41" cy="71" r="5"/></g></svg>`;
  }
  function solar(up) {
    const id = "sol" + ++serial,
      a = up ? "#fff78d" : "#ffbb86",
      b = up ? "#ffa522" : "#ff6856";
    const orb = `<path d="M18 15a9 9 0 1 1 0 18a9 9 0 1 1 0-18ZM18 5v4M18 39v4M2 24h2M5 11l2.5 2.5M5 37l2.5-2.5M31 11l-2.5 2.5M31 37l-2.5-2.5${up ? "M33 21l6.5-7 6.5 7M39.5 14v21" : "M33 27l6.5 7 6.5-7M39.5 34V13"}" fill="none" stroke="url(#${id})" stroke-width="4"/>`;
    return `<svg width="48" height="48" viewBox="0 0 48 48" stroke-linejoin="round" stroke-linecap="round" role="img" aria-label="${up ? "Sunrise" : "Sunset"}"><defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>${orb}</svg>`;
  }

  function moonIndex(state) {
    if (!state) return -1;
    const name = state.state.replace(/_/g, " ").toLowerCase();
    return lunarNames.findIndex((n) => n.toLowerCase() === name);
  }
  // Seven fixed placements across Weather and Media. Reuse their seeded geometry.
  const palmCache = new Map();
  function palms(x, y, s, flip = 1, fill = "#100c2c") {
    const key = [x, y, s, flip, fill].join("/");
    if (palmCache.has(key)) return palmCache.get(key);
    let seed = Math.floor(x * 39 + y * 91),
      crown = "";
    const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const xy = (x, y) =>
      Math.round(x * 10) / 10 + " " + Math.round(y * 10) / 10;
    for (const [angle, len, bend] of [
      [-147, 83, 62],
      [-116, 99, 53],
      [-74, 93, 48],
      [-35, 110, 59],
      [9, 127, 52],
      [40, 117, 56],
      [65, 85, 32],
      [119, 93, 33],
      [148, 116, 60],
      [176, 120, 42],
    ]) {
      const theta = ((angle + r() * 13 - 7) * Math.PI) / 180,
        sign = Math.cos(theta) > 0 ? 1 : -1;
      const ax = len * Math.cos(theta),
        ay = len * Math.sin(theta),
        cx = ax * 0.55 + sign * bend * 0.19,
        cy = ay * 0.5 - bend;
      const point = (t) => [
        2 * cx * t * (1 - t) + ax * t * t,
        2 * cy * t * (1 - t) + ay * t * t,
      ];
      crown +=
        '<path d="M0 3Q' +
        xy(cx, cy - 4) +
        " " +
        xy(ax, ay) +
        "Q" +
        xy(cx, cy + 3) +
        ' 0 5Z"/>';
      // Group leaflets by side to keep the winding direction consistent.
      const blades = { 1: "", "-1": "" };
      for (let j = 1; j <= 24; j++) {
        const t = j / 26,
          [u, v] = point(t),
          [uu, vv] = point(t + 0.053);
        const h =
          (10 + 19 * Math.sin(t * Math.PI)) *
          (1.18 - t * 0.46) *
          (0.61 + r() * 0.62);
        const deltaX = uu - u,
          deltaY = vv - v,
          mag = Math.hypot(deltaX, deltaY);
        for (const side of [1, -1]) {
          if (r() < 0.12) continue;
          const dir = Math.atan2(deltaY, deltaX) + side * (1.25 - t * 0.79);
          const l = h * (side === sign ? 1 : 0.58);
          const end = xy(
            u + Math.cos(dir) * l,
            v + Math.sin(dir) * l + l * 0.48,
          );
          const mid = xy(
            u + Math.cos(dir) * l * 0.48,
            v + Math.sin(dir) * l * 0.46,
          );
          blades[side] +=
            "M" +
            xy(u, v) +
            "Q" +
            mid +
            " " +
            end +
            "Q" +
            xy(uu + Math.cos(dir) * l * 0.34, vv + Math.sin(dir) * l * 0.33) +
            " " +
            xy(uu, vv) +
            "Z";
        }
      }
      crown += `<path d="${blades[1]}"/><path d="${blades[-1]}"/>`;
    }
    const lean = 54 + 42 * r();
    const tree = `<g transform="translate(${x} ${y}) scale(${flip * s} ${s})" fill="${fill}"><path d="M${lean} 240Q-18 59-4 0L4 0Q-7 66 ${lean + 20} 240Z"/><path d="M${lean} 240Q-18 59-4 0" fill="none" stroke="#f26fa2" stroke-width="2" opacity=".45"/><g transform="rotate(${r() * 26 - 13})">${crown}</g><ellipse cy="6" rx="11" ry="12"/></g>`;
    palmCache.set(key, tree);
    return tree;
  }

  // A fixed seed keeps the sky still when the card reconnects.
  function soundscape(theme, phase) {
    const palettes = {
      midnight: [
        "#161e40",
        "#674c84",
        "#fc8977",
        "#ffd88a",
        "#92557c",
        "#573f77",
        "#2c3460",
        "#112236",
      ],
      ocean: [
        "#0b203c",
        "#226080",
        "#66c8bd",
        "#ffdab2",
        "#397a90",
        "#255b72",
        "#153e57",
        "#052332",
      ],
      ember: [
        "#291c35",
        "#863f50",
        "#f4754a",
        "#ffce83",
        "#b54e39",
        "#823738",
        "#542736",
        "#221820",
      ],
      vapor: [
        "#160d40",
        "#63228b",
        "#ff62b7",
        "#ffb285",
        "#b146a6",
        "#692f90",
        "#302476",
        "#130e34",
      ],
    };
    const [top, mid, sky, horizon, ...layers] =
      palettes[theme] || palettes.midnight;
    const night = phase === "night";
    const light = night ? "#d9ebff" : "#ffedae";
    const accent =
      { ocean: "#84f5ed", ember: "#ffb082", vapor: "#66efff" }[theme] ||
      "#ffc78d";
    const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
    let seed = 2048;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const waves = layers
      .map((fill, k) => {
        const curve = many(141, (i) => {
          const x = i * 5;
          let y =
            445 +
            k * 40 +
            40 * Math.sin(x * 0.012 + 0.9 * k) +
            23 * Math.sin(x * 0.02 + k) +
            6 * Math.sin(x * 0.047 + k);
          if (theme === "ocean")
            y =
              460 +
              k * 33 +
              16 * Math.sin(x * 0.023 + k) +
              8 * Math.sin(x * 0.036 + k);
          if (theme === "vapor") y = 460 + k * 35 + 12 * Math.sin(x * 0.012 + k);
          if (theme === "ember")
            y =
              430 +
              k * 41 +
              37 * Math.tanh(Math.sin(x * 0.022 + k) * 4) +
              9 * Math.cos(x * 0.05);
          return (i ? "L" : "M") + x + " " + Math.round(y);
        });
        const id = "soundRidge" + k;
        return (
          '<path id="' +
          id +
          '" d="' +
          curve +
          '" fill="none"/><path d="' +
          curve +
          'V890H0Z" fill="' +
          fill +
          '"/>' +
          many(
            12,
            (i) =>
              '<use href="#' +
              id +
              '" y="' +
              i * 6 +
              '" stroke="url(#soundEdge)" stroke-width="1.25" opacity="' +
              (0.84 - i * 0.054).toFixed(2) +
              '"/>',
          )
        );
      })
      .join("");
    let landmark = "";
    if (theme === "vapor")
      landmark = palms(115, 453, 0.61, -1) + palms(169, 484, 0.43, -1);
    if (theme === "ocean")
      landmark =
        '<path fill="#16374b" d="M68 489l24-53 13-5 18-24 21 5 29 25 7 52ZM204 492l19-44 15 3 12 41Z"/>';
    if (theme === "ember")
      landmark =
        '<path d="M111 530V411m0 58q-35 0-35-25v-20m35 64q37 0 37-28v-17" stroke="#462239" stroke-width="14" stroke-linecap="round" fill="none"/>';
    const y = phase === "afternoon" ? 335 : 410;
    return `<svg viewBox="0 0 700 890" preserveAspectRatio="none" aria-hidden="true">
        <defs>
         <linearGradient id="soundSky" x2=".15" y2="1">
           <stop stop-color="${top}"/><stop offset=".3" stop-color="${night ? layers[2] : mid}"/>
           <stop offset=".49" stop-color="${night ? mid : sky}"/><stop offset=".62" stop-color="${night ? layers[0] : horizon}"/>
           <stop offset="1" stop-color="${layers[3]}"/>
         </linearGradient>
         <linearGradient id="soundEdge"><stop stop-color="${sky}"/><stop offset=".55" stop-color="${night ? light : horizon}"/><stop offset="1" stop-color="${accent}"/></linearGradient>
       <radialGradient id="soundGlow"><stop stop-color="${light}"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient>
        </defs>
        <path fill="url(#soundSky)" d="M0 0H700V890H0Z"/>
        ${many(80, () => '<circle cx="' + Math.round(700 * random()) + '" cy="' + Math.round(random() * 375) + '" r="' + (random() * 1.3 + 0.3).toFixed(1) + '" fill="#fff4cb" opacity="' + random().toFixed(2) + '"/>')}
        <circle cx="406" cy="${y}" r="220" fill="url(#soundGlow)" opacity="${night ? 0.35 : 0.85}"/>
        <circle cx="406" cy="${y}" r="${night ? 59 : 83}" fill="${light}"/>
        ${waves}${landmark}
      </svg>
      <canvas class="soundWave soundBars" width="700" height="140" data-accent="${accent}" aria-hidden="true"></canvas>`;
  }

  // One small backing store, independent of the landscape and device pixel
  // ratio. Reuse the gradient instead of parsing SVG path data every frame.
  function soundBars(canvas) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return () => {};
    const color = canvas.dataset.accent;
    const fade = ctx.createLinearGradient(0, 0, 648, 0);
    fade.addColorStop(.48, color);
    fade.addColorStop(.81, color + "00");
    ctx.strokeStyle = fade;
    ctx.lineWidth = 3.1;
    ctx.lineCap = "round";
    ctx.globalAlpha = .9;
    return function draw(t) {
      ctx.clearRect(0, 0, 700, 140);
      ctx.beginPath();
      for (let i = 0; i < 109; i++) {
        const swell = Math.sin(i * 0.096 - t * 0.82);
        const detail = Math.sin(i * 0.38 + t * 0.7);
        const h = Math.round(
          2 +
            detail *
              detail *
              (10 + 53 * swell ** 4) *
              (0.71 + 0.29 * Math.cos(i * 2.7 + t * 1.5)),
        );
        ctx.moveTo(i * 6, 70 - h);
        ctx.lineTo(i * 6, 70 + h);
      }
      ctx.stroke();
    };
  }

  // Identical tiles slide together. Keep precipitation out of the
  // landscape SVG so the WebView can composite it without painting the scenery.
  function precipitation(sky, wet, vapor, hail) {
    const old = sky.nextElementSibling;
    if (old?.classList.contains("precipLayer")) old.remove();
    if (![3, 4, 6].includes(wet)) return;
    const frozen = wet === 6;
    let seed = 8137;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    // Rotating snow covers the masked sky with narrower tiles than skewed rain.
    const snow = frozen && !hail;
    const width = snow ? 1152 : 1536;
    const d = Array.from({ length: hail ? 130 : snow ? 153 : 276 }, () => {
      const x = Math.round(width * random()), y = Math.floor(420 * random());
      const r = snow ? 1 + Math.floor(5 * random() ** 1.7) : 2 + Math.floor(2 * random());
      const mark = frozen
        ? `m-${r} 0a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 -${2*r} 0`
        : "v17";
      // Wrap marks crossing either edge of the tile.
      return `M${x} ${y}${mark}` +
        (y > 401 ? `M${x} ${y-420}${mark}` : "") +
        (frozen && y < r ? `M${x} ${y+420}${mark}` : "");
    }).join("");
    const paint = hail ? 'fill="#cceaff" opacity=".96"'
      : frozen ? 'fill="white" opacity=".85"'
      : `fill="none" stroke="${vapor ? "#87eaff" : "#cbebff"}" stroke-width="1.7" opacity="${vapor ? .54 : .38}"`;
    const tile = `<svg viewBox="0 0 ${width} 420" preserveAspectRatio="none"><path ${paint} d="${d}"/></svg>`;
    const kind = hail ? "hail" : frozen ? "flakes" : "showers";
    sky.insertAdjacentHTML("afterend", `<div class="precipLayer" aria-hidden="true"><div class="precipSlant${snow ? ' snowDrift' : ''}"><div class="${kind}">${tile.repeat(snow ? 4 : 2)}</div></div></div>`);
  }

  // Keep only the current forecast and the neutral Clock/Climate scene.
  // Draw vectors immediately on a cold visit. Flatten detailed terrain once,
  // off the navigation path, for the next visit. The sky and moving clouds
  // remain separate, and settings thumbnails never populate the cache.
  const scenes = new Map();
  // LineageOS reports 962 × 602 CSS pixels at ~1.33x on a 1280 × 800 panel.
  function cacheLandscape() {
    const scale = window.devicePixelRatio || 1;
    return (innerWidth === 1280 && innerHeight === 800) ||
      (Math.abs(innerWidth * scale - 1280) <= 4 && Math.abs(innerHeight * scale - 800) <= 4);
  }
  function rememberScene(node, sig, sky, terrain, preview) {
    node.innerHTML = sky + terrain;
    if (preview || !cacheLandscape()) return;
    const entry = { sky, terrain };
    scenes.set(sig, entry);
    if (scenes.size > 2) {
      const oldest = scenes.keys().next().value;
      const evicted = scenes.get(oldest);
      scenes.delete(oldest);
      if (evicted.url) URL.revokeObjectURL(evicted.url);
    }
    const prepare = async () => {
      if (scenes.get(sig) !== entry) return;
      const image = new Image();
      const defs = sky.slice(0, sky.indexOf("</defs>") + 7);
      const source = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="800">${defs}${terrain}</svg>`;
      const url = URL.createObjectURL(new Blob([source], {type: "image/svg+xml"}));
      try {
        image.src = url;
        await image.decode();
        if (scenes.get(sig) !== entry) return;
        const canvas = document.createElement("canvas");
        canvas.width = 1280;
        canvas.height = 800;
        canvas.getContext("2d").drawImage(image, 0, 0);
        canvas.toBlob(blob => {
          if (!blob || scenes.get(sig) !== entry) return;
          entry.url = URL.createObjectURL(blob);
          entry.terrain = `<image width="1280" height="800" href="${entry.url}"/>`;
        });
      } catch {
        // The vector entry remains usable if the WebView blocks local images.
      } finally {
        URL.revokeObjectURL(url);
      }
    };
    if (window.requestIdleCallback) requestIdleCallback(prepare);
    else setTimeout(prepare, 350);
  }

  function landscape(node, hass, condition, moon, animated, preview) {
    const sun = hass && hass.states["sun.sun"],
      a = sun && sun.attributes;
    const afterDark = sun
      ? sun.state === "below_horizon"
      : condition === "clear-night" ||
        new Date().getHours() < 6 ||
        new Date().getHours() >= 20;
    const phase = preview
      ? 2
      : a &&
          a.elevation != null &&
          Math.abs(a.elevation) < 6 &&
          typeof a.rising === "boolean"
        ? a.rising
          ? 0
          : 2
        : afterDark
          ? 3
          : 1;
    const wet =
      {
        partlycloudy: 1,
        "windy-variant": 1,
        cloudy: 2,
        rainy: 3,
        pouring: 3,
        lightning: 4,
        "lightning-rainy": 4,
        fog: 5,
        snowy: 6,
        "snowy-rainy": 6,
        hail: 6,
      }[condition] || 0;
    const palette = preview || window.EchoShow.theme().name;
    const lunarIndex = Math.max(0, moonIndex(moon));
    const hail = condition === "hail";
    const sig = [phase, hail ? "hail" : wet, palette, lunarIndex, animated].join("/");
    if (node.dataset.scene === sig) return;
    node.dataset.scene = sig;
    precipitation(node, wet, palette === "Vapor", hail);
    node.classList.toggle("moving", !!animated);
    const cached = !preview && cacheLandscape() && scenes.get(sig);
    if (cached) {
      scenes.delete(sig);
      scenes.set(sig, cached);
      node.innerHTML = cached.sky + cached.terrain;
      if (cached.url) {
        const bitmap = node.querySelector("image");
        bitmap.addEventListener("error", () => {
          // A WebView can discard a resource when an off-screen card returns.
          if (bitmap.parentNode !== node) return;
          if (scenes.get(sig) === cached) {
            URL.revokeObjectURL(cached.url);
            scenes.delete(sig);
          }
          delete node.dataset.scene;
          landscape(node, {states: {"sun.sun": sun}}, condition, moon, animated, preview);
        }, { once: true });
      }
      return;
    }
    function vaporSky(node) {
      const night = phase === 3,
        cloud = wet > 1;
      const [a, b, c, d] = [
        ["#241058", "#be47df", "#ff8e96", "#fff993"],
        ["#112673", "#198fce", "#53fff3", "#fff6ad"],
        ["#190c49", "#7c22c6", "#ff4195", "#ffbd65"],
        ["#08082b", "#261267", "#6c29b5", "#ff55c7"],
      ][phase];
      const x = phase === 0 ? 865 : 942,
        y = phase === 1 ? 161 : 181;
      let seed = 932;
      const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
      const grad = (id, colors, h = false) =>
        '<linearGradient id="' +
        id +
        '" x2="' +
        Number(h) +
        '" y2="' +
        Number(!h) +
        '">' +
        colors
          .map(
            (v, i) =>
              '<stop offset="' +
              i / (colors.length - 1) +
              '" stop-color="' +
              v +
              '"/>',
          )
          .join("") +
        "</linearGradient>";
      let s = `<defs>
 ${grad("vsky", [a, b, c, d])}${grad("vsea", [night ? "#7829bb" : "#cc38ac", "#5533bd", "#171957", "#090e2f"])}
 ${grad("vsun", ["#fff99e", "#ffac68", "#ff3987"])}
 <radialGradient id="vlight"><stop stop-color="${night ? "#90ffff" : "#ff994d"}" stop-opacity=".73"/><stop offset="1" stop-color="${night ? "#884cff" : "#ff269d"}" stop-opacity="0"/></radialGradient>
 <linearGradient id="vtext"><stop stop-color="#080820"/><stop offset=".34" stop-color="#140d37" stop-opacity=".94"/><stop offset=".65" stop-color="#230b4b" stop-opacity=".04"/></linearGradient>
 <linearGradient id="vfloor" x2="0" y2="1"><stop stop-color="#100927" stop-opacity="0"/><stop offset=".33" stop-color="#100927" stop-opacity=".8"/><stop offset="1" stop-color="#080721"/></linearGradient>
 <mask id="vscan"><rect width="1280" height="800" fill="white"/>${many(10, (i) => `<rect fill="black" width="1280" y="${y - 25 + i * 10}" height="${1.25 + i * 0.72}"/>`)}</mask>
 </defs>
 <rect width="1280" height="227" fill="url(#vsky)"/><ellipse cx="${x}" cy="${y}" rx="320" ry="260" fill="url(#vlight)"/>`;
      if (!cloud)
        s +=
          many(
            night ? 100 : 38,
            () =>
              `<circle cx="${480 + r() * 800}" cy="${r() * 152}" r="${0.6 + r()}" opacity="${0.4 + r() * 0.5}" fill="#dafaff"/>`,
          ) +
          many(
            7,
            () =>
              `<path transform="translate(${520 + r() * 710} ${30 + r() * 136}) scale(${0.4 + r() * 0.65})" fill="#fff" d="M-7 0Q0 0 0-12Q0 0 7 0Q0 0 0 12Q0 0-7 0"/>`,
          );
      if (!cloud)
        s += night
          ? lunarIndex
            ? lunarDisc(lunarIndex, 90, 903, 107)
            : ""
          : `<circle cx="${x}" cy="${y}" r="${phase === 1 ? 58 : 80}" fill="url(#vsun)" mask="url(#vscan)"/>`;
      if (wet === 1) {
        // Backlit cloud banks flank the disc, drifting together above the palms.
        const colors = [
          ["#fff1c5", "#fb96cf", "#a14cbe"],
          ["#edffff", "#99e6ff", "#7576e1"],
          ["#ffe599", "#ff94c6", "#903dcc"],
          ["#96eaff", "#9476e9", "#372076"],
        ][phase];
        s += `<defs>${grad("vcloud", colors)}</defs>
          <g class="breeze vaporClouds" fill="url(#vcloud)">
            <path d="M554 141Q591 129 626 129Q650 101 688 116C712 71 790 77 806 117Q828 107 856 127Q898 128 929 141Q717 155 554 141Z"/>
            <path d="M934 167Q965 151 1002 153Q1015 124 1046 132C1076 86 1146 98 1161 136Q1198 117 1226 143Q1271 139 1310 165Q1120 178 934 167Z"/>
            <path opacity=".76" d="M676 190Q704 180 727 181Q757 151 794 176Q812 168 837 182L898 189Q764 198 676 190Z"/>
          </g>`;
      }
      if (cloud)
        s +=
          '<rect width="1280" height="228" fill="#17113b" opacity=".51"/><g class="breeze" opacity=".85">' +
          many(
            4,
            (i) =>
              `<path transform="translate(${400 + i * 245} ${(i % 2) * 28})" fill="#342059" d="M-45 157q46-53 101-41q72-64 160-8q57-19 126 21l90 17Z"/>`,
          ) +
          "</g>";
      if (wet === 4)
        s +=
          '<path d="M901 101l53 65-31-6 54 67-90-89 36 9z" fill="#fff6ae"/>';
      const sky = s;
      s =
        '<rect y="226" width="1280" height="574" fill="#0f0a2a"/><rect y="226" width="1280" height="151" fill="url(#vsea)"/><path d="M0 226H1280" stroke="#6efffc" stroke-width="2"/>';
      s += many(144, (i) => {
        const h = r() ** 2 * 112;
        return `<rect x="${400 + r() * 880}" y="${226 + h}" height="${0.7 + h * 0.018}" width="${8 + r() * 95}" opacity="${r() * 0.6}" fill="${i % 3 ? "#55ecff" : "#fa68ff"}"/>`;
      });
      s += many(
        48,
        (i) =>
          `<rect x="${x - (80 - i) * r()}" y="${227 + i * 1.8}" width="${(83 - i) * r() + 25}" height="${1 + r() * 2}" opacity="${0.86 - i * 0.016}" fill="${night ? "#a9ffff" : "#ffdb8a"}"/>`,
      );
      s +=
        '<path d="M1280 218Q1150 228 1117 245Q988 263 1054 269Q1116 285 954 304L1280 387Z" fill="#261339" stroke="#fb6aca" stroke-width="3"/>';
      s +=
        palms(686, 182, 0.34, -1, "#24133e") +
        palms(767, 156, 0.6, -1) +
        palms(1186, 169, 0.39, -1, "#24133e") +
        palms(1095, 158, 0.61) +
        palms(1266, 141, 0.83);
      s +=
        '<path d="M0 176Q588 206 751 272L630 402H0ZM1280 238Q1213 216 1091 259L1020 406H1280Z" fill="#0c0925"/>';
      if (wet === 5)
        s += '<rect width="1280" height="300" fill="#e0bde8" opacity=".31"/>';
      rememberScene(node, sig, sky, s +
        '<rect width="1280" height="800" fill="url(#vtext)"/><rect y="245" width="1280" height="200" fill="url(#vfloor)"/>', preview);
    }
    const skyColors = [
      ["363968", "ef98a2", "ffdf9b", "bd818b", "65567e", "253953"],
      ["105798", "51afe3", "bee8ed", "6697b9", "356f89", "15374c"],
      ["3c3964", "e57868", "ffc472", "d87353", "764458", "24324a"],
      ["070e29", "192c60", "5267a1", "334478", "202c54", "0f182f"],
    ];
    const cloudsSky = [
      null,
      null,
      ["526783", "94a8bf", "c9d3d4", "8294a6", "506784", "243b54"],
      ["1d344b", "48677f", "98bec4", "568093", "355875", "172f44"],
      ["151630", "403c68", "9b8cb9", "5a5680", "333951", "151b36"],
      ["697f90", "becdce", "ffeacf", "94a6ab", "748792", "394f60"],
      ["586c91", "9ebadd", "f1f5ff", "93a9c5", "6885a2", "324962"],
    ];
    function shoreArt(desert, night, hazy, x) {
      let n = 912;
      const rand = () => (n = (n * 16807) % 2147483647) / 2147483647;
      const draw = (num, f) =>
        Array.from({ length: num }, (_, i) => f(i)).join("");
      const path = (d, c, op = 1) =>
        '<path d="' + d + '" fill="' + c + '" opacity="' + op + '"/>';
      const line = (d, c, w, op = 1) =>
        '<path d="' +
        d +
        '" fill="none" stroke="' +
        c +
        '" stroke-width="' +
        w +
        '" opacity="' +
        op +
        '"/>';
      const group = (t, body) => '<g transform="' + t + '">' + body + "</g>";
      const tint = night
        ? "#131836"
        : hazy
          ? "#364859"
          : desert
            ? "#b05346"
            : "#3d858e";
      const dark = night ? "#0a1026" : desert ? "#331829" : "#092b35";
      const light = night
        ? "#8faffc"
        : hazy
          ? "#b5cdd5"
          : desert
            ? "#ffb55f"
            : "#ffdfa0";
      if (desert) {
        const cactus = (cx, y, s, flip) =>
          group(
            "translate(" + cx + " " + y + ") scale(" + s * flip + " " + s + ")",
            path(
              "M-7 0L-8-49Q-32-49-32-71L-32-94Q-27-102-22-94L-21-72Q-21-61-8-62V-132Q0-147 8-132V-81Q23-79 23-91V-108Q29-118 34-107V-90Q34-69 8-68L9 0Z",
              "#281020",
            ) + line("M-5-130V-15M-29-91V-73Q-29-54-9-54", light, 1.3, 0.56),
          );
        const tower = (cx, y, w, h, flip = 1) =>
          group(
            "translate(" + cx + " " + y + ") scale(" + w * flip + " " + h + ")",
            path(
              "M-116 18L-60-4L-38-23L-31-41L-25-45L-24-81L-18-82L-17-96L-11-97L-9-101L19-100L23-92L27-51L32-39L42-42L43-75L49-80L55-77L57-39L65-19L97 3L138 20Z",
              night ? "#30213f" : "#a83f38",
            ) +
              path(
                "M-114 16L-60-5L-38-24L-30-42L-25-45L-24-80L-19-81L-16-96L-11-97L-9-101L-3-100L-8-80L-8-42L-14-32L-24-26L-37-8L-53 0Z",
                light,
                0.85,
              ) +
              path(
                "M-10-43L-2-61L1-89L8-92L10-74L14-68L14-95L24-87L27-51L32-39L42-42L46-23L53-27L56-72L57-38L68-17L99 5L52 0L19-16L-26-8Z",
                night ? "#261531" : "#642338",
              ) +
              line(
                "M-32-30L-9-32M-49-17L-21-19M-61-6L-17-9M-5-58L10-59M44-74L44-48",
                light,
                1.8,
                0.52,
              ),
          );
        return (
          path(
            "M0 246L644 176L748 207L839 164L865 165L870 191L934 217L1051 191L1193 211L1280 169V800H0Z",
            tint,
            0.5,
          ) +
          tower(808, 213, 0.71, 0.67, -1) +
          tower(1110, 228, 1, 1.13) +
          tower(1245, 214, 0.62, 0.78) +
          path(
            "M0 204Q651 185 885 220L1053 211L1177 234L1280 214V800H0Z",
            night ? "#332041" : "#c95740",
          ) +
          path(
            "M0 220Q627 167 820 234T1280 233V800H0Z",
            night ? "#251733" : "#86313a",
          ) +
          path(
            "M699 221Q865 265 972 238Q1033 223 1108 236Q1030 230 974 250Q888 274 699 221Z",
            light,
            0.5,
          ) +
          path("M0 245Q477 164 873 261Q1061 295 1280 212V800H0Z", dark) +
          cactus(716, 244, 0.86, 1) +
          cactus(657, 247, 0.49, -1) +
          cactus(1188, 252, 0.87, -1) +
          cactus(1246, 237, 0.42, 1) +
          draw(80, () => {
            const a = 550 + rand() * 750,
              b = 255 + rand() * 34;
            return path(
              "M" + a + " " + b + "l-7-13 9 10 1-17 3 15 8-8-6 16Z",
              dark,
            );
          })
        );
      }
      const fir = (a, y, h, col) =>
        group(
          "translate(" + a + " " + y + ") scale(" + h / 50 + ")",
          path(
            "M0 3V-46M-1-50L-5-34L-2-36L-8-24L-4-26L-11-14L-6-17L-13-3L-1-6L0 5L2-6L13-3L5-16L10-14L4-26L8-23L3-36L5-34Z",
            col,
          ),
        );
      const stack = (a, y, s, wide) =>
        group(
          "translate(" + a + " " + y + ") scale(" + s * wide + " " + s + ")",
          path(
            "M-69 0L-51-15L-46-33L-38-36L-26-76L-18-87L-6-91L-1-98L10-93L23-70L31-66L36-42L47-32L51-13L72 0Z",
            dark,
          ) +
            path(
              "M-63-2L-43-21L-39-36L-26-76L-18-87L-6-91L-1-98L-9-74L-15-72L-20-45L-29-32L-32-15Z",
              tint,
            ) +
            path("M-28-5L-6-38L3-74L9-61L7-43L-4-28L-3-18Z", tint, 0.5) +
            draw(9, (i) =>
              fir(-19 + 3 * i, -85 - (i % 6), 5 + rand() * 11, dark),
            ),
        );
      let art =
        '<defs><linearGradient id="pacific" x2="0" y2="1"><stop stop-color="' +
        (night ? "#476084" : "#72c6c4") +
        '"/><stop offset=".3" stop-color="' +
        (night ? "#223151" : "#21727c") +
        '"/><stop offset="1" stop-color="' +
        dark +
        '"/></linearGradient></defs>';
      art +=
        path("M0 195H1280V369H0Z", "url(#pacific)") +
        path("M0 360H1280V800H0Z", dark);
      art += draw(134, () =>
        line(
          "M" +
            (498 + rand() * 790) +
            " " +
            (196 + rand() * 85) +
            "h" +
            (7 + rand() * 60),
          "#d3fffb",
          rand() * 2,
          0.39,
        ),
      );
      art += draw(47, (i) =>
        line(
          "M" +
            (x - rand() * 76) +
            " " +
            (196 + i * 1.25) +
            "h" +
            (8 + rand() * 80),
          light,
          1 + rand(),
          0.67 - i / 94,
        ),
      );
      art += path(
        "M1280 145L1180 151L1110 175L1065 182L1020 196H1280Z",
        tint,
        0.63,
      );
      art +=
        stack(813, 217, 0.93, 0.96) +
        stack(896, 212, 0.41, 0.66) +
        stack(928, 208, 0.26, 0.4) +
        stack(659, 220, 0.53, 1.6);
      art += path(
        "M1280 163L1210 171L1183 184L1112 193L1087 212L1153 220L1280 218Z",
        dark,
      );
      art += draw(39, (i) =>
        fir(
          1109 + 5 * i,
          200 - i * 0.9,
          (15 + rand() * 49) * Math.min(1, (i + 3) / 13),
          dark,
        ),
      );
      art += path(
        "M1280 220Q989 229 1107 243T909 304L1280 402Z",
        night ? "#485069" : "#b8a590",
      );
      art += draw(3, (i) =>
        group(
          "translate(" + -14 * i + " " + -7 * i + ")",
          line(
            "M1280 221Q1012 230 1106 242Q1197 256 897 292",
            "#dbfff7",
            3 - i,
            0.84,
          ),
        ),
      );
      art += line(
        "M671 221Q806 217 859 222T989 219M891 233L1002 230",
        "#dafff9",
        2,
        0.83,
      );
      art += path("M0 186L673 215L766 273L914 318L1280 245V800H0Z", dark);
      art += draw(18, (i) =>
        fir(
          542 + i * 10,
          214 + Math.max(0, i - 12) * 7,
          32 + rand() * 64,
          dark,
        ),
      );
      art += draw(3, (i) =>
        group(
          "translate(" +
            (872 + i * 28) +
            " " +
            (124 + Math.sin(i * 4) * 16) +
            ") scale(" +
            (1 - i * 0.14) +
            ")",
          line("M-10 0Q-3-1 0 4Q3-2 10-2", dark, 2.2),
        ),
      );
      return art;
    }
    function cloudDeck() {
      return `<defs><linearGradient id="marine" x2="0" y2="1"><stop stop-color="#0a1428"/><stop offset=".46" stop-color="#263e56"/><stop offset=".82" stop-color="#567487"/><stop offset="1" stop-color="#9a9290"/></linearGradient><linearGradient id="underside" x2=".08" y2="1"><stop stop-color="#12223c"/><stop offset=".76" stop-color="#263c55"/><stop offset="1" stop-color="#4a657b"/></linearGradient></defs>
 <rect width="1280" height="280" fill="url(#marine)"/>
 <g class="breeze">
 <path fill="#648096" opacity=".49" d="M330 248Q610 182 705 211Q765 181 880 215Q953 205 987 221Q1095 186 1190 212Q1270 182 1375 193V268H330Z"/>
 <path fill="url(#underside)" d="M300 0H1380V182Q1272 155 1194 186Q1131 175 1070 202Q1000 199 980 187Q912 195 881 174Q769 197 695 166Q645 188 300 140Z"/>
 <path fill="#1b2f48" d="M300 0H1400V155Q1320 123 1235 146Q1173 129 1097 156Q1011 145 973 165Q887 167 845 140Q773 168 707 128Q520 176 300 110Z"/>
 <path fill="#0e1d34" opacity=".81" d="M300 0H1400V90Q1260 130 1150 96Q1017 129 953 108Q893 144 804 117Q732 144 650 101L300 80Z"/>
 </g>`;
    }
    function brokenClouds(night) {
      const rim = night ? "#98b5ed" : phase === 1 ? "#fffefd" : "#ffe2ac";
      const body = night ? "#374f80" : phase === 1 ? "#a8cdea" : "#e9a283";
      const low = night ? "#233c67" : phase === 1 ? "#83b3da" : "#bf7974";
      return `<defs>
 <linearGradient id="cloudEdge" x2=".12" y2="1"><stop stop-color="${rim}"/><stop offset=".31" stop-color="${body}"/><stop offset="1" stop-color="${low}" stop-opacity=".38"/></linearGradient>
 <linearGradient id="cloudLight" x2="0" y2="1"><stop stop-color="${rim}"/><stop offset=".76" stop-color="${body}" stop-opacity=".48"/><stop offset="1" stop-color="${low}" stop-opacity="0"/></linearGradient>
 </defs>
 <g class="breeze">
 <path fill="url(#cloudEdge)" d="M488 195 Q535 175 601 173Q616 148 646 151Q666 122 702 130Q744 85 791 128Q817 122 834 145Q866 144 884 168Q932 171 942 184Q771 207 488 195"/>
 <path fill="url(#cloudLight)" d="M580 216Q648 200 686 205Q734 187 774 195Q816 160 863 188Q917 178 964 209Q1016 207 1051 221L580 225Z"/>
 <path fill="url(#cloudEdge)" d="M1057 175Q1084 156 1126 157Q1149 118 1183 130Q1209 85 1261 113Q1297 74 1371 105V182Q1176 191 1057 175Z"/>
 <path opacity=".88" fill="url(#cloudLight)" d="M870 205Q909 196 951 196Q970 176 1004 182Q1037 148 1079 177Q1104 165 1138 191Q1191 184 1240 205Q1112 220 870 205Z"/>
 </g>`;
    }

    if (palette === "Vapor") return vaporSky(node);
    const night = phase === 3,
      layer = cloudsSky[wet],
      snow = wet === 6,
      mist = wet === 5;
    const mix = (a, b, f) =>
      "#" +
      [0, 2, 4]
        .map((j) =>
          Math.round(
            parseInt(a.slice(j, j + 2), 16) * (1 - f) +
              parseInt(b.slice(j, j + 2), 16) * f,
          )
            .toString(16)
            .padStart(2, "0"),
        )
        .join("");
    const colors = skyColors[phase].map((c, i) =>
      mix(
        c,
        layer ? layer[i] : c,
        layer ? (night ? 0.32 : phase === 1 ? 0.96 : 0.73) : 0,
      ),
    );
    if (palette === "Ocean") {
      const targets = night
        ? ["051929", "103346", "37718a", "235567", "144357", "062e38"]
        : ["064460", "259294", "e5e8c5", "46858a", "155665", "053542"];
      colors.forEach(
        (c, i) =>
          (colors[i] = mix(
            c.slice(1),
            targets[i],
            i > 2 ? 0.88 : i === 2 ? 0.24 : wet >= 2 ? 0.32 : 0.68,
          )),
      );
    }
    const biome = palette;
    if (biome === "Ember" && !night && wet < 2)
      colors.splice(
        0,
        3,
        ...(phase === 1
          ? ["#4e4e7d", "#f79e66", "#ffe097"]
          : ["#4a2147", "#ff7554", "#ffdd77"]),
      );
    const [topC, midC, lowC, ridge, near, base] = colors;
    let state = 137;
    const random = () => (state = (state * 16807) % 2147483647) / 2147483647;
    const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
    const sunX =
        biome === "Ocean"
          ? 992
          : biome === "Ember"
            ? 966
            : [882, 1009, 1037, 984][phase],
      sunY =
        biome === "Ocean" || biome === "Ember"
          ? phase === 1
            ? 154
            : 190
          : [224, 157, 218, 155][phase];
    let svg = `<defs>
 <linearGradient id="atmo" x2="0" y2="1"><stop stop-color="${topC}"/><stop offset=".22" stop-color="${midC}"/><stop offset=".37" stop-color="${lowC}"/><stop offset=".59" stop-color="${base}"/><stop offset="1" stop-color="#081727"/></linearGradient>
 <linearGradient id="read" x2="1" y2="0"><stop stop-color="#08172d" stop-opacity=".97"/><stop offset=".38" stop-color="#102039" stop-opacity=".83"/><stop offset=".71" stop-color="#11233e" stop-opacity="0"/></linearGradient>
 <linearGradient id="foot" x2="0" y2="1"><stop stop-color="#071525" stop-opacity=".42"/><stop offset=".14" stop-color="#071525" stop-opacity="0"/><stop offset=".29" stop-color="#071525" stop-opacity="0"/><stop offset=".37" stop-color="#071525" stop-opacity=".78"/><stop offset=".5" stop-color="#071525" stop-opacity=".34"/><stop offset="1" stop-color="#071525"/></linearGradient>
 <radialGradient id="halo"><stop stop-color="${night ? "#a6dbff" : "#fff4bc"}" stop-opacity=".88"/><stop offset="1" stop-color="${night ? "#749bff" : "#ffdb95"}" stop-opacity="0"/></radialGradient>
 <linearGradient id="puff" x2="0" y2="1"><stop stop-color="${layer ? topC : night ? "#7388b6" : "#fff9e6"}"/><stop offset="1" stop-color="${layer ? midC : lowC}" stop-opacity=".36"/></linearGradient>
 </defs><rect width="1280" height="800" fill="url(#atmo)"/>`;
    if (night && wet < 2)
      svg += many(
        wet === 1 ? 32 : 96,
        () =>
          `<circle cx="${500 + random() * 780}" cy="${random() * (wet === 1 ? 145 : 260)}" r="${0.5 + random() * 1.4}" opacity="${0.25 + random() * 0.75}" fill="#f6faff"/>`,
      );
    if (night && wet < 2 && lunarIndex)
      svg +=
        '<circle fill="url(#halo)" opacity=".38" cx="984" cy="155" r="145"/>' +
        lunarDisc(lunarIndex, 96, 936, 107);
    if (!night && (wet < 2 || mist))
      svg += `<g opacity="${mist ? 0.38 : 1}"><circle fill="url(#halo)" opacity=".94" cx="${sunX}" cy="${sunY}" r="300"/><circle fill="#fff1b6" cx="${sunX}" cy="${sunY}" r="${phase === 1 ? 48 : biome === "Ocean" ? 56 : 70}"/></g>`;
    if (night && wet === 2) svg += cloudDeck();
    else if (wet === 1) svg += brokenClouds(night);
    else if (wet) {
      const bank = (x, y, w, h) =>
        `<path transform="translate(${x} ${y}) scale(${w / 300} ${h / 100})" d="M0 90 Q28 75 51 76 Q76 42 105 50 Q153 -27 206 41 Q245 34 260 68 Q280 70 300 90 Q150 106 0 90" fill="url(#puff)"/>`;
      const clouds = many(16, (i) =>
        bank(
          180 + i * 72,
          random() * 142 - 55,
          230 + random() * 420,
          50 + random() * 120,
        ),
      );
      svg +=
        '<g class="breeze" opacity="' +
        (night ? 0.42 : 0.78) +
        '">' +
        clouds +
        "</g>";
    }
    if (wet === 4)
      svg +=
        '<path d="M945 102L1008 161L979 155L1050 239L951 144L983 150Z" fill="#fff7fa" style="filter:drop-shadow(0 0 9px #bcb6ff)"/>';
    const sky = svg;
    svg = "";
    state = 87;
    if (biome === "Ocean" || biome === "Ember")
      svg += shoreArt(biome === "Ember", night, wet > 1, sunX);
    else
      for (let j = 0; j < 6; j++) {
        let d = "M-2 810",
          trees = "",
          ice = "";
        for (let x = 0; x <= 1280; x += 2) {
          const y = Math.round(
            242 +
              j * 30 +
              26 * Math.sin(x / 123 + j * 1.36) +
              11 * Math.sin(x / 39 + j) +
              4 * Math.cos(x / 11) +
              random() * 4,
          );
          d += "L" + x + " " + y;
          if (j > 0 && random() > 0.56) {
            const h = Math.round((0.25 + random()) * j * 10);
            trees += "M" + x + " " + (y + 4) + "l4 -" + h + "l4 " + h;
            if (snow) ice += "M" + (x + 4) + " " + (y + 4 - h) + "l-2 6h4Z";
          }
        }
        const col =
          j === 0
            ? ridge
            : j === 1
              ? near
              : j === 2
                ? base
                : mix(base.slice(1), "081622", (j - 2) / 3);
        svg +=
          '<path fill="' +
          col +
          '" d="' +
          d +
          "V810Z" +
          trees +
          '"/>' +
          (snow ? '<path fill="#eef7ff" opacity=".6" d="' + ice + '"/>' : "");
        if (mist && j < 3)
          svg +=
            '<ellipse cx="935" cy="' +
            (261 + j * 30) +
            '" rx="605" ry="30" fill="' +
            lowC +
            '" opacity=".73" style="filter:blur(12px)"/>';
      }
    rememberScene(node, sig, sky, svg +
      '<rect width="1280" height="800" fill="url(#read)"/><rect width="1280" height="800" fill="url(#foot)"/>', preview);
  }

  function backdrop(card) {
    const root = card.shadowRoot.querySelector(".root");
    let sky = root.querySelector(".focusSky");
    if (!sky) {
      root.insertAdjacentHTML("afterbegin", skyTag);
      sky = root.querySelector(".focusSky");
    }
    landscape(sky, card._hass, "", null, false);
  }
  const skyTag =
    '<svg class="focusSky" aria-hidden="true" viewBox="0 0 1280 800" preserveAspectRatio="none"></svg>';
  // Presentation layer for the forecast. Keep the original plot coordinates.
  function polish(svg, rows, hours) {
    const all = (s) => Array.from(svg.querySelectorAll(s));
    const set = (el, attrs) =>
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    const width = svg.viewBox.baseVal.width / Math.max(7, rows.length),
      unit = innerHeight / 800;
    svg.querySelector("defs").insertAdjacentHTML(
      "beforeend",
      `
 <linearGradient id="band" x2="0" y2="1">
 <stop stop-color="#ffac77" stop-opacity=".31"/><stop offset=".48" stop-color="#e6b5c3" stop-opacity=".13"/><stop offset="1" stop-color="#86bfff" stop-opacity=".29"/></linearGradient>
 <linearGradient id="today" x2="0" y2="1"><stop stop-color="#ffd69b" stop-opacity=".15"/><stop offset="1" stop-color="#ffdbac" stop-opacity=".035"/></linearGradient>
 <linearGradient id="rainbar" x2="0" y2="1"><stop stop-color="#a4dfff"/><stop offset="1" stop-color="#589af4" stop-opacity=".62"/></linearGradient>
 <radialGradient id="rays"><stop stop-color="#ffe7a6"/><stop offset="1" stop-color="#ffa441"/></radialGradient>
 <linearGradient id="clouds" x2=".25" y2="1"><stop stop-color="#fffdf4"/><stop offset=".55" stop-color="#e9f0ff"/><stop offset="1" stop-color="#a6bad7"/></linearGradient>`,
    );
    const paths = all(":scope > path[stroke]");
    if (
      !hours &&
      paths.length === 2 &&
      rows.length > 1 &&
      rows.every((r) => r.hi != null && r.lo != null)
    ) {
      const upper = paths[0].getAttribute("d"),
        lower = paths[1].getAttribute("d");
      const points = lower.match(/-?[\d.]+ -?[\d.]+/g).reverse();
      let band = upper + " L" + points.shift();
      while (points.length) band += " C" + points.splice(0, 3).join(" ");
      paths[0].insertAdjacentHTML(
        "beforebegin",
        '<path fill="url(#band)" d="' + band + ' Z"/>',
      );
    }
    all(":scope > circle").forEach((c) =>
      set(c, {
        stroke: "#152333",
        "stroke-width": 2 * unit,
        r: 6.8 * unit,
      }),
    );
    all(":scope > rect").forEach((r) => {
      set(r, { fill: "url(#rainbar)", rx: 8 });
      r.style.filter = "drop-shadow(0 0 7px #76bdff48)";
    });
    if (!hours && rows[0].top === "Today")
      svg.insertAdjacentHTML(
        "afterbegin",
        '<rect x="6" y="-10" width="' +
          (width - 12) +
          '" height="100%" rx="24" fill="url(#today)"/>',
      );
    all(":scope > svg").forEach((el, i) => {
      if (rows[i].night) return;
      const type = rows[i].condition;
      const sun =
        '<circle cx="50" cy="50" r="27" fill="url(#rays)" style="filter:drop-shadow(0 0 10px #ffb651a8)"/>';
      const cloud =
        '<path fill="url(#clouds)" d="M24 73a16 16 0 1 1 1-32 23 23 0 0 1 44-3 18 18 0 1 1 4 35Z" style="filter:drop-shadow(0 4px 5px #07152670)"/>';
      if (type === "sunny") el.innerHTML = sun;
      if (type === "partlycloudy")
        el.innerHTML =
          '<g transform="translate(29 -4) scale(.74)">' +
          sun +
          '</g><g transform="translate(0 19) scale(.85)">' +
          cloud +
          "</g>";
      if (type === "cloudy")
        el.innerHTML =
          '<g opacity=".6" transform="translate(24 -2) scale(.78)">' +
          cloud +
          '</g><g transform="translate(0 12) scale(.86)">' +
          cloud +
          "</g>";
      if (type === "rainy")
        el.innerHTML = `
          <path fill="url(#clouds)" d="M28 62a14 14 0 1 1 1-28 21 21 0 0 1 40-3 16 16 0 1 1 3 31Z"/>
          <g fill="none" stroke="#89d4ff" stroke-width="6" stroke-linecap="round">
            <line x1="26" y1="72" x2="31" y2="83"/>
            <line x1="47" y1="72" x2="53" y2="88"/>
            <line x1="64" y1="72" x2="69" y2="83"/>
          </g>`;
    });
    all(".txt text").forEach((el, i) => {
      const txt = el.textContent;
      if (i < rows.length * 2 && !txt.endsWith("°") && !txt.endsWith("%")) {
        if (i % 2 === 1)
          set(el, {
            fill: "#bdc9dc",
            "font-weight": 450,
            "font-size": 25 * unit,
          });
        else
          set(el, {
            fill: i === 0 && !hours ? "#ffda95" : "#fffaf2",
            "font-weight": 600,
          });
      } else if (txt.endsWith("°")) {
        const isHigh = el.getAttribute("fill") === "#fff";
        set(el, {
          fill: isHigh ? "#fff4e3" : "#c6daff",
          "font-size": (hours ? 30 : 33) * unit,
          "font-weight": isHigh ? 600 : 500,
          y: +el.getAttribute("y") + (isHigh ? -3 : 6),
        });
      } else if (txt.endsWith("%"))
        set(el, { "font-size": 29 * unit, fill: "#acdaff" });
    });
  }

  function defaultNames(named) {
    return [
      ...new Set(
        named.concat(["Pasta", "Oven", "Rice", "Eggs", "Tea", "Bread"]),
      ),
    ].slice(0, 6);
  }
  const lines = {
    "weather-partly-cloudy":
      "M9 20h9a4 4 0 0 0 .1-8 5.6 5.6 0 0 0-10.6 1A3.6 3.6 0 0 0 9 20ZM4.7 12A4.6 4.6 0 1 1 13 7M8.6 1v1M2.6 3l.9.9M1 9h1.3M14.8 3l-.9.9",
    "clock-outline": "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2.5",
    music: "M2 10v4m4-8v12M10 2v20m4-15v10m4-12v14m4-9v4",
    thermostat:
      "M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0ZM12 9v8m6-12h3m-3 4h2m-2 4h3M13 17a1 1 0 1 1-2 0 1 1 0 1 1 2 0",
    "home-outline": "M3 10 12 2l9 8v9q0 2-2 2h-5v-7h-4v7H5q-2 0-2-2Z",
    "chevron-down": "M6 9l6 6 6-6",
    "chevron-right": "M9 6l6 6-6 6",
    "arrow-left": "M4 12h16M11 5l-7 7 7 7",
    plus: "M4 12h16M12 4v16",
    minus: "M4 12h16",
    close: "M5 5l14 14M19 5 5 19",
    timer: "M4 13a8 8 0 1 1 16 0 8 8 0 1 1-16 0ZM10 2h4M12 9v4l3-2M19 7l2-2",
    alarm:
      "M4 13a8 8 0 1 1 16 0 8 8 0 1 1-16 0ZM12 9v4l3 2M2 6l4-4m12 0 4 4M7 20l-1 2m11-2 1 2",
    calendar:
      "M3 7q0-2 2-2h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2ZM3 10h18M8 2v5m8-5v5M8 15h2m4 0h2",
    tune: "M3 7h6m5 0h7M3 17h10m5 0h3M14 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0m4 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",
    chart: "M4 20v-6m5 6V4m6 16V9m5 11V6",
    rooms: "M3 3h18v18H3zM3 12h8m0-9v12m0 6v-2m6-8h4",
    kitchen: "M4 2v6q0 3 4 3t4-3V2M8 2v20M20 2q-5 2-5 12h5M20 2v20",
    living: "M5 10V7q0-3 3-3h8q3 0 3 3v3M2 13a2.5 2.5 0 0 1 5 0v2h10v-2a2.5 2.5 0 0 1 5 0v6H2ZM5 19v2M19 19v2",
    bedroom: "M2 5v15M2 16h20v4M2 10h6q2 0 2 2v4M10 10h9q3 0 3 3v3",
    garage: "M2 21V9l10-6 10 6v12M6 21V11h12v10M6 15h12M6 19h12",
    display: "M4 4h16q2 0 2 2v11q0 2-2 2H4q-2 0-2-2V6q0-2 2-2M9 15h6M8 22h8",
    check: "M4 12l5 5L20 6",
    multiSpeaker: "M8 2H4Q2 2 2 4v13M9 5h11q2 0 2 2v13q0 2-2 2H9q-2 0-2-2V7q0-2 2-2ZM18 15a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M14.5 9h.1",
    unlink: "M9 15l6-6M13 5l1-1a4.3 4.3 0 0 1 6 6l-1 1M5 13l-1 1a4.3 4.3 0 0 1-6-6l1-1M3 3l4 4M17 17l4 4",
    speaker:
      "M5 5q0-3 3-3h8q3 0 3 3v14q0 3-3 3H8q-3 0-3-3ZM16 14a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 6v.5",
    volume: "M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8m3-11q6 7 0 14",
    mute: "M3 9h4l5-5v16l-5-5H3ZM16 9l6 6m0-6-6 6",
    queue: "M3 5h17M3 11h10M3 17h7m6-4 6 4-6 4Z",
    browse: "M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z",
    shuffle:
      "M3 6h2c7 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2q3 0 5-4m4-6q2-2 4-2h3m-3-3 3 3-3 3",
    repeat: "M3 11V9q0-3 3-3h14m-3-3 3 3-3 3m4 4v2q0 3-3 3H4m3 3-3-3 3-3",
    play: "M6 4l14 8-14 8Z",
    pause: "M8 5v14m8-14v14",
    next: "M5 5l11 7-11 7ZM19 5v14",
    previous: "M19 5 8 12l11 7ZM5 5v14",
    mic: "M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM5 10v1a7 7 0 0 0 14 0v-1m-7 8v4m-3 0h6",
    camera: "M3 7h4l2-3h6l2 3h4v13H3ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",
    clean:
      "M9 3q0 7 7 7-7 0-7 8 0-8-7-8 7 0 7-7ZM18 13v8m-4-4h8M18 2v5m-2.5-2.5h5",
    light:
      "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
    look: "M12 2a10 10 0 1 0 0 20q3 0 2-3t3-4q5 0 5-4 0-8-10-9ZM6 12h.2m2-5h.2m5-1h.2m4 4h.2",
    bell: "M5 12q0-8 7-8t7 8l2 5H3ZM10 21h4M12 2v2",
    info: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 11v6m0-10v.4",
    edit: "M4 16 17 3l4 4-13 13-5 1ZM14 6l4 4",
  };

  function icon(n, w = 34) {
    const svg = (s, attr = "") =>
      '<svg aria-hidden="true" width="' +
      w +
      '" height="' +
      w +
      '" viewBox="0 0 24 24" ' +
      attr +
      ">" +
      s +
      "</svg>";
    if (n === "cog")
      return svg(
        '<g fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"><path d="' +
          Array.from({ length: 32 }, (_, j) => {
            const a = ((j - 0.5) * Math.PI) / 16,
              r = j % 4 < 2 ? 10.65 : 8.65;
            return (
              (j ? "L" : "M") +
              (12 + Math.cos(a) * r) +
              " " +
              (12 + Math.sin(a) * r)
            );
          }).join(" ") +
          'Z"/><circle cx="12" cy="12" r="3.8"/></g>',
      );
    if (Object.prototype.hasOwnProperty.call(lines, n))
      return svg(
        '<path d="' +
          lines[n] +
          '" fill="' +
          (["play", "next", "previous"].includes(n) ? "currentColor" : "none") +
          '" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="' +
          (n === "pause" ? 4 : 1.75) +
          '"/>',
      );

    return "";
  }
  function navigation(root, buttons) {
    const aliases = {
      "speaker-multiple": "music",
      "music-note": "music",
      "home-thermometer-outline": "thermostat",
      "thermostat-auto": "thermostat",
      "cog-outline": "cog",
      clock: "clock-outline",
    };
    root.querySelectorAll(".btns .btn").forEach((btn) => {
      const b = buttons[Number(btn.dataset.i)];
      const key = (b.icon || "").replace(/^mdi:/, "");
      const name = aliases[key] || key;
      const svg = icon(name, 44);
      const original = btn.querySelector("ha-icon");
      if (svg && original) original.outerHTML = svg;
      btn.setAttribute(
        "aria-label",
        b.name ||
          {
            "clock-outline": "Clock",
            music: "Media",
            thermostat: "Climate",
            cog: "Settings",
            "weather-partly-cloudy": "Weather",
          }[name] ||
          key,
      );
    });
  }
  // Continuous controls start on contact. Keep the range for keyboard and
  // accessibility input, but let the whole painted track capture touch.
  function bindLiveRanges(root) {
    let drag;
    function move(ev) {
      if (!drag || drag.id !== ev.pointerId) return;
      const {input, left, width} = drag;
      const min = +input.min, step = +input.step || 1;
      const f = Math.max(0, Math.min(1, (ev.clientX-left)/width));
      const value = min + Math.round(f*(+input.max-min)/step)*step;
      if (drag.last === value) return;
      drag.last = value;
      input.value = value;
      input.dispatchEvent(new Event("input", {bubbles:true}));
    }
    root.addEventListener("pointerdown", ev => {
      const track = ev.target.closest(".liveRange");
      if (!track || drag || ev.button !== 0 || !ev.isPrimary) return;
      const input = track.querySelector("input.nativeRange");
      const {left,width} = track.getBoundingClientRect();
      if (!width || !input || input.disabled) return;
      ev.preventDefault();
      track.setPointerCapture(ev.pointerId);
      drag = {input, left, width, id:ev.pointerId};
      move(ev);
    });
    root.addEventListener("pointermove", move);
    function end(ev) {
      if (!drag || drag.id !== ev.pointerId) return;
      if (ev.type === "pointerup") move(ev);
      const {input} = drag;
      drag = null;
      input.dispatchEvent(new Event("change", {bubbles:true}));
    }
    for (const type of ["pointerup","pointercancel","lostpointercapture"]) root.addEventListener(type, end);
  }

  // The native range handles input. The themed track beneath it paints the
  // value, with a narrow invisible thumb to keep full-width tap coordinates.
  const rangeCSS = `
    input.nativeRange {
      appearance:none; position:absolute; inset:0; margin:0; padding:0; border:0;
      width:100%; height:100%; z-index:2; opacity:0; cursor:ew-resize;
      touch-action:none !important;
    }
    .liveRange input.nativeRange { pointer-events:none; }
    .liveRange, .liveRange * { touch-action:none !important; user-select:none; }
    input.nativeRange::-webkit-slider-thumb { appearance:none; width:1px; height:100%; }
    input.nativeRange::-moz-range-thumb { width:1px; border:0; }
    :is(.track,.vtrack):has(input.nativeRange:focus-visible) { outline:2px solid white; }
  `;
  window.EchoFocus = {
    rangeCSS, bindLiveRanges,
    icon,
    navigation,
    defaultNames,
    css,
    skyTag,
    backdrop,
    landscape,
    soundscape,
    soundBars,
    solar,
    moonIcon,
    moonIndex,
    fractions,
    polish,
  };
})();

/* ===== echo-show-common.js ===== */
/*
 * echo-show-common
 * Shared pieces of the Echo Show dashboard, used by every card:
 *
 *  - Settings panel (<echo-show-settings>): opened by the gear button on every page.
 *    Tabs for this display (microphone, camera, brightness, volume, screensaver, voice),
 *    weather, timers, media, alerts and about. Device controls come from the Kiosk
 *    Satellite app's Home Assistant entities and only show when they exist.
 *  - Timer overlay (<echo-timer-overlay>): a large countdown on the other pages while a
 *    timer is running.
 *  - This display's timers (EchoShow.timers): Kiosk Satellite's own, from its JavaScript API on
 *    the kiosk and from Home Assistant elsewhere, plus the timers of the other kiosks.
 *  - Per-display preferences that the cards read: kept in this browser, and on a kiosk also in
 *    Home Assistant so they survive a new address or a reflash.
 *
 * Dashboard config (optional, top level of the raw dashboard config):
 *   echo_show:
 *     device: kitchen_echo_show_8      # Kiosk Satellite entity prefix; auto-detected
 *     devices:                          # per-display overrides, matched on the device name
 *       - match: office
 *         device: office_echo_show_8
 *         node: office_echo_show_8      # its ESPHome node (esphome.<node>_vs_*); auto-detected
 *
 * Plain JavaScript. Run node build.js to bundle the cards and Focus styles.
 */
(function () {
  "use strict";

  var VERSION = "3.4.0";
  if (window.EchoShow && window.EchoShow.version) return;  // loaded twice

  function esc(s) {
    return String(s === undefined || s === null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function num(v) { var n = parseFloat(v); return isNaN(n) ? null : n; }

  function navigate(path) {
    window.history.pushState(null, "", path);
    window.dispatchEvent(new Event("location-changed", { bubbles: true, composed: true }));
  }

  // ---------- which display is this? (same rules as the cards) ----------
  function echoDisplayName() {
    if (window.__echoDisplayP) return window.__echoDisplayP;
    var forced = null;
    try {
      var m = /[?&]echo_display=([^&]+)/.exec(window.location.search);
      if (m) window.localStorage.setItem("echo-display", decodeURIComponent(m[1]));
      forced = window.localStorage.getItem("echo-display");
    } catch (e) { /* storage unavailable */ }
    if (forced) window.__echoDisplayP = Promise.resolve(forced);
    else if (window.kioskSatellite && window.kioskSatellite.getDeviceInfo) {
      window.__echoDisplayP = window.kioskSatellite.getDeviceInfo().then(function (d) {
        return d ? String(d.name || d.model || "") : "";
      }, function () { return ""; });
    } else window.__echoDisplayP = Promise.resolve("");
    return window.__echoDisplayP;
  }
  function matchDisplay(devices, name) {
    if (!devices || !name) return null;
    var n = String(name).toLowerCase();
    for (var i = 0; i < devices.length; i++) {
      var mt = devices[i].match;
      if (mt && n.indexOf(String(mt).toLowerCase()) !== -1) return devices[i];
    }
    return null;
  }

  // ---------- per-display preferences ----------
  // Read from this browser (at once, before Home Assistant answers). On a kiosk they are also
  // saved in Home Assistant, see "saved in Home Assistant" below.
  var PREF_KEY = "echo-show-prefs";
  var PREF_DEFAULTS = {
    overlay: "auto",             // timer overlay position: auto (per page)/top-right/top-left/bottom-right/bottom-left/off
    weather_animations: null,    // null = card config
    weather_wind: true,          // wind row in the hourly chart
    media_room: null,            // entity of this display's room; null = card config
    media_follow: null,          // follow whatever is playing; null = card config
    notify_sound: null,          // alert chime on this display; null = dashboard config
    timer_names: null,
    timer_lengths: null,
    timer_buttons: null,
    weather_moon: true,
    theme: "midnight",           // colour theme (THEMES below)
    theme_night: "",             // another theme while the sun is down ("" = same)
    weather_sky: null,           // live sky colours behind the weather; null = theme default
    clock_tab: null,             // Clock page tab last used here (alarms/stopwatch/timers)
    climate_tab: null,           // Climate page tab last used here (now/schedule/comfort/insights)
    volume_hud: "on",            // show volume changes on screen (on/off)
    alert_gain: 70,              // local dashboard Web Audio gain, percent
  };
  var Prefs = {
    all: function () {
      var o = {}, k, s = {};
      try { s = JSON.parse(window.localStorage.getItem(PREF_KEY) || "{}") || {}; } catch (e) { s = {}; }
      for (k in PREF_DEFAULTS) o[k] = s[k] !== undefined ? s[k] : PREF_DEFAULTS[k];
      return o;
    },
    get: function (k) { return this.all()[k]; },
    set: function (k, v) {
      var s = {};
      try { s = JSON.parse(window.localStorage.getItem(PREF_KEY) || "{}") || {}; } catch (e) { s = {}; }
      if (v === null || v === undefined) delete s[k]; else s[k] = v;
      try { window.localStorage.setItem(PREF_KEY, JSON.stringify(s)); } catch (e) { /* ignore */ }
      if (!SYNC_SKIP[k]) syncTouch("prefs", k);
      window.dispatchEvent(new CustomEvent("echo-show-prefs", { detail: { key: k, value: v } }));
    },
  };

  // ---------- preferences saved in Home Assistant ----------
  // A browser keeps localStorage per address, so a kiosk that opens Home Assistant at a new address
  // (or is reflashed) would start over. On a kiosk the choices are therefore also kept in Home
  // Assistant's per-user frontend storage (frontend/set_user_data), one key per display name.
  // When the page opens, Home Assistant's copy wins, except for choices it hasn't received yet.
  var SYNC_SKIP = { clock_tab: 1, climate_tab: 1 };        // the last tab used: changes all the time, not worth saving
  var UNSAVED_KEY = "echo-show-prefs-unsaved";             // {"prefs:theme": 1}: changed here, not in Home Assistant yet
  var WEATHER_KEY = "echo-weather-card:source:";           // echo-weather-card's chosen source
  var SY = { key: null, hass: null, ready: false, t: null, retry: 0 };
  function readObj(key) { try { return JSON.parse(window.localStorage.getItem(key) || "{}") || {}; } catch (e) { return {}; } }
  function writeObj(key, o) { try { window.localStorage.setItem(key, JSON.stringify(o)); } catch (e) { /* ignore */ } }
  function syncLocal() {
    var p = readObj(PREF_KEY), out = { prefs: {}, weather: {} }, k, i;
    for (k in p) if (!SYNC_SKIP[k]) out.prefs[k] = p[k];
    try {
      for (i = 0; i < window.localStorage.length; i++) {
        k = window.localStorage.key(i);
        if (k.indexOf(WEATHER_KEY) === 0) out.weather[k.slice(WEATHER_KEY.length)] = window.localStorage.getItem(k);
      }
    } catch (e) { /* storage unavailable */ }
    return out;
  }
  function syncTouch(part, k) {
    if (!window.kioskSatellite) return;
    var u = readObj(UNSAVED_KEY);
    u[part + ":" + k] = Date.now();
    writeObj(UNSAVED_KEY, u);
    if (SY.ready) syncPush(400);
  }
  function syncPush(wait) {
    if (SY.t) clearTimeout(SY.t);
    SY.t = setTimeout(function () {
      SY.t = null;
      var sent = readObj(UNSAVED_KEY);
      SY.hass.callWS({ type: "frontend/set_user_data", key: SY.key, value: syncLocal() }).then(function () {
        SY.retry = 0;
        var u = readObj(UNSAVED_KEY), k;                   // changed again meanwhile: still unsaved
        for (k in sent) if (u[k] === sent[k]) delete u[k];
        writeObj(UNSAVED_KEY, u);
      }, function () { if (!SY.t) syncPush(syncWait()); });
    }, wait);
  }
  function syncWait() { return Math.min(600000, 15000 * Math.pow(2, SY.retry++)); }
  // Take Home Assistant's copy, keep what it hasn't received, and tell the cards what changed.
  function syncAdopt(remote) {
    var local = syncLocal(), unsaved = readObj(UNSAVED_KEY), raw = readObj(PREF_KEY), changed = [], k;
    var rp = remote.prefs || {}, rw = remote.weather || {}, seen = {};
    for (k in rp) seen[k] = 1;
    for (k in local.prefs) seen[k] = 1;
    for (k in seen) {
      if (SYNC_SKIP[k] || unsaved["prefs:" + k] || JSON.stringify(rp[k]) === JSON.stringify(raw[k])) continue;
      if (rp[k] === undefined) delete raw[k]; else raw[k] = rp[k];
      changed.push(k);
    }
    if (changed.length) writeObj(PREF_KEY, raw);
    for (k in rw) {
      if (unsaved["weather:" + k] || local.weather[k] === String(rw[k])) continue;
      try { window.localStorage.setItem(WEATHER_KEY + k, String(rw[k])); } catch (e) { continue; }
      if (changed.indexOf("weather_source") === -1) changed.push("weather_source");
    }
    changed.forEach(function (c) {
      window.dispatchEvent(new CustomEvent("echo-show-prefs", { detail: { key: c, value: raw[c] } }));
    });
  }
  function syncStart(hass, name) {
    var slug = slugify(name);
    if (!window.kioskSatellite || !slug || SY.key) return;   // a desktop browser keeps its own choices
    SY.key = "echo_show_display_" + slug;
    SY.hass = hass;
    (function load() {
      hass.callWS({ type: "frontend/get_user_data", key: SY.key }).then(function (r) {
        var v = r && r.value, k, any = false, l;
        SY.retry = 0;
        SY.ready = true;
        if (v && typeof v === "object") {
          syncAdopt(v);
          for (k in readObj(UNSAVED_KEY)) any = true;
        } else {
          l = syncLocal();
          for (k in l.prefs) any = true;
          for (k in l.weather) any = true;
        }
        if (any) syncPush(0);
      }, function () { setTimeout(load, syncWait()); });
    })();
  }

  // ---------- themes ----------
  // Every card's colours are CSS variables (--es-*) with the Midnight look as fallback.
  // A theme sets them on <html>; custom properties inherit into the cards' shadow roots.
  function rg(a, b, base) {
    return "radial-gradient(110% 90% at 0% 0%," + a + " 0%,transparent 60%),radial-gradient(90% 80% at 100% 100%," + b + " 0%,transparent 60%)," + base;
  }
  var LEGACY = [
    { id: "midnight", name: "Midnight", sub: "Navy and amber (default)", sky: true },
    { id: "black", name: "Black", sub: "True black, amber accents", sky: false,
      bg: "#000", base: "#000", shade: "0,0,0", pan1: "#181818", pan2: "#0c0c0c", ov: "rgba(10,10,10,1)" },
    { id: "ocean", name: "Ocean", sub: "Deep teal and cyan", sky: true,
      bg: rg("#0f4c6e", "#0a5f66", "#04131f"), base: "#04131f", shade: "4,19,31", pan1: "#12304a", pan2: "#0b1f31", ov: "rgba(6,22,36,1)",
      acc: "#2ec7ff", acc1: "#5fd6ff", acc2: "#0aa2e0", hi: "#5fd6ff", hi2: "#92e4ff", onAcc: "#001521" },
    { id: "forest", name: "Forest", sub: "Pine green and mint", sky: true,
      bg: rg("#1f4d33", "#3a4618", "#07140d"), base: "#07140d", shade: "7,20,13", pan1: "#173326", pan2: "#0e2118", ov: "rgba(9,24,16,1)",
      acc: "#6fdc8c", acc1: "#8ce6a3", acc2: "#3fbf62", hi: "#8ce6a3", hi2: "#b0f0c0", onAcc: "#04200d" },
    { id: "aurora", name: "Aurora", sub: "Violet and teal glow", sky: false,
      bg: rg("#4b1d6b", "#0f5a5a", "#0c0a1e"), base: "#0c0a1e", shade: "12,10,30", pan1: "#2a1a45", pan2: "#1a1030", ov: "rgba(20,12,38,1)",
      acc: "#c77dff", acc1: "#d69bff", acc2: "#a855f7", hi: "#d69bff", hi2: "#e6c2ff", onAcc: "#1d0533" },
    { id: "ember", name: "Ember", sub: "Warm sunset coral", sky: false,
      bg: rg("#7a2e1d", "#5e1a3d", "#1a0b0b"), base: "#1a0b0b", shade: "26,11,11", pan1: "#3a1d1d", pan2: "#241111", ov: "rgba(34,14,14,1)",
      acc: "#ff7a59", acc1: "#ff9a7f", acc2: "#f0552f", hi: "#ff9a7f", hi2: "#ffc0ad", onAcc: "#2a0a00" },
    { id: "graphite", name: "Graphite", sub: "Minimal grey, narrow type", sky: false,
      bg: "linear-gradient(180deg,#2a2c30,#17181b)", base: "#17181b", shade: "20,20,22", pan1: "#2d2f33", pan2: "#202124", ov: "rgba(30,31,34,1)",
      acc: "#e6e6e6", acc1: "#f4f4f4", acc2: "#cccccc", hi: "#ffffff", hi2: "#ffffff", onAcc: "#111111",
      font: "'Roboto Condensed','sans-serif-condensed',Roboto,sans-serif" },
    { id: "nightred", name: "Night red", sub: "Black and dim red, easy on eyes in the dark", sky: false,
      bg: "#000", base: "#000", shade: "0,0,0", pan1: "#1a0606", pan2: "#0d0303", ov: "rgba(14,3,3,1)",
      acc: "#e0352b", acc1: "#ff5a4e", acc2: "#b8221a", hi: "#ff6b5e", hi2: "#ff8f85", onAcc: "#1a0000" },
    { id: "terminal", name: "Terminal", sub: "Retro green phosphor", sky: false,
      bg: "radial-gradient(120% 100% at 50% 40%,#0b2a12 0%,#020a04 70%)", base: "#020a04", shade: "2,10,4", pan1: "#0c2312", pan2: "#061409", ov: "rgba(4,16,7,1)",
      acc: "#39ff6a", acc1: "#6bff90", acc2: "#1fd14b", hi: "#6bff90", hi2: "#a6ffbd", onAcc: "#001a07",
      font: "'Droid Sans Mono','Roboto Mono',monospace" },
  ];
  function palette(id, name, sub, base, panel, glow, accent, text) {
    return {
      id: id,
      name: name,
      sub: sub,
      sky: true,
      bg: rg(glow, panel, base),
      base: base,
      shade: hexRgb(base),
      pan1: panel,
      pan2: base,
      ov: base,
      acc: accent,
      acc1: accent,
      acc2: accent,
      hi: accent,
      hi2: accent,
      onAcc: text,
    };
  }
  var THEMES = [
    palette("midnight", "Midnight", "Navy and amber", "#101d2e", "#1c3448", "#43323b", "#ffda97", "#171f2f"),
    palette("ocean", "Ocean", "Deep teal and mint", "#051f29", "#0b3641", "#17485b", "#82efdf", "#052029"),
    palette("ember", "Ember", "Charcoal and apricot", "#21181d", "#392227", "#64312d", "#ffad82", "#30141a"),
    palette("vapor", "Vapor", "Neon pink and cyan", "#0e0a25", "#211445", "#4d1760", "#ff84de", "#200d30"),
  ];

  function themeById(id) {
    for (var i = 0; i < THEMES.length; i++) if (THEMES[i].id === id) return THEMES[i];
    for (var j = 0; j < LEGACY.length; j++) if (LEGACY[j].id === id) return LEGACY[j];
    return THEMES[0];
  }
  function hexRgb(h) {
    var m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(h || "");
    return m ? parseInt(m[1], 16) + "," + parseInt(m[2], 16) + "," + parseInt(m[3], 16) : null;
  }
  var lastHass = null;
  function findHass() {
    var ha = document.querySelector("home-assistant");
    return (ha && ha.hass) || lastHass;
  }
  function isNight() {
    var h = findHass(), s = h && h.states["sun.sun"];
    return !!s && s.state === "below_horizon";
  }
  var activeTheme = null;
  function applyTheme() {
    var p = Prefs.all(), id = p.theme || "midnight";
    if (p.theme_night && isNight()) id = p.theme_night;
    var t = themeById(id);
    if (activeTheme === t.id) return;
    activeTheme = t.id;
    var vars = {
      "--es-bg": t.bg, "--es-base": t.base, "--es-shade-rgb": t.shade, "--es-pan1": t.pan1, "--es-pan2": t.pan2, "--es-ov": t.ov,
      "--es-acc": t.acc, "--es-acc-rgb": hexRgb(t.acc), "--es-acc1": t.acc1, "--es-acc2": t.acc2, "--es-acc2-rgb": hexRgb(t.acc2),
      "--es-hi": t.hi, "--es-hi2": t.hi2, "--es-on-acc": t.onAcc, "--es-font": t.font,
    };
    var st = document.documentElement.style;
    for (var k in vars) { if (vars[k]) st.setProperty(k, vars[k]); else st.removeProperty(k); }
    window.dispatchEvent(new CustomEvent("echo-show-prefs", { detail: { key: "theme_active", value: t.id } }));
  }
  window.addEventListener("echo-show-prefs", function (ev) {
    var k = ev.detail && ev.detail.key;
    if (k === "theme" || k === "theme_night") applyTheme();
  });
  applyTheme();
  if (window.EchoShowPage?.stateEvents) {
    window.addEventListener("echo-hass", ev => {
      if (!activeTheme || ev.detail.echoChanges.has("sun.sun")) applyTheme();
    });
  } else setInterval(applyTheme, 60000);

  // ---------- dashboard config (top-level echo_show block + the cards in it) ----------
  var dashCache = {};
  function dashboardConfig(hass) {
    var dash = window.location.pathname.split("/")[1] || "lovelace";
    if (!dashCache[dash]) {
      dashCache[dash] = hass.callWS({ type: "lovelace/config", url_path: dash === "lovelace" ? null : dash })
        .then(function (c) { return c || {}; }, function () { delete dashCache[dash]; return {}; });
    }
    return dashCache[dash];
  }
  function cardsOfType(cfg, type) {
    var out = [];
    function walk(o) {
      if (!o || typeof o !== "object") return;
      if (Array.isArray(o)) { o.forEach(walk); return; }
      if (o.type === type) out.push(o);
      ["views", "cards", "sections", "card"].forEach(function (k) { if (o[k]) walk(o[k]); });
    }
    walk(cfg.views || []);
    return out;
  }

  // ---------- Kiosk Satellite device entities ----------
  function slugify(s) {
    return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
  }
  // switch.<slug>_<suffix>; Kiosk Satellite sometimes adds the area again (switch.kitchen_kitchen_echo_show_8_x).
  // When a display was added to Home Assistant again (Kiosk Satellite renamed its ESPHome node, say),
  // the old entities stay behind unavailable and the new ones get "_2": the available one wins.
  // The standalone page replaces its index when names or availability change.
  // Keep the ordinary HA frontend's dynamic lookup when it has no such index.
  const deviceLookups = new WeakMap();
  function devEnt(hass, slug, domain, suffix) {
    if (!slug || !hass?.echoIndex) return resolveEntity(hass, slug, domain, suffix);
    let cache = deviceLookups.get(hass.echoIndex);
    if (!cache) deviceLookups.set(hass.echoIndex, cache = new Map());
    const key = domain + ":" + slug + ":" + suffix;
    if (!cache.has(key)) cache.set(key, resolveEntity(hass, slug, domain, suffix));
    return cache.get(key);
  }
  function resolveEntity(hass, slug, domain, suffix) {
    if (!slug || !hass) return null;
    var direct = domain + "." + slug + "_" + suffix;
    if (hass.states[direct] && hass.states[direct].state !== "unavailable") return direct;
    var tail = "_" + slug + "_" + suffix, pre = domain + ".", first = hass.states[direct] ? direct : null;
    for (var id in hass.states) {
      if (id === direct || id.indexOf(pre) !== 0) continue;
      var core = id.replace(/_\d+$/, "");
      if (core !== direct && !(core.length > tail.length + pre.length && core.slice(-tail.length) === tail)) continue;
      if (hass.states[id].state !== "unavailable") return id;
      if (!first && core === id) first = id;
    }
    return first;
  }
  function hasDevice(hass, slug) {
    for (var id in hass.states) {
      var o = id.slice(id.indexOf(".") + 1);
      if (o.indexOf(slug + "_") === 0 || o.indexOf("_" + slug + "_") !== -1) return true;
    }
    return false;
  }
  // An entity's name to show. friendly_name is going away (Home Assistant plans to drop it), so
  // without it: the device's name plus the entity's own, from the registries.
  function entName(hass, id) {
    var st = hass && hass.states[id], e = hass && hass.entities ? hass.entities[id] : null;
    if (st && st.attributes && st.attributes.friendly_name) return st.attributes.friendly_name;
    var d = devName(hass, id), n = e && e.name ? String(e.name) : "";
    if (d && n && n.toLowerCase().indexOf(d.toLowerCase()) !== 0) return d + " " + n;
    return n || d || String(id || "").split(".").pop().replace(/_/g, " ");
  }
  function devName(hass, id) {
    var e = hass && hass.entities ? hass.entities[id] : null;
    var d = e && e.device_id && hass.devices ? hass.devices[e.device_id] : null;
    return d ? String(d.name_by_user || d.name || "") : "";
  }
  // The display's entity prefix: a matching devices entry, else derived from the Kiosk Satellite
  // name, else the configured default (which would otherwise steer every display to one tablet).
  function resolveDevice(hass, name, esCfg) {
    var prof = esCfg ? matchDisplay(esCfg.devices, name) : null;
    if (prof && prof.device) return prof.device;
    var slug = slugify(name);
    if (slug && hasDevice(hass, slug)) return slug;
    if (name) {
      var ln = String(name).toLowerCase();
      for (var id in hass.states) {
        if (id.indexOf("assist_satellite.") !== 0 || hass.states[id].state === "unavailable") continue;
        if (devName(hass, id).toLowerCase() === ln) return id.split(".")[1].replace(/_assist_satellite(_\d+)?$/, "");
      }
    }
    return (esCfg && esCfg.device) || null;
  }

  // ---------- this display's Kiosk Satellite device (entity prefix), found once per page ----------
  var ownSlug;                          // undefined until asked, then the device slug (or null)
  var ownProf = null;                   // its echo_show.devices entry, if any
  // Synchronous for render code: the first call starts the lookup and the next hass update has the answer.
  function ownDevice(hass) {
    if (!hass) return null;
    if (ownSlug === undefined) {
      ownSlug = null;
      Promise.all([echoDisplayName(), dashboardConfig(hass)]).then(function (r) {
        var es = (r[1] || {}).echo_show;
        ownProf = es ? matchDisplay(es.devices, r[0]) : null;
        ownSlug = resolveDevice(hass, r[0], es) || null;
        syncStart(hass, r[0]);
        if (es && es.node && !(ownProf && ownProf.node)) ownProf = { node: es.node };
        // Cards re-render with their own timers and area once this is known.
        if (ownSlug) window.dispatchEvent(new CustomEvent("echo-show-device", { detail: { device: ownSlug } }));
        tmEmit();
      }, function () { /* stays null */ });
    }
    return ownSlug;
  }
  // The Home Assistant area of an entity (its own, else its device's).
  function areaOf(hass, id) {
    var e = hass && hass.entities ? hass.entities[id] : null;
    if (!e) return null;
    return e.area_id || (e.device_id && hass.devices && hass.devices[e.device_id] ? hass.devices[e.device_id].area_id || null : null);
  }
  // Areas with another Echo Show (or other kiosk with a screen) that is online: { area_id: true }.
  // An Echo Dot has no screen light, and an entry left behind by a reinstall is unavailable.
  function displayAreas(hass) {
    var out = {}, own = null, id, e, d;
    if (!hass || !hass.entities || !hass.devices) return out;
    var screen = ownDevice(hass) ? devEnt(hass, ownSlug, "light", "screen") : null;
    if (screen && hass.entities[screen]) own = hass.entities[screen].device_id;
    for (id in hass.entities) {
      if (!/^light\..+_screen(_\d+)?$/.test(id)) continue;
      e = hass.entities[id];
      d = e.device_id ? hass.devices[e.device_id] : null;
      if (!d || d.manufacturer !== "kiosk_satellite" || e.device_id === own) continue;
      if (!hass.states[id] || hass.states[id].state === "unavailable") continue;
      var a = areaOf(hass, id);
      if (a) out[a] = true;
    }
    return out;
  }
  // This display's area: the first of its Kiosk Satellite entities that has one.
  function ownArea(hass) {
    ownDevice(hass);                    // starts the device lookup
    if (!ownSlug || !hass || !hass.entities) return null;
    for (var id in hass.entities) {
      var o = id.slice(id.indexOf(".") + 1) + "_";
      if (o.indexOf(ownSlug + "_") !== 0 && o.indexOf("_" + ownSlug + "_") === -1) continue;
      var a = areaOf(hass, id);
      if (a) return a;
    }
    return null;
  }

  // ---------- resting behind the screensaver ----------
  // While Kiosk Satellite's screensaver covers the page, the cards' once-a-second repaints stop:
  // everything started with tick() pauses, then runs once and carries on when the page shows again.
  // Not for Dim and Home Assistant Dashboard, which leave a page in view. A touch also ends it, in
  // case the "stopped" event never comes.
  var REST = { on: false, wake: [] };
  var SEE_THROUGH = { dim: 1, dashboard: 1 };
  // One interval per cadence, even when badges, overlays and the clock are
  // counting down together. Snapshot subscribers because a callback can remove itself.
  const clocks = new Map();
  function pulse(group) {
    for (const h of [...group.jobs]) {
      if (!group.jobs.has(h) || REST.on) continue;
      try { h.fn(); } catch (e) { console.error("Dashboard tick", e); }
    }
  }
  function startClock(group) {
    if (!REST.on && !group.timer) group.timer = setInterval(() => pulse(group), group.ms);
  }
  function tick(fn, ms) {
    let group = clocks.get(ms);
    if (!group) clocks.set(ms, group = {ms, jobs:new Set(), timer:null});
    const h = {fn, group};
    group.jobs.add(h);
    startClock(group);
    return h;
  }
  function untick(h) {
    if (!h || !h.group.jobs.delete(h) || h.group.jobs.size) return;
    clearInterval(h.group.timer);
    clocks.delete(h.group.ms);
  }
  function setRest(on) {
    if (on === REST.on) return;
    REST.on = on;
    const wake = on ? [] : REST.wake.splice(0);
    for (const group of [...clocks.values()]) {
      if (on) { clearInterval(group.timer); group.timer = null; }
      else if (group.jobs.size) { startClock(group); pulse(group); }
    }
    wake.forEach(function (fn) { try { fn(); } catch (e) { /* a card's problem */ } });
  }
  function onKioskState(st) {
    var s = st && st.screensaver;
    if (s) setRest(!!s.active && !!s.view && !SEE_THROUGH[s.view]);
  }
  window.addEventListener("kiosksatellite:kiosk-state", function (ev) { onKioskState(ev.detail); });
  window.addEventListener("kiosksatellite:screensaverstop", function () { setRest(false); });
  window.addEventListener("pointerdown", function () { setRest(false); }, true);
  if (window.kioskSatellite && window.kioskSatellite.getKioskState) {
    try { Promise.resolve(window.kioskSatellite.getKioskState()).then(onKioskState, function () {}); } catch (e) { /* older app */ }
  }

  // ---------- this display's timers: Kiosk Satellite's own (native Voice Satellite, 2026.10.14+) ----------
  // One list per page, shared by the Clock card, the countdown overlay and the button badges.
  //  - On the kiosk: window.kioskSatellite.getTimers() / controlTimer() / startTimer() and the
  //    kiosksatellite:timers event (2026.11.38+). It includes timers other kiosks share with this one
  //    (Settings > Timers > Shared timers). Listening only while something subscribes (cached views).
  //    Before 2026.11.38: getVoiceTimers() / controlVoiceTimer(), started with vs_start_timer.
  //  - Anywhere else (a desktop browser, the HA app): esphome.<node>_vs_list_timers, re-read when the
  //    display's timer list in Home Assistant (timer_list, 2026.12+) changes; changes go through the
  //    timer_list actions. Before 2026.12: the VS Timers / VS Next timer sensors and the vs_* actions.
  // The old ways find a timer by its name, so only there a timer started here gets a unique one.
  var TM = { list: [], sig: "", subs: [], hass: null, node: undefined, nodeFor: null, kioskOn: false, sensors: "", busy: false, again: false, poll: null, err: null, dead: {} };
  function tmNew() { var k = window.kioskSatellite; return !!(k && k.getTimers && k.controlTimer && k.startTimer); }
  function tmKiosk() { return tmNew() || !!(window.kioskSatellite && window.kioskSatellite.getVoiceTimers); }
  function tmEvent() { return tmNew() ? "kiosksatellite:timers" : "kiosksatellite:voice-timers"; }
  function tmTokens(s) { return String(s || "").split("_").filter(function (x) { return x; }); }
  // The ESPHome node of this display: its devices entry's node:, else the node of any vs_* action that
  // matches the entity prefix best (same name, else the most shared words), so "ks_samsung_s20" goes with
  // samsung_s20_kiosk. Every node with Voice Satellite actions is a candidate, also ones on an older Kiosk
  // Satellite without the timer actions, so a display never borrows another display's timers.
  function tmNode(hass) {
    var slug = ownDevice(hass);
    if (!slug || !hass || !hass.services) return null;
    if (TM.nodeFor === slug && TM.node) return TM.node;      // a miss is looked up again (actions may load later)
    var es = hass.services.esphome || {}, nodes = {}, k, m;
    for (k in es) { m = /^(.+)_vs_(wake|cancel|show|start_timer|list_timers)$/.exec(k); if (m) nodes[m[1]] = true; }
    // A node Home Assistant couldn't reach (a stale one left behind when the display was added again
    // under a new node name, "kitchen_echo_show_8" next to "ks_kitchen_echo_show_8") is passed over.
    // It is skipped for 10 minutes, and only while another node matches (a display that's merely offline keeps its node).
    var now = Date.now(), live = {};
    for (k in nodes) if (!(TM.dead[k] && now - TM.dead[k] < 600000)) live[k] = true;
    var best = tmPick(slug, live);
    if (!best) best = tmPick(slug, nodes);
    TM.nodeFor = slug;
    TM.node = best && es[best + "_vs_list_timers"] ? best : null;
    TM.nodeSeen = best;   // matched, perhaps without the timer actions (Kiosk Satellite too old)
    return TM.node;
  }
  function tmPick(slug, nodes) {
    var k, best = null, bestScore = 0, tie = false;
    if (ownProf && ownProf.node) best = ownProf.node;
    else if (nodes[slug]) best = slug;
    else {
      var st = tmTokens(slug);
      for (k in nodes) {
        var nt = tmTokens(k), shared = nt.filter(function (t) { return st.indexOf(t) !== -1; }).length;
        var score = shared * 2 - (nt.length - shared);
        // A word with a digit is a model or a number ("5", "s20"): one the display's name lacks rules the node out.
        var clash = nt.some(function (t) { return /\d/.test(t) && st.indexOf(t) === -1; });
        if (clash || shared < 1 || score <= 0) continue;
        if (score > bestScore) { best = k; bestScore = score; tie = false; } else if (score === bestScore) tie = true;
      }
      if (tie) best = null;
    }
    return best;
  }
  function tmItem(t, at) {
    if (t.id !== undefined) {   // getTimers()
      return { id: String(t.id), name: String(t.name || ""), total: Math.round(+t.duration || 0), left: +t.remaining || 0,
        active: !!t.active && !t.finished, finished: !!t.finished, ends: +t.endsAt || 0, at: at, origin: String(t.origin || "") };
    }
    var ends = t.ends_at ? Date.parse(t.ends_at) : 0;
    return { id: String(t.timer_id || ""), name: String(t.name || ""), total: Math.round(+t.total_seconds || 0), left: +t.seconds_left || 0,
      active: !!t.is_active && !t.finished, finished: !!t.finished, ends: isNaN(ends) ? 0 : ends, at: at };
  }
  function tmSet(timers) {
    var at = Date.now(), list = (timers || []).map(function (t) { return tmItem(t, at); });
    var sig = JSON.stringify(list.map(function (t) { return [t.id, t.name, t.total, t.active, t.finished, Math.round(t.ends / 1000), t.active ? 0 : Math.round(t.left)]; }));
    TM.list = list;
    if (sig === TM.sig) return;
    TM.sig = sig;
    tmEmit();
  }
  function tmEmit() { TM.subs.slice().forEach(function (cb) { try { cb(); } catch (e) { /* a card's problem */ } }); }
  function tmOnKiosk(ev) { tmSet(ev && ev.detail ? ev.detail.timers : []); }
  function tmKioskRead() {
    var r;
    try { r = tmNew() ? window.kioskSatellite.getTimers() : window.kioskSatellite.getVoiceTimers(); } catch (e) { return; }
    Promise.resolve(r).then(function (v) { if (v && TM.kioskOn) tmSet(v.timers); }, function () { /* keep the last list */ });
  }
  function tmSensors(hass, slug) {
    return [devEnt(hass, slug, "sensor", "vs_timers"), devEnt(hass, slug, "sensor", "vs_next_timer")];
  }
  // Off the kiosk: read the list again (one request at a time, and once more if asked meanwhile).
  function tmFetch() {
    var hass = TM.hass, node = tmNode(hass);
    if (!node || tmKiosk()) return;
    if (TM.busy) { TM.again = true; return; }
    TM.busy = true;
    hass.callWS({ type: "call_service", domain: "esphome", service: node + "_vs_list_timers", service_data: {}, return_response: true }).then(function (r) {
      TM.err = null;
      tmSet(r && r.response ? r.response.timers : []);
    }, function (e) { TM.err = (e && e.message) || "error"; if (tmDead(node, e) && tmNode(hass) !== node) TM.again = true; }).then(function () {
      TM.busy = false;
      if (TM.again) { TM.again = false; tmFetch(); }
    });
  }
  function tmPoll() {
    // Home Assistant's timer list says when to read again, except that an alert was dismissed; the
    // sensors (before 2026.12) miss more. So the list is also re-read every 15 s while a timer rings
    // (with only the sensors: while there is any) and someone is looking.
    var want = !tmKiosk() && TM.subs.length && (tlOwn(TM.hass) ? TM.list.some(function (t) { return t.finished; }) : TM.list.length);
    if (want && !TM.poll) TM.poll = setInterval(function () { if (!document.hidden) tmFetch(); }, 15000);
    if (!want && TM.poll) { clearInterval(TM.poll); TM.poll = null; }
  }
  // Called with every hass update (by the cards and the overlay).
  function tmHass(hass) {
    if (!hass) return;
    if (hass.echoIndex && TM.hass === hass && tmKiosk()) return;
    TM.hass = hass;
    ownDevice(hass);                    // on every page: also brings this display's saved choices
    tlSync();
    if (tmKiosk()) return;
    var slug = ownDevice(hass);
    if (!slug || !tmNode(hass)) return;
    var ids = tmSensors(hass, slug), sig = ids.map(function (id) { var s = id && hass.states[id]; return s ? s.state + "@" + s.last_updated : ""; }).join("|");
    if (sig !== TM.sensors) { TM.sensors = sig; tmFetch(); }
    tmPoll();
  }
  function tmSubscribe(cb) {
    TM.subs.push(cb);
    if (tmKiosk() && !TM.kioskOn) {
      TM.kioskOn = true;
      window.addEventListener(tmEvent(), tmOnKiosk);
      tmKioskRead();
    } else if (TM.subs.length === 1 && TM.hass) { TM.sensors = ""; tmHass(TM.hass); }   // back on a cached view: re-read
    return function () {
      var i = TM.subs.indexOf(cb);
      if (i !== -1) TM.subs.splice(i, 1);
      if (!TM.subs.length && TM.kioskOn) { TM.kioskOn = false; window.removeEventListener(tmEvent(), tmOnKiosk); }
      tmPoll();
      tlSync();
    };
  }
  function tmLeft(t, now) {
    if (!t) return 0;
    if (t.finished) return 0;
    if (t.active) return Math.max(0, t.ends ? (t.ends - (now || Date.now())) / 1000 : t.left - ((now || Date.now()) - t.at) / 1000);
    return Math.max(0, t.left);
  }
  // 600 -> "10 min", 90 -> "1 min 30 sec"
  function fmtLen(sec) {
    var h = Math.floor(sec / 3600), m = Math.floor(sec / 60) % 60, s = Math.round(sec % 60), out = [];
    if (h) out.push(h + " hr");
    if (m) out.push(m + " min");
    if (s) out.push(s + " sec");
    return out.slice(0, 2).join(" ") || "0 sec";
  }
  function tmLabel(t) {
    var n = String(t.name || "").trim();
    return n ? n.charAt(0).toUpperCase() + n.slice(1) : t.total ? fmtLen(t.total) + " timer" : "Timer";
  }
  // A name no other timer on the kiosk has (case doesn't count): "Pasta", "10 min", "10 min 2".
  function tmUniqueName(base) {
    base = String(base || "").trim().slice(0, 40) || "Timer";
    var taken = {};
    TM.list.forEach(function (t) { if (!t.finished) taken[String(t.name).toLowerCase()] = true; });   // HA drops finished ones
    if (!taken[base.toLowerCase()]) return base;
    for (var i = 2; i < 100; i++) if (!taken[(base + " " + i).toLowerCase()]) return base + " " + i;
    return base + " " + Date.now() % 1000;
  }
  // Another timer that HA can't tell apart from this one (same name, or both unnamed with the same length).
  function tmClash(id) {
    if (tmKiosk() ? tmNew() : tlOwn(TM.hass)) return false;   // changed by id
    var t = TM.list.filter(function (x) { return x.id === id; })[0];
    if (!t) return false;
    var n = t.name.toLowerCase();
    return TM.list.some(function (x) { return x.id !== id && (n ? x.name.toLowerCase() === n : !x.name && x.total === t.total); });
  }
  function hms(sec) { sec = Math.max(0, Math.round(sec)); return { hours: Math.floor(sec / 3600), minutes: Math.floor(sec / 60) % 60, seconds: sec % 60 }; }
  // "Not connected to <node>": Home Assistant still lists that node's actions but can't reach it.
  // Forget it, so the next lookup finds the display's live node. True when it was that.
  function tmDead(node, e) {
    if (!node || !/not connected/i.test(String((e && e.message) || e || ""))) return false;
    TM.dead[node] = Date.now();
    TM.node = null;
    TM.nodeFor = null;
    return true;
  }
  function tmCall(service, data, tried) {
    var hass = TM.hass, node = tmNode(hass);
    if (!node) return Promise.reject(new Error("This display has no Kiosk Satellite timer actions in Home Assistant."));
    return hass.callWS({ type: "call_service", domain: "esphome", service: node + "_" + service, service_data: data || {} }).then(function (r) {
      setTimeout(tmFetch, 300);
      return r;
    }, function (e) {
      if (tmDead(node, e) && (tried || 0) < 3 && tmNode(hass) && TM.node !== node) return tmCall(service, data, (tried || 0) + 1);
      throw e;
    });
  }
  var TM_SERVICE = { pause: "vs_pause_timer", resume: "vs_resume_timer", cancel: "vs_cancel_timer", add: "vs_add_time", remove: "vs_remove_time" };
  // action: pause / resume / cancel / add / remove (add and remove take seconds). Rejects when it fails.
  function tmControl(id, action, secs) {
    if (tmNew()) {
      if (action === "add" || action === "remove") {   // Kiosk Satellite sets the time left
        var t = TM.list.filter(function (x) { return x.id === id; })[0];
        if (!t) return Promise.reject(new Error("The timer is gone."));
        return tmAsk("controlTimer", [id, "set", hms(Math.max(1, tmLeft(t) + (action === "add" ? secs : -secs)))]);
      }
      return tmAsk("controlTimer", [id, action]);
    }
    if (tmKiosk() && window.kioskSatellite.controlVoiceTimer) {
      var r;
      try { r = window.kioskSatellite.controlVoiceTimer(id, action, secs ? hms(secs) : undefined); } catch (e) { return Promise.reject(e); }
      return Promise.resolve(r).then(function (ok) {
        if (ok === false) throw new Error("Kiosk Satellite couldn't change the timer.");
        tmKioskRead();
        return true;
      });
    }
    var own = tlOwn(TM.hass);
    if (own) return tlControl(own, id, action, secs).then(function (r) { setTimeout(tmFetch, 300); return r; });
    var data = { timer_id: id };
    if (action === "add" || action === "remove") { var d = hms(secs); data.hours = d.hours; data.minutes = d.minutes; data.seconds = d.seconds; }
    return tmCall(TM_SERVICE[action], data);
  }
  // A Kiosk Satellite call that resolves to false when it fails.
  function tmAsk(fn, args) {
    var r;
    try { r = window.kioskSatellite[fn].apply(window.kioskSatellite, args); } catch (e) { return Promise.reject(e); }
    return Promise.resolve(r).then(function (ok) {
      if (ok === false) throw new Error("Kiosk Satellite couldn't do that.");
      return true;
    });
  }
  // name may be empty.
  function tmStart(name, secs) {
    var d = hms(secs), own;
    name = String(name || "").trim().slice(0, 40);
    if (tmNew()) {
      if (name) d.name = name;
      return tmAsk("startTimer", [d]);
    }
    if (!tmKiosk() && (own = tlOwn(TM.hass))) {
      var data = { duration: d };
      if (name) data.name = name;
      return tlCall(own, "create_timer", data).then(function (r) { setTimeout(tmFetch, 300); return r; });
    }
    return tmCall("vs_start_timer", { name: tmUniqueName(name || fmtLen(secs)), hours: d.hours, minutes: d.minutes, seconds: d.seconds }).then(function (r) {
      if (tmKiosk()) tmKioskRead();
      return r;
    });
  }
  // Silences ringing timers (just the one with this id, where Kiosk Satellite can). vs_cancel also ends a voice turn, so while the assistant is listening or
  // answering on this display it waits (up to 20 s) for it to finish.
  function tmStop(id) {
    if (tmNew()) {
      var ids = id ? [id] : TM.list.filter(function (t) { return t.finished; }).map(function (t) { return t.id; });
      // Dismissing one can end the others too, which then answer "unknown timer".
      return Promise.all(ids.map(function (x, i) { var p = tmAsk("controlTimer", [x, "dismiss"]); return i ? p.catch(function () {}) : p; }));
    }
    var hass = TM.hass, slug = ownDevice(hass), vs = slug ? devEnt(hass, slug, "sensor", "voice_satellite") : null;
    var t0 = Date.now();
    return new Promise(function (res) {
      (function go() {
        var s = vs && TM.hass.states[vs] ? TM.hass.states[vs].state : "idle";
        if (/listening|processing|responding/.test(s) && Date.now() - t0 < 20000) { setTimeout(go, 500); return; }
        res(tmCall("vs_cancel", {}));
      })();
    });
  }
  // Is this display set up for Kiosk Satellite timers? "ok", "old" (Kiosk Satellite without the timer
  // actions), "none" (no Voice Satellite actions found) or "unknown" (display not found yet).
  function tmStatus(hass) {
    if (tmNew() || (tmKiosk() && tmNode(hass))) return "ok";
    var slug = ownDevice(hass);
    if (!slug) return tmKiosk() ? "ok" : "unknown";
    if (tmNode(hass)) return "ok";
    return TM.nodeSeen ? "old" : "none";
  }

  // ---------- every kiosk's timers (Home Assistant 2026.12's timer_list entities) ----------
  // Each Kiosk Satellite has one. timer_list/item/subscribe sends its timers, then every change.
  // Subscribed only while something needs them: the Clock page (all kiosks), and off the kiosk
  // this display's own list as the sign to re-read it.
  var TL = { ents: {}, subs: [], ids: [], idsAt: 0, own: null, ownFor: null, t: null };
  var DONE_FOR = 60000;                 // another kiosk's finished timer shows this long (its alert isn't in Home Assistant)
  function tlUp(hass, id) { var s = hass && hass.states[id]; return !!s && s.state !== "unavailable"; }
  // This display's timer list, or null (not found, unavailable, Home Assistant before 2026.12).
  function tlOwn(hass) {
    var slug = ownDevice(hass);
    if (!slug) return null;
    if (TL.ownFor === slug && TL.own && tlUp(hass, TL.own)) return TL.own;
    var ids = tlIds(hass), up = ids.some(function (id) { return tlUp(hass, id); });
    TL.ownFor = slug;
    TL.own = up ? devEnt(hass, slug, "timer_list", "timers") : null;
    if (TL.own && !tlUp(hass, TL.own)) TL.own = null;
    return TL.own;
  }
  function tlIds(hass) {                // looked up every 5 s at most: this runs on every hass update
    if (!hass) return [];
    if (hass.echoIndex) return hass.echoIndex.timers;
    if (Date.now() - TL.idsAt > 5000) {
      TL.idsAt = Date.now();
      TL.ids = Object.keys(hass.states).filter(function (id) { return id.indexOf("timer_list.") === 0; });
    }
    return TL.ids;
  }
  function tlSync() {
    var hass = TM.hass, want = {}, id, own;
    if (!hass) return;
    if (TL.subs.length) tlIds(hass).forEach(function (x) { want[x] = true; });
    if (!tmKiosk() && TM.subs.length && (own = tlOwn(hass))) want[own] = true;
    for (id in TL.ents) if (!want[id] || !tlUp(hass, id)) tlDrop(id);   // reloaded ones come back as unavailable first
    for (id in want) if (!TL.ents[id] && tlUp(hass, id)) tlOpen(hass, id);
  }
  function tlOpen(hass, id) {
    var ent = TL.ents[id] = { timers: {}, off: null, gone: false };
    hass.connection.subscribeMessage(function (m) {
      if (ent.gone) return;
      var at = Date.now();
      if (m.type === "timers") { ent.timers = {}; (m.timers || []).forEach(function (t) { ent.timers[t.timer_id] = tlItem(t, id, at); }); }
      else if (m.type === "change" && m.timer) {
        if (m.event_type === "removed") delete ent.timers[m.timer.timer_id];
        else ent.timers[m.timer.timer_id] = tlItem(m.timer, id, at);
      }
      if (id === TL.own && !tmKiosk()) setTimeout(tmFetch, 400);        // the kiosk hears of it at the same time
      tlEmit();
    }, { type: "timer_list/item/subscribe", entity_id: id }).then(function (off) {
      if (ent.gone) tlOff(off); else ent.off = off;
    }, function () { setTimeout(function () { if (TL.ents[id] === ent) { delete TL.ents[id]; tlSync(); } }, 30000); });
  }
  function tlOff(off) { try { var r = off(); if (r && r.catch) r.catch(function () {}); } catch (e) { /* connection gone */ } }
  function tlDrop(id) {
    var ent = TL.ents[id];
    delete TL.ents[id];
    ent.gone = true;
    if (ent.off) tlOff(ent.off);
    tlEmit();
  }
  function tlItem(t, entity, at) {
    var ends = Date.parse(t.finishes_at || ""), over = Date.parse(t.ended_at || "");
    return { id: String(t.timer_id), name: String(t.name || ""), total: Math.round(+t.total_duration || 0), left: +t.remaining || 0,
      active: t.status === "active", finished: t.status === "finished", cancelled: t.status === "cancelled",
      ends: isNaN(ends) ? 0 : ends, over: isNaN(over) ? 0 : over, at: at, entity: entity };
  }
  function tlEmit() { TL.subs.slice().forEach(function (cb) { try { cb(); } catch (e) { /* a card's problem */ } }); }
  // The other kiosks' timers, soonest first, each with the `room` to show. A timer already on this
  // display (its own, or shared with it) isn't repeated.
  function tlOthers() {
    var hass = TM.hass, own = tlOwn(hass), out = [], here = {}, next = 0, now = Date.now(), id, k;
    if (!hass) return out;
    TM.list.forEach(function (t) { here[t.id.split("/").pop()] = true; });
    for (id in TL.ents) {
      if (id === own) continue;
      for (k in TL.ents[id].timers) {
        var t = TL.ents[id].timers[k];
        if (t.cancelled || here[t.id]) continue;
        if (t.finished) {
          if (now - t.over >= DONE_FOR) continue;
          next = Math.max(next, t.over + DONE_FOR - now);
        }
        t.room = tlRoom(hass, id, own);
        out.push(t);
      }
    }
    if (TL.t) { clearTimeout(TL.t); TL.t = null; }
    if (next && TL.subs.length) TL.t = setTimeout(tlEmit, Math.min(next, DONE_FOR) + 50);
    var rank = function (t) { return t.finished ? 0 : t.active ? 1 : 2; };
    return out.sort(function (a, b) { return rank(a) - rank(b) || tmLeft(a, now) - tmLeft(b, now); });
  }
  // The kiosk's area ("Kitchen"), or its device's name when another kiosk is in the same area.
  function tlRoom(hass, id, own) {
    var area = areaOf(hass, id), a = area && hass.areas ? hass.areas[area] : null;
    var alone = tlIds(hass).every(function (x) { return x === id || !tlUp(hass, x) || areaOf(hass, x) !== area; });
    if (a && a.name && alone && !(own && areaOf(hass, own) === area)) return a.name;
    return devName(hass, id) || entName(hass, id).replace(/ timers$/i, "");
  }
  function tlCall(entity, service, data) {
    return TM.hass.callWS({ type: "call_service", domain: "timer_list", service: service, service_data: data, target: { entity_id: entity } });
  }
  var TL_SERVICE = { pause: "pause_timer", resume: "unpause_timer", cancel: "cancel_timer", add: "add_time", remove: "subtract_time" };
  function tlControl(entity, id, action, secs) {
    var data = { timer_id: id };
    if (action === "add" || action === "remove") data.duration = hms(secs);
    return tlCall(entity, TL_SERVICE[action], data);
  }

  var Timers = {
    // The other kiosks' timers: { id, name, room, active, finished, entity, ... }, for label() and left().
    others: tlOthers,
    subscribeOthers: function (cb) {
      TL.subs.push(cb);
      TL.idsAt = 0;
      tlSync();
      return function () { var i = TL.subs.indexOf(cb); if (i !== -1) TL.subs.splice(i, 1); tlSync(); };
    },
    controlOther: function (t, action) { return tlControl(t.entity, t.id, action); },
    hass: tmHass,
    subscribe: tmSubscribe,
    list: function () { return TM.list.slice(); },
    left: tmLeft,
    label: tmLabel,
    fmtLen: fmtLen,
    control: tmControl,
    start: tmStart,
    stop: tmStop,
    clash: tmClash,
    uniqueName: tmUniqueName,
    node: function (hass) { return tmNode(hass || TM.hass); },
    status: function (hass) { return tmStatus(hass || TM.hass); },
    refresh: function () { if (tmKiosk()) tmKioskRead(); else tmFetch(); },
  };

  // ---------- timer badges on the navigation buttons (weather, media, climate pages) ----------
  // A button with `timers: true` shows the soonest countdown, or "Done" while one rings.
  // open_on_done / open_on_start: jump to the button's page when a timer finishes or a new one
  // starts (by voice, say). Only changes seen while the page shows count: the first update after
  // the page opens just takes a snapshot (a timer started on another page isn't "new").
  function fmtCountdown(sec) {
    sec = Math.max(0, Math.ceil(sec));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return (h > 0 ? h + ":" + (m < 10 ? "0" : "") + m : String(m)) + ":" + (s < 10 ? "0" : "") + s;
  }
  function badgeButtons(card) {
    var b = (card._config && card._config.buttons) || [], out = [];
    for (var i = 0; i < b.length; i++) if (b[i].timers) out.push(i);
    return out;
  }
  function badgePaint(card) {
    if (!card.shadowRoot) return;
    // The soonest running timer, else the shortest paused one.
    var list = TM.list, done = list.some(function (t) { return t.finished; }), now = Date.now();
    var run = list.filter(function (t) { return t.active; }), paused = list.filter(function (t) { return !t.active && !t.finished; });
    var pick = run.length ? run : paused;
    var soon = pick.length ? Math.min.apply(null, pick.map(function (t) { return tmLeft(t, now); })) : null;
    var txt = done ? "Done" : soon !== null ? fmtCountdown(soon) : "";
    badgeButtons(card).forEach(function (i) {
      var el = card.shadowRoot.querySelector('.bdg[data-i="' + i + '"]');
      if (!el) return;
      if (el.textContent !== txt) el.textContent = txt;
      if (done !== el.classList.contains("done")) el.classList.toggle("done");
    });
  }
  // A button with `climate: climate.x` gets a dot while that thermostat runs: orange heating, blue cooling,
  // none when idle, at the icon's top-right corner. Painted into the card's own button, so no card needs extra CSS.
  var RUN_COLORS = { heating: "#ff7a3d", cooling: "#4aa8ff" };
  // ---------- how long the page took to show its first card (Settings › About) ----------
  var loadedMs = null;
  function markLoaded(card) {
    if (loadedMs !== null || !card.isConnected || !card._hass || !window.performance) return;
    loadedMs = -1;
    requestAnimationFrame(function () { requestAnimationFrame(function () { loadedMs = Math.round(performance.now()); }); });
  }

  function runDots(card) {
    markLoaded(card);
    var b = (card._config && card._config.buttons) || [], st = card._hass && card._hass.states;
    if (!card.shadowRoot || !st) return;
    for (var i = 0; i < b.length; i++) {
      var entity = b[i].climate;
      // A stock thermostat shortcut can omit the binding on a single-thermostat dashboard.
      if (!entity && b[i].icon === "mdi:thermostat" && st["climate.thermostat"]) entity = "climate.thermostat";
      if (!entity) continue;
      var btn = card.shadowRoot.querySelector('.btn[data-i="' + i + '"]');
      if (!btn) continue;
      var c = st[entity], col = c && c.state !== "unavailable" && c.state !== "unknown" && RUN_COLORS[c.attributes.hvac_action];
      var dot = btn.querySelector(".esrun");
      if (!dot) {
        dot = document.createElement("span");
        dot.className = "esrun";
        dot.style.cssText = "position:absolute;top:calc(50% - 3.1vh);left:calc(50% + 1.9vh);width:1.4vh;height:1.4vh;border-radius:50%;pointer-events:none;display:none;";
        btn.style.position = "relative";
        btn.appendChild(dot);
      }
      const action = col ? c.attributes.hvac_action : "";
      if (dot.dataset.action === action) continue;
      dot.dataset.action = action;
      dot.style.display = col ? "block" : "none";
      if (col) {
        dot.style.background = col;
        dot.style.boxShadow = "0 0 0 2px #101d2e, 0 0 1vh " + col;
        dot.title = c.attributes.hvac_action === "heating" ? "Heating" : "Cooling";
      }
    }
  }
  function badgeUpdate(card) {
    runDots(card);
    if (!card._config || !badgeButtons(card).length) return;
    if (card._hass) tmHass(card._hass);
    if (card.isConnected && !card._tmUnsub) card._tmUnsub = tmSubscribe(function () { badgeUpdate(card); });
    if (card.isConnected && card._tmSeen && card._badgeSig === TM.sig) return;
    card._badgeSig = TM.sig;
    var ids = TM.list.filter(function (t) { return !t.finished; }).map(function (t) { return t.id; });
    var done = TM.list.some(function (t) { return t.finished; });
    var armed = !!card._tmSeen && card.isConnected;
    if (!card.isConnected) card._tmSeen = null;
    else {
      if (armed) {
        var started = ids.some(function (id) { return card._tmSeen.run.indexOf(id) === -1; });
        var bt = (card._config.buttons || [])[badgeButtons(card)[0]];
        if (bt && bt.navigation_path && ((done && !card._tmSeen.done && bt.open_on_done) || (started && bt.open_on_start))) card._buttonTap(bt);
      }
      card._tmSeen = { run: ids, done: done };
    }
    badgePaint(card);
    var live = TM.list.some(function (t) { return t.active; });
    if (live && !card._badgeTick) card._badgeTick = tick(function () { badgePaint(card); }, 1000);
    if (!live && card._badgeTick) { untick(card._badgeTick); card._badgeTick = null; }
  }
  // From the card's disconnectedCallback.
  function badgeDetach(card) {
    if (card._tmUnsub) { card._tmUnsub(); card._tmUnsub = null; }
    if (card._badgeTick) { untick(card._badgeTick); card._badgeTick = null; }
    card._tmSeen = null;
  }

  // ---------- settings panel ----------
  var TABS = [
    { id: "sound", icon: "mdi:volume-high", label: "Sound" },
    { id: "general", icon: "mdi:tablet", label: "Voice & privacy" },
    { id: "display", icon: "mdi:brightness-6", label: "Display" },
    { id: "look", icon: "mdi:palette-outline", label: "Appearance" },
    { id: "weather", icon: "mdi:weather-partly-cloudy", label: "Weather" },
    { id: "timers", icon: "mdi:timer-sand", label: "Timers" },
    { id: "alarms", icon: "mdi:alarm", label: "Alarms" },
    { id: "media", icon: "mdi:speaker-multiple", label: "Media" },
    { id: "alerts", icon: "mdi:alert-outline", label: "Alerts" },
    { id: "about", icon: "mdi:information-outline", label: "About" },
  ];

  var SET_STYLE = [
    ":host{position:relative;display:block;height:100vh;width:100%;overflow:hidden;font-family:var(--es-font,var(--ha-font-family-body,Roboto,'Helvetica Neue',Arial,sans-serif));color:#fff;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;}",
    "ha-icon{display:inline-flex;}",
    ".panel{position:relative;display:flex;width:94vw;height:90vh;box-sizing:border-box;background:linear-gradient(180deg,var(--es-pan1,#1c2540),var(--es-pan2,#121829));border:1px solid rgba(255,255,255,.1);border-radius:3.4vh;box-shadow:0 20px 60px rgba(0,0,0,.6);overflow:hidden;}",
    /* left rail */
    ".rail{flex:0 0 25vw;box-sizing:border-box;padding:3vh 1.6vh 2vh;background:rgba(0,0,0,.18);border-right:1px solid rgba(255,255,255,.06);display:flex;flex-direction:column;overflow-y:auto;}",
    ".rail h1{margin:0 1.4vh 2.2vh;font-size:4.4vh;font-weight:400;}",
    ".tab{display:flex;align-items:center;height:8.2vh;padding:0 1.8vh;border-radius:2vh;font-size:3vh;cursor:pointer;color:rgba(255,255,255,.75);flex:0 0 auto;}",
    ".tab + .tab{margin-top:.6vh;}",
    ".tab ha-icon{--mdc-icon-size:3.8vh;width:3.8vh;height:3.8vh;margin-right:1.6vh;opacity:.8;}",
    ".tab.sel{background:rgba(var(--es-acc-rgb,255,159,10),.18);color:var(--es-hi2,#ffc266);}",
    ".tab.sel ha-icon{opacity:1;}",
    /* right side */
    ".side{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;}",
    ".hd{display:flex;align-items:center;padding:3vh 3.2vh 1.6vh;flex:0 0 auto;}",
    ".hd h2{margin:0;font-size:4.2vh;font-weight:400;flex:1 1 auto;}",
    ".done{font-size:3.2vh;padding:1.4vh 3.6vh;border-radius:3.5vh;background:linear-gradient(180deg,var(--es-acc1,#ffab2e),var(--es-acc2,#ff8a00));color:var(--es-on-acc,#1a1000);font-weight:500;cursor:pointer;}",
    ".body{flex:1 1 auto;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:0 3.2vh 3vh;touch-action:pan-y;}",
    /* Kiosk Satellite's Disable scrolling (2026.11.1+) adds *{touch-action:pinch-zoom !important} to every shadow root: keep our lists scrollable. */
    ".rail,.rail *,.body,.body *{touch-action:pan-y !important;}",
    ".body .track,.body .track *{touch-action:none !important;}",
    ".body::-webkit-scrollbar{width:.6vh;}",
    ".body::-webkit-scrollbar-thumb{background:rgba(255,255,255,.2);border-radius:.3vh;}",
    ".sec{font-size:2.4vh;letter-spacing:.12em;text-transform:uppercase;opacity:.55;margin:2.6vh 0 1.3vh;}",
    ".sec:first-child{margin-top:.4vh;}",
    ".note{font-size:2.5vh;opacity:.6;line-height:1.4;margin:1vh 0;}",
    /* toggle tiles */
    ".tiles{display:grid;grid-template-columns:repeat(4,1fr);grid-gap:1.6vh;}",
    ".tiles.c3{grid-template-columns:repeat(3,1fr);}",
    ".tl{position:relative;height:15vh;border-radius:2.4vh;padding:1.8vh 2vh;box-sizing:border-box;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);cursor:pointer;display:flex;flex-direction:column;justify-content:space-between;}",
    ".tl ha-icon{--mdc-icon-size:4.6vh;width:4.6vh;height:4.6vh;opacity:.75;}",
    ".tl .n{font-size:2.9vh;line-height:1.15;}",
    ".tl .s{font-size:2.2vh;opacity:.55;margin-top:.3vh;}",
    ".tl.on{background:rgba(var(--es-acc-rgb,255,159,10),.18);border-color:rgba(var(--es-acc-rgb,255,159,10),.55);}",
    ".tl.on ha-icon{color:var(--es-hi,#ffb340);opacity:1;}",
    ".tl.on .s{color:var(--es-hi2,#ffc266);opacity:.9;}",
    ".tl.alert{background:rgba(255,80,70,.14);border-color:rgba(255,90,80,.5);}",
    ".tl.alert ha-icon,.tl.alert .s{color:#ff8a80;opacity:1;}",
    ".tl.na{opacity:.35;pointer-events:none;}",
    /* sliders */
    ".sl{display:flex;align-items:center;margin-bottom:1.6vh;}",
    ".sl ha-icon{--mdc-icon-size:4.2vh;width:4.2vh;height:4.2vh;opacity:.7;flex:0 0 auto;margin-right:2vh;}",
    ".sl .lb{flex:0 0 22vh;font-size:2.9vh;}",
    ".track{position:relative;flex:1 1 auto;height:7.6vh;border-radius:3.8vh;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.08);overflow:hidden;touch-action:none;cursor:ew-resize;}",
    ".fill{position:absolute;left:0;top:0;bottom:0;width:100%;background:linear-gradient(90deg,rgba(var(--es-acc2-rgb,255,138,0),.85),var(--es-hi,#ffb340));transform-origin:left;}",
    ".track .v{position:absolute;right:2.2vh;top:0;bottom:0;display:flex;align-items:center;font-size:2.6vh;font-variant-numeric:tabular-nums;text-shadow:0 0 .6vh rgba(0,0,0,.6);}",
    /* chips */
    ".chips{display:flex;flex-wrap:wrap;gap:1.2vh;}",
    ".chip{height:6.6vh;padding:0 2.6vh;border-radius:3.3vh;display:flex;align-items:center;font-size:2.7vh;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1);cursor:pointer;white-space:nowrap;}",
    ".chip.sel{background:rgba(var(--es-acc-rgb,255,159,10),.2);border-color:rgba(var(--es-acc-rgb,255,159,10),.6);color:var(--es-hi2,#ffc266);}",
    /* list rows */
    ".row{display:flex;align-items:center;min-height:8.4vh;padding:0 2vh;border-radius:2vh;background:rgba(255,255,255,.045);cursor:pointer;}",
    ".row + .row{margin-top:1vh;}",
    ".row .t{flex:1 1 auto;min-width:0;font-size:2.9vh;}",
    ".row .t small{display:block;font-size:2.2vh;opacity:.55;margin-top:.3vh;}",
    ".row .r{font-size:2.6vh;opacity:.75;margin-left:2vh;white-space:nowrap;}",
    ".row.sel{background:rgba(var(--es-acc-rgb,255,159,10),.16);}",
    ".row.sel .r{color:var(--es-hi,#ffb340);opacity:1;}",
    ".row.static{cursor:default;}",
    /* switch (on/off pill) */
    ".sw{flex:0 0 auto;width:9vh;height:5vh;border-radius:2.5vh;background:rgba(255,255,255,.18);position:relative;margin-left:2vh;transition:background .2s;}",
    ".sw::after{content:'';position:absolute;left:.5vh;top:.5vh;width:4vh;height:4vh;border-radius:50%;background:#fff;transition:transform .2s;}",
    ".sw.on{background:var(--es-acc,#ff9f0a);}",
    ".sw.on::after{transform:translateX(4vh);}",
    /* buttons */
    ".btns{display:flex;flex-wrap:wrap;gap:1.4vh;}",
    ".bt{height:8vh;padding:0 3.2vh;border-radius:4vh;display:flex;align-items:center;font-size:2.9vh;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.1);cursor:pointer;}",
    ".bt ha-icon{--mdc-icon-size:3.6vh;width:3.6vh;height:3.6vh;margin-right:1.2vh;}",
    ".bt.go{background:linear-gradient(180deg,#3ad16a,#27a84f);border-color:transparent;}",
    ".tl:active,.chip:active,.row:active,.bt:active,.done:active,.tab:active{transform:scale(.97);}",
    /* alarm tones (Kiosk Satellite) */
    ".tgrid{display:grid;grid-template-columns:repeat(3,1fr);grid-gap:1.2vh;}",
    ".tn{height:8.4vh;border-radius:2vh;padding:0 2vh;display:flex;align-items:center;font-size:2.7vh;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);cursor:pointer;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;}",
    ".tn ha-icon{--mdc-icon-size:3.2vh;width:3.2vh;height:3.2vh;margin-right:1.2vh;opacity:.6;flex:0 0 auto;}",
    ".tn.sel{background:rgba(var(--es-acc-rgb,255,159,10),.2);border-color:rgba(var(--es-acc-rgb,255,159,10),.6);color:var(--es-hi2,#ffc266);}",
    ".tn.sel ha-icon{opacity:1;color:var(--es-hi,#ffb340);}",
    ".tn:active{transform:scale(.97);}",
    ".pin{width:100%;box-sizing:border-box;height:8vh;border-radius:2vh;border:1px solid rgba(255,255,255,.14);background:rgba(0,0,0,.2);color:#fff;font:inherit;font-size:2.9vh;padding:0 2.2vh;outline:none;-webkit-user-select:text;user-select:text;}",
    ".pin:focus{border-color:rgba(var(--es-acc-rgb,255,159,10),.7);}",
    ".note.warn{color:#ff9d94;opacity:1;}",
    ".bt.busy{opacity:.5;pointer-events:none;}",
    ".slrow{display:flex;align-items:center;gap:1.6vh;}",
    ".slrow .sl{flex:1 1 auto;margin-bottom:0;}",
    /* info grid */
    ".info{display:grid;grid-template-columns:1fr 1fr;grid-gap:1vh 2.4vh;}",
    ".kv{display:flex;justify-content:space-between;font-size:2.6vh;padding:1.2vh 0;border-bottom:1px solid rgba(255,255,255,.06);}",
    ".kv span:first-child{opacity:.55;}",
    ".kv span:last-child{text-align:right;margin-left:2vh;word-break:break-all;}",
    ".upd{color:var(--es-hi2,#ffc266);}",
    /* cleaning mode */
    /* theme picker */
    ".themes{display:grid;grid-template-columns:repeat(3,1fr);grid-gap:1.6vh;}",
    ".th{position:relative;height:17vh;border-radius:2.4vh;overflow:hidden;cursor:pointer;border:.3vh solid rgba(255,255,255,.1);box-sizing:border-box;color:#fff;}",
    ".th.sel{border-color:#fff;}",
    ".th .pv{position:absolute;left:0;top:0;right:0;bottom:0;}",
    ".th .pill{position:absolute;right:1.8vh;top:1.8vh;width:7vh;height:3.4vh;border-radius:1.7vh;}",
    ".th .bar{position:absolute;left:1.8vh;top:2.4vh;width:9vh;height:1vh;border-radius:.5vh;opacity:.9;}",
    ".th .bar2{top:4.4vh;width:6vh;opacity:.35;background:#fff;}",
    ".th .nm{position:absolute;left:1.8vh;bottom:1.4vh;right:1.8vh;font-size:2.9vh;line-height:1.1;}",
    ".th .nm small{display:block;font-size:2vh;opacity:.65;margin-top:.3vh;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
    ".th .ck{position:absolute;right:1.8vh;bottom:1.6vh;font-size:3vh;}",
    ".th:active{transform:scale(.97);}",
    ".clean{position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483600;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;}",
    ".clean ha-icon{--mdc-icon-size:12vh;width:12vh;height:12vh;opacity:.6;}",
    ".clean .big{font-size:12vh;font-weight:300;margin-top:2vh;font-variant-numeric:tabular-nums;}",
    ".clean .sm{font-size:3vh;opacity:.6;margin-top:1vh;}",
  ].join("");

  function EchoShowSettings() {
    var self = Reflect.construct(HTMLElement, [], EchoShowSettings);
    self._hass = null;
    self._generation = 0;
    self._tab = "quick";
    self._drag = null;
    self._local = {};      // entity -> value shown while waiting for HA after a change
    return self;
  }
  EchoShowSettings.prototype = Object.create(HTMLElement.prototype);
  EchoShowSettings.prototype.constructor = EchoShowSettings;
  Object.setPrototypeOf(EchoShowSettings, HTMLElement);

  Object.defineProperty(EchoShowSettings.prototype, "hass", {
    set: function (h) {
      this._hass = h;
      this._updateView();
    },
    get: function () { return this._hass; },
  });

  EchoShowSettings.prototype._st = function (id) {
    const state = id && this._hass ? this._hass.states[id] : null;
    if (id && this._collect) this._collect.set(id, state);
    return state;
  };
  EchoShowSettings.prototype._dev = function (domain, suffix) { return devEnt(this._hass, this._device, domain, suffix); };

  EchoShowSettings.prototype.setConfig = function (config) {
    this._config = config;
    this._build();
    const buttons = config.buttons || [];
    const nav = this.shadowRoot.querySelector(".hd .btns");
    this.shadowRoot.querySelector("echo-timer-overlay").path = buttons.find(b => b.timers)?.navigation_path || null;
    nav.innerHTML = buttons.map((b,i) =>
      '<div class="btn' + (b.active ? " active" : "") + '" role="button" data-i="' + i + '">' +
      '<ha-icon icon="' + esc(b.icon || "mdi:help") + '"></ha-icon>' +
      (b.timers ? '<span class="bdg" data-i="' + i + '"></span>' : "") + '</div>').join("");
    EchoFocus.navigation(this.shadowRoot, buttons);
    nav.onclick = ev => {
      const btn = ev.target.closest(".btn");
      if (btn) this._buttonTap(buttons[Number(btn.dataset.i)]);
    };
    this._updateView();
  };

  EchoShowSettings.prototype._buttonTap = function (b) {
    if (b.active || b.action === "settings") {
      this._tab = "quick";
      this._paintTabs();
      this._refresh(true);
    } else if (b.navigation_path) {
      navigateView(b.navigation_path);
    } else if (b.url) window.open(b.url, "_self");
  };

  EchoShowSettings.prototype.connectedCallback = function () {
    current = this;
    this._updateView();
  };

  EchoShowSettings.prototype._updateView = function () {
    if (!this.isConnected || !this._built || !this._hass) return;
    lastHass = this._hass;
    badgeUpdate(this);
    this.shadowRoot.querySelector("echo-timer-overlay").update(this._hass);
    if (this._started) {
      if (!this._dash) return;
      // Only skip state-driven refreshes. Explicit edits, preference changes,
      // the KS bridge and navigation still render immediately.
      const h = this._hass;
      if (h.echoIndex && this._pageIndex === h.echoIndex && this._lastPage === this._tab &&
          ["quick","display","sound","general"].includes(this._tab) &&
          Date.now() < this._refreshAfter &&
          [...this._pageDeps].every(([id,st]) => h.states[id] === st)) return;
      this._refresh(false);
      return;
    }
    this._started = true;
    this._tab = nextSettingsTab || "quick";
    nextSettingsTab = null;
    this._bodyEl.innerHTML = "";
    this._lastPage = null;
    this._titleEl.textContent = "Settings";
    this._mic = this._ks = null;
    const self = this, generation = ++this._generation;
    Promise.all([echoDisplayName(), dashboardConfig(this._hass)]).then(function (r) {
      if (!self.isConnected || self._generation !== generation) return;
      self._name = r[0];
      self._dash = r[1] || {};
      self._es = self._dash.echo_show || {};
      self._device = resolveDevice(self._hass, self._name, self._es);
      self._paintTabs();
      self._refresh(true);
    });
  };

  EchoShowSettings.prototype._build = function () {
    if (this._built) return;
    var self = this, root = this.attachShadow({ mode: "open" });
    root.innerHTML = "<style>" + SET_STYLE + EchoFocus.css.settings + EchoFocus.rangeCSS + "</style>" +
      '<div class="panel"><div class="rail"><h1>Settings</h1><div class="tabs"></div></div>' +
      '<div class="side"><div class="hd"><div class="back" role="button" aria-label="Back to quick controls">' + EchoFocus.icon("arrow-left") + '</div><h2>Settings</h2><div class="btns"></div></div><div class="body"></div></div><echo-timer-overlay hidden auto-pos="bottom-right"></echo-timer-overlay></div>';
    this._tabsEl = root.querySelector(".tabs");
    this._bodyEl = root.querySelector(".body");
    this._titleEl = root.querySelector(".hd h2");
    root.querySelector(".back").onclick = () => {
      this._tab=this._tab==="names"?"timers":"quick";
      this._paintTabs();
      this._refresh(true);
    };
    this._tabsEl.addEventListener("click", function (ev) {
      var t = ev.target.closest ? ev.target.closest(".tab") : null;
      if (!t) return;
      self._tab = t.getAttribute("data-t");
      if (self._tab === "sound") self._soundPage = "levels";
      self._paintTabs();
      self._refresh(true);
    });
    this._bodyEl.addEventListener("click", function (ev) {
      var t = ev.target.closest ? ev.target.closest("[data-a]") : null;
      if (t) self._act(t.getAttribute("data-a"), t);
    });
    EchoFocus.bindLiveRanges(this._bodyEl);
    const begin = ev => {
      if (!ev.target.matches("input.nativeRange")) return false;
      const el = ev.target.parentElement;
      if (self._drag?.el !== el) self._drag = {el, id:el.dataset.id};
      return true;
    };
    this._bodyEl.addEventListener("pointerdown", begin);
    this._bodyEl.addEventListener("input", ev => {
      if (!begin(ev)) return;
      self._slide(ev.target.valueAsNumber);
      const d = self._drag;
      if (!d.el.classList.contains("liveRange")) return;
      if (d.el.dataset.kind !== "light") previewVolume(self._hass, d.id, d.v);
      const wait = (d.sent || 0) + 100 - performance.now();
      if (d.sent === undefined || wait <= 0) self._commitSlide();
      else if (!d.timer) d.timer = setTimeout(() => {
        if (self._drag === d) self._commitSlide();
      }, wait);
    });
    this._bodyEl.addEventListener("change", ev => {
      if (!begin(ev)) return;
      self._slide(ev.target.valueAsNumber);
      self._commitSlide();
      self._drag = null;
      if (["timers","sound"].includes(self._tab)) self._refresh(false);
    });
    this._bodyEl.addEventListener("pointerup", () => { self._drag = null; });
    this._bodyEl.addEventListener("pointercancel", () => {
      if (!self._drag) return;
      self._drag = null;
      self._refresh(true);
    });
    this._built = true;
    this._paintTabs();
  };

  // Which tabs make sense on this dashboard / display.
  EchoShowSettings.prototype._tabsShown = function () {
    var d = this._dash || {}, has = {};
    has.sound = has.general = true;
    has.display = true;
    has.look = true;
    has.weather = cardsOfType(d, "custom:echo-weather-card").length > 0;
    has.timers = cardsOfType(d, "custom:echo-timer-card").length + cardsOfType(d, "custom:echo-clock-card").length > 0;
    has.alarms = cardsOfType(d, "custom:echo-timer-card").concat(cardsOfType(d, "custom:echo-clock-card")).some(function (c) { return c.alarms !== false; });
    has.media = cardsOfType(d, "custom:echo-media-card").length > 0;
    has.alerts = !!d.echo_notify;
    has.about = true;
    if (!this._dash) { has.weather = has.timers = has.alarms = has.media = true; }
    return TABS.filter(function (t) { return has[t.id]; });
  };

  EchoShowSettings.prototype._paintTabs = function () {
    var tabs = this._tabsShown(), h = "", self = this;
    if (self._tab !== "quick" && self._tab !== "names" && !tabs.some(function (t) { return t.id === self._tab; })) this._tab = "quick";
    tabs.forEach(function (t) {
      h += '<div class="tab' + (t.id === self._tab ? " sel" : "") + '" role="button" data-t="' + t.id + '"><ha-icon icon="' + t.icon + '"></ha-icon>' + t.label + "</div>";
    });
    this._tabsEl.innerHTML = h;
    const art = {sound:"volume",general:"mic",display:"light",look:"look",weather:"weather-partly-cloudy",timers:"timer",alarms:"alarm",media:"music",alerts:"bell",about:"info"};
    this._tabsEl.querySelectorAll(".tab").forEach(t => {
      const glyph = EchoFocus.icon(art[t.dataset.t]);
      if(glyph) t.querySelector("ha-icon").outerHTML = glyph;
    });
    this.shadowRoot.querySelector(".panel").classList.toggle("quick",this._tab==="quick");
    var cur = TABS.filter(function (t) { return t.id === self._tab; })[0];
    this._bodyEl.dataset.page = this._tab;
    this.shadowRoot.querySelector(".back").setAttribute("aria-label", this._tab === "names" ? "Back to timers" : "Back to quick controls");
    this._titleEl.textContent = this._tab === "names" ? "Timer names" : cur ? cur.label : "Settings";
  };

  // Re-render the open tab when something it shows changed (not while dragging).
  EchoShowSettings.prototype._refresh = function (force) {
    if (!this._built || !this._hass || this._drag) return;
    if (["alarms", "sound", "timers"].includes(this._tab) && !this._ks) this._ksLoad();
    if ((this._tab === "general" || this._tab === "quick") && this._device && !this._mic && !this._micEntity()) this._micLoad();
    var ae = this.shadowRoot.activeElement;
    if (!force && (this._tab === "names" || (ae && ae.tagName === "INPUT" && ae.type !== "range"))) return;      // don't wipe what is being typed
    this._collect = new Map();
    var html = this["_tab_" + this._tab] ? this["_tab_" + this._tab]() : "";
    this._pageDeps = this._collect;
    this._collect = null;
    this._pageIndex = this._hass.echoIndex;
    this._refreshAfter = Math.min(Infinity, ...Object.values(this._local).map(x=>x.until).filter(t=>t>Date.now()));

    if (!force && html === this._html) return;
    this._html = html;
    var top = this._lastPage === this._tab ? this._bodyEl.scrollTop : 0;
    this._lastPage = this._tab;
    const toneScroll = this._bodyEl.querySelector(".tgrid")?.scrollTop;
    // The landscapes are static. Leave them mounted while updating the
    // selection and the smaller controls below them.
    const look = this._tab === "look";
    const grid = look && this._bodyEl.querySelector(".themes");
    if (grid) {
      while (grid.nextSibling) grid.nextSibling.remove();
      grid.insertAdjacentHTML("afterend", html);
    } else {
      this._bodyEl.innerHTML = look ? this._themeGrid() + html : html;
    }
    if (look) {
      const selected = Prefs.get("theme") || "midnight";
      this._bodyEl.querySelectorAll(".th").forEach(tile => {
        const on = tile.dataset.v === selected;
        tile.classList.toggle("sel", on);
        tile.setAttribute("aria-pressed", String(on));
      });
    } else {
      this._themeNotice?.remove();
    }
    this._bodyEl.scrollTop = top;
    if (toneScroll) {
      const grid = this._bodyEl.querySelector(".tgrid");
      if (grid) grid.scrollTop = toneScroll;
    }
    if (look && !grid) {
      this._bodyEl.querySelectorAll(".pv").forEach((el) => {
        const t = THEMES.find((t) => el.classList.contains(t.id));
        if (!t) return;
        el.innerHTML = EchoFocus.skyTag;
        const svg = el.firstChild;
        svg.setAttribute("viewBox", "510 45 770 310");
        EchoFocus.landscape(svg, null, "", null, false, t.name);
        // Scope local gradient references across all four thumbnails.
        svg.innerHTML = svg.innerHTML.replace(/id="/g, 'id="' + t.id + "-").replace(/url\(#/g, "url(#" + t.id + "-");
      });
    }

    if (this._tab === "alarms") this._bindPhrase();
  };

  // --- small builders ---
  EchoShowSettings.prototype._tile = function (id, icon, label, on, sub, act) {
    if (!id) return "";
    var st = this._st(id), na = id.indexOf(".") > 0 && (!st || st.state === "unavailable");   // ids without a dot aren't entities
    return '<div class="tl' + (on ? " on" : "") + (na ? " na" : "") + '" role="button" data-a="' + (act || "toggle") + '" data-id="' + esc(id) + '">' +
      '<ha-icon icon="' + icon + '"></ha-icon><div><div class="n">' + esc(label) + '</div><div class="s">' + esc(na ? "Unavailable" : sub) + "</div></div></div>";
  };
  EchoShowSettings.prototype._isOn = function (id) {
    if (this._local[id] && this._local[id].until > Date.now()) return this._local[id].v === "on";
    var s = this._st(id);
    return !!s && s.state === "on";
  };
  EchoShowSettings.prototype._slider = function (id, icon, label, val, min, max, unit, kind) {
    if (!id) return "";
    var f = max > min ? clamp((val - min) / (max - min), 0, 1) : 0;
    const live = ["speaker","number","light"].includes(kind);
    const step = ["speaker","timer-level"].includes(kind) ? 1 : 5;
    const glyph = {"mdi:volume-high":"volume","mdi:brightness-6":"light","mdi:account-voice":"mic","mdi:music-note":"music","mdi:alarm-light-outline":"alarm"}[icon];
    return '<div class="sl">' + (glyph ? EchoFocus.icon(glyph) : '<ha-icon icon="' + icon + '"></ha-icon>') + '<div class="lb">'  + esc(label) + "</div>" +
      '<div class="track' + (live ? " liveRange" : "") + '" style="--level:' + (100*f) + '%" data-id="' + esc(id) + '" data-kind="' + kind + '" data-min="' + min + '" data-max="' + max + '" data-unit="' + esc(unit) + '">' +
      '<input type="range" class="nativeRange" aria-label="'+esc(label)+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+Math.round(val)+'">' +
      '<div class="fill" style="transform:scaleX(' + f.toFixed(3) + ')"></div><div class="v">' + Math.round(val) + esc(unit) + "</div></div></div>";
  };
  EchoShowSettings.prototype._chips = function (opts, cur, act, extra) {
    var h = '<div class="chips">';
    opts.forEach(function (o) {
      var v = typeof o === "object" ? o.v : o, l = typeof o === "object" ? o.l : o;
      h += '<div class="chip' + (String(v) === String(cur) ? " sel" : "") + '" role="button" data-a="' + act + '" data-v="' + esc(v) + '"' + (extra || "") + ">" + esc(l) + "</div>";
    });
    return h + "</div>";
  };
  EchoShowSettings.prototype._switchRow = function (title, sub, on, act, data) {
    return '<div class="row" role="button" data-a="' + act + '"' + (data || "") + '><div class="t">' + esc(title) + (sub ? "<small>" + esc(sub) + "</small>" : "") +
      '</div><div class="sw' + (on ? " on" : "") + '"></div></div>';
  };
  EchoShowSettings.prototype._noDevice = function () {
    return '<div class="note">This display isn\'t linked to its Kiosk Satellite controls' + (this._name ? ' ("' + esc(this._name) + '")' : "") +
      ". Add <b>echo_show: device: &lt;entity prefix&gt;</b> to the dashboard's raw config, e.g. <b>kitchen_echo_show_8</b> for switch.kitchen_echo_show_8_mute.</div>";
  };

  // --- Microphone: Kiosk Satellite's "Mute microphone" (setting voice.mute) ---
  // switch.<dev>_vs_mute is that setting itself (Settings > ESPHome > Expose kiosk entities), so any
  // display that exposes it works with no per-tablet setup. Without it, the setting is changed over
  // the tablet's Remote API through shell_command.echo_kiosk, the same route as the Alarms tab.
  // switch.<dev>_mute is the old dashboard Voice Satellite's mute and doesn't stop the native wake
  // word, so it is only a last resort.
  EchoShowSettings.prototype._micEntity = function () {
    var vs = this._dev("switch", "vs_mute"), st = vs && this._st(vs);
    return st && st.state !== "unavailable" ? vs : null;
  };
  EchoShowSettings.prototype._micLoad = function () {
    var self = this;
    this._mic = { loading: true };
    this._ksCall("mic").then(function (r) {
      self._mic = r && r.ok ? { api: true, muted: !!r.muted } : { api: false, why: (r && (r.message || r.error)) || "" };
      if (self._tab === "general" || self._tab === "quick") self._refresh(false);
    });
  };
  EchoShowSettings.prototype._micState = function () {
    var m = this._mic || {}, vs = this._micEntity(), old = this._dev("switch", "mute");
    var hold = this._local.mic && this._local.mic.until > Date.now() ? this._local.mic.v : undefined;
    if (vs) return { muted: hold !== undefined ? hold : this._isOn(vs), via: "entity", id: vs };
    if (m.api) return { muted: hold !== undefined ? hold : m.muted, via: "api" };
    if (m.loading) return { muted: hold !== undefined ? hold : null, via: "wait" };
    if (old) return { muted: hold !== undefined ? hold : this._isOn(old), via: "entity", id: old, legacy: true };
    return null;
  };
  EchoShowSettings.prototype._micHelp = function () {
    return "Turn on <b>Expose kiosk entities</b> under Settings &gt; ESPHome in Kiosk Satellite on this display, so Home Assistant gets its VS Mute switch." +
      (this._mic && this._mic.why ? " (Remote API: " + esc(this._mic.why) + ")" : "");
  };
  EchoShowSettings.prototype._micToggle = function () {
    var self = this, ms = this._micState();
    if (!ms || ms.muted === null || ms.via === "wait") return;
    var want = !ms.muted;
    this._local.mic = { v: want, until: Date.now() + 8000 };
    if (this._mic) this._mic.msg = null;
    this._refresh(false);
    if (ms.via === "entity") {
      this._hass.callService("switch", want ? "turn_on" : "turn_off", { entity_id: ms.id });
      return;
    }
    this._ksCall("mic_set", { muted: want }).then(function (r) {
      var m = self._mic || (self._mic = { api: true });
      if (r && typeof r.muted === "boolean") m.muted = r.muted;
      if (!r || !r.ok) {
        m.msg = "Couldn't " + (want ? "turn the microphone off" : "turn the microphone on") + ": " + ((r && (r.message || r.error)) || "no answer from the tablet.");
        self._local.mic = null;
      } else self._local.mic = { v: r.muted, until: Date.now() + 4000 };
      if (self._tab === "general" || self._tab === "quick") self._refresh(false);
    });
  };

  // --- tabs ---
  EchoShowSettings.prototype._tab_quick = function () {
    const header = '<div class="deviceName">'+esc(this._name || "This display")+'</div><h3>Quick controls</h3>';
    if (!this._device) return header + this._noDevice();
    const ms = this._micState(), cam = this._dev("switch","camera_enabled"), sat = this._dev("switch","voice_satellite");
    const screen = this._dev("light","screen");
    const shortcut = (id, glyph, label, on) => {
      if (!id) return "";
      const unavailable = id !== "mic" && (!this._st(id) || this._st(id).state === "unavailable");
      return '<button type="button" class="tl' + (on && !unavailable ? " on" : "") + '" data-id="' + esc(id) +
        '" data-a="' + (id === "mic" ? "mic" : "toggle") + '"' + (unavailable ? " disabled" : "") +
        '><span class="disc">' + EchoFocus.icon(glyph) + '</span><span class="n">' + label +
        '</span><span class="s">' + (unavailable ? "Unavailable" : on === null ? "…" : on ? "On" : "Off") + '</span></button>';
    };
    return header + '<div class="shortcuts">' +
      (ms ? shortcut("mic","mic","Microphone",ms.muted === null ? null : !ms.muted) : "") +
      shortcut(cam,"camera","Camera",this._isOn(cam)) + shortcut(sat,"music","Assistant",this._isOn(sat)) + "</div>" +
      this._brightness(screen) + this._musicSlider() +
      '<div class="tl" role="button" data-a="clean">' + EchoFocus.icon("clean") +
      '<div><div class="n">Clean screen</div><div class="s">Lock touch for 30 seconds</div></div>' + EchoFocus.icon("chevron-right") + '</div>' +
      (this._mic && this._mic.msg ? '<div class="note warn">' + esc(this._mic.msg) + '</div>' : "");
  };

  EchoShowSettings.prototype._brightness = function (scr) {
    if (!scr) return "";
    const st = this._st(scr), local = this._local[scr];
    const b = local && local.until > Date.now() ? local.v : (st?.attributes.brightness || 0) / 2.55;
    return this._slider(scr,"mdi:brightness-6","Brightness",b,0,100,"%","light");
  };

  function settingsColumns(left, right) {
    if (!left || !right) return left + right;
    return '<div class="settingsColumns"><section>' + left + '</section><section>' + right + '</section></div>';
  }

  // The music target belongs to the physical display, never to the currently
  // browsed album, group coordinator, or active room on the Media page.
  function musicTarget(name, config) {
    const mapped = matchDisplay(config?.devices, name)?.music_player;
    if (mapped !== undefined) return mapped === "local" ? "" : mapped;
    return slugify(name) === "kitchen_echo_show_8" ? "media_player.kitchen_sonos" : "";
  }

  EchoShowSettings.prototype._musicSlider = function () {
    const id = musicTarget(this._name, this._es);
    const local = !id;
    const entity = id || this._dev("number", "media_volume");
    const st = this._st(entity);
    const title = local ? "Echo music" : entName(this._hass, id);
    const level = local ? num(st?.state) : st?.attributes?.volume_level;
    if (!st || ["unknown", "unavailable"].includes(st.state) || !Number.isFinite(level))
      return '<div class="musicProblem">' + esc(title) + ' unavailable</div>';
    if (!local && st.attributes.is_volume_muted)
      return '<div class="musicProblem">' + esc(title) + ' muted · Unmute in Media</div>';
    const pending = this._local[entity];
    const pct = pending && pending.until > Date.now() ? pending.v : local ? level : level * 100;
    return this._slider(entity, "mdi:music-note", title, pct, 0, 100, "%", local ? "number" : "speaker");
  };

  // Crown maps Android alarm step 1 below the speaker curve. Each button
  // selects one distinct step from 2 through 7, even for legacy percentages.
  const ALARM_LEVELS = [.25, .4, .55, .7, .85, 1];
  function alarmLevels(volume) {
    if (!Number.isFinite(volume)) return "";
    const current = Math.round(volume * 7) - 1;
    return '<div class="alarmLevels" role="group" aria-label="Alarm volume">' +
      ALARM_LEVELS.map((gain, i) => '<button data-a="ks-num" data-k="alarms.volume" data-v="' + gain +
        '" aria-label="Alarm level ' + (i + 1) + ' of 6" aria-pressed="' + (current === i + 1) + '">' +
        (i + 1) + '</button>').join("") + '</div>';
  }

  // KS stores integer gain percentages. Only write a gain on touch release.
  function timerLevel(gain) { return Math.round(10 * Math.sqrt(gain)); }
  function timerGain(level) { return level === 0 ? 0 : Math.max(1, Math.round(level * level / 100)); }

  EchoShowSettings.prototype._tab_sound = function () {
    if (!this._device) return this._noDevice();
    const tab = this._soundPage || "levels", ks = this._ks || {}, s = ks.settings || {};
    const button = (a, text) => '<button class="soundAction" data-a="' + a + '">' + esc(text) + '</button>';
    const note = text => '<div class="note">' + esc(text) + '</div>';
    const section = text => '<div class="sec">' + esc(text) + '</div>';
    const native = (k, name, fraction = false, icon = "volume-high") =>
      Number.isFinite(s[k]) ? this._slider(k, "mdi:" + icon, name, s[k] * (fraction ? 100 : 1),
        0, 100, "%", fraction ? "ks" : "ks-percent") : "";
    const echo = (key, name, icon) => {
      const id = this._dev("number", key);
      return id && Number.isFinite(num(this._st(id)?.state))
        ? this._slider(id, "mdi:" + icon, name, this._numVal(id), 0, 100, "%", "number") : "";
    };
    const toggle = (key, label, detail) => typeof s[key] === "boolean"
      ? this._switchRow(label, detail, s[key], "ks-bool", ' data-k="' + key + '"') : "";
    const chimes = ["wake", "done", "error", "announce"];
    let h = '<div class="soundTabs">' + [["levels", "Timers & alarms"], ["speakers", "Speakers"], ["voice", "Voice & intercom"], ["alerts", "Alerts & taps"]]
      .map(([key,label]) => '<button data-a="soundTab" data-v="' + key + '" aria-pressed="' + (key === tab) + '">' + label + '</button>').join("") + '</div>';
    const independent = s["timers.alarm_stream"];
    const timer = timerLevel(s["voice_chimes.alert_volume"]);
    const alarm = s["alarms.volume"];
    if (ks.err || ks.msg || this._soundError)
      h += '<div class="soundError">' + esc(this._soundError || ks.msg || ks.err) + button("ks-retry","Retry") + '</div>';
    else if (ks.loading) h += note("Reading kiosk levels…");
    else if (independent === undefined) h += note("Update the Home Assistant kiosk bridge to control timer and chime levels here.");
    let left, right;
    if (tab === "levels") {
      const pair = (icon, title, action, text) => '<div class="soundPair"><div class="summaryLabel">' +
        EchoFocus.icon(icon) + esc(title) + '</div>' + button(action, text) + '</div>';
      const fade = Number(s["alarms.ease_in_seconds"]);
      const level = Math.round(alarm * 7) - 1;
      left = (Number.isFinite(timer) ?
        pair("timer", "Timers", "ks-timer-test", "Test timer") +
        this._slider("voice_chimes.alert_volume", "mdi:volume-high", "Volume", timer, 0, 100, "%", "timer-level") +
        toggle("timers.alarm_stream", "Independent timers", independent ? "Rings even when the Echo is muted." :
          timer > 40 ? "Set timers to 40% or less before enabling." : "Uses the voice reply level.") : "") +
        this._soundLink("Timer names & options", "timers", "soundOptions");
      right = (Number.isFinite(alarm) ?
        pair("alarm", "Alarms", "ks-test", "Test alarm") +
        '<div class="sixLevels"><span>Volume</span><strong>' + (level < 1 ? "May be silent" : level + " of 6") +
        '</strong></div>' + alarmLevels(alarm) +
        toggle("alarms.ease_in", "Fade in", !s["alarms.ease_in"] ? "Starts at the selected level." :
          fade > 0 ? "Builds to this level over " + fade + " seconds." : "Gradually increases alarm volume.") : "") +
        this._soundLink("Alarm tone & options", "alarms", "soundOptions");
    } else if (tab === "speakers") {
      const speaker = musicTarget(this._name, this._es);
      const split = '<div class="soundInfo"></div>';
      left = section("Music") + this._musicSlider() +
        note("The top buttons control " + (speaker ? entName(this._hass, speaker) : "music on this Echo") +
          ", even when music is paused.") + split +
        this._switchRow("Volume overlay", "Show the speaker and level on screen.", Prefs.get("volume_hud") !== "off",
          "pref", ' data-k="volume_hud" data-v="' + (Prefs.get("volume_hud") === "off" ? "on" : "off") + '"');
      const local = speaker && echo("media_volume", "Local music", "music-note");
      right = section("This Echo") + echo("volume", "Echo speaker", "volume-high") +
        note("Sets the limit for local music, speech and taps. Alarms and independent timers are separate.") +
        (local ? split + local + note("Only for music played on this Echo.") : "");
    } else if (tab === "voice") {
      const intercom = (echo("intercom_volume", "Conversation", "account-voice") ||
        native("intercom.volume", "Conversation", false, "account-voice")) +
        native("intercom.ring_volume", "Incoming ring", true);
      left = section("Voice assistant") + echo("assistant_volume", "Voice replies", "account-voice") +
        (intercom ? section("Intercom") + intercom : "");
      const trims = chimes.map((key, i) =>
        native("voice_chimes." + key + "_volume", ["Wake word", "Reply complete", "Error", "Announcement"][i])).join("");
      right = trims ? section("Chimes · relative to voice") + trims : "";
    } else {
      const on = Prefs.get("notify_sound") ?? (this._dash?.echo_notify?.sound !== false);
      left = section("Notifications") + this._slider("alert_gain", "mdi:volume-high", "Dashboard alerts",
        Prefs.get("alert_gain"), 0, 100, "%", "pref-level") + note("Weather warnings and dashboard pop-ups.") +
        this._switchRow("Play alert sound", "", on, "prefbool", ' data-k="notify_sound" data-v="' + (on ? "0" : "1") + '"') +
        (window.echoNotify?.previewChime ? button("alertSample", "Test alert") : "");
      const notifications = native("notifications.volume", "Kiosk notifications", true);
      const taps = toggle("ha.tap_sound", "Tap sounds", "Home Assistant controls") +
        (s["ha.tap_sound"] === false ? "" : native("ha.tap_sound_volume", "Tap volume"));
      right = (notifications ? section("Kiosk Satellite") + notifications + note("Messages sent directly to the kiosk app.") : "") +
        (taps ? section("Touch feedback") + taps : "");
    }
    return h + settingsColumns(left, right);
  };

  EchoShowSettings.prototype._tab_general = function () {
    if (!this._device) return this._noDevice();
    var cam = this._dev("switch", "camera_enabled");
    var wake = this._dev("switch", "vs_chimes") || this._dev("switch", "wake_sound"), sat = this._dev("switch", "voice_satellite");
    var sens = this._dev("select", "vs_wake_word_sensitivity") || this._dev("select", "wake_word_sensitivity");
    var h = '<div class="sec">Device controls</div><div class="tiles">';
    var ms = this._micState();
    if (ms) {
      var muted = ms.muted, mt = this._tile("mic", muted ? "mdi:microphone-off" : "mdi:microphone", "Microphone", muted === false,
        muted === null ? "…" : muted ? "Off · not listening" : "On", "mic");
      h += muted ? mt.replace('class="tl', 'class="tl alert') : mt;
    }
    if (cam) { var c = this._isOn(cam); h += this._tile(cam, c ? "mdi:camera" : "mdi:camera-off", "Camera", c, c ? "On" : "Off · motion wake off too", "toggle"); }
    var rtsp = this._dev("switch", "rtsp_streaming");
    if (rtsp) { var rs = this._isOn(rtsp); h += this._tile(rtsp, rs ? "mdi:cctv" : "mdi:cctv-off", "Video stream", rs, rs ? "Streaming to the network" : "Off", "toggle"); }
    if (sat) { var s = this._isOn(sat); h += this._tile(sat, s ? "mdi:account-voice" : "mdi:account-voice-off", "Voice assistant", s, s ? "On" : "Off", "toggle"); }
    if (wake) { var w = this._isOn(wake); h += this._tile(wake, w ? "mdi:bullhorn" : "mdi:bullhorn-outline", "Wake sound", w, w ? "Beep when listening" : "Silent", "toggle"); }
    h += "</div>";
    if (this._mic && this._mic.msg) h += '<div class="note warn">' + esc(this._mic.msg) + "</div>";
    else if (ms && ms.legacy) h += '<div class="note warn">Microphone is using the old mute switch, which may not stop the wake word. ' + this._micHelp() + "</div>";
    else if (!ms && this._mic && !this._mic.loading) h += '<div class="note warn">No microphone control for this display. ' + this._micHelp() + "</div>";
    const privacy = h;
    h = "";
    if (sens) {
      var ss = this._st(sens);
      h += '<div class="sec">Wake word sensitivity</div>' + this._chips((ss && ss.attributes.options) || [], this._selVal(sens), "select", ' data-id="' + esc(sens) + '"');
    }
    return settingsColumns(privacy, h + this._soundLink("Voice & intercom volume", "voice"));
  };

  EchoShowSettings.prototype._tab_display = function () {
    var h = "", saver = "";
    if (this._device) {
      var scr = this._dev("light", "screen"), adapt = this._dev("switch", "adaptive_brightness");
      var keep = this._dev("switch", "keep_screen_on"), sto = this._dev("number", "screensaver_timeout");
      var smode = this._dev("select", "screensaver_mode");
      if (scr || adapt || keep) {
        h += '<div class="sec">Screen</div>';
        h += this._brightness(scr);
        h += '<div class="tiles c3">';
        if (adapt) { var a = this._isOn(adapt); h += this._tile(adapt, "mdi:brightness-auto", "Auto brightness", a, a ? "Follows room light" : "Off", "toggle"); }
        if (keep) { var k = this._isOn(keep); h += this._tile(keep, "mdi:lightbulb-on-outline", "Keep screen on", k, k ? "On" : "Off", "toggle"); }
        h += '<div class="tl" role="button" data-a="clean"><ha-icon icon="mdi:spray-bottle"></ha-icon><div><div class="n">Clean screen</div><div class="s">Locks touch for 30 s</div></div></div>';
        h += "</div>";
      }
      if (sto) {
        var t = this._numVal(sto);
        saver += '<div class="sec">Screensaver after</div>' + this._chips([{ v: 60, l: "1 min" }, { v: 120, l: "2 min" }, { v: 300, l: "5 min" }, { v: 600, l: "10 min" }, { v: 900, l: "15 min" }, { v: 1800, l: "30 min" }, { v: 3600, l: "1 hr" }], Math.round(t), "number", ' data-id="' + esc(sto) + '"');
      }
      var mot = this._dev("switch", "screensaver_motion_detection"), face = this._dev("switch", "screensaver_face_detection");
      if (mot || face) {
        h += '<div class="sec">Wake from screensaver</div><div class="tiles c3">';
        if (mot) { var mo = this._isOn(mot); h += this._tile(mot, "mdi:motion-sensor", "Motion", mo, mo ? "Wakes when you walk up" : "Off", "toggle"); }
        if (face) { var fo = this._isOn(face); h += this._tile(face, "mdi:face-recognition", "Face", fo, fo ? "Wakes when it sees a face" : "Off", "toggle"); }
        h += "</div>";
      }
      if (smode) {
        var sm = this._st(smode);
        var opts = ((sm && sm.attributes.options) || []).filter(function (o) { return /^(Dim|Black|Clock|Weather Mood|Photo Gallery)$/.test(o) || o === (sm && sm.state); });
        saver += '<div class="sec">Screensaver style</div>' + this._chips(opts, this._selVal(smode), "select", ' data-id="' + esc(smode) + '"');
      }
    } else {
      h += this._noDevice();
      h += '<div class="btns" style="margin:1vh 0 2vh"><div class="bt" role="button" data-a="clean"><ha-icon icon="mdi:spray-bottle"></ha-icon>Clean screen (30 s)</div></div>';
    }
    const screen = h;
    h = saver;
    const show = Prefs.get("overlay") !== "off";
    h += this._switchRow("Show timer strip", "Running timers appear along the bottom.", show, "pref", ' data-k="overlay" data-v="'+(show?"off":"auto")+'"');
    return settingsColumns(screen, h);
  };

  EchoShowSettings.prototype._themeGrid = function () {
    var h = '<div class="sec">Theme</div><div class="themes">';
    THEMES.forEach(function (t) {
      var bg = t.bg || "radial-gradient(110% 90% at 0% 0%,#223567 0%,transparent 60%),radial-gradient(90% 80% at 100% 100%,#0d3b4f 0%,transparent 60%),#0a1022";
      var acc = t.acc || "#ff9f0a", acc2 = t.acc2 || "#ff8a00";
      h += '<div class="th" role="button" data-a="pref" data-k="theme" data-v="' + t.id + '"' + (t.font ? ' style="font-family:' + esc(t.font) + '"' : "") + ">" +
        '<div class="pv ' + t.id + '" style="background:' + esc(bg) + '"></div><div class="bar" style="background:' + acc + '"></div><div class="bar bar2"></div>' +
        '<div class="pill" style="background:linear-gradient(180deg,' + (t.acc1 || "#ffab2e") + "," + acc2 + ')"></div>' +
        '<div class="nm">' + esc(t.name) + "<small>" + esc(t.sub) + '</small></div><div aria-hidden="true" class="ck">✓</div></div>';
    });
    return h + "</div>";
  };

  EchoShowSettings.prototype._tab_look = function () {
    var p = Prefs.all(), cur = p.theme || "midnight", h = "";
    h += '<div class="sec">After sunset</div>' + this._chips([{ v: "", l: "Keep the same theme" }].concat(THEMES.filter(function (t) { return t.id !== cur; }).map(function (t) { return { v: t.id, l: t.name }; })), p.theme_night || "", "pref", ' data-k="theme_night"');
    h += '<div class="note">The daytime theme returns at sunrise.</div>';
    if (cardsOfType(this._dash || {}, "custom:echo-weather-card").length || !this._dash) {
      var th = themeById(activeTheme || cur), sky = p.weather_sky === null || p.weather_sky === undefined ? th.sky !== false : p.weather_sky;
      h += '<div class="sec">Weather page</div>' + this._switchRow("Live sky background", "Matches the time of day and current conditions. Off uses the theme's background.", sky, "prefbool", ' data-k="weather_sky" data-v="' + (sky ? "0" : "1") + '"');
    }
    return h;
  };

  EchoShowSettings.prototype._tab_weather = function () {
    var cards = cardsOfType(this._dash || {}, "custom:echo-weather-card"), c = cards[0];
    if (!c) return '<div class="note">There\'s no weather page on this dashboard.</div>';
    var key = "echo-weather-card:source:" + (c.storage_key || "default"), cur = 0;
    try { cur = parseInt(window.localStorage.getItem(key), 10) || 0; } catch (e) { cur = 0; }
    var h = '<div class="sec">Weather source</div>', self = this;
    (c.sources || []).forEach(function (s, i) {
      var st = s.entity ? self._st(s.entity) : self._st(s.temperature);
      var temp = st ? (s.entity && s.entity.indexOf("weather.") === 0 ? num(st.attributes.temperature) : num(st.state)) : null;
      var sub = s.entity && s.entity.indexOf("weather.") === 0 ? (st ? "Forecast + current conditions" : "Unavailable") : "Current temperature only";
      h += '<div class="row' + (i === cur ? " sel" : "") + '" role="button" data-a="wsource" data-k="' + esc(key) + '" data-v="' + i + '"><div class="t">' + esc(s.name || s.entity || "Source " + (i + 1)) + "<small>" + esc(sub) + '</small></div><div class="r">' + (temp === null ? "" : Math.round(temp) + "°") + (i === cur ? " ✓" : "") + "</div></div>";
    });
    var p = Prefs.all();
    var anim = p.weather_animations === null ? c.animations !== false : p.weather_animations;
    const sources = h;
    h = '<div class="sec">Forecast display</div>';
    h += this._switchRow("Moon phase", "Show illumination when a moon sensor is available", p.weather_moon, "prefbool", ' data-k="weather_moon" data-v="' + (p.weather_moon ? "0" : "1") + '"');
    h += this._switchRow("Animated weather", "Rain, snow, clouds and sun effects", anim, "prefbool", ' data-k="weather_animations" data-v="' + (anim ? "0" : "1") + '"');
    h += this._switchRow("Wind in the hourly forecast", "Speed and direction under each hour", p.weather_wind !== false, "prefbool", ' data-k="weather_wind" data-v="' + (p.weather_wind !== false ? "0" : "1") + '"');
    return settingsColumns(sources, h);
  };

  const defaultTimers = { Potato:720, Pasta:600, Rice:1080, Eggs:390, Tea:180, Bread:1800, Oven:1200 };
  function presetSeconds(p) {
    return typeof p === "number" ? p * 60 :
      p?.seconds != null ? Number(p.seconds) : Number(p?.minutes || 0)*60 + Number(p?.hours || 0)*3600;
  }
  function timerPresets(config, defaults = false) {
    const prefs = defaults ? {} : Prefs.all();
    const configured = (config || []).map(p => ({name:String(p?.name || ""), secs:Math.round(presetSeconds(p))}))
      .filter(p => p.secs > 0 && p.secs < 86400);
    const named = configured.filter(p => p.name);
    const names = prefs.timer_names || [...new Set([...named.map(p=>p.name), ...Object.keys(defaultTimers)])];
    const labels = names.slice(0,6).map(name => {
      const secs = prefs.timer_lengths?.find(p => p.name === name)?.secs ??
        named.find(p => p.name === name)?.secs ?? (Object.hasOwn(defaultTimers,name) ? defaultTimers[name] : 300);
      return {name,secs};
    });
    const minutes = prefs.timer_buttons || configured.filter(p=>!p.name).map(p=>p.secs/60);
    return labels.concat((minutes.length ? minutes : [1,3,5,10,15,20,30,60]).map(m=>({name:"",secs:Math.round(m*60)})));
  }
  // Keep the original keystrokes for backspace. Carry overflow only for display and submission.
  function timerEntry(digits = "") {
    const [h,m,s] = digits.padStart(6,"0").match(/../g);
    const secs = +h*3600 + +m*60 + +s;
    return { secs, text: presetTime(secs).replace(/:/g," : "), valid: secs > 0 && secs < 86400 };
  }
  function presetTime(secs) {
    return [Math.floor(secs/3600), Math.floor(secs/60)%60, secs%60].map(n=>String(n).padStart(2,"0")).join(":");
  }
  EchoShowSettings.prototype._presets = function (defaults) {
    return timerPresets(cardsOfType(this._dash || {}, "custom:echo-clock-card")[0]?.presets, defaults);
  };
  EchoShowSettings.prototype._editPreset = function (index) {
    const list = this._presets(), named = list.filter(p=>p.name), item = named[index];
    const sheet = document.createElement("dialog");
    sheet.className = "presetEditor";
    const close = '<div class="actions"><button class="cancel">Cancel</button><button class="save">Save changes</button></div>';
    if (item) {
      sheet.innerHTML = '<h2>Edit one-tap timer</h2><input aria-label="Name" maxlength="30"><strong></strong>' +
        '<div class="units">Hours · Minutes · Seconds</div><div class="keys">' +
        [1,2,3,4,5,6,7,8,9,"Clear",0,"⌫"].map(key=>'<button>'+key+'</button>').join("") + '</div>' + close;
      let digits = presetTime(item.secs).replace(/:/g,"").replace(/^0+/,""), fresh = true;
      const field = sheet.querySelector("input"), save = sheet.querySelector(".save");
      field.value = item.name;
      const update = () => {
        const {secs,text,valid} = timerEntry(digits);
        sheet.querySelector("strong").textContent = text;
        field.setCustomValidity(named.some(p=>p!==item && p.name===field.value.trim()) ? "Choose a different name." : "");
        save.disabled = !field.value.trim() || !valid;
        save.onclick = () => {
          if (!field.reportValidity()) return;
          item.name = field.value.trim();
          item.secs = secs;
          Prefs.set("timer_lengths",named);
          Prefs.set("timer_names",named.map(p=>p.name));
          sheet.close();
        };
      };
      field.oninput = update;
      sheet.querySelectorAll(".keys button").forEach(b=>b.onclick=()=>{
        const key = b.textContent;
        digits = key==="Clear" ? "" : key==="⌫" ? digits.slice(0,-1) : ((fresh?"":digits)+key).replace(/^0+/,"").slice(0,6);
        fresh=false;
        update();
      });
      update();
    } else {
      sheet.innerHTML = '<h2>Edit time buttons</h2>Duration in minutes<div class="nums">' +
        list.filter(p=>!p.name).map((p,i)=>'<input type="number" aria-label="Minutes '+(i+1)+'" min="1" max="1439" required value="'+p.secs/60+'">').join("") +
        '</div>' + close;
      sheet.querySelector(".save").onclick = () => {
        const inputs = [...sheet.querySelectorAll("input")];
        if (!inputs.every(e=>e.reportValidity())) return;
        Prefs.set("timer_buttons", inputs.map(e=>e.valueAsNumber));
        sheet.close();
      };
    }
    this.shadowRoot.append(sheet);
    sheet.onclose = () => { sheet.remove(); this._refresh(true); };
    sheet.querySelector(".cancel").onclick = () => sheet.close();
    sheet.querySelector(".cancel").autofocus = true;
    sheet.showModal();
  };

  EchoShowSettings.prototype._tab_timers = function () {
    var h = "", stt = Timers.status(this._hass), node = Timers.node(this._hass);
    if (stt === "old") {
      h += '<div class="note warn">Update Kiosk Satellite on this display to 2026.10.14 or later to see and start its timers here.</div>';
    } else if (stt === "none") {
      h += '<div class="note warn">Home Assistant has no Kiosk Satellite timer actions for this display' + (this._name ? ' ("' + esc(this._name) + '")' : "") +
        ". In Kiosk Satellite, run Voice Satellite natively and turn on Settings › ESPHome › Expose kiosk entities (2026.10.14 or later). " +
        "If its ESPHome node name differs a lot from its name, add <b>node: &lt;node name&gt;</b> to its entry under echo_show: devices: in the dashboard's raw config.</div>";
    } else if (stt !== "ok") {
      h += this._noDevice();
    }
    const named = this._presets().filter(p=>p.name);
    const shortcuts = '<div class="presetHeading"><div class="sec">One-tap timers</div><button class="editNames" data-a="editNames">Manage</button></div>' +
      '<div class="presetList">' + named.map(({name,secs},i)=>'<button data-a="editPreset" data-v="'+i+'"><span>'+esc(name)+'</span><b>'+
        presetTime(secs).replace(/^00:/,"")+'</b>'+EchoFocus.icon("edit",24)+'</button>').join("")+'</div>';
    const s = this._ks?.settings || {}, level = timerLevel(s["voice_chimes.alert_volume"]);
    h += '<div class="sec">Timer alerts</div>';
    if (this._ks?.msg || this._ks?.err) h += '<button class="soundAction" data-a="ks-retry">Retry</button> '+esc(this._ks.msg || this._ks.err);
    if (Number.isFinite(level)) {
      h += this._slider("voice_chimes.alert_volume","mdi:volume-high","Timer volume",level,0,100,"%","timer-level") +
        '<button class="soundAction" data-a="ks-timer-test">Test timer</button>';
      if (typeof s["timers.alarm_stream"] === "boolean") h += this._switchRow("Independent timers",
        s["timers.alarm_stream"] ? "Ring even when the Echo is muted." : level>40 ? "Lower timers to 40% or less first." : "Timers follow voice volume.",
        s["timers.alarm_stream"],"ks-bool",' data-k="timers.alarm_stream"');
    } else h += this._soundLink("Timer volume");
    const mt = this._device && this._dev("switch","vs_mute_timers");
    if (mt) h += this._switchRow("Mute timer alerts","Show the alert without sound",this._isOn(mt),"toggle",' data-id="'+esc(mt)+'"');
    h += this._soundLink("Edit time buttons", "", "editTimes");
    return settingsColumns(shortcuts,h);
  };
  EchoShowSettings.prototype._defaultNames = function () {
    return this._presets(true).filter(p=>p.name).map(p=>p.name);
  };

  EchoShowSettings.prototype._tab_names = function () {
    const names = this._draftNames;
    const button = (a,label,icon,disabled) => '<button data-a="' + a + '" aria-label="' + label + '"' +
      (disabled ? " disabled" : "") + '>' + EchoFocus.icon(icon) + '</button>';
    return '<div><div class="sec">New timer shortcuts</div><div class="timerNames">' + names.map((name,i) =>
        '<div data-index="' + i + '"><span>0' + (i+1) + '</span><input aria-label="Name ' + (i+1) + '" maxlength="30" value="' + esc(name) + '">' +
        button("moveUp","Move up","chevron-down",!i) + button("moveDown","Move down","chevron-down",i===names.length-1) +
        button("removeName","Remove","close",false) + '</div>').join("") +
      '</div></div><section class="nameTools"><div class="sec">Timer names</div>' +
      '<button data-a="saveNames">Save changes</button><button data-a="addName"' + (names.length >= 6 ? " disabled" : "") +
      '>＋ Add name</button><button data-a="resetNames">Restore defaults</button><div class="note">Choose up to six names. Use the arrows to change their order.</div></section>';
  };

  EchoShowSettings.prototype._soundLink = function (label, page = "levels", action = "soundLink") {
    return '<button class="settingsAction soundLink" data-a="' + action + '" data-v="' + page + '">' + label + EchoFocus.icon("chevron-right") + '</button>';
  };

  // --- Alarms: Kiosk Satellite's own alarm settings, through shell_command.echo_kiosk ---
  // (homeassistant/packages/echo_kiosk.yaml). The tablet's Remote API can't be called from
  // the page, so Home Assistant runs a small script that reads the tablet's URL and token
  // from secrets.yaml and makes the request.
  var KS_SNOOZE = ["5", "10", "15", "20", "25", "30"], KS_SILENCE = ["5", "10", "15", "20", "30"];
  var KS_SUNRISE = ["10", "15", "20", "25", "30"], KS_EASE = [10, 15, 20, 30, 45, 60, 90, 120];
  var KS_TONE_PREFIX = "Echo ";

  function toneLabel(f) {
    if (!f) return "Built-in";
    return String(f).replace(/\.[a-z0-9]+$/i, "").replace(new RegExp("^" + KS_TONE_PREFIX), "");
  }

  EchoShowSettings.prototype._ksKey = function (id) { return id; };

  EchoShowSettings.prototype._ksCall = function (op, data) {
    var h = this._hass, kiosk = ((this._name || "") + " " + (this._device || "")).trim();
    return h.callWS({ type: "call_service", domain: "shell_command", service: "echo_kiosk", service_data: { kiosk: kiosk, op: op, data: data || {} }, return_response: true })
      .then(function (r) {
        var res = (r && r.response) || {};
        try { return JSON.parse(res.stdout || ""); } catch (e) {
          return { ok: false, error: "bad_output", message: String(res.stderr || res.stdout || "The helper script gave no answer.").slice(0, 300) };
        }
      }, function (e) {
        var m = (e && e.message) || "";
        return /not found|unknown|echo_kiosk/i.test(m) || (e && e.code === "service_not_found")
          ? { ok: false, error: "no_service", message: "Home Assistant has no shell_command.echo_kiosk yet. Add packages/echo_kiosk.yaml and custom_templates/echo_kiosk.py, then restart Home Assistant." }
          : { ok: false, error: "call_failed", message: m || "The call failed." };
      });
  };

  EchoShowSettings.prototype._ksLoad = function () {
    var self = this;
    var keep = this._ks && this._ks.settings ? this._ks : null;
    this._ks = keep || { loading: true };
    this._ks.loading = true;
    this._ksCall("get").then(function (r) {
      if (r && r.ok) self._ks = { settings: r.settings || {}, sounds: r.sounds || [], tones: r.tones || [], tablet: r.tablet };
      else self._ks = keep ? (keep.loading = false, keep.msg = r.message || r.error, keep) : { err: (r && (r.message || r.error)) || "No answer." };
      if (["alarms", "sound", "timers"].includes(self._tab)) self._refresh(false);
    });
  };

  EchoShowSettings.prototype._ksSet = function (key, value) {
    var self = this, ks = this._ks;
    if (!ks || !ks.settings) return;
    // Serialize PATCH requests. A slow response must not undo a newer drag.
    if (!ks.confirmed) {
      ks.confirmed = { ...ks.settings };
      ks.revisions = {};
    }
    const revision = ks.revisions[key] = (ks.revisions[key] || 0) + 1;
    ks.saving = (ks.saving || 0) + 1;
    ks.settings[key] = value;
    ks.msg = null;
    this._refresh(false);
    ks.queue = (ks.queue || Promise.resolve()).then(() => this._ksCall("set", { [key]: value })).then(r => {
      ks.saving--;
      if (r?.settings?.[key] !== undefined) ks.confirmed[key] = r.settings[key];
      if (ks.revisions[key] === revision) ks.settings[key] = ks.confirmed[key];
      if (!r?.ok || r.settings?.[key] === undefined)
        ks.msg = r?.errors?.[key] || r?.message || "The kiosk did not save that change.";
      if (["alarms", "sound", "timers"].includes(self._tab)) self._refresh(false);
      return r;
    });
    return ks.queue;
  };

  EchoShowSettings.prototype._ksAct = function (a, el) {
    var self = this, ks = this._ks || {}, k = el.getAttribute("data-k"), v = el.getAttribute("data-v");
    if (a === "ks-retry" && ks.saving) return;
    if (a === "ks-retry") { this._soundError = null; this._ks = null; this._refresh(true); return; }
    if (!ks.settings) return;
    if (a === "ks-test" || a === "ks-timer-test") {
      const timer = a === "ks-timer-test";
      const preview = ks.preview = {};
      const tab = self._tab;
      Promise.resolve(ks.queue).then(async () => {
        if (self._ks !== ks || ks.preview !== preview || self._tab !== tab || ks.saving || ks.msg || !self.isConnected) return;
        const r = timer ? await self._ksCall("test_timer") :
          await self._ksCall("test", { tone: ks.settings["alarms.tone"] || "builtin" });
        if (!r?.ok && ks.preview === preview) {
          ks.msg = r?.message || "Could not play the sound.";
          self._refresh(false);
        }
      });
      return;
    }
    if (k === "timers.alarm_stream" && !ks.settings[k] &&
        (ks.saving || !(timerLevel(ks.settings["voice_chimes.alert_volume"]) <= 40))) {
      ks.msg = ks.saving ? "Wait for the timer level to save." : "Lower timers to 40% or less first.";
      this._refresh(false);
      return;
    }
    if (a === "ks-sel") this._ksSet(k, v);
    else if (a === "ks-num") this._ksSet(k, parseFloat(v));
    else if (a === "ks-bool") this._ksSet(k, !ks.settings[k]);
    else if (a === "ks-tone") {
      // Picking a tone plays it once at the alarm volume, like Kiosk Satellite does.
      var p = this._ksSet("alarms.tone", v);
      if (p) p.then(function () { self._ksCall("test", { tone: v || "builtin" }); });
    } else if (a === "ks-install") {
      ks.installing = true;
      ks.msg = null;
      this._refresh(false);
      this._ksCall("install_tones").then(function (r) {
        ks.installing = false;
        if (r && r.ok) ks.sounds = r.sounds || ks.sounds;
        else ks.msg = (r && (r.message || r.error)) || "Couldn't add the tones.";
        if (["alarms", "sound", "timers"].includes(self._tab)) self._refresh(false);
      });
    }
  };

  EchoShowSettings.prototype._bindPhrase = function () {
    var self = this, inp = this._bodyEl.querySelector(".pin");
    if (!inp) return;
    ["keydown", "keyup", "keypress"].forEach(function (t) {
      inp.addEventListener(t, function (ev) {
        ev.stopPropagation();
        if (t === "keydown" && ev.key === "Enter") inp.blur();
      });
    });
    inp.addEventListener("change", function () {
      var val = inp.value.trim();
      if (self._ks && self._ks.settings && val !== self._ks.settings["alarms.phrase"]) self._ksSet("alarms.phrase", val);
    });
    inp.addEventListener("blur", function () { setTimeout(function () { self._refresh(false); }, 50); });
  };

  EchoShowSettings.prototype._tab_alarms = function () {
    var ks = this._ks || { loading: true }, self = this;
    if (!ks.settings) {
      if (ks.err) return '<div class="note warn">' + esc(ks.err) + '</div><div class="btns"><div class="bt" role="button" data-a="ks-retry"><ha-icon icon="mdi:refresh"></ha-icon>Try again</div></div>' +
        '<div class="note">These are Kiosk Satellite\'s alarm settings on this tablet. See the Alarms section of the README for the one-time setup.</div>';
      return '<div class="note">Asking the tablet for its alarm settings\u2026</div>';
    }
    var s = ks.settings, h = "";
    if (ks.msg) h += '<div class="note warn">' + esc(ks.msg) + "</div>";
    h += '<div class="sec">Alarm volume</div><div class="slrow">' + alarmLevels(s["alarms.volume"]) +
      '<div class="bt" role="button" data-a="ks-test"><ha-icon icon="mdi:play"></ha-icon>Test</div></div>';
    if (s["alarms.volume"] < 1.5 / 7) h += '<div class="note warn">Alarm may be silent. Choose a level and test it.</div>';
    // tones: ours first, then the tablet's other sounds
    var cur = s["alarms.tone"] || "", sounds = ks.sounds || [], tones = ks.tones || [];
    var mine = sounds.filter(function (f) { return f.indexOf(KS_TONE_PREFIX) === 0; });
    var other = sounds.filter(function (f) { return f.indexOf(KS_TONE_PREFIX) !== 0; });
    var list = [""].concat(mine, other);
    h += '<div class="sec">Tone</div><div class="tgrid">';
    list.forEach(function (f) {
      h += '<div class="tn' + (f === cur ? " sel" : "") + '" role="button" data-a="ks-tone" data-v="' + esc(f) + '"><ha-icon icon="' + (f === cur ? "mdi:music-note" : "mdi:music-note-outline") + '"></ha-icon>' + esc(toneLabel(f)) + "</div>";
    });
    h += "</div>";
    var missing = tones.filter(function (t) { return sounds.indexOf(t) === -1; }).length;
    if (missing) {
      h += '<div class="btns" style="margin-top:1.4vh"><div class="bt go' + (ks.installing ? " busy" : "") + '" role="button" data-a="ks-install"><ha-icon icon="mdi:music-note-plus"></ha-icon>' +
        (ks.installing ? "Adding tones\u2026" : "Add " + missing + " more tone" + (missing > 1 ? "s" : "")) + "</div></div>";
    }
    h += '<div class="note">Tap a tone to hear it at the alarm volume.</div>';
    const sound = h;
    h = "";
    function minutes(key, opts) {
      return self._chips(opts, s[key], "ks-sel", ' data-k="' + key + '"');
    }
    h += '<div class="sec">Snooze length · min</div>' + minutes("alarms.snooze_minutes", KS_SNOOZE);
    h += '<div class="sec">Stop ringing after · min</div>' + minutes("alarms.silence_after_minutes", KS_SILENCE);
    h += this._switchRow("Fade in alarm volume", "", !!s["alarms.ease_in"], "ks-bool", ' data-k="alarms.ease_in"');
    if (s["alarms.ease_in"]) {
      h += '<div style="margin-top:1.2vh">' + this._chips(KS_EASE.map(function (o) { return { v: o, l: o + "s" }; }),
        String(parseFloat(s["alarms.ease_in_seconds"])), "ks-num", ' data-k="alarms.ease_in_seconds"') + "</div>";
    }
    h += '<div class="sec">Sunrise fade · min</div>' + minutes("alarms.sunrise_minutes", KS_SUNRISE);
    h += '<div class="sec">Spoken phrase</div><input class="pin" maxlength="120" value="' + esc(s["alarms.phrase"] || "") + '" placeholder="It\'s {time}. {label}">' +
      '<div class="note">Use {time}, {label} or {day} between rings.</div>';
    return settingsColumns(sound, h);
  };

  EchoShowSettings.prototype._tab_media = function () {
    var c = cardsOfType(this._dash || {}, "custom:echo-media-card")[0];
    if (!c) return '<div class="note">There\'s no media page on this dashboard.</div>';
    var p = Prefs.all(), self = this;
    var prof = matchDisplay(c.devices, this._name) || {};
    var cfgRoom = prof.default_player !== undefined ? prof.default_player : c.default_player;
    var room = p.media_room !== null ? p.media_room : cfgRoom;
    var h = '<div class="settingsColumns"><section><div class="sec">Default player</div>';
    var lpe = c.local_player !== false && this._device ? "media_player." + this._device : null, lst = lpe ? this._st(lpe) : null;
    if (lst) h += '<div class="row' + (room === lpe ? " sel" : "") + '" role="button" data-a="mroom" data-v="' + esc(lpe) + '"><div class="t">This display<small>' + (this._name ? esc(this._name) + " · " : "") + esc(lst.state === "playing" ? "Playing \u00b7 " + (lst.attributes.media_title || "") : lst.state === "paused" ? "Paused" : lst.state === "unavailable" ? "Unavailable" : "Idle") +
      '</small></div><div class="r">' + (room === lpe ? "\u2713" : "") + "</div></div>";
    (c.players || []).forEach(function (pl) {
      if (typeof pl === "string") pl = { entity: pl };
      if (lst && pl.entity === lpe) return;
      var st = self._st(pl.entity);
      var sub = st ? (st.state === "playing" ? "Playing · " + (st.attributes.media_title || "") : st.state === "paused" ? "Paused" : "Idle") : "Unavailable";
      h += '<div class="row' + (room === pl.entity ? " sel" : "") + '" role="button" data-a="mroom" data-v="' + esc(pl.entity) + '"><div class="t">' + esc(pl.name || entName(self._hass, pl.entity)) +
        "<small>" + esc(sub) + '</small></div><div class="r">' + (room === pl.entity ? "✓" : "") + "</div></div>";
    });
    h += '<div class="row' + (!room ? " sel" : "") + '" role="button" data-a="mroom" data-v=""><div class="t">No fixed room<small>Show whatever is playing</small></div><div class="r">' + (!room ? "✓" : "") + "</div></div>";
    var follow = p.media_follow !== null ? p.media_follow : c.follow_playing !== false;
    h += '</section><section><div class="sec">Playback</div>' + this._switchRow("Follow what's playing", "When idle, show a playing room without its own display", follow, "prefbool", ' data-k="media_follow" data-v="' + (follow ? "0" : "1") + '"');
    h += this._soundLink("Music volume", "speakers");
    var ms = window.EchoShow.mediaStatus ? window.EchoShow.mediaStatus() : null;
    if (c.ma_url && c.ma_token) {
      h += '<div class="sec">Music Assistant</div><div class="row static"><div class="t">Live queue<small>' + esc(ms ? ms.detail : "Opens when the media page is first shown") +
        '</small></div><div class="r">' + esc(ms ? ms.label : "—") + "</div></div>";
    }
    return h + "</section></div>";
  };

  EchoShowSettings.prototype._tab_alerts = function () {
    var n = window.echoNotify, d = (this._dash && this._dash.echo_notify) || {}, p = Prefs.all();
    var snd = p.notify_sound !== null ? p.notify_sound : d.sound !== false;
    var h = '<div class="sec">On this display</div>' + this._switchRow("Chime for new alerts", "Severe alerts can repeat until dismissed", snd, "prefbool", ' data-k="notify_sound" data-v="' + (snd ? "0" : "1") + '"');
    h += this._soundLink("Alert volume", "alerts");
    var st = n && n.status ? n.status() : null;
    if (st && st.nws) {
      h += '<div class="sec">National Weather Service</div><div class="row static"><div class="t">' + (st.nws.ok ? "Working" : "Can't reach weather.gov") +
        "<small>Last checked " + esc(new Date(st.nws.at).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })) + '</small></div><div class="r">' + (st.nws.ok ? st.nws.count + " active" : "") + "</div></div>";
    }
    const tools = '<div class="sec">Alert actions</div>' +
      '<button class="settingsAction" data-a="ntest"><ha-icon icon="mdi:bell-ring-outline"></ha-icon>Show test alert</button>' +
      '<div class="note">The test is silent and appears only here.</div>' +
      '<button class="settingsAction" data-a="nreset"><ha-icon icon="mdi:restore"></ha-icon>Restore dismissed alerts</button>';
    return settingsColumns(h, tools);
  };

  EchoShowSettings.prototype._tab_about = function () {
    var self = this, h = "", update = "";
    function kv(k, v, cls) { return v === null || v === undefined || v === "" ? "" : '<div class="kv"><span>' + esc(k) + '</span><span class="' + (cls || "") + '">' + esc(v) + "</span></div>"; }
    function sv(suffix, dom, fmt) { var id = self._dev(dom || "sensor", suffix), s = self._st(id); return s && s.state !== "unknown" && s.state !== "unavailable" ? (fmt ? fmt(s) : s.state) : null; }
    h += '<div class="sec">This display</div><div class="info">';
    h += kv("Name", this._name || "Unknown");
    h += kv("Linked as", this._device || "Not linked");
    if (this._device) {
      h += kv("IP address", sv("ipv4_address"));
      h += kv("Battery", sv("battery", "sensor", function (s) { return Math.round(num(s.state)) + "%"; }));
      h += kv("CPU temperature", sv("cpu_temperature", "sensor", function (s) { return Math.round(num(s.state)) + (s.attributes.unit_of_measurement || "°"); }));
      h += kv("Memory free", sv("ram_available", "sensor", function (s) { return Math.round(num(s.state)) + " MB"; }));
      h += kv("Android", sv("android_version"));
      // The app's own App version sensor, else what its update entity says is installed.
      var up = this._st(this._dev("update", "update")), ksv = sv("app_version") || (up ? up.attributes.installed_version : null);
      h += kv("Kiosk Satellite", ksv);
      // Tap to install, tap again within 5 s to confirm (the app restarts).
      if (up && (up.state === "on" || up.attributes.in_progress) && up.attributes.latest_version !== ksv) {
        var ku = this._ksUpd || {}, busy = !!up.attributes.in_progress || ku.sent, ask = ku.ask && Date.now() - ku.ask < 5000;
        var lbl = busy ? "Updating…" : ask ? "Tap again to confirm" : "Install " + up.attributes.latest_version;
        update = '<div class="sec">Kiosk Satellite update</div>' +
          '<button class="install" data-a="ksupdate" data-id="' + esc(this._dev("update", "update")) + '"' +
          (busy ? " disabled" : "") + '>' + esc(lbl) + '</button>';
      }
    }
    h += "</div>";
    if (this._ksUpd && this._ksUpd.err) update += '<div class="note warn">' + esc(this._ksUpd.err) + "</div>";
    var esd = window.EchoShowDashboard;
    h += '<div class="sec">Dashboard</div><div class="info">' + kv("Echo Show Dashboard", esd ? esd.version : VERSION);
    if (esd && esd.cards) esd.cards.forEach(function (c) { var p = c.split(" "); h += kv(p[0], p[1]); });
    var pg = window.EchoShowPage, sec = function (ms) { return ms > 0 ? (ms / 1000).toFixed(1) + " s" : null; };
    h += kv("Page", pg ? "Custom page " + pg.version : "Home Assistant dashboard");
    h += kv("Loaded in", sec(loadedMs));
    if (pg && pg.timings) {
      h += kv("Signed in after", sec(pg.timings.signedIn)) + kv("States after", sec(pg.timings.states)) + kv("Cards loaded after", sec(pg.timings.bundle));
    }
    h += "</div>";
    function maintenance(icon, label, entity) {
      var action = entity ? 'data-a="press" data-id="' + esc(entity) + '"' : 'data-a="reload"';
      return '<button ' + action + '><ha-icon icon="mdi:' + icon + '"></ha-icon>' + label + '</button>';
    }
    var actions = maintenance("refresh", "Reload page");
    if (this._device) {
      var cc = this._dev("button", "clear_cache"), ra = this._dev("button", "restart_app");
      if (cc) actions += maintenance("broom", "Clear cache", cc);
      if (ra) actions += maintenance("restart", "Restart app", ra);
    }
    return '<div class="aboutDetails">' + h + '</div>' +
      '<section class="aboutActions"><div class="sec">Maintenance</div>' + actions + update + '</section>';
  };

  // Settings › About: install the Kiosk Satellite update for this display. The first tap asks, the second installs.
  // Home Assistant only lets an administrator install updates.
  EchoShowSettings.prototype._ksUpdate = function (id) {
    var self = this, ku = this._ksUpd || {}, st = this._st(id);
    if (ku.sent || (st && st.attributes.in_progress)) return;
    if (!ku.ask || Date.now() - ku.ask > 5000) {
      this._ksUpd = { ask: Date.now() };
      this._refresh(false);
      setTimeout(function () { if (self._ksUpd && self._ksUpd.ask && !self._ksUpd.sent) { self._ksUpd = null; if (self._tab === "about") self._refresh(false); } }, 5100);
      return;
    }
    this._ksUpd = { sent: true };
    this._refresh(false);
    this._hass.callService("update", "install", { entity_id: id }).then(null, function (e) {
      var m = (e && (e.message || e.code)) || "";
      self._ksUpd = { err: /unauthor|admin|permission/i.test(m) ? "Only a Home Assistant administrator can install updates. Install it from Settings › Updates in Home Assistant." : "Couldn't start the update: " + (m || "no answer from Home Assistant.") };
      if (self._tab === "about") self._refresh(false);
    });
  };

  // --- values ---
  EchoShowSettings.prototype._numVal = function (id) {
    if (this._local[id] && this._local[id].until > Date.now()) return this._local[id].v;
    var s = this._st(id), v = s ? num(s.state) : null;
    return v === null ? 0 : v;
  };
  EchoShowSettings.prototype._selVal = function (id) {
    if (this._local[id] && this._local[id].until > Date.now()) return this._local[id].v;
    var s = this._st(id);
    return s ? s.state : "";
  };
  EchoShowSettings.prototype._hold = function (id, v) { this._local[id] = { v: v, until: Date.now() + 4000 }; };

  // Let the WebView paint feedback before changing dashboard-wide colors.
  EchoShowSettings.prototype._chooseTheme = function (key, value) {
    if (Prefs.get(key) === value || this._themePending) return;
    this._themePending = true;
    this._themeNotice?.remove();
    const notice = this._themeNotice = document.createElement("div");
    notice.className = "themeNotice";
    notice.setAttribute("role", "status");
    const night = key === "theme_night";
    const name = themeById(value || Prefs.get("theme")).name;
    const applies = night ? isNight() : !(isNight() && Prefs.get("theme_night"));
    notice.textContent = applies ? "Applying " + name + "…" : "Saving preference…";
    this.shadowRoot.appendChild(notice);
    requestAnimationFrame(() => setTimeout(() => {
      try {
        Prefs.set(key, value);
        if (this.isConnected && this._tab === "look") this._refresh(true);
        notice.textContent = applies ? name + " applied" : "Preference saved";
      } finally {
        this._themePending = false;
        setTimeout(() => notice.remove(), 950);
      }
    }, 0));
  };

  // --- actions ---
  EchoShowSettings.prototype._act = function (a, el) {
    var h = this._hass, id = el.getAttribute("data-id"), v = el.getAttribute("data-v"), k = el.getAttribute("data-k");
    if (a === "soundOptions") {
      this._tab = v;
      this._paintTabs();
      this._bodyEl.scrollTop = 0;
    } else if (a === "soundTab" || a === "soundLink") {
      this._soundPage = v || "levels";
      this._tab = "sound";
      this._paintTabs();
      this._bodyEl.scrollTop = 0;
    } else if (a === "alertSample") {
      window.echoNotify?.previewChime?.();
      return;
    } else if (a === "editTimes" || a === "editPreset") {
      this._editPreset(a === "editTimes" ? -1 : Number(v));
      return;
    } else if (a === "editNames") {
      this._draftSecs = this._presets().filter(p=>p.name).map(p=>p.secs);
      this._draftNames = (Prefs.get("timer_names") || this._defaultNames()).slice(0,6);
      this._tab = "names";
      this._paintTabs();
    } else if (this._tab === "names") {
      const names = Array.from(this._bodyEl.querySelectorAll(".timerNames input"), input => input.value);
      const i = Number(el.closest("[data-index]")?.dataset.index);
      if (a === "saveNames") {
        this._tab = "timers";
        this._paintTabs();
        const cleaned = [...new Set(names.map(n=>n.trim()).filter(Boolean))];
        Prefs.set("timer_lengths",cleaned.map(name=>({name,secs:this._draftSecs[names.findIndex(n=>n.trim()===name)] || 300})));
        Prefs.set("timer_names",cleaned);
      } else {
        if (a === "addName" && names.length < 6) names.push("");
        if (a === "removeName") names.splice(i,1);
        if (a === "moveUp" || a === "moveDown") names.splice(i+(a==="moveUp"?-1:1),0,names.splice(i,1)[0]);
        const secs = this._draftSecs;
        if (a === "addName") secs.push(300);
        if (a === "removeName") secs.splice(i,1);
        if (a === "moveUp" || a === "moveDown") secs.splice(i+(a==="moveUp"?-1:1),0,secs.splice(i,1)[0]);
        if (a === "resetNames") this._draftSecs = this._presets(true).filter(p=>p.name).map(p=>p.secs);
        this._draftNames = a === "resetNames" ? this._defaultNames() : names;
        this._refresh(true);
        if (a === "addName") this._bodyEl.querySelector(".timerNames > :last-child input")?.focus();
        return;
      }
    } else if (a === "mic") {
      this._micToggle();
    } else if (a === "toggle" && id) {
      var on = this._isOn(id);
      this._hold(id, on ? "off" : "on");
      h.callService(id.split(".")[0] === "light" ? "light" : "switch", on ? "turn_off" : "turn_on", { entity_id: id });
    } else if (a === "select" && id) {
      this._hold(id, v);
      h.callService("select", "select_option", { entity_id: id, option: v });
    } else if (a === "number" && id) {
      this._hold(id, parseFloat(v));
      h.callService("number", "set_value", { entity_id: id, value: parseFloat(v) });
    } else if (a === "press" && id) {
      h.callService("button", "press", { entity_id: id });
    } else if (a === "ksupdate" && id) {
      this._ksUpdate(id);
    } else if (a === "reload") {
      var rl = this._device ? this._dev("button", "reload_page") : null;
      if (rl) h.callService("button", "press", { entity_id: rl }); else window.location.reload();
    } else if (a === "pref") {
      if (k === "theme" || k === "theme_night") return this._chooseTheme(k, v);
      Prefs.set(k, v);
    } else if (a === "prefbool") {
      Prefs.set(k, v === "1");
    } else if (a === "wsource") {
      try { window.localStorage.setItem(k, v); } catch (e) { /* ignore */ }
      if (k.indexOf(WEATHER_KEY) === 0) syncTouch("weather", k.slice(WEATHER_KEY.length));
      window.dispatchEvent(new CustomEvent("echo-show-prefs", { detail: { key: "weather_source", value: parseInt(v, 10) } }));
    } else if (a === "mroom") {
      Prefs.set("media_room", v || "");
    } else if (a === "ntest") {
      if (window.echoNotify) {
        window.echoNotify.show({ title: "Test alert", kicker: "Echo Show Dashboard", severity: "moderate", sound: false, message: "This is what an alert looks like on this display.\n\nTap Dismiss to close it." });
      }
      return;
    } else if (a === "nreset") {
      if (window.echoNotify) window.echoNotify.resetDismissed();
    } else if (a === "clean") {
      this._clean();
      return;
    } else if (a.indexOf("ks-") === 0) {
      this._ksAct(a, el);
      return;
    }
    this._refresh(true);
  };

  EchoShowSettings.prototype._slide = function (v) {
    const d = this._drag, tr = d.el;
    const min = +tr.dataset.min, max = +tr.dataset.max;
    if (tr.dataset.kind === "timer-level") v = timerLevel(timerGain(v));
    d.v = v;
    tr.style.setProperty("--level", (100*(v-min)/(max-min))+"%");
    tr.querySelector(".fill").style.transform = "scaleX(" + ((v - min) / (max - min)).toFixed(3) + ")";
    tr.querySelector(".v").textContent = v + tr.getAttribute("data-unit");
  };
  EchoShowSettings.prototype._commitSlide = function () {
    var d = this._drag, kind = d.el.getAttribute("data-kind");
    clearTimeout(d.timer);
    d.timer = null;
    if (d.v === undefined || d.v === d.lastSent) return;
    d.sent = performance.now();
    d.lastSent = d.v;
    if (kind === "timer-level") { this._ksSet(d.id, timerGain(d.v)); return; }
    if (kind === "ks-percent") { this._ksSet(d.id, d.v); return; }
    if (kind === "pref-level") { Prefs.set(d.id, d.v); return; }
    if (kind === "speaker") {
      const st = this._st(d.id);
      if (!st || st.attributes.is_volume_muted || ["unknown","unavailable"].includes(st.state)) return;
      this._hold(d.id, d.v);
      this._hass.callService("media_player", "volume_set", {entity_id:d.id, volume_level:d.v / 100}).catch(() => {
        delete this._local[d.id];
        this._soundError = "Could not reach the room speaker.";
        this._refresh(false);
      });
      return;
    }
    if (kind !== "ks") this._hold(d.id, d.v);
    if (kind === "ks") { this._ksSet(this._ksKey(d.id), d.v / 100); return; }
    if (kind === "light") {
      // KS controls the same screen (or adaptive ceiling) as the HA light.
      const {id, v} = d, request = this._local[id];
      const fallback = () => {
        if (this._local[id] !== request) return;
        const level = v <= 0 ? {brightness:1} : {brightness_pct:v};
        this._hass.callService("light", "turn_on", {entity_id:id, ...level});
      };
      if (!window.kioskSatellite?.setBrightness) return fallback();
      try {
        Promise.resolve(window.kioskSatellite.setBrightness(Math.max(1/255, v/100)))
          .then(ok => { if (ok === false) fallback(); }, fallback);
      } catch { fallback(); }
    } else {
      this._hass.callService("number", "set_value", { entity_id: d.id, value: d.v });
    }
  };

  // Cleaning mode: black screen that swallows touches for 30 s.
  EchoShowSettings.prototype._clean = function () {
    var self = this, el = document.createElement("div"), left = 30;
    el.className = "clean";
    el.innerHTML = '<ha-icon icon="mdi:spray-bottle"></ha-icon><div class="big">30</div><div class="sm">Touch is off while you clean the screen</div>';
    this.shadowRoot.appendChild(el);
    var big = el.querySelector(".big");
    this._cleanTick = setInterval(function () {
      left--;
      big.textContent = left;
      if (left <= 0) { clearInterval(self._cleanTick); el.remove(); }
    }, 1000);
  };

  EchoShowSettings.prototype.disconnectedCallback = function () {
    this._generation++;
    this._started = false;
    this._dash = this._drag = null;
    badgeDetach(this);
    clearInterval(this._cleanTick);
    this._themeNotice?.remove();
    this.shadowRoot?.querySelector(".clean")?.remove();
    if (current === this) current = null;
  };

  var current = null;
  if (!customElements.get("echo-show-settings")) customElements.define("echo-show-settings", EchoShowSettings);

  function navigateView(path) {
    window.history.pushState(null, "", path);
    window.dispatchEvent(new Event("location-changed", { bubbles:true, composed:true }));
  }

  // Existing action: settings shortcuts use the same destination as the new gear.
  let nextSettingsTab = null;
  function openSettings(card, options) {
    nextSettingsTab = options?.tab === "timers" ? "timers" : null;
    const dash = window.EchoShowPage?.dashboard || window.location.pathname.split("/")[1] || "lovelace";
    navigateView("/" + dash + "/settings");
  }

  // ---------- timer overlay ----------
  // A big countdown floating over the weather / media pages while timers run. The card
  // puts one inside its root element and calls update(hass, [timer ids]) on changes.

  var OV_STYLE = [
    ":host{position:absolute;z-index:6;display:block;pointer-events:auto;font-family:var(--es-font,var(--ha-font-family-body,Roboto,'Helvetica Neue',Arial,sans-serif));color:#fff;-webkit-tap-highlight-color:transparent;}",
    ":host([hidden]){display:none;}",
    ":host(.top-right){top:2.4vh;right:2.6vh;}",
    ":host(.top-left){top:2.4vh;left:2.6vh;}",
    ":host(.bottom-right){bottom:13.5vh;right:2.6vh;}",
    ":host(.bottom-left){bottom:13.5vh;left:2.6vh;}",
    ":host(.media){top:11vh;left:1.4vh;}",
    ".box{min-width:27vw;max-width:34vw;background:var(--es-ov,rgba(10,14,28,1));border:1px solid rgba(255,255,255,.14);border-radius:2.8vh;box-shadow:0 1.6vh 4vh rgba(0,0,0,.5);padding:1vh 2.2vh;box-sizing:border-box;cursor:pointer;}",
    ".t{display:flex;align-items:center;padding:1vh 0;}",
    ".t + .t{border-top:1px solid rgba(255,255,255,.1);}",
    ".ring{flex:0 0 auto;width:7vh;height:7vh;margin-right:1.8vh;}",
    ".ring circle{fill:none;stroke-width:9;}",
    ".tx{flex:1 1 auto;min-width:0;}",
    ".nm{font-size:2.6vh;opacity:.8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
    ".tm{font-size:6.4vh;line-height:1.05;font-weight:400;font-variant-numeric:tabular-nums;letter-spacing:.01em;}",
    ".t.paused .tm{opacity:.55;}",
    ".t.done .tm{color:#ff6b61;animation:eto-blink 1s steps(1) infinite;}",
    ".t.done .nm{color:#ff8a80;opacity:1;}",
    "@keyframes eto-blink{50%{opacity:.3;}}",
  ].join("");

  function fmtClock(sec) {
    sec = Math.max(0, Math.ceil(sec));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    var ss = (s < 10 ? "0" : "") + s;
    return h > 0 ? h + ":" + (m < 10 ? "0" : "") + m + ":" + ss : m + ":" + ss;
  }

  function EchoTimerOverlay() {
    var self = Reflect.construct(HTMLElement, [], EchoTimerOverlay);
    self._items = [];
    return self;
  }
  EchoTimerOverlay.prototype = Object.create(HTMLElement.prototype);
  EchoTimerOverlay.prototype.constructor = EchoTimerOverlay;
  Object.setPrototypeOf(EchoTimerOverlay, HTMLElement);

  EchoTimerOverlay.prototype.connectedCallback = function () {
    var self = this;
    if (!this.shadowRoot) {
      var root = this.attachShadow({ mode: "open" });
      root.innerHTML = "<style>" + OV_STYLE + EchoFocus.css.alerts + '</style><div class="box" role="button"></div>';
      this._box = root.querySelector(".box");
      this._box.addEventListener("click", function (ev) {
        ev.stopPropagation();
        const alarm = ev.target.closest("[data-press]");
        if (alarm) {
          lastHass.callService("button", "press", { entity_id: alarm.dataset.press });
          return;
        }
        const btn = ev.target.closest("[data-finish]");
        if (btn) {
          if (self._busy) return;
          self._busy = true;
          // Some kiosks silence the entire group even for a single timer ID.
          // Keep the other rows actionable until the user has handled them.
          const done = self._finished();
          const item = done.find((i) => i.t.id === btn.dataset.id);
          const all = btn.dataset.finish === "all";
          if (!all && !item) {
            self._busy = false;
            return;
          }
          const live = self._items.some((i) => i.s === "done" && (all || i.t.id === item.t.id));
          const stop = live ? Timers.stop(all ? undefined : item.t.id) : Promise.resolve();
          stop
            .then(() => {
              self._pendingDone = all ? [] : done.filter((i) => i !== item);
              if (btn.dataset.finish === "more") return Timers.start(item.t.name || "", 60);
            })
            .catch(() => {
              self._pendingDone = done;
              self._problem = "Couldn’t update timers. Check connection.";
            })
            .finally(() => {
              self._busy = false;
              Timers.refresh();
              self._paint();
            });
        } else if (!self.classList.contains("finished") && self.path) navigate(self.path);
      });
      this._onPrefs = function () {
        self._place();
        self._paint();
      };
    }
    window.addEventListener("echo-show-prefs", this._onPrefs);
    if (!this._unsub)
      this._unsub = Timers.subscribe(function () {
        self._fromList();
      });
    this._place();
    this._fromList();
  };
  EchoTimerOverlay.prototype.disconnectedCallback = function () {
    window.removeEventListener("echo-show-prefs", this._onPrefs);
    if (this._unsub) { this._unsub(); this._unsub = null; }
    if (this._tick) { untick(this._tick); this._tick = null; }
  };
  // "auto" lets each page pick a spot that doesn't cover its controls (attribute auto-pos).
  EchoTimerOverlay.prototype._place = function () {
    var pos = "auto";
    this.classList.toggle("custom", !!pos && pos !== "auto" && pos !== "off");
    if (pos === "auto" || !pos) pos = this.getAttribute("auto-pos") || "top-right";
    ["top-right", "top-left", "bottom-right", "bottom-left", "media"].forEach(function (c) {
      this.classList.toggle(c, c === pos);
    }, this);
  };

  // The page's card passes every hass update; the list itself comes from this display's Kiosk Satellite.
  EchoTimerOverlay.prototype.update = function (hass) {
    if (hass && !lastHass) {
      lastHass = hass;
      activeTheme = null;
      applyTheme();
    }
    lastHass = hass || lastHass;
    Timers.hass(hass);
    // Kiosk timer events already call _fromList, and active times have a tick.
    // Only HA alarm state can change the overlay between timer events.
    if (this._unsub && hass?.echoIndex && this._alarmIndex === hass.echoIndex &&
        !this._snoozeActive && ![...hass.echoChanges].some(id=>/_(alarm_ringing|alarm_snoozed_until)(?:_\d+)?$/.test(id))) return;
    this._alarmIndex = hass?.echoIndex;
    this._paint();
  };
  EchoTimerOverlay.prototype._fromList = function () {
    var items = Timers.list().map(function (t) {
      return { s: t.finished ? "done" : t.active ? "active" : "paused", n: tmLabel(t), t: t, dur: t.total };
    });
    var order = { done: 0, active: 1, paused: 2 },
      now = Date.now();
    items.sort(function (a, b) {
      return order[a.s] - order[b.s] || tmLeft(a.t, now) - tmLeft(b.t, now);
    });
    this._items = items;
    this._paint();
    var self = this, live = items.some(function (i) { return i.s === "active"; });
    if (live && !this._tick) this._tick = tick(function () { self._paint(); }, 1000);
    if (!live && this._tick) { untick(this._tick); this._tick = null; }
  };

  EchoTimerOverlay.prototype._finished = function () {
    const live = this._items.filter((it) => it.s === "done");
    return live.concat((this._pendingDone || []).filter((it) => !this._items.some((i) => i.t.id === it.t.id)));
  };

  EchoTimerOverlay.prototype._paint = function () {
    if (!this._box) return;
    const done = this._finished();
    const strip =
      !done.length && this._items.length && Prefs.get("overlay") !== "off" && !this.hasAttribute("finished-only");
    const slug = ownDevice(lastHass),
      states = lastHass && lastHass.states;
    const entity = (domain, suffix) => slug && states && states[devEnt(lastHass, slug, domain, suffix)];
    const ringing = entity("binary_sensor", "alarm_ringing"),
      until = entity("sensor", "alarm_snoozed_until");
    const ring = ringing && ringing.state === "on",
      snoozed = until && Date.parse(until.state) > Date.now();
    this._snoozeActive = snoozed;
    const alarm = ring || snoozed;
    const press = (kind, label) => {
      const b = entity("button", kind + "_alarm");
      return b ? '<button data-press="' + esc(b.entity_id) + '">' + label + "</button>" : "";
    };
    const showAlarm = alarm && !done.length && (ring || !this.hasAttribute("finished-only"));
    this.hidden = !strip && !done.length && !showAlarm;
    this.classList.toggle("finished", !!done.length || !!ring);
    if (this.parentElement) {
      const reserve = !done.length && !ring && !!(strip || showAlarm);
      this.parentElement.classList.toggle("withStrip", reserve);
      this.parentElement.classList.toggle(
        "stripTop",
        !!(reserve && this.classList.contains("custom") && /^top/.test(Prefs.get("overlay")))
      );
    }
    if (this.hidden) return;
    let h = "";
    if (done.length) {
      const button = (a, id, label) =>
        '<button data-finish="' + a + '" data-id="' + esc(id) + '">' + label + "</button>";
      h =
        '<div class="finishTitle">✓ &nbsp; ' +
        (done.length === 1 ? "Timer finished" : done.length + " timers finished") +
        '</div><div class="doneList">' +
        done
          .map(
            (it) =>
              '<div class="finishedRow"><strong>' +
              esc(it.n) +
              "</strong>" +
              button("more", it.t.id, "+1 min") +
              button("stop", it.t.id, "Stop") +
              "</div>"
          )
          .join("") +
        "</div>" +
        (done.length > 1 ? button("all", "", "Stop all finished") : "") +
        esc(this._problem || "");
    } else {
      this._problem = "";
      if (showAlarm && ring)
        h =
          '<div class="finishTitle">Alarm ringing</div><div class="finishedRow"><strong>' +
          new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) +
          "</strong>" +
          press("snooze", "Snooze") +
          press("stop", "Stop") +
          "</div>";
      else {
        if (showAlarm)
          h =
            '<div class="snooze">Snoozed until ' +
            new Date(until.state).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) +
            press("stop", "Stop") +
            "</div>";
        const limit = showAlarm ? 2 : 3;
        if (strip)
          h +=
            this._items
              .slice(0, limit)
              .map((it, i) => {
                const rem = tmLeft(it.t, Date.now()),
                  pct = clamp(rem / (it.dur || 1), 0, 1) * 100;
                return (
                  '<div class="t ' +
                  it.s +
                  '"><span class="nm">' +
                  esc(it.n) +
                  (it.s === "paused" ? " · Paused" : "") +
                  '</span><b class="tm">' +
                  fmtClock(rem) +
                  '</b><i style="width:' +
                  pct +
                  '%"></i></div>'
                );
              })
              .join("") + (this._items.length > limit ? "<b>+" + (this._items.length - limit) + "</b>" : "");
      }
    }
    if (h !== this._last) {
      this._box.innerHTML = h;
      this._last = h;
    }
  };

  if (!customElements.get("echo-timer-overlay")) customElements.define("echo-timer-overlay", EchoTimerOverlay);

  // ---------- volume level on screen ----------
  // Kiosk Satellite changes the volume without Android's own volume panel (for example from the
  // Echo Volume Buttons plugin in ks-plugin/, a voice command or an automation), so this shows
  // a short level bar whenever this display's number.<device>_volume / _assistant_volume /
  // _media_volume changes. Direct drags also preview the requested level immediately.
  var HUD_CH = [
    { s: "volume", n: "Echo speaker", i: "mdi:volume-high" },
    { s: "assistant_volume", n: "Voice replies", i: "mdi:account-voice" },
    { s: "media_volume", n: "Echo music", i: "mdi:music-note" },
  ];
  var HUD_STYLE = [
    ":host{position:fixed;z-index:9999;bottom:12vh;left:50%;transform:translate(-50%,2vh);opacity:0;pointer-events:none;transition:opacity .07s ease,transform .07s ease;font-family:var(--es-font,var(--ha-font-family-body,Roboto,'Helvetica Neue',Arial,sans-serif));color:#fff;}",
    ":host(.on){opacity:1;transform:translate(-50%,0);}",
    ".box{display:flex;align-items:center;gap:2vh;min-width:52vw;padding:2.6vh 3.5vh;box-sizing:border-box;background:var(--es-ov,rgba(10,14,28,1));border:1px solid rgba(255,255,255,.14);border-radius:4vh;box-shadow:0 1.6vh 4vh rgba(0,0,0,.5);}",
    "ha-icon{--mdc-icon-size:4.4vh;width:4.4vh;height:4.4vh;display:inline-flex;color:var(--es-hi,#ffb340);flex:0 0 auto;}",
    ".mid{flex:1 1 auto;min-width:0;}",
    ".nm{font-size:3vh;opacity:.95;margin-bottom:1vh;}",
    ".tr{height:1.2vh;border-radius:.6vh;background:rgba(255,255,255,.16);overflow:hidden;}",
    ".fill{height:100%;border-radius:.6vh;background:linear-gradient(90deg,var(--es-acc1,#ffab2e),var(--es-acc2,#ff8a00));}",
    ".pc{font-size:3.6vh;font-variant-numeric:tabular-nums;min-width:8vh;text-align:right;}",
  ].join("");
  function EchoVolumeHud() { return Reflect.construct(HTMLElement, [], EchoVolumeHud); }
  EchoVolumeHud.prototype = Object.create(HTMLElement.prototype);
  EchoVolumeHud.prototype.constructor = EchoVolumeHud;
  Object.setPrototypeOf(EchoVolumeHud, HTMLElement);
  EchoVolumeHud.prototype.connectedCallback = function () {
    if (this.shadowRoot) return;
    var root = this.attachShadow({ mode: "open" });
    root.innerHTML = "<style>" + HUD_STYLE + '</style><div class="box"><ha-icon></ha-icon><div class="mid"><div class="nm"></div><div class="tr"><div class="fill"></div></div></div><div class="pc"></div></div>';
  };
  EchoVolumeHud.prototype.show = function (ch, pct) {
    var r = this.shadowRoot;
    if (!r) return;
    pct = Math.round(clamp(pct, 0, 100));
    const icon = r.querySelector("ha-icon"), name = r.querySelector(".nm");
    const glyph = ch.s === "volume" && pct === 0 ? "mdi:volume-off" : ch.i;
    if (icon.getAttribute("icon") !== glyph) icon.setAttribute("icon", glyph);
    if (name.textContent !== ch.n) name.textContent = ch.n;
    r.querySelector(".fill").style.width = pct + "%";
    r.querySelector(".pc").textContent = pct + "%";
    this.classList.add("on");
    var self = this;
    clearTimeout(this._t);
    this._t = setTimeout(function () { self.classList.remove("on"); }, 1600);
  };
  if (!customElements.get("echo-volume-hud")) customElements.define("echo-volume-hud", EchoVolumeHud);

  const hud = { seen: {}, local: null, speaker: null };
  function showLevel(ch, value) {
    if (document.hidden || REST.on || Prefs.get("volume_hud") === "off") return;
    if (!hud.el?.isConnected) {
      hud.el = document.createElement("echo-volume-hud");
      document.body.appendChild(hud.el);
    }
    hud.el.show(ch, value);
  }
  // A delayed HA echo from an earlier drag position must not pull the HUD
  // backwards. Release the preview on confirmation or after a short timeout.
  const previews = new Map();
  function previewVolume(hass, id, value) {
    if (!id) return;
    const channel = hud.local?.find(x => x.id === id)?.ch;
    if (!channel && (!id.startsWith("media_player.") || hass.states[id]?.attributes.is_volume_muted)) return;
    const pct = Math.round(value);
    previews.set(id, {pct, until:Date.now()+650});
    showLevel(channel || {n:entName(hass,id), i:"mdi:music-note"}, pct);
  }
  function watchVolume() {
    const hass = findHass();
    if (!hass?.states || REST.on) return;
    if (!hud.local) {
      hud.local = [];
      Promise.all([echoDisplayName(), dashboardConfig(hass)]).then(([name, config]) => {
        const slug = resolveDevice(hass, name, config.echo_show);
        hud.speaker = musicTarget(name, config.echo_show);
        hud.local = HUD_CH.map(ch => ({ ch, id:devEnt(hass,slug,"number",ch.s) })).filter(x=>x.id);
        watchVolume();
      });
      return;
    }
    const channels = hud.speaker ? hud.local.concat({ id:hud.speaker }) : hud.local;
    for (const {ch,id} of channels) {
      const st = hass.states[id], prev = hud.seen[id];
      hud.seen[id] = st;
      if (!st || !prev || st === prev || [st.state,prev.state].some(v=>v==="unknown" || v==="unavailable")) continue;
      const level = state => ch ? num(state.state) : state.attributes.volume_level * 100;
      const v = level(st), old = level(prev);
      if (!Number.isFinite(v) || !Number.isFinite(old)) continue;
      if (Math.abs(Date.now() - Date.parse(st.last_updated || st.last_changed)) > 10000) continue;
      const muted = !ch && st.attributes.is_volume_muted;
      if (v === old && (ch || muted === prev.attributes.is_volume_muted)) continue;
      const preview = previews.get(id);
      if (preview && !muted && Date.now() < preview.until) {
        if (Math.round(v) === preview.pct) previews.delete(id);
        continue;
      }
      previews.delete(id);
      showLevel(ch || {n: entName(hass,id) + (muted ? " · Muted" : ""), i:muted ? "mdi:volume-off" : "mdi:music-note"}, v);
    }
  }
  if (window.EchoShowPage?.stateEvents) {
    window.addEventListener("echo-hass", watchVolume);
    if (findHass()) watchVolume();
  } else setInterval(watchVolume, 200);

  // ---------- public API ----------
  window.EchoShow = {
    version: VERSION,
    prefs: Prefs,
    timerEntry, timerPresets, timerLevel, timerGain, previewVolume,
    openSettings: openSettings,
    settingsOpen: function () { return !!current; },
    displayName: echoDisplayName,
    devEnt: devEnt,
    timers: Timers,
    timerBadges: badgeUpdate,
    timerBadgesDetach: badgeDetach,
    runDots: runDots,
    tick: tick,                   // setInterval that rests while the screensaver covers the page
    untick: untick,
    resting: function () { return REST.on; },
    onWake: function (fn) { REST.wake.push(fn); },
    ownArea: ownArea,
    displayAreas: displayAreas,
    areaOf: areaOf,
    entName: entName,
    // echo-weather-card: its source was picked on the card (key: its localStorage key).
    saveWeatherSource: function (key) { if (key.indexOf(WEATHER_KEY) === 0) syncTouch("weather", key.slice(WEATHER_KEY.length)); },
    // This display's Kiosk Satellite entity prefix (Promise), as the settings panel finds it.
    deviceSlug: function (hass) {
      return Promise.all([echoDisplayName(), dashboardConfig(hass)]).then(function (r) {
        return resolveDevice(hass, r[0], (r[1] || {}).echo_show);
      }, function () { return null; });
    },
    // Only automatic idle returns use this route. The Weather button stays literal.
    idleReturn: async function (card, navigate) {
      const path = card._config.idle_path, last = card._lastAct;
      let target = path;
      try {
        const Media = customElements.get("echo-media-card");
        if (Media?.defaultPlaying && /\/weather$/.test(path)) {
          const [dash, name] = await Promise.all([dashboardConfig(card._hass), echoDisplayName()]);
          for (const view of dash.views || []) {
            const media = cardsOfType({views:[view]}, "custom:echo-media-card")[0];
            if (!media || !view.path) continue;
            const slug = resolveDevice(card._hass, name, dash.echo_show);
            if (Media.defaultPlaying(media, card._hass, name, slug)) {
              target = path.slice(0, path.lastIndexOf("/") + 1) + view.path;
            }
            break;
          }
        }
      } catch (e) { console.warn("Media idle return", e); }
      if (card.isConnected && last === card._lastAct) navigate(target);
    },
    mediaStatus: null,            // set by echo-media-card
    theme: function () { return themeById(activeTheme); },
    themes: THEMES,
  };
  if (window.console && console.info) console.info("echo-show-common " + VERSION);
})();

/* ===== echo-weather-card.js ===== */
/*
 * echo-weather-card
 * A lightweight, full-screen weather card built for an Echo Show 8 kiosk.
 * Forecast and landscape artwork use local SVG. Run node build.js to bundle.
 */
(function () {
  "use strict";

  var VERSION = "2.5.5";


  // ---------- small helpers ----------

  function num(v) {
    var n = parseFloat(v);
    return isNaN(n) ? null : n;
  }

  // An entity's name (EchoShow.entName, which also works without friendly_name).
  function entName(hass, id) { return window.EchoShow && window.EchoShow.entName ? window.EchoShow.entName(hass, id) : id; }
  function esc(s) {
    return String(s === undefined || s === null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function hexToRgb(h) {
    h = h.replace("#", "");
    return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)];
  }

  function rgbToHex(c) {
    return "#" + c.map(function (x) {
      var s = Math.round(x).toString(16);
      return s.length === 1 ? "0" + s : s;
    }).join("");
  }

  var CONDITION_LABELS = {
    "clear-night": "Clear",
    cloudy: "Cloudy",
    exceptional: "Alert",
    fog: "Fog",
    hail: "Hail",
    lightning: "Lightning",
    "lightning-rainy": "Storms",
    partlycloudy: "Partly cloudy",
    pouring: "Pouring",
    rainy: "Rainy",
    snowy: "Snowy",
    "snowy-rainy": "Sleet",
    sunny: "Sunny",
    windy: "Windy",
    "windy-variant": "Windy",
  };


  // Fixed Fahrenheit anchors keep a given temperature consistent across forecasts.
  // Daily ranges stay warm/cool even on freezing days or hot nights.
  const HIGH_STOPS = [
    [-10, "#fffdf2"], [20, "#fff6c4"], [32, "#fff08c"],
    [42, "#ffdd63"], [52, "#ffae43"], [65, "#ff973e"],
    [80, "#ff804c"], [95, "#ff575c"], [110, "#ff4787"],
  ];
  const LOW_STOPS = [
    [-20, "#f6adff"], [15, "#c399ff"], [28, "#938cff"],
    [32, "#698fff"], [42, "#46ceff"], [55, "#46e6e5"],
    [70, "#71f5bd"], [90, "#baffb0"],
  ];
  // The hourly chart has one series, so it can use the entire spectrum.
  const HOURLY_STOPS = [
    ...LOW_STOPS.filter(([t]) => t <= 55),
    [63, "#a3efab"], [70, "#ffdc68"],
    ...HIGH_STOPS.filter(([t]) => t >= 80),
  ];

  function tempColor(tF, stops) {
    if (tF === null) return "#ffffff";
    if (tF <= stops[0][0]) return stops[0][1];
    for (var i = 1; i < stops.length; i++) {
      if (tF <= stops[i][0]) {
        var a = stops[i - 1], b = stops[i];
        var t = (tF - a[0]) / (b[0] - a[0]);
        var ca = hexToRgb(a[1]), cb = hexToRgb(b[1]);
        return rgbToHex([lerp(ca[0], cb[0], t), lerp(ca[1], cb[1], t), lerp(ca[2], cb[2], t)]);
      }
    }
    return stops[stops.length - 1][1];
  }

  function aqiColor(a) {
    if (a === null) return "#9e9e9e";
    if (a <= 50) return "#4caf50";
    if (a <= 100) return "#ffeb3b";
    if (a <= 150) return "#ff9800";
    if (a <= 200) return "#f44336";
    if (a <= 300) return "#9c27b0";
    return "#7e0023";
  }

  function toF(t, unit) {
    if (t === null) return null;
    return unit && unit.indexOf("C") !== -1 ? t * 9 / 5 + 32 : t;
  }

  // Feels-like for sources that don't provide it (NWS formulas, °F / mph).
  function computeFeels(tF, rh, windMph) {
    if (tF === null) return null;
    if (tF <= 50 && windMph !== null && windMph > 3) {
      var v = Math.pow(windMph, 0.16);
      return 35.74 + 0.6215 * tF - 35.75 * v + 0.4275 * tF * v;
    }
    if (tF >= 80 && rh !== null) {
      var T = tF, R = rh;
      return -42.379 + 2.04901523 * T + 10.14333127 * R - 0.22475541 * T * R -
        0.00683783 * T * T - 0.05481717 * R * R + 0.00122874 * T * T * R +
        0.00085282 * T * R * R - 0.00000199 * T * T * R * R;
    }
    return tF;
  }

  var COMPASS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

  // ---------- weather icons (drawn in a 100x100 box) ----------

  var CLOUD = '<circle cx="36" cy="60" r="15"/><circle cx="55" cy="48" r="21"/><circle cx="73" cy="61" r="14"/><rect x="22" y="58" width="65" height="18" rx="9"/>';

  function cloud(fill, dx, dy, scale) {
    return '<g transform="translate(' + dx + " " + dy + ") scale(" + scale + ')" fill="' + fill + '">' + CLOUD + "</g>";
  }

  function sun(cx, cy, r) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 1.45) + '" fill="#ffd54f" opacity="0.25"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#ffd54f"/>';
  }

  function moonShape(cx, cy, r) {
    return '<path d="M' + (cx + r * 0.2) + " " + (cy - r) + " A " + r + " " + r + " 0 1 0 " + (cx + r * 0.95) + " " + (cy + r * 0.35) +
      " A " + (r * 0.8) + " " + (r * 0.8) + " 0 0 1 " + (cx + r * 0.2) + " " + (cy - r) + ' Z" fill="#fff3c4"/>';
  }

  function drops(n, color, heavy) {
    var out = "";
    var xs = n === 3 ? [36, 50, 64] : [28, 39, 50, 61, 72];
    for (var i = 0; i < xs.length; i++) {
      var y = 82 + (i % 2) * 5;
      out += '<line x1="' + xs[i] + '" y1="' + y + '" x2="' + (xs[i] + 4) + '" y2="' + (y + (heavy ? 13 : 9)) +
        '" stroke="' + color + '" stroke-width="' + (heavy ? 4 : 3.5) + '" stroke-linecap="round"/>';
    }
    return out;
  }

  function flakes() {
    var out = "";
    var pts = [[38, 86], [52, 92], [66, 86], [45, 97], [60, 99]];
    for (var i = 0; i < pts.length; i++) {
      out += '<circle cx="' + pts[i][0] + '" cy="' + pts[i][1] + '" r="3.2" fill="#ffffff"/>';
    }
    return out;
  }

  function bolt() {
    return '<polygon points="50,70 62,88 53,88 58,102 42,82 51,82 46,70" fill="#ffd740"/>';
  }

  function fogLines() {
    return '<g stroke="#e3e8ef" stroke-width="4" stroke-linecap="round"><line x1="24" y1="84" x2="80" y2="84"/><line x1="30" y1="93" x2="74" y2="93"/></g>';
  }

  function windLines() {
    return '<g fill="none" stroke="#e3e8ef" stroke-width="5" stroke-linecap="round">' +
      '<path d="M14 42 H62 a10 10 0 1 0 -10 -10"/><path d="M14 58 H78 a10 10 0 1 1 -10 10"/><path d="M14 74 H48"/></g>';
  }

  function weatherIcon(cond, night) {
    var light = "#f5f8fc", shade = "#b8c4d4", dark = "#8a96a8";
    switch (cond) {
      case "sunny":
        return night ? moonShape(46, 50, 26) : sun(50, 50, 24);
      case "clear-night":
        return moonShape(46, 50, 26);
      case "partlycloudy":
        return (night ? moonShape(62, 32, 17) : sun(66, 34, 17)) + cloud(light, -4, 6, 0.92);
      case "cloudy":
        return cloud(shade, 12, -8, 0.8) + cloud(light, -4, 4, 0.95);
      case "rainy":
        return cloud(light, 0, -6, 1) + drops(3, "#64b5f6", false);
      case "pouring":
        return cloud(dark, 0, -6, 1) + drops(5, "#42a5f5", true);
      case "lightning":
        return cloud(dark, 0, -8, 1) + bolt();
      case "lightning-rainy":
        return cloud(dark, 0, -8, 1) + bolt() + '<g transform="translate(-14 0)">' + drops(3, "#64b5f6", false).split("<line").slice(0, 2).join("<line") + "</g>";
      case "snowy":
        return cloud(light, 0, -6, 1) + flakes();
      case "snowy-rainy":
        return cloud(light, 0, -6, 1) + '<line x1="38" y1="84" x2="42" y2="94" stroke="#64b5f6" stroke-width="3.5" stroke-linecap="round"/><line x1="62" y1="84" x2="66" y2="94" stroke="#64b5f6" stroke-width="3.5" stroke-linecap="round"/><circle cx="52" cy="92" r="3.2" fill="#fff"/>';
      case "hail":
        return cloud(light, 0, -6, 1) + '<g fill="#dbeafe"><circle cx="40" cy="88" r="4"/><circle cx="54" cy="95" r="4"/><circle cx="66" cy="87" r="4"/></g>';
      case "fog":
        return cloud(shade, 0, -12, 0.95) + fogLines();
      case "windy":
        return windLines();
      case "windy-variant":
        return cloud(light, 6, -14, 0.8) + '<g transform="translate(0 20)">' + windLines() + "</g>";
      default:
        return '<circle cx="50" cy="50" r="30" fill="none" stroke="#ffd740" stroke-width="6"/><rect x="47" y="32" width="6" height="22" rx="3" fill="#ffd740"/><circle cx="50" cy="64" r="4" fill="#ffd740"/>';
    }
  }

  function iconSvg(cond, night, cls) {
    return '<svg class="' + (cls || "") + '" viewBox="0 0 100 110" preserveAspectRatio="xMidYMid meet">' + weatherIcon(cond, night) + "</svg>";
  }

  // ---------- styles ----------

  var STYLE = [
    ":host{display:block;height:100vh;width:100%;overflow:hidden;font-family:var(--es-font,var(--ha-font-family-body,Roboto,'Helvetica Neue',Arial,sans-serif));color:#fff;-webkit-tap-highlight-color:transparent;}",
    ".root{position:relative;height:100vh;width:100%;overflow:hidden;box-sizing:border-box;}",
    ".bg{position:absolute;left:0;top:0;right:0;bottom:0;transition:background 2s;}",
    ".fx{position:absolute;left:0;top:0;right:0;bottom:0;overflow:hidden;pointer-events:none;}",
    ".content{position:relative;z-index:1;height:100vh;box-sizing:border-box;padding:1.5vh 2.5vh 2vh 2.5vh;display:flex;flex-direction:column;}",
    ".shadow .top{text-shadow:0 1px 2px rgba(0,0,0,.6),0 0 6px rgba(0,0,0,.4);}",
    ".shadow .temp{text-shadow:0 2px 4px rgba(0,0,0,.5),0 0 12px rgba(0,0,0,.35);}",
    /* top row */
    ".top{display:flex;align-items:center;height:25vh;padding-bottom:2.5vh;border-bottom:1px solid rgba(255,255,255,.35);margin:0 1vh;}",
    ".col{flex:1 1 0;min-width:0;display:flex;justify-content:center;align-items:center;}",
    ".now{flex-direction:column;cursor:pointer;}",
    ".now .cond{font-size:4.6vh;font-weight:500;line-height:1.05;text-align:center;max-width:17vw;}",
    ".now svg{width:15vh;height:16.5vh;margin-top:-.5vh;margin-bottom:-1.5vh;}",
    ".now .src{font-size:2.2vh;opacity:.7;margin-top:.2vh;white-space:nowrap;}",
    ".temp{font-size:17vh;font-weight:400;line-height:1;letter-spacing:-.02em;}",
    ".stack{display:inline-flex;flex-direction:column;gap:2vh;}",
    ".item{display:flex;align-items:center;font-size:4.5vh;line-height:1;white-space:nowrap;}",
    ".item ha-icon{--mdc-icon-size:5.5vh;width:5.5vh;height:5.5vh;margin-right:1.2vh;display:inline-flex;}",
    /* forecast */
    ".fc{flex:1 1 auto;min-height:0;margin-top:3vh;position:relative;cursor:pointer;}",
    ".scroller{position:absolute;left:0;top:0;right:0;bottom:0;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;scrollbar-width:none;}",
    /* Kiosk Satellite's Disable scrolling (2026.11.1+) adds *{touch-action:pinch-zoom !important} to every shadow root: keep our lists scrollable. */
    ".scroller,.scroller *{touch-action:pan-x !important;}",
    ".scroller::-webkit-scrollbar{display:none;}",
    ".fc svg text{font-family:inherit;}",
    /* buttons */
    ".btns{display:flex;gap:1.5vh;margin-top:1.5vh;height:9vh;flex:0 0 auto;}",
    ".btn{flex:1 1 0;border-radius:1.6vh;background:rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;cursor:pointer;}",
    ".btn.active{background:rgba(255,255,255,.24);}",
    ".btn ha-icon{--mdc-icon-size:5vh;width:5vh;height:5vh;display:inline-flex;color:rgba(255,255,255,.9);}",
    ".btn .bdg{margin-left:1.2vh;font-size:3.8vh;line-height:1;font-variant-numeric:tabular-nums;color:var(--es-hi,#ffb340);white-space:nowrap;}",
    ".btn .bdg:empty{display:none;}",
    ".btn .bdg.done{color:#ff6b61;animation:ewc-blink 1s steps(1) infinite;}",
    "@keyframes ewc-blink{50%{opacity:.3;}}",
    /* popup */
    ".pop{position:absolute;left:0;top:0;right:0;bottom:0;z-index:5;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;}",
    ".pop.hidden{display:none;}",
    ".panel{background:rgba(22,28,44,.96);border-radius:2.5vh;padding:2.5vh 3vh;min-width:60vw;max-width:80vw;box-shadow:0 8px 30px rgba(0,0,0,.5);}",
    ".panel h2{margin:0 0 1.5vh 0;font-size:4.2vh;font-weight:500;}",
    ".row{display:flex;align-items:center;padding:1.6vh 1.5vh;border-radius:1.6vh;cursor:pointer;font-size:4vh;}",
    ".row + .row{margin-top:.6vh;}",
    ".row.sel{background:rgba(255,255,255,.14);}",
    ".row svg{width:7vh;height:7.7vh;flex:0 0 auto;margin-right:2vh;}",
    ".row .nm{flex:1 1 auto;}",
    ".row .nm small{display:block;font-size:2.6vh;opacity:.65;margin-top:.4vh;}",
    ".row .tv{font-size:5vh;margin-left:2vh;}",
    ".row .ck{width:4vh;margin-left:2vh;text-align:center;opacity:.9;}",
  ].join("\n");

  // ---------- the card ----------

  function EchoWeatherCard() {
    var self = Reflect.construct(HTMLElement, [], EchoWeatherCard);
    self._hass = null;
    self._config = null;
    self._mode = "daily";
    self._forecasts = {};
    self._charts = {};
    self._formatters = new Map();
    self._subs = [];
    self._subEntity = null;
    self._subGen = 0;
    self._subRetry = null;
    self._subDelay = 0;
    self._fcLastMsg = 0;
    self._fcWasDown = false;
    self._conn = null;
    self._sig = "";
    self._chartSig = "";
    self._built = false;
    self._sourceIndex = 0;
    self._ro = null;
    // Keep touch gestures inside this card so the kiosk's swipe-between-views doesn't fire.
    ["touchstart", "touchmove", "touchend", "touchcancel"].forEach(function (type) {
      self.addEventListener(type, function (ev) { if (!self._config || self._config.block_swipe !== false) ev.stopPropagation(); }, { passive:true });
    });
    return self;
  }
  EchoWeatherCard.prototype = Object.create(HTMLElement.prototype);
  EchoWeatherCard.prototype.constructor = EchoWeatherCard;
  Object.setPrototypeOf(EchoWeatherCard, HTMLElement);

  EchoWeatherCard.prototype.setConfig = function (config) {
    if (!config || !config.sources || !config.sources.length) {
      throw new Error("echo-weather-card: add at least one entry under 'sources'");
    }
    var hasWeather = false;
    for (var i = 0; i < config.sources.length; i++) {
      if (config.sources[i].entity && config.sources[i].entity.indexOf("weather.") === 0) hasWeather = true;
    }
    if (!hasWeather) throw new Error("echo-weather-card: at least one source must be a weather.* entity");
    this._config = config;
    this._sourceIndex = this._loadSource();
    if (!this._devL) {   // this display's device (area, timers) becomes known after the first render
      this._devL = true;
      var me = this;
      window.addEventListener("echo-show-device", function () { if (me._hass) { me._sig = ""; me.hass = me._hass; } });
    }
  };

  EchoWeatherCard.prototype.getCardSize = function () {
    return 12;
  };

  EchoWeatherCard.prototype._storageKey = function () {
    return "echo-weather-card:source:" + (this._config.storage_key || "default");
  };

  EchoWeatherCard.prototype._loadSource = function () {
    try {
      var v = window.localStorage.getItem(this._storageKey());
      var i = parseInt(v, 10);
      if (!isNaN(i) && i >= 0 && i < this._config.sources.length) return i;
    } catch (e) { /* storage unavailable */ }
    return 0;
  };

  EchoWeatherCard.prototype._saveSource = function (i) {
    try { window.localStorage.setItem(this._storageKey(), String(i)); } catch (e) { /* ignore */ }
    if (window.EchoShow && window.EchoShow.saveWeatherSource) window.EchoShow.saveWeatherSource(this._storageKey());
  };

  // The weather entity that supplies the forecast (and any fields the current source lacks).
  EchoWeatherCard.prototype._forecastEntity = function () {
    var src = this._config.sources[this._sourceIndex];
    if (src && src.entity && src.entity.indexOf("weather.") === 0) return src.entity;
    for (var i = 0; i < this._config.sources.length; i++) {
      var s = this._config.sources[i];
      if (s.entity && s.entity.indexOf("weather.") === 0) return s.entity;
    }
    return null;
  };

  Object.defineProperty(EchoWeatherCard.prototype, "hass", {
    set: function (hass) {
      this._hass = hass;
      if (!this._config) return;
      if (!this._built) this._build();
      this._watchConnection();
      this._checkForecastHealth();
      this._ensureSubscriptions();
      this._update();
      this._updateBadges();
      this._updateOverlay();
      if (this._settingsEl) this._settingsEl.hass = hass;
    },
    get: function () {
      return this._hass;
    },
  });

  EchoWeatherCard.prototype.connectedCallback = function () {
    if (this._hass && this._config) {
      this._watchConnection();
      this._ensureSubscriptions();
      // A cached view misses theme changes while detached. Reconcile the
      // landscape before first paint, even when weather states are unchanged.
      if (this._built) this._renderFx();
    }
    var self = this;
    this._minute=EchoShow.tick(function(){
      if(self._built && self._hass){self._renderClock(); self._renderFx();}
    },30000);
    // Settings panel changes (source, animations, hourly wind).
    if (!this._onPrefs) this._onPrefs = function (ev) {
      if (!self._config || !self._built) return;
      if (ev.detail && ev.detail.key === "weather_source") { self._sourceIndex = self._loadSource(); self._ensureSubscriptions(); }
      const key = ev.detail?.key;
      if (key && !key.startsWith("weather_") && key !== "theme_active") return;
      self._sig = ""; self._chartSig = "";
      self._update();
    };
    window.addEventListener("echo-show-prefs", this._onPrefs);
    if (window.ResizeObserver && this._built && !this._ro) {
      this._ro = new ResizeObserver(function () { self._renderChart(); });
      this._ro.observe(this._fcEl);
    }
  };

  EchoWeatherCard.prototype.disconnectedCallback = function () {
    EchoShow.untick(this._minute);
    if (this._onPrefs) window.removeEventListener("echo-show-prefs", this._onPrefs);
    this._unsubscribe();
    this._unwatchConnection();
    if (this._subRetry) { clearTimeout(this._subRetry); this._subRetry = null; }
    if (window.EchoShow && window.EchoShow.timerBadgesDetach) window.EchoShow.timerBadgesDetach(this);
    if (this._settingsEl) this._settingsEl.close();
    if (this._ro) { this._ro.disconnect(); this._ro = null; }
  };

  // ---------- build static DOM ----------

  EchoWeatherCard.prototype._build = function () {
    var root = this.attachShadow({ mode: "open" });
    var btnHtml = "";
    var buttons = this._config.buttons || [];
    for (var i = 0; i < buttons.length; i++) {
      btnHtml += '<div class="btn' + (buttons[i].active ? " active" : "") + '" role="button" data-i="' + i + '"><ha-icon icon="' + esc(buttons[i].icon || "mdi:help") + '"></ha-icon>' +
        (buttons[i].timers ? '<span class="bdg" data-i="' + i + '"></span>' : "") + "</div>";
    }
    root.innerHTML =
      "<style>" + STYLE + EchoFocus.css.base + EchoFocus.css.weather + "</style>" +
      '<div class="root weather">' +
      '<div class="bg"></div><div class="fx"></div>' +
      '<div class="content">' +
      '<div class="top">' +
      '<div class="col now"></div>' +
      '<div class="hero"><button type="button" class="temp"></button><div class="summary"></div></div>' +
      '<div class="facts"></div></div>' +
      '<div class="fc" role="button" tabindex="0"><div class="scroller"></div></div>' +
      (buttons.length ? '<div class="btns">' + btnHtml + "</div>" : "") +
      "</div>" +
      '<echo-timer-overlay hidden auto-pos="top-right"></echo-timer-overlay>' +
      '<div class="pop hidden"></div>' +
      "</div>";

    this._rootEl = root.querySelector(".root");
    EchoFocus.navigation(root, buttons);
    this._ovEl = root.querySelector("echo-timer-overlay");
    this._bgEl = root.querySelector(".bg");
    this._fxEl = root.querySelector(".fx");
    this._nowEl = root.querySelector(".now");
    this._tempEl = root.querySelector(".temp");
    this._fcEl = root.querySelector(".fc");
    this._scrollEl = root.querySelector(".scroller");
    this._popEl = root.querySelector(".pop");

    var self = this;
    // Optional tap feedback (uses the sound engine from echo-timer-card.js).
    root.addEventListener("click", function (ev) {
      if (self._config.tap_sound && window.EchoAlarmSound && window.EchoAlarmSound.tick &&
          ev.target.closest && ev.target.closest('[role="button"]')) window.EchoAlarmSound.tick();
    }, true);
    this._tempEl.addEventListener("click", function () { self._openPicker(); });
    this._fcEl.addEventListener("keydown", function (ev) {
      if (ev.key !== "Enter" && ev.key !== " ") return;
      ev.preventDefault();
      if (!ev.repeat) self._fcEl.click();
    });
    this._fcEl.addEventListener("click", function () {
      self._mode = self._mode === "daily" ? "hourly" : "daily";
      self._chartSig = "";
      self._scrollEl.scrollLeft = 0;
      self._renderChart();
    });
    this._popEl.addEventListener("click", function (ev) {
      var row = ev.target.closest ? ev.target.closest(".row") : null;
      if (row) {
        var i = parseInt(row.getAttribute("data-i"), 10);
        self._selectSource(i);
      }
      self._popEl.classList.add("hidden");
    });
    var btnEls = root.querySelectorAll(".btn");
    for (var b = 0; b < btnEls.length; b++) {
      btnEls[b].addEventListener("click", function (ev) {
        var i = parseInt(ev.currentTarget.getAttribute("data-i"), 10);
        self._buttonTap(buttons[i]);
      });
    }
    if (window.ResizeObserver) {
      this._ro = new ResizeObserver(function () { self._renderChart(); });
      this._ro.observe(this._fcEl);
    }
    this._built = true;
  };

  EchoWeatherCard.prototype._buttonTap = function (btn) {
    if (!btn) return;
    if (btn.action === "settings" || btn.action === "timer-settings") {
      // Shared settings panel (echo-show-common); the old timer-only popup otherwise.
      if (window.EchoShow && window.EchoShow.openSettings) window.EchoShow.openSettings(this, {});
      else if (window.EchoAlarmSettingsOpen) window.EchoAlarmSettingsOpen(this, this._rootEl, btn.settings);
    } else if (btn.navigation_path) {
      window.history.pushState(null, "", btn.navigation_path);
      var ev = new Event("location-changed", { bubbles: true, composed: true });
      window.dispatchEvent(ev);
    } else if (btn.url) {
      window.open(btn.url, "_self");
    }
  };

  // ---------- timer countdown badges on nav buttons ----------
  // A button with `timers: true` shows this display's soonest timer (echo-show-common's EchoShow.timers).

  EchoWeatherCard.prototype._updateBadges = function () {
    var ES = window.EchoShow;
    if (ES && ES.timerBadges) ES.timerBadges(this);
  };

  // The big countdown over this page (echo-show-common's <echo-timer-overlay>).
  EchoWeatherCard.prototype._updateOverlay = function () {
    var el = this._ovEl;
    if (!el || !el.update) return;
    var b = this._config.buttons || [];
    for (var i = 0; i < b.length; i++) if (b[i].timers) { el.path = b[i].navigation_path || null; break; }
    el.update(this._hass);
  };

  // ---------- forecast subscriptions ----------

  EchoWeatherCard.prototype._supports = function (entityId) {
    var st = this._hass.states[entityId];
    var f = st ? (st.attributes.supported_features || 0) : 0;
    return { daily: (f & 1) !== 0, hourly: (f & 2) !== 0, twice: (f & 4) !== 0 };
  };

  // The forecast arrives over a websocket subscription. Three things can silently kill it, and each
  // used to leave the chart blank until the page was reloaded:
  //  - HA restarts: the frontend reconnects before the weather integration has loaded, the library's
  //    automatic resubscribe fails ("entity not found") and nothing retries it;
  //  - the first subscribe is rejected (same cause), and the rejected promise blocked any retry;
  //  - the weather integration reloads: the entity is recreated and the old subscription never fires again.
  // So: we resubscribe ourselves on reconnect, retry failures with backoff, resubscribe when the entity
  // comes back from unavailable, and resubscribe if no forecast has arrived for too long.

  EchoWeatherCard.prototype._watchConnection = function () {
    var conn = this._hass && this._hass.connection;
    if (!conn || conn === this._conn || !conn.addEventListener) return;
    var hadConn = !!this._conn;
    this._unwatchConnection();
    var self = this;
    this._conn = conn;
    if (hadConn) { this._subGen++; this._subs = []; this._subEntity = null; } // new connection object: old subs are gone
    this._onConnDown = function () {
      // Old subscription ids die with the socket (and get reused on the new one): forget them, don't unsubscribe.
      self._subGen++;
      self._subs = [];
      self._subEntity = null;
    };
    this._onConnReady = function () {
      if (!self.isConnected) return;
      self._subDelay = 0;
      self._ensureSubscriptions();
    };
    conn.addEventListener("disconnected", this._onConnDown);
    conn.addEventListener("ready", this._onConnReady);
  };

  EchoWeatherCard.prototype._unwatchConnection = function () {
    if (this._conn && this._conn.removeEventListener) {
      this._conn.removeEventListener("disconnected", this._onConnDown);
      this._conn.removeEventListener("ready", this._onConnReady);
    }
    this._conn = null;
  };

  EchoWeatherCard.prototype._resubscribe = function () {
    this._unsubscribe();
    this._ensureSubscriptions();
  };

  EchoWeatherCard.prototype._checkForecastHealth = function () {
    var ent = this._forecastEntity();
    var st = ent ? this._state(ent) : null;
    var down = !st || st.state === "unavailable" || st.state === "unknown";
    var wasDown = this._fcWasDown;
    this._fcWasDown = down;
    if (down || !this._subs.length) return;
    // Back from unavailable (integration reloaded): the old entity's subscription is dead.
    if (wasDown) { this._resubscribe(); return; }
    // Nothing for 90 minutes although providers push every 10-60: assume it's dead.
    if (this._fcLastMsg && Date.now() - this._fcLastMsg > 90 * 60 * 1000) this._resubscribe();
  };

  EchoWeatherCard.prototype._ensureSubscriptions = function () {
    var ent = this._forecastEntity();
    if (!ent || !this._hass || !this._hass.connection) return;
    if (this._subEntity === ent && this._subs.length) return;
    if (this._subRetry) return; // a retry is already scheduled
    this._unsubscribe();
    var sup = this._supports(ent);
    var types = [];
    if (sup.daily) types.push("daily");
    else if (sup.twice) types.push("twice_daily");
    if (sup.hourly) types.push("hourly");
    if (!types.length) return; // entity not loaded yet; try again on the next update
    this._subEntity = ent;
    var self = this;
    var gen = this._subGen;
    this._fcLastMsg = Date.now();
    types.forEach(function (type) {
      var p = self._hass.connection.subscribeMessage(function (msg) {
        if (gen !== self._subGen) return;
        self._fcLastMsg = Date.now();
        self._subDelay = 0;
        var list = msg.forecast || [];
        var key = ent + "|" + type;
        // A provider hiccup sends an empty forecast; keep showing the last good one.
        if (!list.length && self._forecasts[key] && self._forecasts[key].length) return;
        self._forecasts[key] = list;
        if ((type === "hourly") === (self._mode === "hourly")) self._renderChart();
      }, { type: "weather/subscribe_forecast", forecast_type: type, entity_id: ent }, { resubscribe: false });
      p.catch(function () {
        if (gen !== self._subGen) return;
        self._unsubscribe();
        self._scheduleRetry();
      });
      self._subs.push(p);
    });
  };

  EchoWeatherCard.prototype._scheduleRetry = function () {
    if (this._subRetry) return;
    var self = this;
    this._subDelay = Math.min(Math.max(this._subDelay * 2, 5000), 60000);
    this._subRetry = setTimeout(function () {
      self._subRetry = null;
      if (self.isConnected) self._ensureSubscriptions();
    }, this._subDelay);
  };

  EchoWeatherCard.prototype._unsubscribe = function () {
    this._subGen++;
    this._subs.forEach(function (p) {
      Promise.resolve(p).then(function (unsub) { if (typeof unsub === "function") return unsub(); }).catch(function () {});
    });
    this._subs = [];
    this._subEntity = null;
  };

  // ---------- current values ----------

  EchoWeatherCard.prototype._state = function (id) {
    return id && this._hass.states[id] ? this._hass.states[id] : null;
  };

  EchoWeatherCard.prototype._isNight = function () {
    var s = this._state("sun.sun");
    return s ? s.state === "below_horizon" : false;
  };

  EchoWeatherCard.prototype._current = function () {
    var cfg = this._config;
    var src = cfg.sources[this._sourceIndex] || cfg.sources[0];
    var fcEnt = this._forecastEntity();
    var w = this._state(src.entity && src.entity.indexOf("weather.") === 0 ? src.entity : fcEnt);
    var base = this._state(fcEnt);
    var a = w ? w.attributes : {};
    var ba = base ? base.attributes : {};
    var tUnit = a.temperature_unit || ba.temperature_unit || "°F";
    var cur = {
      name: src.name || (w ? entName(this._hass, w.entity_id) : ""),
      condition: w ? w.state : "exceptional",
      temp: num(a.temperature),
      humidity: num(a.humidity),
      wind: num(a.wind_speed),
      bearing: num(a.wind_bearing),
      windUnit: a.wind_speed_unit || ba.wind_speed_unit || "mph",
      feels: num(a.apparent_temperature),
      tUnit: tUnit,
    };
    // Sensor-based source: override what it provides.
    if (!(src.entity && src.entity.indexOf("weather.") === 0)) {
      var ts = this._state(src.temperature);
      var hs = this._state(src.humidity);
      if (ts) { cur.temp = num(ts.state); cur.tUnit = ts.attributes.unit_of_measurement || tUnit; }
      if (hs) cur.humidity = num(hs.state);
      cur.feels = null;
    }
    if (cur.feels === null) {
      var tF = toF(cur.temp, cur.tUnit);
      var wMph = cur.wind === null ? null : (cur.windUnit.indexOf("km") !== -1 ? cur.wind / 1.609 : cur.wind);
      var fF = computeFeels(tF, cur.humidity, wMph);
      cur.feels = fF === null ? null : (cur.tUnit.indexOf("C") !== -1 ? (fF - 32) * 5 / 9 : fF);
    }
    return cur;
  };

  // Reuse the handful of timezone-aware formatters across all forecast columns.
  EchoWeatherCard.prototype._format = function (date, options) {
    const key = JSON.stringify(options);
    let fmt = this._formatters.get(key);
    if (!fmt) {
      fmt = new Intl.DateTimeFormat("en-US", options);
      if (this._formatters.size >= 12) this._formatters.clear();
      this._formatters.set(key, fmt);
    }
    return fmt.format(date);
  };

  EchoWeatherCard.prototype._renderClock = function () {
    const now = new Date();
    const dateOpts = { weekday: "short", month: "short", day: "numeric", timeZone: this._hass.config?.time_zone };
    let date;
    try { date = this._format(now, dateOpts); }
    catch (_) { date = now.toLocaleDateString(); }
    const clock = esc(this._fmtTime(now)).replace(/\s*(AM|PM)$/, "<em>$1</em>");
    const html = "<span>" + esc(date) + "</span><time>" + clock + "</time>";
    if (html !== this._clockHtml) {
      this._clockHtml = html;
      this._nowEl.innerHTML = html;
    }
  };

  EchoWeatherCard.prototype._fmtTime = function (iso) {
    if (!iso) return "--";
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "--";
    var opts = { hour: "numeric", minute: "2-digit" };
    var tz = this._hass.config && this._hass.config.time_zone;
    if (tz) opts.timeZone = tz;
    try { return this._format(d, opts); } catch (e) { return d.toLocaleTimeString(); }
  };

  // ---------- update (cheap; runs on every hass change but bails if nothing relevant moved) ----------

  EchoWeatherCard.prototype._update = function () {
    var cfg = this._config;
    var ids = ["sun.sun", cfg.sunrise, cfg.sunset, cfg.aqi, cfg.moon, this._forecastEntity()];
    cfg.sources.forEach(function (s) { ids.push(s.entity, s.temperature, s.humidity); });
    var sig = String(this._sourceIndex);
    for (var i = 0; i < ids.length; i++) {
      var st = this._state(ids[i]);
      if (st) sig += "|" + st.last_updated;
    }
    if (sig === this._sig) return;
    this._sig = sig;
    this._renderTop();
    this._renderFx();
    if (!this._chartSig) this._renderChart();
  };

  EchoWeatherCard.prototype._renderTop = function () {
    var cfg = this._config;
    var cur = this._current();
    var label = CONDITION_LABELS[cur.condition] || cur.condition;
    var srcCount = cfg.sources.length;

    var F = EchoFocus,
      root = this.shadowRoot;
    this._renderClock();
    this._tempEl.disabled = srcCount < 2;
    this._tempEl.setAttribute("aria-label", (srcCount > 1 ? "Change weather source, currently " : "") +
      (cur.name || "Weather") + (cur.temp === null ? "" : ", " + Math.round(cur.temp) + " degrees"));
    this._tempEl.textContent = cur.temp === null ? "–" : Math.round(cur.temp) + "°";
    this._tempEl.classList.toggle("wide", this._tempEl.textContent.length > 3);
    root.querySelector(".summary").innerHTML =
      "<strong>" +
      esc(label) +
      "</strong>" +
      (cur.feels == null ? "" : "<small>Feels like " + Math.round(cur.feels) + "°</small>");
    var facts = [];
    function add(name, icon, value, full) {
      if (!value) return;
      facts.push('<div class="item" aria-label="' + esc(name + " " + (full || value)) + '">' + icon + esc(value) + "</div>");
    }
    var sun = this._state("sun.sun"),
      attrs = sun ? sun.attributes : {};
    var rise = this._state(cfg.sunrise),
      set = this._state(cfg.sunset);
    if (rise || attrs.next_rising)
      add("Sunrise", F.solar(true), this._fmtTime(rise ? rise.state : attrs.next_rising));
    if (set || attrs.next_setting)
      add("Sunset", F.solar(false), this._fmtTime(set ? set.state : attrs.next_setting));
    var moon = this._state(cfg.moon),
      mi = F.moonIndex(moon);
    if (mi >= 0 && EchoShow.prefs.get("weather_moon") !== false) {
      var illum = num(moon.attributes.illumination_fraction);
      var pct = illum == null ? null : illum > 1 ? illum : illum * 100;
      var phase = moon.state.replace(/_/g, " ");
      add(
        "Moon",
        F.moonIcon(mi, 44),
        pct === null
          ? ["New", "Waxing", "First ¼", "Waxing", "Full", "Waning", "Last ¼", "Waning"][mi]
          : Math.round(pct) + "%",
        phase + (pct === null ? "" : " · " + Math.round(pct) + "%")
      );
    }
    function glyph(d, color) {
      return (
        '<svg viewBox="0 0 24 24" fill="none" stroke="' +
        color +
        '" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="' +
        d +
        '"/></svg>'
      );
    }
    if (cur.humidity !== null)
      add(
        "Humidity",
        glyph("M12 2C10 6 5 11 5 15a7 7 0 0 0 14 0c0-4-5-9-7-13ZM9 15q0 3 3 3", "#79ccff"),
        Math.round(cur.humidity) + "%"
      );
    var dir = cur.bearing === null ? "" : COMPASS[Math.round((((cur.bearing % 360) + 360) % 360) / 45) % 8] + " ";
    if (cur.wind !== null)
      add(
        "Wind",
        glyph("M3 8h10a3 3 0 1 0-3-3M1 12h18a2.5 2.5 0 1 0-2-4M5 16h9a3 3 0 1 1-3 3", "#9cdcff"),
        dir + Math.round(cur.wind) + " " + cur.windUnit
      );
    var a = this._state(cfg.aqi),
      aqi = a ? num(a.state) : null;
    if (cfg.aqi) {
      var quality =
        aqi == null
          ? ""
          : aqi <= 50
            ? "Good"
            : aqi <= 100
              ? "Moderate"
              : aqi <= 150
                ? "Sensitive"
                : aqi <= 200
                  ? "Unhealthy"
                  : aqi <= 300
                    ? "Very unhealthy"
                    : "Hazardous";
      add(
        "Air quality",
        glyph("M2 7q4-4 10-1t10-1M2 13q4-4 10-1t10-1M2 19q4-4 10-1t10-1", aqiColor(aqi)),
        "AQI " + (aqi == null ? "–" : Math.round(aqi)) + (quality === "Good" ? " · Good" : ""),
        aqi == null ? "Unavailable" : Math.round(aqi) + " · " + quality
      );
    }
    root.querySelector(".facts").innerHTML = facts.join("");
  };

  function precipitationWindMph(speed, unit) {
    const mphPerUnit = {
      mph: 1, "mi/h": 1, "km/h": 1 / 1.609344, kph: 1 / 1.609344,
      "m/s": 2.236936, "ft/s": 0.681818, kn: 1.150779, kt: 1.150779,
      kts: 1.150779, knots: 1.150779,
    };
    const factor = mphPerUnit[String(unit).trim().toLowerCase()];
    if (!Number.isFinite(speed) || speed < 0 || !Number.isFinite(factor)) return null;
    return speed * factor;
  }

  EchoWeatherCard.prototype._renderFx = function () {
    if (EchoShow.prefs.get("weather_sky") === false) {
      this._fxEl.innerHTML = "";
      return;
    }
    if (!this._fxEl.firstChild) this._fxEl.innerHTML = EchoFocus.skyTag;
    var animated = EchoShow.prefs.get("weather_animations");
    const cur = this._current();
    EchoFocus.landscape(
      this._fxEl.firstChild,
      this._hass,
      cur.condition,
      this._state(this._config.moon),
      animated == null ? this._config.animations !== false : animated
    );
    // A wind update must not restart the loop or invalidate the landscape.
    const slant = this._fxEl.querySelector(".precipSlant");
    if (!slant) return;
    const mph = precipitationWindMph(cur.wind, cur.windUnit);
    const angle = mph === null ? 19.44 : Math.min(48, Math.round(mph * 2));
    slant.style.setProperty("--precip-angle", angle + "deg");
    if (slant.classList.contains("snowDrift")) {
      // Compensate for tilt so vertical speed also increases, doubling at 35 mph.
      const rate = (1 + Math.min(mph ?? 0, 35) / 35) / Math.cos(angle * Math.PI / 180);
      const motion = slant.firstElementChild.getAnimations?.()[0];
      if (motion && motion.playbackRate !== rate) motion.playbackRate = rate;
    }
  };

  // ---------- forecast processing ----------

  EchoWeatherCard.prototype._dayKey = function (d) {
    var tz = this._hass.config && this._hass.config.time_zone;
    var opts = { year: "numeric", month: "2-digit", day: "2-digit" };
    if (tz) opts.timeZone = tz;
    try { return this._format(d, opts); } catch (e) { return d.toDateString(); }
  };

  EchoWeatherCard.prototype._fmt = function (d, opts) {
    var tz = this._hass.config && this._hass.config.time_zone;
    if (tz) opts.timeZone = tz;
    try { return this._format(d, opts); } catch (e) { return ""; }
  };

  EchoWeatherCard.prototype._dailyData = function () {
    var ent = this._forecastEntity();
    var list = this._forecasts[ent + "|daily"];
    var days = this._config.daily_days || 7;
    var out = [];
    var self = this;
    if (list && list.length) {
      list.slice(0, days).forEach(function (f) {
        var d = new Date(f.datetime);
        out.push({
          date: d,
          top: self._fmt(d, { weekday: "short" }),
          sub: self._fmt(d, { day: "numeric" }),
          condition: f.condition,
          night: false,
          hi: num(f.temperature),
          lo: num(f.templow),
          precip: num(f.precipitation),
          prob: num(f.precipitation_probability),
        });
      });
      return out;
    }
    var twice = this._forecasts[ent + "|twice_daily"];
    if (!twice || !twice.length) return out;
    var byDay = {}, order = [];
    twice.forEach(function (f) {
      var d = new Date(f.datetime);
      var k = self._dayKey(d);
      if (!byDay[k]) { byDay[k] = { date: d, day: null, night: null }; order.push(k); }
      if (f.is_daytime === false) byDay[k].night = f; else byDay[k].day = f;
    });
    order.slice(0, days).forEach(function (k) {
      var e = byDay[k], day = e.day, nt = e.night;
      var p1 = day ? num(day.precipitation) : null, p2 = nt ? num(nt.precipitation) : null;
      var q1 = day ? num(day.precipitation_probability) : null, q2 = nt ? num(nt.precipitation_probability) : null;
      out.push({
        date: e.date,
        top: self._fmt(e.date, { weekday: "short" }),
        sub: self._fmt(e.date, { day: "numeric" }),
        condition: day ? day.condition : nt.condition,
        night: !day,
        hi: day ? num(day.temperature) : null,
        lo: nt ? num(nt.temperature) : null,
        precip: p1 === null && p2 === null ? null : (p1 || 0) + (p2 || 0),
        prob: q1 === null && q2 === null ? null : Math.max(q1 || 0, q2 || 0),
      });
    });
    return out;
  };

  EchoWeatherCard.prototype._nightAt = function (d) {
    // Compare the time of day against today's sunrise/sunset.
    var rise = this._state(this._config.sunrise), set = this._state(this._config.sunset);
    if (!rise || !set) return false;
    var r = new Date(rise.state), s = new Date(set.state);
    function mins(x) { return x.getUTCHours() * 60 + x.getUTCMinutes(); }
    var m = mins(d), mr = mins(r), ms = mins(s);
    // Work in UTC minutes of day; handle wrap-around.
    if (mr < ms) return m < mr || m >= ms;
    return m >= ms && m < mr;
  };

  EchoWeatherCard.prototype._hourlyData = function () {
    var ent = this._forecastEntity();
    var list = this._forecasts[ent + "|hourly"];
    if (!list || !list.length) return [];
    var g = this._config.hourly_group || 2;
    var hours = this._config.hourly_hours || 48;
    var now = Date.now() - 3600 * 1000;
    list = list.filter(function (f) { return new Date(f.datetime).getTime() >= now; }).slice(0, hours);
    var out = [], self = this, lastDay = "";
    for (var i = 0; i < list.length; i += g) {
      var grp = list.slice(i, i + g);
      var d = new Date(grp[0].datetime);
      var t = 0, tn = 0, p = null, q = null, ws = 0, wn = 0, ux = 0, uy = 0;
      grp.forEach(function (f) {
        var v = num(f.temperature);
        if (v !== null) { t += v; tn++; }
        var w = num(f.wind_speed), wb = num(f.wind_bearing);
        if (w !== null) { ws += w; wn++; }
        if (wb !== null) { var wr = wb * Math.PI / 180, wwt = w === null ? 1 : Math.max(w, 0.1); ux += Math.sin(wr) * wwt; uy += Math.cos(wr) * wwt; }
        var pv = num(f.precipitation);
        if (pv !== null) p = (p || 0) + pv;
        var qv = num(f.precipitation_probability);
        if (qv !== null) q = Math.max(q || 0, qv);
      });
      var dk = self._fmt(d, { weekday: "short" });
      var cond = grp[0].condition;
      var nightSlot = self._nightAt(d);
      if (nightSlot && cond === "sunny") cond = "clear-night";
      out.push({
        date: d,
        top: self._fmt(d, { hour: "numeric" }),
        sub: dk !== lastDay ? dk : "",
        condition: cond,
        night: nightSlot,
        hi: tn ? t / tn : null,
        lo: null,
        precip: p,
        prob: q,
        wind: wn ? ws / wn : null,
        bearing: ux || uy ? (Math.atan2(ux, uy) * 180 / Math.PI + 360) % 360 : null,
      });
      lastDay = dk;
    }
    return out;
  };

  // ---------- chart ----------

  function smoothPath(pts) {
    // Catmull-Rom -> cubic Bezier through the given [x,y] points.
    if (pts.length < 2) return "";
    var d = "M" + pts[0][0].toFixed(1) + " " + pts[0][1].toFixed(1);
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      var c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
      var c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += " C" + c1x.toFixed(1) + " " + c1y.toFixed(1) + " " + c2x.toFixed(1) + " " + c2y.toFixed(1) + " " + p2[0].toFixed(1) + " " + p2[1].toFixed(1);
    }
    return d;
  }

  function segments(vals, xs, yOf) {
    var segs = [], cur = [];
    for (var i = 0; i < vals.length; i++) {
      if (vals[i] === null) { if (cur.length) segs.push(cur); cur = []; }
      else cur.push([xs[i], yOf(vals[i])]);
    }
    if (cur.length) segs.push(cur);
    return segs;
  }

  EchoWeatherCard.prototype._renderChart = function () {
    if (!this._built || !this._hass) return;
    var W = this._scrollEl.clientWidth, H = this._scrollEl.clientHeight;
    if (!W || !H) return;
    var mode=this._mode;
    this._fcEl.setAttribute("aria-label", mode === "daily"
      ? "Daily forecast. Show hourly forecast" : "Hourly forecast. Show daily forecast");
    var data = this._mode === "hourly" ? this._hourlyData() : this._dailyData();
    if(mode==="daily" && data.length && data[0].top===this._fmt(new Date(),{weekday:"short"}))data[0].top="Today";

    var ent = this._forecastEntity();
    var shadowOn = this._rootEl.classList.contains("shadow");
    var st = this._state(ent);
    var tUnit = st ? st.attributes.temperature_unit || "°F" : "°F";
    var pUnit = st ? st.attributes.precipitation_unit || "in" : "in";
    var pWind = window.EchoShow ? window.EchoShow.prefs.get("weather_wind") : true;
    var sig = [mode, W, H, innerHeight, ent, tUnit, pUnit, pWind, shadowOn, data.length,
      JSON.stringify(data.map(function (d) { return [d.hi, d.lo, d.precip, d.prob, d.condition, d.top, d.sub, d.night, d.wind, d.bearing]; }))].join("|");
    if (sig === this._chartSig) return;
    this._chartSig = sig;

    if (!data.length) { this._scrollEl.innerHTML = '<div class="empty">Forecast unavailable</div>'; return; }

    // One detached chart per inactive mode. Always compare the actual plotted
    // values first, including local day boundaries, night icons and units.
    const cached = this._charts[mode];
    if (cached && cached.sig === sig) {
      this._scrollEl.replaceChildren(cached.svg);
      return;
    }

    var vh = window.innerHeight / 100;
    var colW = W / 7;
    var n = data.length;
    var totalW = Math.max(W, colW * n);
    var fs = 3.4 * vh;            // chart label font
    var topFs = (this._mode === "hourly" ? 3.8 : 4.5) * vh;
    var subFs = 3 * vh;
    var iconS = (H<48*vh?6.4:8) * vh;

    var yTop = topFs * 0.95;
    var ySub = yTop + subFs * 1.2;
    var yIcon = ySub + 0.8 * vh;
    var chartTop = yIcon + iconS + 0.6 * vh;

    var yPrecipText = H - 2.2 * vh;
    var barBottom = yPrecipText - fs * 1.05;
    var barBand = (H<48*vh?2.5:4.5) * vh;
    var barTop = barBottom - barBand;
    // Hourly view: a wind row (direction arrow + speed) between the lines and the rain bars.
    var showWind = this._mode === "hourly" && pWind !== false && data.some(function (d) { return d.wind !== null && d.wind !== undefined; });
    var wFs = 3.4 * vh, yWind = barTop - 1.4 * vh;
    var lineTop = chartTop + fs * 1.3;
    var lineBottom = (showWind ? yWind - wFs * 1.25 : barTop) - fs * 1.35;
    if (lineBottom - lineTop < 4 * vh) lineBottom = lineTop + 4 * vh;

    var his = data.map(function (d) { return d.hi; });
    var los = data.map(function (d) { return d.lo; });
    var all = his.concat(los).filter(function (v) { return v !== null; });
    var minT = Math.min.apply(null, all), maxT = Math.max.apply(null, all);
    if (!all.length) { minT = 0; maxT = 1; }
    if (maxT - minT < 8) { var mid = (maxT + minT) / 2; minT = mid - 4; maxT = mid + 4; }
    function yOf(t) { return lineBottom - (t - minT) / (maxT - minT) * (lineBottom - lineTop); }

    var xs = data.map(function (d, i) { return colW * i + colW / 2; });

    var t = "";
    var s = '<svg width="' + totalW + '" height="' + H + '" viewBox="0 0 ' + totalW + " " + H + '" xmlns="http://www.w3.org/2000/svg">';

    // Share colors between line stops and their corresponding point markers.
    const upperStops = mode === "hourly" ? HOURLY_STOPS : HIGH_STOPS;
    const highColors = his.map(value => tempColor(toF(value, tUnit), upperStops));
    const lowColors = los.map(value => tempColor(toF(value, tUnit), LOW_STOPS));
    s += '<defs><linearGradient id="ewcHi" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="' + totalW + '" y2="0">';
    for (var i = 0; i < n; i++) {
      if (his[i] !== null) s += '<stop offset="' + (xs[i] / totalW).toFixed(4) + '" stop-color="' + highColors[i] + '"/>';
    }
    s += '</linearGradient><linearGradient id="ewcLo" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="' + totalW + '" y2="0">';
    for (i = 0; i < n; i++) {
      if (los[i] !== null) s += '<stop offset="' + (xs[i] / totalW).toFixed(4) + '" stop-color="' + lowColors[i] + '"/>';
    }
    s += '</linearGradient><filter id="ewcTs" x="-20%" y="-40%" width="140%" height="180%"><feDropShadow dx="0" dy="1.5" stdDeviation="2.5" flood-color="#000" flood-opacity="0.85"/></filter></defs>';

    // header: day/time, date, icon
    for (i = 0; i < n; i++) {
      var d = data[i];
      t += '<text x="' + xs[i] + '" y="' + yTop + '" text-anchor="middle" font-size="' + topFs + '" fill="#fff">' + esc(d.top) + "</text>";
      if (d.sub) t += '<text x="' + xs[i] + '" y="' + ySub + '" text-anchor="middle" font-size="' + subFs + '" fill="rgba(255,255,255,0.85)">' + esc(d.sub) + "</text>";
      s += '<svg x="' + (xs[i] - iconS / 2) + '" y="' + yIcon + '" width="' + iconS + '" height="' + (iconS * 1.1) + '" viewBox="0 0 100 110">' + weatherIcon(d.condition, d.night) + "</svg>";
    }

    // precipitation bars + labels (own band at the bottom, never overlapping the temperature labels)
    var useAmount = data.some(function (d) { return d.precip !== null; });
    var maxP = 0;
    data.forEach(function (d) { if (d.precip !== null && d.precip > maxP) maxP = d.precip; });
    var scaleP = Math.max(maxP, pUnit === "mm" ? 6 : 0.25);
    for (i = 0; i < n; i++) {
      var dd = data[i], label = "", frac = 0;
      if (useAmount) {
        var minShow = pUnit === "mm" ? 0.5 : 0.01;
        if (dd.precip !== null && dd.precip >= minShow) {
          label = pUnit === "in" ? dd.precip.toFixed(2) + "″" : dd.precip.toFixed(1) + " mm";
          frac = dd.precip / scaleP;
        }
      } else if (dd.prob !== null && dd.prob >= 10) {
        label = Math.round(dd.prob) + "%";
        frac = dd.prob / 100;
      }
      if (label) {
        var bh = Math.max(0.5 * vh, Math.min(1, frac) * barBand);
        var bw = colW * 0.34;
        s += '<rect x="' + (xs[i] - bw / 2) + '" y="' + (barBottom - bh) + '" width="' + bw + '" height="' + bh + '" rx="' + Math.min(bw / 4, 0.8 * vh) + '" fill="rgba(90,150,255,0.85)"/>';
        t += '<text x="' + xs[i] + '" y="' + yPrecipText + '" text-anchor="middle" font-size="' + fs + '" fill="#9fd3ff">' + esc(label) + "</text>";
      }
    }

    // temperature lines
    var hiSegs = segments(his, xs, yOf);
    hiSegs.forEach(function (seg) {
      s += '<path d="' + smoothPath(seg) + '" fill="none" stroke="url(#ewcHi)" stroke-width="' + (0.55 * vh) + '" stroke-linecap="round"/>';
    });
    var loSegs = segments(los, xs, yOf);
    loSegs.forEach(function (seg) {
      s += '<path d="' + smoothPath(seg) + '" fill="none" stroke="url(#ewcLo)" stroke-width="' + (0.45 * vh) + '" stroke-linecap="round"/>';
    });

    // points + labels
    for (i = 0; i < n; i++) {
      if (his[i] !== null) {
        var y = yOf(his[i]);
        s += '<circle cx="' + xs[i] + '" cy="' + y + '" r="' + (0.65 * vh) + '" fill="' + highColors[i] + '"/>';
        t += '<text x="' + xs[i] + '" y="' + (y - 1.3 * vh) + '" text-anchor="middle" font-size="' + fs + '" fill="#fff">' + Math.round(his[i]) + "°</text>";
      }
      if (los[i] !== null) {
        var yl = yOf(los[i]);
        s += '<circle cx="' + xs[i] + '" cy="' + yl + '" r="' + (0.55 * vh) + '" fill="' + lowColors[i] + '"/>';
        t += '<text x="' + xs[i] + '" y="' + (yl + fs * 1.05) + '" text-anchor="middle" font-size="' + fs + '" fill="rgba(255,255,255,0.85)">' + Math.round(los[i]) + "°</text>";
      }
    }

    if (showWind) {
      // Just the number: the unit is the same in every column (mph, km/h... as the source reports).
      var aS = 2.9 * vh;
      for (i = 0; i < n; i++) {
        var wd = data[i];
        if (wd.wind === null || wd.wind === undefined) continue;
        var spd = String(Math.round(wd.wind));
        var tw = (spd.length * 0.56 + 0.4) * wFs;
        var ax = xs[i] - tw / 2 - aS * 0.45, ay = yWind - wFs * 0.35;
        if (wd.bearing !== null && wd.bearing !== undefined) {
          // Arrow points the way the wind blows (bearing is where it comes from).
          s += '<g transform="translate(' + ax.toFixed(1) + " " + ay.toFixed(1) + ") rotate(" + ((wd.bearing + 180) % 360).toFixed(0) + ')">' +
            '<path d="M0 ' + (-aS / 2) + " L" + (aS * 0.38) + " " + (aS / 2) + " L0 " + (aS * 0.24) + " L" + (-aS * 0.38) + " " + (aS / 2) + ' Z" fill="#9be7ff"/></g>';
        }
        t += '<text x="' + (xs[i] + aS * 0.35) + '" y="' + yWind + '" text-anchor="middle" font-size="' + wFs + '" fill="#cdeffd">' + esc(spd) + "</text>";
      }
    }

    s += '<g class="txt"' + (shadowOn ? ' filter="url(#ewcTs)"' : "") + ">" + t + "</g></svg>";
    this._scrollEl.innerHTML = s;
    EchoFocus.polish(this._scrollEl.firstChild, data, mode === "hourly");
    this._charts[mode] = { sig, svg: this._scrollEl.firstChild };
  };

  // ---------- source picker ----------

  EchoWeatherCard.prototype._openPicker = function () {
    var cfg = this._config;
    if (cfg.sources.length < 2) return;
    var night = this._isNight();
    var h = '<div class="panel"><h2>Weather source</h2>';
    for (var i = 0; i < cfg.sources.length; i++) {
      var s = cfg.sources[i];
      var isW = s.entity && s.entity.indexOf("weather.") === 0;
      var st, temp = null, cond = null, note = "";
      if (isW) {
        st = this._state(s.entity);
        if (st) { temp = num(st.attributes.temperature); cond = st.state; }
        else note = "unavailable";
      } else {
        st = this._state(s.temperature);
        if (st) temp = num(st.state);
        var hs = this._state(s.humidity);
        note = "Temperature" + (hs ? " & humidity" : "") + " only";
      }
      if (isW && st && cond) note = CONDITION_LABELS[cond] || cond;
      h += '<div class="row' + (i === this._sourceIndex ? " sel" : "") + '" role="button" data-i="' + i + '">' +
        (cond ? iconSvg(cond, night, "") : '<svg viewBox="0 0 100 110"></svg>') +
        '<div class="nm">' + esc(s.name || entName(this._hass, s.entity || s.temperature)) + "<small>" + esc(note) + "</small></div>" +
        '<div class="tv">' + (temp === null ? "--" : Math.round(temp) + "°") + "</div>" +
        '<div class="ck">' + (i === this._sourceIndex ? "✓" : "") + "</div></div>";
    }
    h += "</div>";
    this._popEl.innerHTML = h;
    this._popEl.classList.remove("hidden");
  };

  EchoWeatherCard.prototype._selectSource = function (i) {
    if (isNaN(i) || i === this._sourceIndex) return;
    this._sourceIndex = i;
    this._saveSource(i);
    this._sig = "";
    this._chartSig = "";
    this._ensureSubscriptions();
    this._update();
    this._renderChart();
  };

  if (!customElements.get("echo-weather-card")) {
    customElements.define("echo-weather-card", EchoWeatherCard);
  }
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "echo-weather-card",
    name: "Echo Weather Card",
    description: "Full-screen, low-overhead weather display for wall tablets",
  });
  if (window.console && console.info) console.info("echo-weather-card " + VERSION);
})();

/* ===== echo-clock-card.js ===== */
/*
 * echo-clock-card (also registered as echo-timer-card)
 * Full-screen Clock page for an Echo Show 8 kiosk:
 *  - Alarms: the Kiosk Satellite app's own alarms. They live on the tablet and ring with no
 *    Home Assistant, network or dashboard; the card lists, adds, edits and switches them.
 *  - Stopwatch: start/stop, laps (best and worst marked), kept per display across reloads.
 *  - Timers: this display's Kiosk Satellite timers (EchoShow.timers in echo-show-common), the
 *    same ones voice sets, with countdown rings, pause/resume, adjust and cancel; new ones are
 *    entered on a touch keypad. Kiosk Satellite rings them.
 *
 * Plain JavaScript. Run node build.js to bundle the cards and Focus styles.
 */
(function () {
  "use strict";

  var VERSION = "4.4.0";

  var DEFAULT_PRESETS = [1, 3, 5, 10, 15, 20, 30, 60];
  // Adjust slider stops (minutes either side of zero).
  var ADJ = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20, 25, 30, 40, 50, 60, 70, 80, 90, 120, 150, 180, 240, 360, 480, 720, 1080, 1439];

  function timers() { return window.EchoShow && window.EchoShow.timers; }

  function esc(s) {
    return String(s === undefined || s === null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }


  function fmtClock(sec) {
    sec = Math.max(0, Math.ceil(sec));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    var ss = (s < 10 ? "0" : "") + s;
    if (h > 0) return h + ":" + (m < 10 ? "0" : "") + m + ":" + ss;
    return m + ":" + ss;
  }

  function fmtMinutes(min) {
    if (min < 60) return min + " min";
    var h = Math.floor(min / 60), m = min % 60;
    return h + " hr" + (m ? " " + m + " min" : "");
  }

  function fmtEnds(ts) {
    var d = new Date(ts);
    var h = d.getHours(), m = d.getMinutes();
    var ap = h >= 12 ? "PM" : "AM";
    h = h % 12; if (h === 0) h = 12;
    return h + ":" + (m < 10 ? "0" : "") + m + " " + ap;
  }


  // ---------- which display is this? ----------
  // One dashboard serves several Echo Shows. Each card can carry per-display overrides
  // (devices: [{match: "office", ...}]) chosen by the Kiosk Satellite device name.
  // "?echo_display=<name>" in the URL (remembered in this browser) overrides it.

  function echoDisplayName() {
    if (window.__echoDisplayP) return window.__echoDisplayP;
    var forced = null;
    try {
      var m = /[?&]echo_display=([^&]+)/.exec(window.location.search);
      if (m) window.localStorage.setItem("echo-display", decodeURIComponent(m[1]));
      forced = window.localStorage.getItem("echo-display");
    } catch (e) { /* storage unavailable */ }
    if (forced) window.__echoDisplayP = Promise.resolve(forced);
    else if (window.kioskSatellite && window.kioskSatellite.getDeviceInfo) {
      window.__echoDisplayP = window.kioskSatellite.getDeviceInfo().then(function (d) {
        return d ? String(d.name || d.model || "") : "";
      }, function () { return ""; });
    } else window.__echoDisplayP = Promise.resolve("");
    return window.__echoDisplayP;
  }

  function matchDisplay(devices, name) {
    if (!devices || !name) return null;
    var n = String(name).toLowerCase();
    for (var i = 0; i < devices.length; i++) {
      var mt = devices[i].match;
      if (mt && n.indexOf(String(mt).toLowerCase()) !== -1) return devices[i];
    }
    return null;
  }

  function navigate(path) {
    window.history.pushState(null, "", path);
    window.dispatchEvent(new Event("location-changed", { bubbles: true, composed: true }));
  }

  // ---------- alarm sound engine (Web Audio) ----------
  // The audio context is suspended whenever nothing is playing, so the tablet's own
  // audio (touch sounds, the voice assistant) isn't held up by an idle open stream.

  var Sound = (function () {
    var ctx = null, suspendT = null;
    function get() {
      if (!ctx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        try { ctx = new AC(); } catch (e) { return null; }
      }
      if (suspendT) { clearTimeout(suspendT); suspendT = null; }
      if (ctx.state === "suspended" && ctx.resume) ctx.resume();
      return ctx;
    }
    function releaseAfter(sec) {
      if (suspendT) clearTimeout(suspendT);
      suspendT = setTimeout(function () {
        suspendT = null;
        if (ctx && ctx.state === "running" && ctx.suspend) ctx.suspend();
      }, sec * 1000 + 400);
    }
    // One partial with a quick attack and exponential decay (bell / mallet style).
    function ping(c, t, f, dur, g, type) {
      var o = c.createOscillator(), a = c.createGain();
      o.type = type || "sine";
      o.frequency.setValueAtTime(f, t);
      a.gain.setValueAtTime(0.0001, t);
      a.gain.linearRampToValueAtTime(g, t + 0.012);
      a.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(a); a.connect(c.destination);
      o.start(t); o.stop(t + dur + 0.05);
    }
    // A flat beep with soft edges.
    function beep(c, t, f, len, g, type) {
      var o = c.createOscillator(), a = c.createGain();
      o.type = type || "sine";
      o.frequency.setValueAtTime(f, t);
      a.gain.setValueAtTime(0.0001, t);
      a.gain.linearRampToValueAtTime(g, t + 0.02);
      a.gain.setValueAtTime(g, t + len - 0.03);
      a.gain.linearRampToValueAtTime(0.0001, t + len);
      o.connect(a); a.connect(c.destination);
      o.start(t); o.stop(t + len + 0.05);
    }
    function bell(c, t, f, g, len) {
      var k = len || 1;
      var parts = [[1, 1, 2.4], [2, 0.45, 1.5], [2.76, 0.3, 1.1], [5.4, 0.12, 0.6]];
      for (var i = 0; i < parts.length; i++) ping(c, t, f * parts[i][0], parts[i][2] * k, g * parts[i][1]);
    }
    var TONES = {
      "Chime": { cycle: 2.8, play: function (c, t, g) {
        ping(c, t, 1318.5, 1.4, g * 0.5); ping(c, t, 2637, 0.5, g * 0.1);
        ping(c, t + 0.5, 1046.5, 1.8, g * 0.5); ping(c, t + 0.5, 2093, 0.6, g * 0.1);
      } },
      "Marimba": { cycle: 2.4, play: function (c, t, g) {
        var n = [523.25, 659.25, 783.99, 1046.5];
        for (var i = 0; i < n.length; i++) {
          ping(c, t + i * 0.17, n[i], 0.55, g * 0.55);
          ping(c, t + i * 0.17, n[i] * 4, 0.12, g * 0.12);
        }
      } },
      "Bells": { cycle: 3.4, play: function (c, t, g) {
        bell(c, t, 660, g * 0.4); bell(c, t + 0.8, 660, g * 0.4);
      } },
      "Gentle beep": { cycle: 2.2, play: function (c, t, g) {
        for (var i = 0; i < 3; i++) beep(c, t + i * 0.32, 880, 0.16, g * 0.45);
      } },
      // A wind-up kitchen timer: a short burst of quick strikes on a small bell.
      "Kitchen bell": { cycle: 2.6, play: function (c, t, g) {
        for (var i = 0; i < 10; i++) bell(c, t + i * 0.075, 1568, g * 0.16, 0.35);
      } },
      "Classic alarm": { cycle: 1.6, play: function (c, t, g) {
        for (var i = 0; i < 4; i++) beep(c, t + i * 0.22, 2000, 0.12, g * 0.3, "square");
      } },
    };
    return {
      names: ["Chime", "Marimba", "Bells", "Gentle beep", "Kitchen bell", "Classic alarm"],
      cycle: function (name) { return (TONES[name] || TONES.Chime).cycle; },
      play: function (name, gain) {
        var c = get();
        if (!c) return 0;
        var tn = TONES[name] || TONES.Chime;
        tn.play(c, c.currentTime + 0.05, gain === undefined ? 1 : gain);
        releaseAfter(tn.cycle);
        return tn.cycle;
      },
      // Short, soft tap feedback.
      tick: function () {
        var c = get();
        if (!c) return;
        ping(c, c.currentTime + 0.005, 1900, 0.05, 0.22);
        releaseAfter(0.1);
      },
      // Silence immediately (e.g. the voice assistant started listening).
      hush: function () {
        if (suspendT) { clearTimeout(suspendT); suspendT = null; }
        if (ctx && ctx.state === "running" && ctx.suspend) ctx.suspend();
      },
    };
  })();
  window.EchoAlarmSound = Sound;

  // ---------- alarm settings popup (<echo-alarm-settings>) ----------
  // Opened from the timer page's settings button. Everything is stored in HA helpers so
  // the settings are shared by every screen and by the "Timer finished" automation.
  // In the settings panel it shows only the volume (tones: false, test: false): Kiosk Satellite
  // rings timers with its own chime.

  var SET_DEFAULTS = {
    volume_entity: "input_number.echo_timer_alarm_volume",   // device volume while ringing
    tone_entity: "input_select.echo_timer_alarm_tone",
    device_volume_entity: null,                               // e.g. number.<tablet>_volume (for Test)
    tones: true,                                              // show the tone grid
    test: true,                                               // show the Test button
  };

  var SET_STYLE = [
    ":host{position:absolute;left:0;top:0;right:0;bottom:0;z-index:20;display:flex;align-items:center;justify-content:center;background:rgba(3,6,14,.6);font-family:var(--es-font,var(--ha-font-family-body,Roboto,'Helvetica Neue',Arial,sans-serif));color:#fff;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;}",
    ".bd{position:absolute;left:0;top:0;right:0;bottom:0;}",
    ".panel{position:relative;background:linear-gradient(180deg,var(--es-pan1,#1c2540),var(--es-pan2,#141b30));border:1px solid rgba(255,255,255,.1);border-radius:3.2vh;padding:3vh 3.5vh;width:74vw;box-sizing:border-box;box-shadow:0 20px 50px rgba(0,0,0,.55);}",
    ".hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:2.4vh;}",
    ".hd h2{margin:0;font-size:4.4vh;font-weight:400;letter-spacing:.01em;}",
    ".done{font-size:3.4vh;padding:1.4vh 3.4vh;border-radius:3.5vh;background:rgba(255,255,255,.12);cursor:pointer;}",
    ".lbl{display:flex;justify-content:space-between;font-size:2.8vh;letter-spacing:.08em;text-transform:uppercase;opacity:.6;margin-bottom:1.2vh;}",
    ".vrow{display:flex;align-items:center;gap:2.4vh;margin-bottom:3.2vh;}",
    ".vrow ha-icon{--mdc-icon-size:4.6vh;width:4.6vh;height:4.6vh;display:inline-flex;opacity:.7;}",
    ".track{position:relative;flex:1 1 auto;height:8vh;border-radius:4vh;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.08);overflow:hidden;touch-action:none;cursor:ew-resize;}",
    ".fill{position:absolute;left:0;top:0;bottom:0;width:100%;background:linear-gradient(90deg,var(--es-acc2,#ff8a00),var(--es-hi,#ffb340));transform-origin:left;}",
    ".tones{display:grid;grid-template-columns:repeat(3,1fr);gap:1.6vh;margin-bottom:2.8vh;}",
    ".tone{height:9vh;border-radius:2.2vh;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;font-size:3.3vh;cursor:pointer;}",
    ".tone.sel{background:rgba(var(--es-acc-rgb,255,159,10),.2);border-color:rgba(var(--es-acc-rgb,255,159,10),.65);color:var(--es-hi2,#ffc266);}",
    ".test{height:9vh;border-radius:4.5vh;background:linear-gradient(180deg,#3ad16a,#27a84f);display:flex;align-items:center;justify-content:center;font-size:3.6vh;cursor:pointer;}",
    ".test ha-icon{--mdc-icon-size:4.4vh;width:4.4vh;height:4.4vh;display:inline-flex;margin-right:1.2vh;}",
    ".tone:active,.test:active,.done:active{transform:scale(.96);}",
    ".dev{margin-top:2vh;text-align:center;font-size:2.4vh;opacity:.45;}",
  ].join("");
  // Inside the shared settings panel: no backdrop, frame or header of its own.
  var SET_EMBED = ":host{position:static;display:block;background:none;z-index:auto;}.bd,.hd,.dev{display:none;}" +
    ".panel{width:auto;background:none;border:none;box-shadow:none;padding:0;border-radius:0;}" +
    ".track{height:4vh;overflow:visible;border:none;background:#ffffff26}.fill{transform:none!important;width:var(--level);border-radius:4vh;background:var(--es-acc)}" +
    ".fill:after{content:'';position:absolute;right:-1.9vh;width:4vh;height:4vh;border-radius:50%;background:white;box-shadow:0 2px 6px #0004}";

  function EchoAlarmSettings() {
    var self = Reflect.construct(HTMLElement, [], EchoAlarmSettings);
    self._cfg = SET_DEFAULTS;
    self._hass = null;
    self._vol = null;      // local slider value while dragging / until HA confirms
    self._restore = null;  // device volume to put back after a test
    return self;
  }
  EchoAlarmSettings.prototype = Object.create(HTMLElement.prototype);
  EchoAlarmSettings.prototype.constructor = EchoAlarmSettings;
  Object.setPrototypeOf(EchoAlarmSettings, HTMLElement);

  Object.defineProperty(EchoAlarmSettings.prototype, "config", {
    set: function (c) {
      var o = {};
      for (var k in SET_DEFAULTS) o[k] = (c && c[k] !== undefined) ? c[k] : SET_DEFAULTS[k];
      this._cfg = o;
    },
  });

  Object.defineProperty(EchoAlarmSettings.prototype, "hass", {
    set: function (h) { this._hass = h; if (this._built) this._paint(); else this._build(); },
    get: function () { return this._hass; },
  });

  EchoAlarmSettings.prototype._state = function (id) {
    var s = id && this._hass ? this._hass.states[id] : null;
    return s ? s.state : null;
  };

  EchoAlarmSettings.prototype._build = function () {
    if (!this._hass) return;
    var root = this.attachShadow({ mode: "open" });
    var tones = "";
    for (var i = 0; i < Sound.names.length; i++) tones += '<div class="tone" role="button" data-t="' + esc(Sound.names[i]) + '">' + esc(Sound.names[i]) + "</div>";
    root.innerHTML = "<style>" + SET_STYLE + EchoFocus.rangeCSS + (this.embedded ? SET_EMBED : "") + "</style>" +
      '<div class="bd"></div><div class="panel"><div class="hd"><h2>Timer alarm</h2><div class="done" role="button">Done</div></div>' +
      '<div class="lbl"><span>Volume</span><span class="vv"></span></div>' +
      '<div class="vrow"><ha-icon icon="mdi:volume-low"></ha-icon><div class="track"><input class="nativeRange" type="range" aria-label="Timer volume" min="10" max="100" step="5"><div class="fill"></div></div><ha-icon icon="mdi:volume-high"></ha-icon></div>' +
      (this._cfg.tones ? '<div class="lbl"><span>Tone</span></div><div class="tones">' + tones + "</div>" : "") +
      (this._cfg.test ? '<div class="test" role="button"><ha-icon icon="mdi:play"></ha-icon>Test</div>' : "") +
      '<div class="dev"></div></div>';
    this._fill = root.querySelector(".fill");
    this._vv = root.querySelector(".vv");
    var self = this;
    // Show which display this is (Kiosk Satellite app), handy for per-device setup.
    var devEl = root.querySelector(".dev");
    echoDisplayName().then(function (name) { if (name) devEl.textContent = "This display: " + name; });
    // Keep touch gestures inside this card: stops the kiosk's swipe-between-views from
    // firing while dragging sliders (and on this page generally).
    if (!this.embedded) ["touchstart", "touchmove", "touchend", "touchcancel"].forEach(function (type) {
      self.addEventListener(type, function (ev) { ev.stopPropagation(); }, { passive:true });
    });

    root.querySelector(".bd").addEventListener("click", function () { self.close(); });
    root.querySelector(".panel").addEventListener("click", function (ev) {
      var t = ev.target.closest ? ev.target.closest(".tone,.test,.done") : null;
      if (!t) return;
      if (t.classList.contains("done")) self.close();
      else if (t.classList.contains("test")) self._test(self._tone());
      else {
        var name = t.getAttribute("data-t");
        if (self._cfg.tone_entity) self._hass.callService("input_select", "select_option", { entity_id: self._cfg.tone_entity, option: name });
        self._toneLocal = name;
        self._paint();
        self._test(name);
      }
    });
    const input = root.querySelector(".nativeRange");
    input.addEventListener("input", () => {
      self._vol = input.valueAsNumber;
      self._paint();
    });
    input.addEventListener("change", () => {
      if (self._cfg.volume_entity) self._hass.callService("input_number", "set_value",
        { entity_id: self._cfg.volume_entity, value: input.valueAsNumber });
    });
    this._built = true;
    this._paint();
  };

  EchoAlarmSettings.prototype._volume = function () {
    if (this._vol !== null) return this._vol;
    var v = parseFloat(this._state(this._cfg.volume_entity));
    return isNaN(v) ? 70 : v;
  };

  EchoAlarmSettings.prototype._tone = function () {
    return this._toneLocal || this._state(this._cfg.tone_entity) || "Chime";
  };

  EchoAlarmSettings.prototype._paint = function () {
    if (!this._fill) return;
    var v = this._volume();
    this.shadowRoot.querySelector(".nativeRange").value = v;
    this._fill.style.setProperty("--level", (100*(v-10)/90)+"%");
    this._fill.style.transform = "scaleX(" + ((v - 10) / 90).toFixed(3) + ")";
    this._vv.textContent = Math.round(v) + "%";
    var tone = this._tone();
    var els = this.shadowRoot.querySelectorAll(".tone");
    for (var i = 0; i < els.length; i++) {
      var on = els[i].getAttribute("data-t") === tone;
      if (on !== els[i].classList.contains("sel")) els[i].classList.toggle("sel");
    }
  };

  EchoAlarmSettings.prototype._ringing = function () {
    var T = window.EchoShow && window.EchoShow.timers;
    return !!T && T.list().some(function (t) { return t.finished; });
  };

  // Play one cycle of a tone at the alarm volume (temporarily setting the tablet's
  // volume to the alarm level when device_volume_entity is configured).
  EchoAlarmSettings.prototype._test = function (name) {
    var self = this, dv = this._cfg.device_volume_entity, h = this._hass;
    var level = this._volume();
    var cur = parseFloat(this._state(dv));
    var delay = 0;
    if (dv && !isNaN(cur) && !this._ringing()) {
      if (this._restore === null) this._restore = cur;
      if (cur !== level) { h.callService("number", "set_value", { entity_id: dv, value: level }); delay = 350; }
    }
    setTimeout(function () {
      var len = Sound.play(name, 1);
      if (self._restoreT) clearTimeout(self._restoreT);
      self._restoreT = setTimeout(function () { self._putBack(); }, (len + 0.6) * 1000);
    }, delay);
  };

  EchoAlarmSettings.prototype._putBack = function () {
    if (this._restoreT) { clearTimeout(this._restoreT); this._restoreT = null; }
    if (this._restore !== null && this._cfg.device_volume_entity && this._hass && !this._ringing()) {
      this._hass.callService("number", "set_value", { entity_id: this._cfg.device_volume_entity, value: this._restore });
    }
    this._restore = null;
  };

  EchoAlarmSettings.prototype.close = function () {
    this._putBack();
    Sound.hush();
    if (this.parentNode) this.parentNode.removeChild(this);
    if (this.onclose) this.onclose();
  };

  if (!customElements.get("echo-alarm-settings")) customElements.define("echo-alarm-settings", EchoAlarmSettings);

  // Open the popup inside a card (for a button with action: timer-settings).
  window.EchoAlarmSettingsOpen = function (card, container, settingsCfg) {
    if (card._settingsEl) return card._settingsEl;
    var el = document.createElement("echo-alarm-settings");
    el.config = settingsCfg || {};
    el.onclose = function () { card._settingsEl = null; };
    container.appendChild(el);
    el.hass = card._hass;
    card._settingsEl = el;
    return el;
  };

  // Let the WebView own touch movement, inertia and snapping. Repeated runs
  // allow wrapping without recycling text or moving layers during a gesture.
  function TimeWheel(o) {
    const el = this.el = document.createElement("div");
    el.className = "wheel alarmRoll" + (o.cls ? " " + o.cls : "");
    const n = o.values.length, base = o.loop === false ? 0 : n * 2;
    const rows = Array.from({length: base ? 5 * n : n}, (_, i) => {
      const row = document.createElement("div");
      row.className = "wi";
      row.textContent = o.values[i % n];
      el.appendChild(row);
      return row;
    });
    let selected, mouse, moved = false, last = o.index;
    const height = () => rows[0].getBoundingClientRect().height;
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
      if (base && (i < n || i >= 4 * n)) jump(base + i % n);
      else select(i);
    }
    this.settle = settle;
    if ("onscrollend" in el) el.addEventListener("scrollend", settle);
    else {
      let idle;
      el.addEventListener("scroll", () => {
        clearTimeout(idle);
        idle = setTimeout(settle, 160);
      }, {passive:true});
    }
    // Mouse dragging is not a browser scrolling gesture. Touch never takes
    // this path, and a simple tap selects the row directly.
    el.addEventListener("pointerdown", ev => {
      moved = false;
      if (ev.pointerType === "mouse" && ev.button === 0)
        mouse = {y:ev.clientY, top:el.scrollTop};
    });
    el.addEventListener("pointermove", ev => {
      if (!mouse || ev.pointerType !== "mouse") return;
      const dy = mouse.y - ev.clientY;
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
    el.addEventListener("pointerleave", () => { if (!moved) mouse = null; });
    el.addEventListener("click", ev => {
      if (!moved && ev.target.classList.contains("wi")) jump(rows.indexOf(ev.target));
    });
  }

  function range(a, b, pad) {
    var out = [];
    for (var i = a; i <= b; i++) out.push(pad && i < 10 ? "0" + i : String(i));
    return out;
  }

  // ---------- Kiosk Satellite alarms ----------
  // Kiosk Satellite keeps its alarms on the tablet as Android alarm clocks: they ring with no
  // Home Assistant, network or dashboard (kiosksatellite.com/docs/alarms). The page can't reach
  // them through window.kioskSatellite, so the card asks the kiosk over Home Assistant the same
  // way Kiosk Satellite's alarm script does: it fires `kiosk_satellite_alarm` naming this
  // display, and the kiosk answers with `kiosk_satellite_alarm_result`. Changing alarms needs
  // Home Assistant; ringing never does.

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
      return hass.callWS({ type: "call_service", domain: "script", service: String(script).replace(/^script\./, ""), service_data: req, return_response: true })
        .then(function (r) { return (r && r.response) || { ok: false, error: "no response" }; },
          function (e) { return { ok: false, error: (e && e.message) || "script failed" }; });
    }
    req.id = Date.now() + "-" + Math.floor(Math.random() * 1e6);
    return new Promise(function (resolve) {
      var done = false, unsub = null;
      var timer = setTimeout(function () { finish({ ok: false, error: "timeout" }); }, 8000);
      function finish(r) {
        if (done) return;
        done = true;
        clearTimeout(timer);
        if (unsub) { try { var u = unsub(); if (u && u.catch) u.catch(function () {}); } catch (e) { /* ignore */ } }
        resolve(r);
      }
      hass.connection.subscribeEvents(function (ev) {
        if (ev && ev.data && ev.data.id === req.id) finish(ev.data);
      }, "kiosk_satellite_alarm_result").then(function (u) {
        unsub = u;
        if (done) { finish({}); return; }
        return hass.callWS({ type: "fire_event", event_type: "kiosk_satellite_alarm", event_data: req });
      }).catch(function (e) {
        finish({ ok: false, refused: true, error: (e && e.message) || "refused" });
      });
    });
  }

  var DAY_KEYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  var DAY_SHORT = { sun: "Sun", mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri", sat: "Sat" };
  var DAY_LETTER = ["S", "M", "T", "W", "T", "F", "S"];

  function daysOf(a) { return a && a.days && a.days !== "once" && a.days.length ? a.days : []; }

  function daysText(days) {
    if (!days.length) return "";
    var set = {};
    days.forEach(function (d) { set[d] = 1; });
    var n = days.length;
    if (n === 7) return "Every day";
    if (n === 5 && !set.sat && !set.sun) return "Weekdays";
    if (n === 2 && set.sat && set.sun) return "Weekends";
    return DAY_KEYS.filter(function (d) { return set[d]; }).map(function (d) { return DAY_SHORT[d]; }).join(" ");
  }

  // "Monday 2026-10-05 06:30" (the kiosk's local time) -> ms
  function parseNextRing(s) {
    var m = /(\d{4})-(\d{2})-(\d{2})\D+(\d{1,2}):(\d{2})/.exec(s || "");
    return m ? new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]).getTime() : 0;
  }

  function fmtIn(ms) {
    var min = Math.max(1, Math.round(ms / 60000));
    if (min < 60) return "in " + min + " min";
    var h = Math.floor(min / 60), m = min % 60;
    if (h < 24) return "in " + h + " hr" + (m ? " " + m + " min" : "");
    var dd = Math.round(h / 24);
    return "in " + dd + " day" + (dd > 1 ? "s" : "");
  }

  function dayWord(ts) {
    var d = new Date(ts), t = new Date();
    var a = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    var b = new Date(t.getFullYear(), t.getMonth(), t.getDate()).getTime();
    var diff = Math.round((a - b) / 86400000);
    if (diff === 0) return "Today";
    if (diff === 1) return "Tomorrow";
    return ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d.getDay()];
  }

  // ---------- recently used timer lengths (per display) ----------

  var REC_KEY = "echo-timer-recents";
  function recentsLoad() {
    try {
      var r = JSON.parse(window.localStorage.getItem(REC_KEY) || "[]");
      return r && r.filter ? r.filter(function (x) { return typeof x === "number" && x > 0; }) : [];
    } catch (e) { return []; }
  }
  function recentsAdd(secs) {
    var r = recentsLoad().filter(function (x) { return x !== secs; });
    r.unshift(secs);
    try { window.localStorage.setItem(REC_KEY, JSON.stringify(r.slice(0, 8))); } catch (e) { /* ignore */ }
  }
  // 90 -> "1 min 30 sec", 3600 -> "1 hr", 45 -> "45 sec"
  function fmtLen(sec) {
    var h = Math.floor(sec / 3600), m = Math.floor(sec / 60) % 60, s = sec % 60, out = [];
    if (h) out.push(h + " hr");
    if (m) out.push(m + " min");
    if (s) out.push(s + " sec");
    return out.slice(0, 2).join(" ") || "0 sec";
  }

  // ---------- stopwatch state (per display, survives page changes and reloads) ----------

  var SW_KEY = "echo-stopwatch";
  function swLoad() {
    try {
      var s = JSON.parse(window.localStorage.getItem(SW_KEY) || "null");
      if (s && typeof s.acc === "number" && s.laps && s.laps.length !== undefined) return s;
    } catch (e) { /* storage unavailable */ }
    return { start: null, acc: 0, laps: [] };
  }
  function swSave(s) {
    try { window.localStorage.setItem(SW_KEY, JSON.stringify(s)); } catch (e) { /* ignore */ }
  }
  function swElapsed(s) { return s.acc + (s.start ? Date.now() - s.start : 0); }
  function fmtSw(ms) {
    ms = Math.max(0, Math.floor(ms));
    var cs = Math.floor(ms / 10) % 100, sec = Math.floor(ms / 1000), h = Math.floor(sec / 3600);
    var m = Math.floor(sec / 60) % 60, s = sec % 60;
    var t = (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s + "." + (cs < 10 ? "0" : "") + cs;
    return h ? h + ":" + t : t;
  }

  // ---------- card styles ----------

  var STYLE = [
    ":host{display:block;height:100vh;width:100%;overflow:hidden;font-family:var(--es-font,var(--ha-font-family-body,Roboto,'Helvetica Neue',Arial,sans-serif));color:#fff;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;}",
    ".root{position:relative;height:100vh;width:100%;overflow:hidden;box-sizing:border-box;background:var(--es-bg,radial-gradient(110% 90% at 0% 0%,#223567 0%,rgba(34,53,103,0) 60%),radial-gradient(90% 80% at 100% 100%,#0d3b4f 0%,rgba(13,59,79,0) 60%),#0a1022);}",
    ".content{position:relative;height:100vh;box-sizing:border-box;padding:2vh 2.5vh 2vh 2.5vh;display:flex;flex-direction:column;}",
    "ha-icon{display:inline-flex;}",
    /* top bar: segmented control in the middle, a context button on the right */
    ".top{flex:0 0 auto;display:flex;align-items:center;justify-content:center;position:relative;height:8vh;margin-bottom:1.6vh;}",
    ".seg{display:flex;padding:.6vh;border-radius:3.4vh;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.08);}",
    ".sg{position:relative;min-width:21vh;height:6.4vh;padding:0 2.6vh;border-radius:2.8vh;display:flex;align-items:center;justify-content:center;font-size:3vh;color:rgba(255,255,255,.66);cursor:pointer;box-sizing:border-box;}",
    ".sg ha-icon{--mdc-icon-size:3.2vh;width:3.2vh;height:3.2vh;margin-right:1vh;}",
    ".sg.sel{background:rgba(255,255,255,.16);color:#fff;box-shadow:0 .3vh 1vh rgba(0,0,0,.25);}",
    ".sg .bdg{position:absolute;top:1vh;right:1.4vh;width:1.2vh;height:1.2vh;border-radius:50%;background:var(--es-acc,#ff9f0a);display:none;}",
    ".sg .bdg.on{display:block;}.sg .bdg.red{background:#ff453a;}",
    ".tb{position:absolute;right:0;top:0;width:8vh;height:8vh;border-radius:50%;display:none;align-items:center;justify-content:center;cursor:pointer;background:rgba(var(--es-acc-rgb,255,159,10),.2);border:1px solid rgba(var(--es-acc-rgb,255,159,10),.5);color:var(--es-hi2,#ffc266);}",
    ".tb ha-icon{--mdc-icon-size:4.6vh;width:4.6vh;height:4.6vh;}",
    ".root[data-tab=alarms] .tb.add-alarm{display:flex;}",
    ".tbl{position:absolute;left:0;top:.8vh;height:6.4vh;padding:0 3vh;border-radius:3.2vh;display:none;align-items:center;font-size:3vh;cursor:pointer;color:var(--es-hi,#ffb340);background:rgba(255,255,255,.08);}",
    ".root[data-tab=alarms] .tbl.edit-alarms.has{display:flex;}",
    ".tbl:active{transform:scale(.95);}",
    ".tb:active,.sg:active{transform:scale(.95);}",
    /* panes */
    ".pane{position:relative;flex:1 1 auto;min-height:0;display:none;}",
    ".root[data-tab=alarms] .p-alarms,.root[data-tab=stopwatch] .p-sw,.root[data-tab=timers] .p-timers{display:flex;}",
    ".p-timers{flex-direction:column;}",
    /* ===== wheels ===== */
    ".wheels{position:relative;display:flex;justify-content:center;align-items:center;gap:1vh;}",
    ".wheels::before{content:'';position:absolute;left:0;right:0;top:50%;height:var(--wrow,6.6vh);margin-top:calc(var(--wrow,6.6vh) / -2);border-radius:1.8vh;background:rgba(255,255,255,.1);pointer-events:none;}",
    ".wheel{position:relative;height:calc(var(--wrow,6.6vh) * 5);width:var(--ww,13vh);touch-action:none;cursor:ns-resize;overflow:hidden;" +
      "-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 30%,#000 70%,transparent 100%);mask-image:linear-gradient(180deg,transparent 0,#000 30%,#000 70%,transparent 100%);}",
    ".wi{position:absolute;left:0;right:0;top:40%;height:var(--wrow,6.6vh);line-height:var(--wrow,6.6vh);text-align:center;font-size:var(--wfs,4.4vh);font-variant-numeric:tabular-nums;color:white;will-change:transform,opacity;}",
    ".wheel.unitd .wi{text-align:right;padding-right:calc(var(--ww,13vh) * .5);box-sizing:border-box;}",
    ".wu{position:absolute;top:50%;left:56%;transform:translateY(-50%);font-size:calc(var(--wfs,4.4vh) * .5);font-weight:500;color:rgba(255,255,255,.9);pointer-events:none;white-space:nowrap;}",
    ".wheel.hrs{width:calc(var(--ww,13vh) * 1.2);}",
    ".wheel.hrs.unitd .wi{padding-right:calc(var(--ww,13vh) * .62);}",
    ".wheel.hrs .wu{left:52%;}",
    ".wheel.ampm{width:11vh;}",
    /* ===== timers (this display's Kiosk Satellite timers) ===== */
    ".main{position:relative;flex:1 1 auto;min-height:0;display:flex;align-items:stretch;gap:2vh;width:100%;}",
    /* four or more: a grid of smaller tiles, two rows on screen */
    ".mgrid{flex:1 1 auto;min-width:0;display:grid;gap:2vh;grid-template-columns:repeat(var(--mcols,3),minmax(0,1fr));grid-auto-rows:calc(50% - 1vh);overflow-y:auto;touch-action:pan-y;-webkit-overflow-scrolling:touch;}",
    ".main.many .tile{padding:1.2vh 1.4vh 1.4vh;}",
    ".main.many .head{font-size:2.8vh;}",
    ".main.many .sub{font-size:2.1vh;margin-top:.6vh;}",
    ".main.many .ctl{gap:1.6vh;}",
    ".main.many .rb{width:7vh;height:7vh;}",
    ".main.many .rb ha-icon{--mdc-icon-size:3.6vh;width:3.6vh;height:3.6vh;}",
    ".main.many .wide{height:7vh;font-size:2.8vh;padding:0 2.4vh;}",
    /* the other kiosks' timers: one row under this display's */
    ".others{flex:0 0 auto;display:flex;gap:1.6vh;margin-top:1.6vh;overflow-x:auto;touch-action:pan-x;-webkit-overflow-scrolling:touch;}",
    ".others,.others *{touch-action:pan-x !important;}",
    ".others:empty{display:none;}",
    ".others::-webkit-scrollbar{display:none;}",
    ".ot{flex:0 0 auto;display:flex;align-items:center;gap:1.4vh;height:9.6vh;box-sizing:border-box;padding:0 1.2vh 0 2.4vh;border-radius:4.8vh;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.09);}",
    ".ot:first-child{margin-left:auto;}.ot:last-child{margin-right:auto;}",
    ".ot .ow{max-width:34vh;min-width:0;}",
    ".ot .or{font-size:2.1vh;letter-spacing:.06em;color:var(--es-hi2,#ffc266);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
    ".ot .on{font-size:2.6vh;margin-top:.3vh;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
    ".ot .oc{font-size:3.8vh;font-weight:300;font-variant-numeric:tabular-nums;min-width:10vh;text-align:right;margin-right:.6vh;}",
    ".ot.paused .oc{opacity:.5;}",
    ".ot.done{border-color:rgba(255,99,88,.6);padding-right:3vh;}.ot.done .oc{color:#ff7a70;}",
    ".ot .rb{width:7.2vh;height:7.2vh;flex:0 0 auto;}",
    ".ot .rb ha-icon{--mdc-icon-size:3.6vh;width:3.6vh;height:3.6vh;}",
    ".tname{width:var(--gow,46vh);max-width:94%;height:6.4vh;box-sizing:border-box;border-radius:3.2vh;border:1px solid rgba(255,255,255,.12);background:rgba(0,0,0,.22);color:#fff;font:inherit;font-size:2.8vh;text-align:center;padding:0 2vh;outline:none;-webkit-user-select:text;user-select:text;}",
    ".tname:focus{border-color:rgba(var(--es-acc-rgb,255,159,10),.7);}",
    ".tname::placeholder{color:rgba(255,255,255,.4);}",
    ".tile.tmsg{justify-content:center;gap:2vh;text-align:center;font-size:3vh;color:rgba(255,255,255,.6);}",
    ".tile.tmsg ha-icon{--mdc-icon-size:12vh;width:12vh;height:12vh;opacity:.4;}",
    ".tile.tmsg b{font-size:4vh;font-weight:400;color:rgba(255,255,255,.88);}",
    ".tile.tmsg .msg{max-width:90vh;line-height:1.35;}",
    ".main.solo .tile{background:none;border-color:transparent;box-shadow:none;}",
    ".main.solo .tile.done::before{border-radius:3.6vh;}",
    ".corner{position:absolute;top:-9.6vh;right:0;z-index:3;width:8vh;height:8vh;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;" +
      "background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.14);color:rgba(255,255,255,.92);}",
    ".corner.plus{background:rgba(var(--es-acc-rgb,255,159,10),.2);border-color:rgba(var(--es-acc-rgb,255,159,10),.5);color:var(--es-hi2,#ffc266);}",
    ".corner ha-icon{--mdc-icon-size:4.6vh;width:4.6vh;height:4.6vh;}",
    ".corner:active{transform:scale(.92);}",
    ".tile{position:relative;flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:space-between;box-sizing:border-box;padding:2vh 2vh 2.2vh;border-radius:3.6vh;overflow:hidden;" +
      "background:linear-gradient(180deg,rgba(255,255,255,.075),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.09);box-shadow:inset 0 1px 0 rgba(255,255,255,.06);}",
    ".tile::before{content:'';position:absolute;left:0;top:0;right:0;bottom:0;border-radius:inherit;background:linear-gradient(180deg,rgba(255,69,58,.32),rgba(255,69,58,.1));opacity:0;pointer-events:none;}",
    ".tile.done{border-color:rgba(255,99,88,.6);}",
    ".tile.done::before{animation:etc-glow 1.4s ease-in-out infinite;}",
    "@keyframes etc-glow{0%,100%{opacity:.35;}50%{opacity:1;}}",
    ".tile > *{position:relative;flex-shrink:0;}",
    ".head{display:flex;align-items:center;justify-content:center;gap:1.2vh;max-width:100%;font-size:3.6vh;line-height:1.1;letter-spacing:.01em;}",
    ".head .nm{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
    ".head .dot{flex:0 0 auto;width:1.4vh;height:1.4vh;border-radius:50%;background:var(--es-acc,#ff9f0a);box-shadow:0 0 1.2vh rgba(var(--es-acc-rgb,255,159,10),.8);}",
    ".paused .head .dot{background:rgba(255,255,255,.45);box-shadow:none;}",
    ".done .head .dot{background:#ff453a;box-shadow:0 0 1.2vh rgba(255,69,58,.9);}",
    ".cap{font-size:2.6vh;letter-spacing:.12em;text-transform:uppercase;opacity:.55;}",
    ".ring{position:relative;width:var(--ring,40vh);height:var(--ring,40vh);cursor:pointer;}",
    ".ring > svg{position:absolute;left:0;top:0;width:100%;height:100%;}",
    ".ring .trk{fill:none;stroke:rgba(255,255,255,.08);stroke-width:3.2;}",
    ".ring .arc{fill:none;stroke-width:3.2;stroke-linecap:round;}",
    ".paused .ring .arc{opacity:.45;}",
    ".done .ring{animation:etc-pulse 1.4s ease-in-out infinite;}",
    "@keyframes etc-pulse{0%,100%{transform:scale(1);}50%{transform:scale(1.03);}}",
    ".ring .mid{position:absolute;left:0;top:0;right:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;}",
    ".clock{font-size:var(--clock,10vh);font-weight:300;line-height:1;font-variant-numeric:tabular-nums;letter-spacing:-.02em;}",
    ".clock.long{font-size:calc(var(--clock,10vh) * .78);}",
    ".sub{font-size:2.6vh;opacity:.6;margin-top:1.4vh;display:flex;align-items:center;white-space:nowrap;}",
    ".sub ha-icon{--mdc-icon-size:2.6vh;width:2.6vh;height:2.6vh;margin-right:.6vh;}",
    ".done .clock{animation:etc-blink 1s steps(1) infinite;color:#ff7a70;}",
    "@keyframes etc-blink{50%{opacity:.25;}}",
    ".ctl{display:flex;gap:2.6vh;align-items:center;}",
    ".rb{width:9.6vh;height:9.6vh;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.08);}",
    ".rb ha-icon{--mdc-icon-size:4.8vh;width:4.8vh;height:4.8vh;}",
    ".rb.pause{background:rgba(var(--es-acc-rgb,255,159,10),.18);border-color:rgba(var(--es-acc-rgb,255,159,10),.35);color:var(--es-hi,#ffb340);}",
    ".rb.play{background:rgba(52,199,89,.18);border-color:rgba(52,199,89,.4);color:#5ee07f;}",
    ".rb:active,.chip:active,.go:active,.btn:active,.wide:active,.circ:active,.arow:active,.sbtn:active,.dchip:active,.abtn:active{transform:scale(.95);}",
    ".wide{height:9.6vh;border-radius:4.8vh;padding:0 3.6vh;display:flex;align-items:center;justify-content:center;font-size:3.4vh;cursor:pointer;white-space:nowrap;}",
    ".wide.dismiss{background:linear-gradient(180deg,#ff6259,#e5362c);box-shadow:0 .8vh 2.4vh rgba(255,69,58,.35);}",
    ".wide.more,.wide.cancel{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.1);}",
    /* new timer: wheels + quick picks + start */
    ".chips{display:flex;flex-wrap:wrap;justify-content:center;gap:1.2vh;max-width:100%;}",
    ".recents{display:flex;flex-direction:column;align-items:center;gap:1vh;max-width:100%;}",
    ".rlbl{font-size:2.1vh;letter-spacing:.12em;text-transform:uppercase;opacity:.45;}",
    ".chip{height:6.4vh;min-width:10vh;padding:0 1.8vh;box-sizing:border-box;border-radius:3.2vh;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.09);display:flex;align-items:center;justify-content:center;font-size:2.7vh;cursor:pointer;white-space:nowrap;}",
    ".chip.sel{background:rgba(var(--es-acc-rgb,255,159,10),.2);border-color:rgba(var(--es-acc-rgb,255,159,10),.65);color:var(--es-hi2,#ffc266);}",
    ".go{height:9vh;border-radius:4.5vh;background:linear-gradient(180deg,#3ad16a,#27a84f);box-shadow:0 .8vh 2.4vh rgba(39,168,79,.3);display:flex;align-items:center;justify-content:center;font-size:3.6vh;cursor:pointer;width:var(--gow,46vh);max-width:94%;}",
    ".go.off{opacity:.35;pointer-events:none;}",
    ".go ha-icon{--mdc-icon-size:4.4vh;width:4.4vh;height:4.4vh;margin-right:1.2vh;}",
    /* ===== stopwatch ===== */
    ".p-sw{gap:3vh;}",
    ".swl{flex:1.25 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6vh;}",
    ".swd{font-size:17vh;font-weight:200;line-height:1;font-variant-numeric:tabular-nums;letter-spacing:-.01em;white-space:nowrap;}",
    ".swd.long{font-size:13.5vh;}",
    ".swb{display:flex;justify-content:space-between;width:min(92%,66vh);}",
    ".circ{width:17vh;height:17vh;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:3.4vh;cursor:pointer;box-sizing:border-box;" +
      "box-shadow:0 0 0 .5vh rgba(0,0,0,.35),0 0 0 .8vh currentColor;}",
    ".circ.grey{background:rgba(255,255,255,.16);color:rgba(255,255,255,.95);}",
    ".circ.grey.off{opacity:.4;pointer-events:none;}",
    ".circ.green{background:rgba(48,209,88,.24);color:#4cd964;}",
    ".circ.red{background:rgba(255,69,58,.26);color:#ff6961;}",
    ".swr{flex:1 1 0;min-width:0;display:flex;flex-direction:column;border-radius:3.6vh;background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.025));border:1px solid rgba(255,255,255,.08);overflow:hidden;}",
    ".swr .lh{flex:0 0 auto;padding:2.2vh 3vh 1.2vh;font-size:2.4vh;letter-spacing:.12em;text-transform:uppercase;opacity:.5;}",
    ".laps{flex:1 1 auto;overflow-y:auto;padding:0 3vh 2vh;touch-action:pan-y;-webkit-overflow-scrolling:touch;}",
    ".lap{display:flex;justify-content:space-between;align-items:center;height:7vh;border-top:1px solid rgba(255,255,255,.08);font-size:3.2vh;font-variant-numeric:tabular-nums;}",
    ".lap:first-child{border-top:none;}",
    ".lap.best{color:#4cd964;}.lap.worst{color:#ff6961;}",
    ".lap .ln{opacity:.85;}",
    ".lapnone{height:100%;display:flex;align-items:center;justify-content:center;font-size:2.8vh;opacity:.35;text-align:center;}",
    /* ===== alarms ===== */
    ".p-alarms{flex-direction:column;}",
    ".anext{flex:0 0 auto;display:flex;align-items:center;gap:1.4vh;font-size:3vh;margin:0 .4vh 1.6vh;min-height:4vh;color:rgba(255,255,255,.75);}",
    ".anext ha-icon{--mdc-icon-size:3.6vh;width:3.6vh;height:3.6vh;color:var(--es-hi,#ffb340);}",
    ".anext b{font-weight:500;color:#fff;}",
    ".anext .off{margin-left:auto;display:flex;align-items:center;gap:.8vh;font-size:2.4vh;color:rgba(255,255,255,.5);}",
    ".anext .off ha-icon{--mdc-icon-size:2.8vh;width:2.8vh;height:2.8vh;color:rgba(255,255,255,.5);}",
    ".aring{flex:0 0 auto;display:none;align-items:center;gap:2vh;padding:2vh 2.6vh;margin-bottom:1.6vh;border-radius:3vh;background:linear-gradient(90deg,rgba(255,69,58,.35),rgba(255,69,58,.15));border:1px solid rgba(255,99,88,.6);}",
    ".aring.on{display:flex;}",
    ".aring .at{flex:1 1 auto;font-size:3.4vh;}",
    ".aring ha-icon{--mdc-icon-size:5vh;width:5vh;height:5vh;animation:etc-blink 1s steps(1) infinite;}",
    ".abtn{height:8vh;padding:0 3.4vh;border-radius:4vh;display:flex;align-items:center;font-size:3vh;cursor:pointer;background:rgba(255,255,255,.16);}",
    ".abtn.stop{background:#fff;color:#c4271d;font-weight:500;}",
    ".alist{flex:1 1 auto;min-height:0;overflow-y:auto;touch-action:pan-y;-webkit-overflow-scrolling:touch;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:min-content;gap:1.6vh;align-content:start;}",
    /* Kiosk Satellite's Disable scrolling (2026.11.1+) adds *{touch-action:pinch-zoom !important} to every shadow root: keep our lists scrollable. */
    ".mgrid,.mgrid *,.laps,.laps *,.alist,.alist *{touch-action:pan-y !important;}",
    ".alist.one{grid-template-columns:1fr;}",
    ".aw{position:relative;display:flex;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scrollbar-width:none;min-width:0;}",
    ".aw::-webkit-scrollbar{display:none;}",
    ".alist .aw,.alist .aw *{touch-action:pan-x pan-y !important;}",
    ".alist.editing .aw{overflow-x:hidden;}",
    ".adel{order:1;flex:0 0 20vh;scroll-snap-align:end;display:flex;align-items:center;justify-content:center;gap:1vh;background:#db302a;color:#fff;font-size:3vh;font-weight:500;cursor:pointer;}",
    ".adel ha-icon{--mdc-icon-size:3.6vh;width:3.6vh;height:3.6vh;}",
    ".aw .arow{position:relative;flex:0 0 100%;min-width:0;box-sizing:border-box;scroll-snap-align:start;}",
    ".ax{display:none;flex:0 0 auto;width:7vh;height:7vh;margin-right:-.4vh;align-items:center;justify-content:center;color:#ff453a;cursor:pointer;}",
    ".ax ha-icon{--mdc-icon-size:5.4vh;width:5.4vh;height:5.4vh;}",
    ".alist.editing .ax{display:flex;}",
    ".alist.editing .sw{display:none;}",
    ".ax:active{transform:scale(.9);}",
    /* alarm volume row */
    ".avol{flex:0 0 auto;display:none;align-items:center;gap:1.6vh;margin:0 .4vh 1.6vh;}",
    ".avol.on{display:flex;}",
    ".avol > ha-icon{--mdc-icon-size:3.6vh;width:3.6vh;height:3.6vh;color:rgba(255,255,255,.7);}",
    ".avol .vl{font-size:2.8vh;color:rgba(255,255,255,.75);white-space:nowrap;}",
    ".vtrack{position:relative;flex:1 1 auto;height:6.4vh;border-radius:3.2vh;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.08);overflow:hidden;touch-action:none;cursor:ew-resize;}",
    ".vfill{position:absolute;left:0;top:0;bottom:0;width:100%;background:linear-gradient(90deg,var(--es-acc2,#ff8a00),var(--es-hi,#ffb340));transform-origin:left;}",
    ".vv{position:absolute;right:2vh;top:0;bottom:0;display:flex;align-items:center;font-size:2.5vh;font-variant-numeric:tabular-nums;text-shadow:0 0 .6vh rgba(0,0,0,.6);}",
    ".vtest{flex:0 0 auto;width:6.4vh;height:6.4vh;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;background:rgba(52,199,89,.2);border:1px solid rgba(52,199,89,.45);color:#5ee07f;}",
    ".vtest ha-icon{--mdc-icon-size:3.6vh;width:3.6vh;height:3.6vh;}",
    ".vtest:active{transform:scale(.92);}",
    ".avol.wait .vtrack{opacity:.5;}",
    /* toast action */
    ".toast .tact{margin-left:2.4vh;color:var(--es-hi,#ffb340);font-weight:500;cursor:pointer;pointer-events:auto;}",
    ".arow{display:flex;align-items:center;gap:2vh;padding:2vh 2.8vh;border-radius:3vh;cursor:pointer;background:linear-gradient(180deg,rgba(255,255,255,.075),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.09);}",
    ".arow .ab{flex:1 1 auto;min-width:0;}",
    ".arow .tm{font-size:9vh;font-weight:300;line-height:1;font-variant-numeric:tabular-nums;letter-spacing:-.02em;}",
    ".arow .tm small{font-size:3.4vh;font-weight:400;margin-left:.8vh;letter-spacing:0;}",
    ".arow .lb{font-size:2.7vh;margin-top:.8vh;opacity:.75;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
    ".arow.off .tm,.arow.off .lb{opacity:.38;}",
    ".arow.busy{opacity:.6;pointer-events:none;}",
    ".sw{flex:0 0 auto;position:relative;width:11.6vh;height:7vh;border-radius:3.5vh;background:rgba(255,255,255,.18);transition:background .2s;cursor:pointer;}",
    ".sw::after{content:'';position:absolute;top:.6vh;left:.6vh;width:5.8vh;height:5.8vh;border-radius:50%;background:#fff;box-shadow:0 .3vh .8vh rgba(0,0,0,.35);transition:transform .2s;}",
    ".sw.on{background:#34c759;}",
    ".sw.on::after{transform:translateX(4.6vh);}",
    ".aempty{grid-column:1 / -1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.6vh;padding-top:9vh;text-align:center;font-size:3vh;color:rgba(255,255,255,.55);}",
    ".aempty ha-icon{--mdc-icon-size:12vh;width:12vh;height:12vh;opacity:.4;}",
    ".aempty b{font-size:4vh;font-weight:400;color:rgba(255,255,255,.85);}",
    ".aempty .msg{max-width:80vh;line-height:1.35;}",
    ".aempty .retry{margin-top:1vh;height:7vh;padding:0 3.4vh;border-radius:3.5vh;display:flex;align-items:center;background:rgba(255,255,255,.12);color:#fff;cursor:pointer;}",
    ".afoot{flex:0 0 auto;margin-top:1.4vh;display:flex;align-items:center;justify-content:center;gap:1vh;font-size:2.3vh;color:rgba(255,255,255,.45);}",
    ".afoot ha-icon{--mdc-icon-size:2.6vh;width:2.6vh;height:2.6vh;}",
    /* alarm editor sheet */
    ".sheet{position:absolute;left:0;top:0;right:0;bottom:0;z-index:30;display:flex;align-items:center;justify-content:center;background:rgba(3,6,14,.62);}",
    ".sbox{width:90vw;max-height:92vh;box-sizing:border-box;display:flex;flex-direction:column;background:linear-gradient(180deg,var(--es-pan1,#1c2540),var(--es-pan2,#141b30));border:1px solid rgba(255,255,255,.1);border-radius:3.4vh;box-shadow:0 20px 60px rgba(0,0,0,.6);overflow:hidden;}",
    ".shd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:2.4vh 2.8vh 1vh;}",
    ".shd h2{margin:0;font-size:3.8vh;font-weight:500;}",
    ".sbtn{font-size:3.2vh;padding:1.4vh 2.6vh;border-radius:3.2vh;cursor:pointer;color:var(--es-hi,#ffb340);justify-self:start;}",
    ".sbtn.save{justify-self:end;background:linear-gradient(180deg,var(--es-acc1,#ffab2e),var(--es-acc2,#ff8a00));color:var(--es-on-acc,#1a1000);font-weight:500;padding:1.4vh 3.6vh;}",
    ".sbtn.wait{opacity:.5;pointer-events:none;}",
    ".sbody{display:flex;gap:4vh;padding:1vh 3.4vh 3vh;align-items:center;}",
    ".sbody .wheels{flex:0 0 auto;--ww:14vh;--wrow:7.6vh;--wfs:5.4vh;padding:0 1vh;}",
    ".sopts{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:2.6vh;}",
    ".olbl{font-size:2.3vh;letter-spacing:.1em;text-transform:uppercase;opacity:.55;margin-bottom:1.2vh;}",
    ".days{display:flex;gap:1.1vh;}",
    ".dchip{width:7.4vh;height:7.4vh;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:3vh;cursor:pointer;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.1);}",
    ".dchip.on{background:var(--es-acc,#ff9f0a);border-color:transparent;color:var(--es-on-acc,#1a1000);font-weight:500;}",
    ".qdays{display:flex;gap:1.1vh;margin-top:1.2vh;}",
    ".qdays .chip{height:5.6vh;font-size:2.4vh;min-width:0;}",
    ".lin{width:100%;box-sizing:border-box;height:8vh;border-radius:2vh;border:1px solid rgba(255,255,255,.14);background:rgba(0,0,0,.2);color:#fff;font:inherit;font-size:3.2vh;padding:0 2.2vh;outline:none;-webkit-user-select:text;user-select:text;}",
    ".lin:focus{border-color:rgba(var(--es-acc-rgb,255,159,10),.7);}",
    ".srow{display:flex;align-items:center;gap:2vh;}",
    ".sdel{height:7.4vh;padding:0 3vh;border-radius:3.7vh;display:flex;align-items:center;gap:1vh;font-size:3vh;cursor:pointer;color:#ff6961;background:rgba(255,69,58,.12);}",
    ".sdel ha-icon{--mdc-icon-size:3.4vh;width:3.4vh;height:3.4vh;}",
    ".snote{font-size:2.3vh;line-height:1.35;opacity:.5;}",
    ".serr{font-size:2.6vh;color:#ff8f87;min-height:3vh;}",
    /* toast */
    ".toast{position:absolute;left:50%;bottom:17vh;z-index:40;transform:translate(-50%,2vh);max-width:80vw;padding:2vh 3.2vh;border-radius:2.4vh;background:rgba(20,24,38,.96);border:1px solid rgba(255,255,255,.14);font-size:2.8vh;line-height:1.3;opacity:0;pointer-events:none;transition:opacity .25s,transform .25s;box-shadow:0 1vh 3vh rgba(0,0,0,.5);}",
    ".toast.on{opacity:1;transform:translate(-50%,0);}",
    /* navigation buttons (same look as echo-weather-card) */
    ".btns{display:flex;gap:1.5vh;margin-top:2vh;height:9vh;flex:0 0 auto;}",
    ".btn{flex:1 1 0;border-radius:1.6vh;background:rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;cursor:pointer;}",
    ".btn.active{background:rgba(255,255,255,.24);}",
    ".btn ha-icon{--mdc-icon-size:5vh;width:5vh;height:5vh;color:rgba(255,255,255,.9);}",
  ].join("");

  var TABS = [
    { id: "timers", icon: "mdi:timer-outline", label: "Timers" },

    { id: "alarms", icon: "mdi:alarm", label: "Alarms" },
    { id: "stopwatch", icon: "mdi:timer-outline", label: "Stopwatch" },
  ];

  // ---------- the card ----------

  function initCard(self) {
    self._hass = null;
    self._config = null;
    self._sig = "";
    self._tick = null;
    self._pending = {};
    self._adj = null;                       // { id, delta } while a timer is being adjusted
    self._digits = "";
    self._sw = swLoad();
    self._alarms = null;                    // last list from the kiosk
    self._alarmBusy = {};
    self._aq = Promise.resolve();
    // Keep touch gestures inside this card: stops the kiosk's swipe-between-views from
    // firing while spinning wheels and dragging sliders.
    ["touchstart", "touchmove", "touchend", "touchcancel"].forEach(function (type) {
      self.addEventListener(type, function (ev) { if (!self._config || self._config.block_swipe !== false) ev.stopPropagation(); }, { passive: true });
    });
  }

  function EchoClockCard() {
    var self = Reflect.construct(HTMLElement, [], new.target || EchoClockCard);
    initCard(self);
    return self;
  }
  EchoClockCard.prototype = Object.create(HTMLElement.prototype);
  EchoClockCard.prototype.constructor = EchoClockCard;
  Object.setPrototypeOf(EchoClockCard, HTMLElement);

  EchoClockCard.prototype.setConfig = function (config) {
    this._raw = config || {};
    this._applyProfile(null);
    if (!this._devL) {   // this display's device (own timers, area) becomes known after the first render
      this._devL = true;
      var me = this;
      window.addEventListener("echo-show-device", function () { if (me._hass) { me._badgeSig = ""; me._sig = ""; me.hass = me._hass; } });
    }
    var self = this;
    echoDisplayName().then(function (name) {
      self._display = name;
      var prof = matchDisplay(self._raw.devices, name);
      if (prof) {
        self._applyProfile(prof);
        self._sig = "";
        if (self._built && self._hass) self._update();
      }
      if (self._built) self._alarmsShow();
    });
  };

  EchoClockCard.prototype._applyProfile = function (prof) {
    var config = {}, k;
    this._prof = prof;
    for (k in this._raw) config[k] = this._raw[k];
    if (prof) for (k in prof) if (k !== "match") config[k] = prof[k];
    this._config = {
      presets: config.presets || DEFAULT_PRESETS,    // minutes, or {name, minutes} / {name, seconds}
      buttons: config.buttons || [],
      idle_timeout: config.idle_timeout !== undefined ? config.idle_timeout : 180,
      idle_path: config.idle_path || null,
      settings: config.settings || {},
      block_swipe: config.block_swipe !== false,
      tap_sound: !!config.tap_sound,
      tabs: config.tabs || ["timers", "alarms", "stopwatch"],
      default_tab: config.default_tab || null,
      alarms: config.alarms !== false,               // Kiosk Satellite alarms tab
      kiosk: config.kiosk || null,                   // Kiosk Satellite device name (default: this display's)
      alarm_script: config.alarm_script || null,     // script from Kiosk Satellite's alarms blueprint
      time_format: config.time_format || null,       // "12" or "24" (default: HA profile)
    };
    if (!this._config.alarms) this._config.tabs = this._config.tabs.filter(function (t) { return t !== "alarms"; });
  };

  EchoClockCard.prototype.getCardSize = function () { return 12; };

  Object.defineProperty(EchoClockCard.prototype, "hass", {
    set: function (hass) {
      var first = !this._hass;
      this._hass = hass;
      if (!this._config) return;
      var T = timers();
      if (T) T.hass(hass);
      if (!this._built) { this._build(); this._startIdle(); }
      // The kiosk subscriptions update the list independently of hass.
      if (first || !this._tmUnsub || !hass.echoIndex || !window.kioskSatellite?.getTimers) this._update();
      this._alarmState();
      this.shadowRoot.querySelector("echo-timer-overlay").update(hass);
      if (first) { this._alarmsShow(); this._subscribeAlarmEvents(); }
      if (window.EchoShow && window.EchoShow.runDots) window.EchoShow.runDots(this);
      if (this._settingsEl) this._settingsEl.hass = hass;
    },
    get: function () { return this._hass; },
  });

  EchoClockCard.prototype.connectedCallback = function () {
    this._volAt = 0;
    this._sw = swLoad();
    this._focusPrefs = ev=>{
      if(!this._built)return;
      if(ev.detail && ["timer_names","timer_lengths","timer_buttons"].includes(ev.detail.key))this._render();
      EchoFocus.backdrop(this);
    };
    window.addEventListener("echo-show-prefs",this._focusPrefs);
    this._minute=every(()=>{if(this._built){this._paintTimes();EchoFocus.backdrop(this);}},30000);
    if (this._built) {
      this._pickTabOnShow();
      this._update();
      EchoFocus.backdrop(this);
      if (this._tab !== "alarms") this._alarmsShow();
    }
    this._startIdle();
    this._subscribeAlarmEvents();
    this._timersOn();
  };

  EchoClockCard.prototype.disconnectedCallback = function () {
    if(this._minute) stopEvery(this._minute);
    window.removeEventListener("echo-show-prefs",this._focusPrefs);
    this._stopTick();
    if (this._tmUnsub) { this._tmUnsub(); this._tmUnsub = null; }
    if (this._otUnsub) { this._otUnsub(); this._otUnsub = null; }
    this._stopIdle();
    this._swStopRaf();
    this._closeSheet();
    if (this._alarmUnsub) {
      var u = this._alarmUnsub; this._alarmUnsub = null;
      u.then(function (f) { if (f) { var r = f(); if (r && r.catch) r.catch(function () {}); } }, function () {});
    }
    if (this._adj) { this._adj = null; this._sig = ""; }
    if (this._settingsEl) this._settingsEl.close();
  };

  // ---------- go back to the home view after a period without touches ----------
  // Not while a timer exists, the stopwatch runs or the alarm editor is open.

  // Repeats fn, resting while the screensaver covers the page (echo-show-common).
  function every(fn, ms) { var ES = window.EchoShow; return ES && ES.tick ? { es: ES.tick(fn, ms) } : { t: setInterval(fn, ms) }; }
  function stopEvery(h) { if (h.es) window.EchoShow.untick(h.es); else clearInterval(h.t); }

  EchoClockCard.prototype._touch = function () { this._lastAct = Date.now(); };

  EchoClockCard.prototype._startIdle = function () {
    var self = this;
    this._touch();
    if (this._idleT || !this._config || !this._config.idle_timeout || !this._config.idle_path) return;
    this._idleT = setInterval(function () {
      var busy = (self._items && self._items.length) || self._adding || self._settingsEl || self._adj || self._sheet || self._sw.start;
      if (busy) { self._touch(); return; }
      if (Date.now() - self._lastAct >= self._config.idle_timeout * 1000) {
        self._touch();
        if (window.EchoShow?.idleReturn) window.EchoShow.idleReturn(self, navigate);
        else navigate(self._config.idle_path);
      }
    }, 5000);
  };

  EchoClockCard.prototype._stopIdle = function () {
    if (this._idleT) { clearInterval(this._idleT); this._idleT = null; }
  };

  // ---------- DOM ----------

  EchoClockCard.prototype._build = function () {
    var root = this.shadowRoot || this.attachShadow({ mode: "open" });
    var cfg = this._config, buttons = cfg.buttons;
    var btnHtml = "";
    for (var i = 0; i < buttons.length; i++) {
      btnHtml += '<div class="btn' + (buttons[i].active ? " active" : "") + '" role="button" data-i="' + i + '"><ha-icon icon="' + esc(buttons[i].icon || "mdi:help") + '"></ha-icon></div>';
    }
    var seg = "";
    TABS.slice().sort(function(a,b){
      function order(t){return cfg.tabs.indexOf(t.id);}
      return order(a)-order(b);
    }).forEach(function (t) {
      if (cfg.tabs.indexOf(t.id) === -1) return;
      seg += '<div class="sg" role="button" data-tab="' + t.id + '"><ha-icon icon="' + t.icon + '"></ha-icon>' + t.label + '<span class="bdg"></span></div>';
    });
    root.innerHTML = "<style>" + STYLE + EchoFocus.css.base + EchoFocus.css.clock + EchoFocus.rangeCSS + "</style>" +
      '<div class="root timepage"><div class="content">' +
      '<div class="top">' + (cfg.tabs.length > 1 ? '<div class="seg">' + seg + "</div>" : "") +

      "</div>" +
      '<div class="pane p-alarms"><div class="anext"></div>' +
      '<div class="alarmTools"><div class="avol"><ha-icon icon="mdi:volume-high"></ha-icon><span class="vl">Alarm volume</span>' +
      '<div class="vtrack"><input type="range" class="nativeRange" min="0" max="6" step="1" aria-label="Alarm volume"><div class="vfill"></div><div class="grip"></div><div class="vv"></div></div>' +
      '<div class="vtest" role="button"><ha-icon icon="mdi:play"></ha-icon></div></div><div class="tbl edit-alarms" role="button">Edit</div><button class="add-alarm">＋ New alarm</button></div>' +
      '<div class="aring"></div><div class="alist"></div>' +
      '<div class="afoot"><ha-icon icon="mdi:shield-check-outline"></ha-icon>Alarms ring from this display’s own clock, even when Home Assistant or Wi-Fi is down.</div></div>' +
      '<div class="pane p-sw"><div class="swl"><div class="swd">00:00<span>.00</span></div><div class="swStatus"></div><div class="swb">' +
      '<div class="circ grey" role="button" data-sw="left">Lap</div><div class="circ green" role="button" data-sw="right">Start</div></div></div>' +
      '<div class="swr"><div class="lh"><span>Lap</span><span>Lap time</span><span></span><span>Total</span></div><div class="laps"></div></div></div>' +
      '<div class="pane p-timers"><div class="main"></div><div class="others"></div></div>' +
      (buttons.length ? '<div class="btns">' + btnHtml + "</div>" : "") +
      '</div><div class="toast"></div></div>';
    this._rootEl = root.querySelector(".root");
    EchoFocus.navigation(root, buttons);
    this._mainEl = root.querySelector(".main");
    this._otherEl = root.querySelector(".others");
    this._toastEl = root.querySelector(".toast");
    this._swD = root.querySelector(".swd");
    this._lapsEl = root.querySelector(".laps");
    this._aNext = root.querySelector(".anext");
    EchoFocus.backdrop(this);
    root.querySelector(".root").insertAdjacentHTML("beforeend",'<echo-timer-overlay finished-only hidden></echo-timer-overlay>');
    root.querySelector(".p-sw").insertAdjacentHTML("beforeend",stopwatchFace());
    this._hand=root.querySelector(".secondsHand");
    this._mins=root.querySelector(".minutesHand");
    this._aRing = root.querySelector(".aring");
    this._aList = root.querySelector(".alist");
    var self = this;

    root.addEventListener("pointerdown", function () { self._touch(); }, true);
    root.addEventListener("click", function (ev) {
      if (self._config.tap_sound && ev.target.closest && ev.target.closest('[role="button"]')) Sound.tick();
    }, true);

    // tabs
    var segEl = root.querySelector(".seg");
    if (segEl) segEl.addEventListener("click", function (ev) {
      var t = ev.target.closest ? ev.target.closest(".sg") : null;
      if(t){
        self._adding=false;
        self._adj=null;
        const target=t.dataset.tab;
        if(target===self._tab && target==="timers")self._render();
        else self._setTab(target,true);
      }
    });
    root.querySelector(".add-alarm").addEventListener("click", function () { self._openSheet(null); });

    // stopwatch
    root.querySelector(".swb").addEventListener("click", function (ev) {
      var t = ev.target.closest ? ev.target.closest("[data-sw]") : null;
      if (t) self._swAction(t.getAttribute("data-sw"));
    });

    // alarms
    this._aList.addEventListener("click", function (ev) {
      var t = ev.target.closest ? ev.target.closest("[data-a]") : null;
      if (!t) return;
      var act = t.getAttribute("data-a");
      if (act === "retry") { self._alarmsLoad(true); return; }
      if (act === "template") { self._openSheet(null, alarmTemplates[t.dataset.preset]); return; }
      var a = self._alarms && self._alarms[parseInt(t.getAttribute("data-k"), 10)];
      if (!a) return;
      if (act === "del") { ev.stopPropagation(); self._alarmDelete(a); return; }
      if (self._swOpen) { self._swClose(); return; }               // a tap elsewhere closes an open row
      if (act === "toggle") { ev.stopPropagation(); self._alarmToggle(a); }
      else if (act === "edit" && !self._editing) self._openSheet(a);
    });
    this._bindSwipe();
    root.querySelector(".edit-alarms").addEventListener("click", function () {
      self._editing = !self._editing;
      self._swClose();
      self._paintAlarms();
    });
    this._bindVolume();
    this._aRing.addEventListener("click", function (ev) {
      var t = ev.target.closest ? ev.target.closest("[data-press]") : null;
      if (t && self._hass) self._hass.callService("button", "press", { entity_id: t.getAttribute("data-press") });
    });

    // timers
    this._mainEl.addEventListener("click", function (ev) {
      var t = ev.target.closest ? ev.target.closest("[data-act]") : null;
      if (!t) return;
      self._action(t.getAttribute("data-act"), t.getAttribute("data-id"), t);
    });
    this._otherEl.addEventListener("click", function (ev) {
      var t = ev.target.closest ? ev.target.closest("[data-oact]") : null, T = timers();
      var o = t && (self._others || []).filter(function (x) { return x.id === t.getAttribute("data-id"); })[0];
      if (!o || !T) return;
      var act = t.getAttribute("data-oact");
      T.controlOther(o, act).then(null, function (e) { self._toast("Couldn't " + act + " the " + o.room + " timer" + (e && e.message ? ": " + e.message : ".")); });
    });
    // Keep custom names through updates. Enter closes the keyboard.
    this._mainEl.addEventListener("input", function (ev) { if (ev.target.classList.contains("tname")) {self._tname = ev.target.value;self._pname="";self._paintAdder();} });
    this._mainEl.addEventListener("keydown", function (ev) { if (ev.key === "Enter" && ev.target.blur) ev.target.blur(); });
    this._mainEl.addEventListener("focusout", function () {
      setTimeout(function () { if (self._renderLater && !self._typing()) { self._renderLater = false; self._render(); } }, 0);
    });
    this._mainEl.addEventListener("input", function (ev) {
      if (!self._adj || !ev.target.matches(".atrack")) return;
      const index = Number(ev.target.value);
      self._setAdjustment(Math.sign(index) * ADJ[Math.abs(index)]);
    });

    var btnEls = root.querySelectorAll(".btn");
    for (var b = 0; b < btnEls.length; b++) {
      btnEls[b].addEventListener("click", function (ev) {
        var i = parseInt(ev.currentTarget.getAttribute("data-i"), 10);
        self._buttonTap(buttons[i]);
      });
    }
    this._built = true;
    this._pickTabOnShow();
  };

  EchoClockCard.prototype._buttonTap = function (btn) {
    if (!btn) return;
    var self = this;
    if (btn.action === "settings" || btn.action === "timer-settings") {
      var sc = {}, k;
      for (k in (btn.settings || {})) sc[k] = btn.settings[k];
      for (k in (self._config.settings || {})) sc[k] = self._config.settings[k];
      if (window.EchoShow && window.EchoShow.openSettings) window.EchoShow.openSettings(self, { alarm: sc });
      else window.EchoAlarmSettingsOpen(self, self._rootEl, sc);
    } else if (btn.navigation_path) {
      navigate(btn.navigation_path);
    } else if (btn.url) {
      window.open(btn.url, "_self");
    }
  };

  // ---------- tabs ----------

  EchoClockCard.prototype._setTab = function (id, user) {
    if (this._config.tabs.indexOf(id) === -1) id = this._config.tabs[this._config.tabs.length - 1];
    if (user && window.EchoShow && window.EchoShow.prefs) window.EchoShow.prefs.set("clock_tab", id);
    if (this._tab === id) return;
    this._tab = id;
    this._rootEl.setAttribute("data-tab", id);
    var sgs = this.shadowRoot.querySelectorAll(".sg");
    for (var i = 0; i < sgs.length; i++) {
      var on = sgs[i].getAttribute("data-tab") === id;
      if (on !== sgs[i].classList.contains("sel")) sgs[i].classList.toggle("sel");
    }
    if (id === "timers") { this._render(); this._volLoad(); }
    if (id === "stopwatch") this._paintSw();
    else this._swStopRaf();
    if (id === "alarms") this._alarmsShow();
    else if (this._editing) { this._editing = false; this._paintAlarms(); }
  };

  // Default to timers, including newly started voice timers and ringing timers.
  EchoClockCard.prototype._pickTabOnShow = function () {
    var items = this._hass ? this._timerItems() : [];
    var want = null;
    for (var i = 0; i < items.length; i++) {
      if (items[i].state === "done") want = "timers";
      if (items[i].state === "active" && items[i].duration && items[i].duration - this._left(items[i]) < 15) want = "timers";
    }
    if (!want) {
      var p = window.EchoShow && window.EchoShow.prefs ? window.EchoShow.prefs.get("clock_tab") : null;
      want = this._config.default_tab || (this._config.tabs.includes("timers")?"timers":p||this._config.tabs[0]);
    }

    this._tab = null;
    this._setTab(want, false);
  };

  EchoClockCard.prototype._badges = function () {
    var sgs = this.shadowRoot ? this.shadowRoot.querySelectorAll(".sg .bdg") : [];
    for (var i = 0; i < sgs.length; i++) {
      var id = sgs[i].parentNode.getAttribute("data-tab"), on = false, red = false;
      if (id === "timers") {
        (this._items || []).forEach(function (it) { on = true; if (it.state === "done") red = true; });
      } else if (id === "stopwatch") on = !!this._sw.start;
      else if (id === "alarms") { on = !!this._ringing; red = !!this._ringing; }
      if (on !== sgs[i].classList.contains("on")) sgs[i].classList.toggle("on");
      if (red !== sgs[i].classList.contains("red")) sgs[i].classList.toggle("red");
    }
  };

  EchoClockCard.prototype._toast = function (msg, actLabel, act) {
    var el = this._toastEl;
    if (!el) return;
    el.textContent = msg;
    if (actLabel) {
      var b = document.createElement("span");
      b.className = "tact";
      b.setAttribute("role", "button");
      b.textContent = actLabel;
      b.addEventListener("click", function () { el.classList.remove("on"); act(); });
      el.appendChild(b);
    }
    el.classList.add("on");
    if (this._toastT) clearTimeout(this._toastT);
    this._toastT = setTimeout(function () { el.classList.remove("on"); }, actLabel ? 6500 : 4200);
  };

  EchoClockCard.prototype._h24 = function () {
    if (this._config.time_format) return String(this._config.time_format) === "24";
    var loc = this._hass && this._hass.locale;
    if (loc && loc.time_format === "24") return true;
    if (loc && loc.time_format === "12") return false;
    try {
      return !/[ap]m/i.test(new Date(2020, 0, 1, 15).toLocaleTimeString((loc && loc.language) || undefined));
    } catch (e) { return false; }
  };

  // ---------- stopwatch ----------

  EchoClockCard.prototype._swAction = function (which) {
    var s = this._sw, now = Date.now();
    if (which === "right") {
      if (s.start) { s.acc += now - s.start; s.start = null; }
      else s.start = now;
    } else if (s.start) {
      var sum = 0;
      s.laps.forEach(function (l) { sum += l; });
      s.laps.push(swElapsed(s) - sum);
    } else if (s.acc > 0) {
      s.acc = 0; s.laps = [];
    }
    swSave(s);
    this._paintSw();
    this._badges();
  };

  EchoClockCard.prototype._swStopRaf = function () {
    if (this._swRaf) { cancelAnimationFrame(this._swRaf); this._swRaf = null; }
  };

  EchoClockCard.prototype._paintSw = function () {
    if (!this._built) return;
    var s = this._sw, self = this;
    var left = this.shadowRoot.querySelector('[data-sw="left"]'), right = this.shadowRoot.querySelector('[data-sw="right"]');
    var el = swElapsed(s);
    left.textContent = s.start || !el ? "Lap" : "Reset";
    left.className = "circ grey" + (!s.start && !el ? " off" : "");
    right.textContent = s.start ? "Ⅱ  Pause" : el ? "Resume" : "Start";
    this.shadowRoot.querySelector(".swStatus").textContent = s.start ? "●  Running    ·    Lap " + (s.laps.length+1) : el ? "Paused" : "Ready";
    right.className = "circ " + (s.start ? "red" : "green");
    // laps: the running lap on top, then the finished ones newest first
    var sum = 0, best = -1, worst = -1, h = "";
    s.laps.forEach(function (l, i) {
      sum += l;
      if (best < 0 || l < s.laps[best]) best = i;
      if (worst < 0 || l > s.laps[worst]) worst = i;
    });
    var cumulative = sum;
    if (el > 0 || s.start) h += '<div class="lap cur"><span class="ln">Lap ' + (s.laps.length + 1) + '</span><span class="lt"></span><span></span><span class="sum"></span></div>';
    for (var i = s.laps.length - 1; i >= 0; i--) {
      var cls = s.laps.length > 1 ? (i === best ? " best" : i === worst ? " worst" : "") : "";
      h += '<div class="lap' + cls + '"><span class="ln">Lap ' + (i + 1) + "</span><span>" + fmtSw(s.laps[i]) + "</span><small>" + (cls===" best"?"Fastest":cls===" worst"?"Slowest":"") + "</small><span>" + fmtSw(cumulative) + "</span></div>";
      cumulative -= s.laps[i];
    }
    if (!h) h = '<div class="lapnone">Tap Start, then Lap to<br>split the time</div>';
    this._lapsEl.innerHTML = h;
    this._swCurLap = this._lapsEl.querySelector(".lap.cur .lt");
    const currentTotal = this._lapsEl.querySelector(".sum");
    this._swSum = sum;
    function frame() {
      var ES = window.EchoShow;
      if (ES && ES.resting && ES.resting()) {      // behind the screensaver: carry on when it goes
        self._swRaf = null;
        ES.onWake(function () { if (!self._swRaf && self.isConnected && self._tab === "stopwatch") frame(); });
        return;
      }
      var e = swElapsed(self._sw);
      var t = fmtSw(e);
      if (self._swD.textContent !== t) {
        self._swD.firstChild.nodeValue = t.slice(0,-3);
        self._swD.lastChild.textContent = t.slice(-3);
        if(currentTotal) currentTotal.textContent = t;
        self._hand.setAttribute("transform","rotate("+((e%60000)*.006)+")");
        self._mins.setAttribute("transform","rotate("+((e%3600000)*.0001)+")");
        var long = t.length > 8;
        if (long !== self._swD.classList.contains("long")) self._swD.classList.toggle("long");
      }
      if (self._swCurLap) self._swCurLap.textContent = fmtSw(e - self._swSum);
      self._swRaf = self._sw.start && self._tab === "stopwatch" ? requestAnimationFrame(frame) : null;
    }
    this._swStopRaf();
    frame();
  };

  // ---------- alarms (Kiosk Satellite) ----------

  EchoClockCard.prototype._kiosk = function () {
    return this._config.kiosk || this._display || "";
  };

  EchoClockCard.prototype._alarmScript = function () {
    var h = this._hass;
    if (this._config.alarm_script) return this._config.alarm_script;
    if (h && h.user && h.user.is_admin === false && h.states["script.kiosk_satellite_alarms"]) return "script.kiosk_satellite_alarms";
    return null;
  };

  EchoClockCard.prototype._cacheKey = function () { return "echo-clock-alarms:" + this._kiosk().toLowerCase(); };

  // One request at a time, like the kiosk itself handles them.
  EchoClockCard.prototype._req = function (data) {
    var self = this;
    var p = this._aq.then(function () {
      if (!self._hass || !self._hass.connection) return { ok: false, error: "offline" };
      return alarmRequest(self._hass, self._kiosk(), data, self._alarmScript());
    });
    this._aq = p.then(function () {}, function () {});
    return p;
  };

  EchoClockCard.prototype._errText = function (r) {
    var e = (r && r.error) || "";
    if (e === "offline") return "Home Assistant isn’t connected. Alarms still ring; changes need a connection.";
    if (e === "timeout" || /No kiosk answered/i.test(e)) {
      return "“" + this._kiosk() + "” didn’t answer. In Kiosk Satellite, Settings › Home Assistant needs a token from an administrator user, and the name must match this display.";
    }
    if (r && r.refused) return "This dashboard’s user can’t send alarm requests. Use an administrator, or create a script from Kiosk Satellite’s alarms blueprint and set alarm_script on the card.";
    if (e === "duplicate") return "There’s already an alarm at that time on those days.";
    if (/several alarms match/i.test(e)) return "More than one alarm has that time. Give them different labels, or change it in the display’s own alarm list.";
    if (/no matching alarm/i.test(e)) return "That alarm is gone already.";
    return e || "Something went wrong.";
  };

  // Show what we know right away (cached), then ask the kiosk.
  EchoClockCard.prototype._alarmsShow = function () {
    if (!this._built || !this._config.alarms || !this._config.tabs.includes("alarms")) return;
    if (this._alarms === null) {
      try {
        var c = JSON.parse(window.localStorage.getItem(this._cacheKey()) || "null");
        if (c && c.alarms) { this._alarms = c.alarms; this._alarmsStale = true; }
      } catch (e) { /* ignore */ }
    }
    this._paintAlarms();
    if (!this._lastLoad || Date.now() - this._lastLoad > 20000) this._alarmsLoad(false);
    if(this._tab==="alarms" || this._tab==="timers")this._volLoad();
    var self = this;
    if (!this._nextT) this._nextT = every(function () {
      if (!self.isConnected) { stopEvery(self._nextT); self._nextT = null; return; }
      self._paintNext();
    }, 30000);
  };

  EchoClockCard.prototype._alarmsLoad = function (force) {
    var self = this;
    if (!this._kiosk() || !this._hass) { this._paintAlarms(); return; }
    if (this._loading && !force) return;
    this._loading = true;
    this._lastLoad = Date.now();
    if (force) { this._alarmErr = null; this._paintAlarms(); }
    this._req({ action: "list" }).then(function (r) {
      self._loading = false;
      if (r && r.ok && r.alarms) {
        self._alarms = r.alarms.slice().sort(function (a, b) { return a.time < b.time ? -1 : a.time > b.time ? 1 : 0; });
        self._alarmsStale = false;
        self._alarmErr = null;
        try { window.localStorage.setItem(self._cacheKey(), JSON.stringify({ at: Date.now(), alarms: self._alarms })); } catch (e) { /* ignore */ }
      } else {
        self._alarmErr = self._errText(r);
        self._alarmsStale = true;
      }
      self._paintAlarms();
    });
  };

  // Any change from voice, the kiosk screen or the remote admin shows up here too.
  EchoClockCard.prototype._subscribeAlarmEvents = function () {
    var self = this, h = this._hass;
    if (this._alarmUnsub || !h || !h.connection || !this._config || !this._config.alarms) return;
    if (h.user && h.user.is_admin === false) return;   // HA only lets admins follow custom events
    this._alarmUnsub = h.connection.subscribeEvents(function () {
      if (self._evT) clearTimeout(self._evT);
      self._evT = setTimeout(function () { if (!self._sheet) self._alarmsLoad(true); else self._lastLoad = 0; }, 600);
    }, "esphome.kiosk_satellite_alarm");
    if (this._alarmUnsub && this._alarmUnsub.catch) this._alarmUnsub.catch(function () { self._alarmUnsub = null; });
  };

  EchoClockCard.prototype._fmtTime = function (hhmm, html) {
    var m = /^(\d{1,2}):(\d{2})/.exec(hhmm || "");
    if (!m) return esc(hhmm);
    var h = parseInt(m[1], 10);
    if (this._h24()) return (h < 10 ? "0" : "") + h + ":" + m[2];
    var ap = h >= 12 ? "PM" : "AM";
    h = h % 12; if (h === 0) h = 12;
    return h + ":" + m[2] + (html ? "<small>" + ap + "</small>" : " " + ap);
  };

  // Snapshot for the bedside view. Keep the kiosk protocol and date parsing here.
  EchoClockCard.prototype.bedsideAlarm = function () {
    const h = this._hass, slug = this._devSlug, ES = window.EchoShow;
    const entity = (domain, suffix) => slug && ES.devEnt(h, slug, domain, suffix);
    const snooze = entity("sensor", "alarm_snoozed_until");
    const enabled = (this._alarms || []).filter(a => a.on);
    const next = enabled.map(a => parseNextRing(a.next_ring)).filter(t => t > Date.now()).sort((a,b) => a-b)[0];
    return { next, stale: this._alarmsStale || h.connected === false,
      unknown: !this._alarms || (enabled.length > 0 && !next), ringing: this._ringing,
      until: Date.parse(h.states[snooze]?.state), stop: entity("button", "stop_alarm"),
      snooze: entity("button", "snooze_alarm") };
  };
  EchoClockCard.prototype.refreshAlarms = function () { if (!this._sheet) this._alarmsLoad(false); };

  EchoClockCard.prototype._paintNext = function () {
    var el = this._aNext, list = this._alarms || [], best = 0, bestA = null;
    list.forEach(function (a) {
      if (!a.on) return;
      var t = parseNextRing(a.next_ring);
      if (t && (!best || t < best)) { best = t; bestA = a; }
    });
    var h = "";
    if (bestA && best > Date.now() - 60000) {
      h = '<ha-icon icon="mdi:alarm"></ha-icon><span>Next alarm <b>' + dayWord(best) + " " + this._fmtTime(bestA.time) + "</b> · " + fmtIn(best - Date.now()) + "</span>";
    } else if (list.length) {
      h = '<ha-icon icon="mdi:alarm-off"></ha-icon><span>No alarms on</span>';
    }
    if (this._alarmsStale && list.length) h += '<span class="off"><ha-icon icon="mdi:cloud-off-outline"></ha-icon>Last known list</span>';
    else if (this._loading) h += '<span class="off">Updating…</span>';
    this._nextSummary = h;
    var next = this.shadowRoot.querySelector(".nextSummary");
    if (next && next._summary !== h) { next.innerHTML = h; next._summary = h; }
    if (bestA && best > Date.now() - 60000)
      h =
        "<strong>" +
        this._fmtTime(bestA.time, true) +
        "</strong><div><small>Next alarm</small>" +
        esc(bestA.label || "Alarm") +
        "<span>" +
        dayWord(best) +
        " · " +
        fmtIn(best - Date.now()) +
        (this._alarmsStale ? " · Last known list" : "") +
        "</span></div>";

    if (el.getAttribute("data-h") !== h) { el.innerHTML = h; el.setAttribute("data-h", h); }
  };

  EchoClockCard.prototype._paintAlarms = function () {
    if (!this._built) return;
    var list = this._alarms, h = "", self = this;
    if (!this._kiosk()) {
      h = '<div class="aempty"><ha-icon icon="mdi:tablet"></ha-icon><b>Not on a Kiosk Satellite display</b>' +
        '<div class="msg">Alarms live on the tablet. Open this page on the Echo Show, or set <b>kiosk:</b> on the card to the Kiosk Satellite device name.</div></div>';
    } else if (list === null) {
      h = this._alarmErr
        ? '<div class="aempty"><ha-icon icon="mdi:alarm-note-off"></ha-icon><b>Can’t reach the alarms</b><div class="msg">' + esc(this._alarmErr) + '</div><div class="retry" role="button" data-a="retry">Try again</div></div>'
        : '<div class="aempty"><ha-icon icon="mdi:alarm"></ha-icon><div class="msg">Loading alarms…</div></div>';
    } else if (!list.length) {
      h = '<div class="quietMorning"><div class="alarmNow">'+this._fmtTime(fmtHM(Date.now()),true)+'</div>'+
        '<h2>No alarms set</h2><button class="createAlarm" data-a="template">'+EchoFocus.icon("plus",34)+'New alarm</button></div>'+
        '<div class="alarmPresets">'+alarmTemplates.map((preset,i)=>
          '<button data-a="template" data-preset="'+i+'"><span>'+preset.label+'</span><b>'+this._fmtTime(preset.time,true)+'</b>'+EchoFocus.icon("chevron-right",30)+'</button>'
        ).join("")+'</div>'+
        (this._alarmErr ? '<button class="retry" data-a="retry">'+esc(this._alarmErr)+' · Try again</button>' : "");
    } else {
      list.forEach(function (a, k) {
        var d = daysText(daysOf(a));
        var lb = a.label || "Alarm";
        const repeats = d ? ["mon","tue","wed","thu","fri","sat","sun"].map(day =>
          '<span class="'+(daysOf(a).includes(day) ? "chosen" : "")+'">'+DAY_SHORT[day][0]+'</span>').join("") : "Once";
        h += '<div class="aw" data-k="' + k + '"><div class="adel" role="button" data-a="del" data-k="' + k + '"><ha-icon icon="mdi:delete-outline"></ha-icon>Delete</div>' +
          '<div class="arow' + (a.on ? "" : " off") + (self._alarmBusy[a.time + "|" + (a.label || "")] ? " busy" : "") + '" role="button" data-a="edit" data-k="' + k + '">' +
          '<div class="ax" role="button" data-a="del" data-k="' + k + '"><ha-icon icon="mdi:close-circle"></ha-icon></div>' +
          '<div class="ab"><div class="tm">' + self._fmtTime(a.time, true) + '</div><div class="lb">' + esc(lb) + '</div></div><div class="weekdays" aria-label="'+esc(d || "Once")+'">'+repeats+'</div>' +
          '<div class="sw' + (a.on ? " on" : "") + '" role="switch" data-a="toggle" data-k="' + k + '"></div></div></div>';
      });
    }
    if (!list || !list.length) this._editing = false;
    this._aList.className = "alist" + (!list || list.length < 3 ? " one" : "") + (this._editing ? " editing" : "");
    this._aList.classList.toggle("quiet",!!(list && !list.length && this._kiosk()));
    if (this._alarmHTML !== h) {
      this._alarmHTML = h;
      this._aList.innerHTML = h;
      this._swOpen = null;
    }
    var eb = this.shadowRoot.querySelector(".edit-alarms");
    if (eb) {
      eb.textContent = this._editing ? "Done" : "Edit";
      var has = !!(list && list.length);
      if (has !== eb.classList.contains("has")) eb.classList.toggle("has");
    }
    this._paintNext();
    this._badges();
  };

  // Ringing / snoozed, from the kiosk's ESPHome entities.
  EchoClockCard.prototype._alarmState = function () {
    var self = this, h = this._hass, ES = window.EchoShow;
    if (!h || !this._built || !ES || !ES.deviceSlug) return;
    if (this._devSlug === undefined) {
      this._devSlug = null;
      ES.deviceSlug(h).then(function (s) { self._devSlug = s || null; self._alarmState(); });
      return;
    }
    var slug = this._devSlug, ring = null, snooze = null, stopB = null, snoozeB = null;
    if (slug) {
      ring = h.states[ES.devEnt(h, slug, "binary_sensor", "alarm_ringing")];
      snooze = h.states[ES.devEnt(h, slug, "sensor", "alarm_snoozed_until")];
      if (ring?.state === "on" || Date.parse(snooze?.state) > Date.now()) {
        stopB = ES.devEnt(h, slug, "button", "stop_alarm");
        snoozeB = ES.devEnt(h, slug, "button", "snooze_alarm");
      }
    }
    var ringing = !!(ring && ring.state === "on");
    var snoozedTs = snooze && snooze.state && !/unknown|unavailable/.test(snooze.state) ? Date.parse(snooze.state) : 0;
    var html = "";
    if (ringing) {
      html = '<ha-icon icon="mdi:alarm-bell"></ha-icon><div class="at">Alarm ringing</div>' +
        (snoozeB ? '<div class="abtn" role="button" data-press="' + esc(snoozeB) + '">Snooze</div>' : "") +
        (stopB ? '<div class="abtn stop" role="button" data-press="' + esc(stopB) + '">Stop</div>' : "");
    } else if (snoozedTs > Date.now()) {
      html = '<ha-icon icon="mdi:alarm-snooze"></ha-icon><div class="at">Snoozed until ' + this._fmtTime(fmtHM(snoozedTs)) + "</div>" +
        (stopB ? '<div class="abtn stop" role="button" data-press="' + esc(stopB) + '">Stop</div>' : "");
    }
    if (this._aRing.getAttribute("data-h") !== html) {
      this._aRing.innerHTML = html;
      this._aRing.setAttribute("data-h", html);
      this._aRing.className = "aring" + (html ? " on" : "");
    }
    if (ringing !== !!this._ringing) {
      this._ringing = ringing;
      if (ringing && this._adj) {
        this._adj = null;
        this._render();
      }
      if (!ringing && this._wasRinging) this._lastLoad = 0;   // a one-time alarm turned itself off
      this._wasRinging = ringing;
      this._badges();
    }
  };

  function fmtHM(ts) {
    var d = new Date(ts);
    return (d.getHours() < 10 ? "0" : "") + d.getHours() + ":" + (d.getMinutes() < 10 ? "0" : "") + d.getMinutes();
  }

  // ----- swipe to delete -----

  EchoClockCard.prototype._swClose = function () {
    var w = this._swOpen;
    this._swOpen = null;
    if (!w) return;
    w.scrollTo({left:0, behavior:"instant"});
  };

  EchoClockCard.prototype._bindSwipe = function () {
    this._aList.addEventListener("scroll", ev => {
      const row = ev.target;
      if (!row.classList.contains("aw")) return;
      if (row.scrollLeft > 0) {
        if (this._swOpen !== row) this._swClose();
        this._swOpen = row;
      } else if (this._swOpen === row) this._swOpen = null;
    }, {capture:true, passive:true});
  };

  // ----- delete, with Undo -----

  EchoClockCard.prototype._alarmDelete = function (a) {
    var self = this, key = a.time + "|" + (a.label || "");
    if (this._alarmBusy[key]) return;
    this._alarmBusy[key] = true;
    this._swOpen = null;
    var copy = { time: a.time, days: daysOf(a).slice(), label: a.label || "", on: a.on };
    this._req({ action: "delete", time: a.time, label: a.label || "" }).then(function (r) {
      delete self._alarmBusy[key];
      if (r && r.ok) {
        if (self._alarms) self._alarms = self._alarms.filter(function (x) { return x !== a; });
        self._paintAlarms();
        self._toast((copy.label || "Alarm") + " at " + self._fmtTime(copy.time) + " deleted.", "Undo", function () { self._alarmRestore(copy); });
      } else {
        self._toast(self._errText(r));
        self._paintAlarms();
      }
      self._alarmsLoad(true);
    });
  };

  EchoClockCard.prototype._alarmRestore = function (c) {
    var self = this;
    this._req({ action: "set", time: c.time, days: c.days, label: c.label }).then(function (r) {
      if (r && r.ok && !c.on) return self._req({ action: "turn_off", time: c.time, label: c.label });
      return r;
    }).then(function (r) {
      if (r && r.ok === false) self._toast(self._errText(r));
      self._alarmsLoad(true);
    });
  };

  // ----- alarm volume (Kiosk Satellite's alarms.volume, through shell_command.echo_kiosk) -----

  EchoClockCard.prototype._ksAvail = function () {
    var sv = this._hass && this._hass.services;
    return !!(sv && sv.shell_command && sv.shell_command.echo_kiosk) && !!this._kiosk();
  };

  EchoClockCard.prototype._ksCall = function (op, data) {
    var kiosk = (this._kiosk() + " " + (this._devSlug || "")).trim();
    return this._hass.callWS({ type: "call_service", domain: "shell_command", service: "echo_kiosk", service_data: { kiosk: kiosk, op: op, data: data || {} }, return_response: true })
      .then(function (r) {
        try { return JSON.parse(((r && r.response) || {}).stdout || ""); } catch (e) { return { ok: false }; }
      }, function () { return { ok: false }; });
  };

  EchoClockCard.prototype._volLoad = function () {
    var self = this;
    if (!this._ksAvail()) { this._paintVol(); return; }
    if (this._volBusy || (this._volAt && Date.now() - this._volAt < 15000)) { this._paintVol(); return; }
    this._volBusy = true;
    this._ksCall("get").then(function (r) {
      self._volBusy = false;
      self._volAt = Date.now();
      if (r && r.ok && r.settings) {
        self._vol = Math.round((parseFloat(r.settings["alarms.volume"]) || 0.7) * 100);
        self._timerVolume = r.settings["voice_chimes.alert_volume"];
        self._paintTimerVolume();
        self._volTone = r.settings["alarms.tone"] || "";
      }
      self._paintVol();
    });
  };

  EchoClockCard.prototype._paintTimerVolume = function () {
    if (this._timerVolume == null) return;
    this._mainEl.querySelectorAll(".volQuick span").forEach(el => {
      el.textContent = EchoShow.timerLevel(this._timerVolume) + "%";
    });
  };
  EchoClockCard.prototype._editTimerVolume = async function () {
    if (this._timerVolume == null) {
      this._volLoad();
      this._toast("Timer volume unavailable. Try again shortly.");
      return;
    }
    const sheet = document.createElement("dialog");
    sheet.className = "recall timerVolume";
    sheet.innerHTML = '<h2>Timer volume</h2><strong></strong><input aria-label="Timer volume" type="range" min="0" max="100">' +
      '<div><button>Cancel</button><button class="save">Done</button></div>';
    this._mainEl.append(sheet);
    const input = sheet.querySelector("input"), save = sheet.querySelector(".save");
    input.value = EchoShow.timerLevel(this._timerVolume);
    input.oninput = () => { sheet.querySelector("strong").textContent = EchoShow.timerLevel(EchoShow.timerGain(+input.value)) + "%"; };
    input.oninput();
    sheet.querySelector("button").onclick = () => sheet.close();
    sheet.onclose = () => { sheet.remove(); this._render(); };
    save.onclick = async () => {
      const key = "voice_chimes.alert_volume", gain = EchoShow.timerGain(+input.value);
      if (+input.value === EchoShow.timerLevel(this._timerVolume)) { sheet.close(); return; }
      save.disabled = true;
      const result = await this._ksCall("set", { [key]: gain });
      if (result?.ok && result.settings?.[key] === gain) this._timerVolume = gain;
      else this._toast("Could not save timer volume.");
      this._paintTimerVolume();
      sheet.close();
    };
    sheet.showModal();
  };

  EchoClockCard.prototype._paintVol = function () {
    var el = this.shadowRoot && this.shadowRoot.querySelector(".avol");
    if (!el) return;
    var show = this._ksAvail() && this._vol !== undefined;
    if (show !== el.classList.contains("on")) el.classList.toggle("on");
    if (!show) return;
    var v = this._volDrag !== undefined ? this._volDrag : this._vol;
    const step=Math.max(1,Math.min(7,Math.round(v*7/100)));
    el.querySelector(".vfill").style.transform="scaleX("+((step-1)/6)+")";
    el.querySelector(".vv").textContent=step===1?"Mute":(step-1)+" / 6";
    const input = el.querySelector(".nativeRange");
    if (input.valueAsNumber !== step - 1) input.value = step - 1;
    input.setAttribute("aria-valuetext", step === 1 ? "Mute" : (step-1)+" of 6");
    el.classList.toggle("low",step===1);
    el.querySelector(".vl").textContent="Alarm volume";
    el.querySelector(".grip").style.left=((step-1)*100/6)+"%";
  };

  EchoClockCard.prototype._bindVolume = function () {
    const self = this, el = this.shadowRoot.querySelector(".avol");
    const input = el.querySelector(".nativeRange");
    const levels = [15,25,40,55,70,85,100];
    input.addEventListener("input", () => {
      self._volDrag = levels[input.valueAsNumber];
      self._paintVol();
    });
    input.addEventListener("change", () => {
      const v = levels[input.valueAsNumber];
      input.disabled = true;
      self._volDrag = undefined;
      if (v === undefined) return;
      self._vol = v;
      self._paintVol();
      el.classList.add("wait");
      // Save, then play the tone once at the new volume so you can hear it.
      self._ksCall("set", { "alarms.volume": v / 100 }).then(function (r) {
        el.classList.remove("wait");
        input.disabled = false;
        if (!r || !r.ok) { self._toast("The tablet didn\u2019t take the new volume."); self._volAt = 0; self._volLoad(); return; }
        self._volAt = Date.now();
        if (v > 20) self._ksCall("test", { tone: self._volTone || "builtin" });
      });
    });
    input.addEventListener("pointercancel", () => {
      self._volDrag = undefined;
      self._paintVol();
    });
    el.querySelector(".vtest").addEventListener("click", function () {
      self._ksCall("test", { tone: self._volTone || "builtin" });
    });
  };

  EchoClockCard.prototype._alarmToggle = function (a) {
    var self = this, key = a.time + "|" + (a.label || "");
    if (this._alarmBusy[key]) return;
    this._alarmBusy[key] = true;
    var was = a.on;
    a.on = !was;                      // show it at once
    this._paintAlarms();
    this._req({ action: was ? "turn_off" : "turn_on", time: a.time, label: a.label || "" }).then(function (r) {
      delete self._alarmBusy[key];
      if (r && r.ok) {
        if (r.alarm) for (var k in r.alarm) a[k] = r.alarm[k];
        if (!r.alarm || r.alarm.next_ring === undefined) delete a.next_ring;
        if (a.on && a.next_ring) self._toast("Alarm set for " + dayWord(parseNextRing(a.next_ring)).toLowerCase() + " " + self._fmtTime(a.time) + ", " + fmtIn(parseNextRing(a.next_ring) - Date.now()) + ".");
      } else {
        a.on = was;
        self._toast(self._errText(r));
      }
      self._paintAlarms();
      self._alarmsLoad(true);
    });
  };

  // ----- alarm editor sheet -----

  const alarmTemplates = [
    {label:"Once",time:"07:00",days:[]},
    {label:"Weekdays",time:"06:30",days:["mon","tue","wed","thu","fri"]},
    {label:"Weekends",time:"08:00",days:["sat","sun"]}
  ];
  EchoClockCard.prototype._openSheet = function (a, preset) {
    if (this._sheet) return;
    if (!this._kiosk()) { this._toast("This isn’t a Kiosk Satellite display."); return; }
    var self = this, h24 = this._h24();
    var hh = 7, mm = 0;
    const initial = a || preset;
    if (initial) {
      var m = /^(\d{1,2}):(\d{2})/.exec(initial.time || "");
      if (m) { hh = parseInt(m[1], 10); mm = parseInt(m[2], 10); }
    }
    var st = { days: daysOf(initial).slice(), label: a ? a.label || "" : "" };
    var sh = document.createElement("div");
    sh.className = "sheet";
    var dchips = "";
    for (var i = 1; i <= 7; i++) {
      var d = DAY_KEYS[i % 7];   // Monday first
      dchips += '<div class="dchip" role="button" data-day="' + d + '">' + DAY_LETTER[i % 7] + "</div>";
    }
    sh.innerHTML = '<div class="sbox"><div class="shd"><div class="sbtn" role="button" data-s="cancel">Cancel</div>' +
      "<h2>" + (a ? "Edit Alarm" : "Add Alarm") + '</h2><div class="sbtn save" role="button" data-s="save">Save</div></div>' +
      '<div class="sbody"><div class="wheels"></div><div class="sopts">' +
      '<div><div class="olbl">Repeat</div><div class="days">' + dchips + '</div>' +
      '<div class="qdays"><div class="chip" role="button" data-q="once">Once</div><div class="chip" role="button" data-q="wk">Weekdays</div>' +
      '<div class="chip" role="button" data-q="we">Weekends</div><div class="chip" role="button" data-q="all">Every day</div></div></div>' +
      '<div><div class="olbl">Label</div><input class="lin" maxlength="40" placeholder="Alarm" value="' + esc(st.label) + '"></div>' +
      '<div class="serr"></div>' +
      '<div class="srow">' + (a ? '<div class="sdel" role="button" data-s="delete"><ha-icon icon="mdi:delete-outline"></ha-icon>Delete</div>' : "") +
      '<div class="snote">Sound, volume, snooze and sunrise follow the display’s Alarm settings in Kiosk Satellite.</div></div>' +
      "</div></div></div>";
    this._rootEl.appendChild(sh);
    this._sheet = sh;

    // wheels: hour, minute (and AM/PM)
    var wh = sh.querySelector(".wheels");
    var hourW, minW, apW = null;
    if (h24) {
      hourW = new TimeWheel({ values: range(0, 23, true), index: hh });
    } else {
      hourW = new TimeWheel({ values: range(1, 12), index: ((hh + 11) % 12) });
      apW = new TimeWheel({ values: ["AM", "PM"], index: hh >= 12 ? 1 : 0, loop: false, cls: "ampm" });
    }
    minW = new TimeWheel({ values: range(0, 59, true), index: mm });
    wh.appendChild(hourW.el);
    wh.appendChild(minW.el);
    if (apW) wh.appendChild(apW.el);
    var wheels = [hourW, minW].concat(apW ? [apW] : []);
    wheels.forEach(w => w.init());

    var input = sh.querySelector(".lin"), err = sh.querySelector(".serr");
    // HA's keyboard shortcuts must not eat the typing.
    ["keydown", "keyup", "keypress"].forEach(function (t) { input.addEventListener(t, function (ev) { ev.stopPropagation(); }); });
    input.addEventListener("pointerdown", function (ev) { ev.stopPropagation(); });

    function paintDays() {
      var set = {};
      st.days.forEach(function (d) { set[d] = 1; });
      var ds = sh.querySelectorAll(".dchip");
      for (var i = 0; i < ds.length; i++) {
        var on = !!set[ds[i].getAttribute("data-day")];
        if (on !== ds[i].classList.contains("on")) ds[i].classList.toggle("on");
      }
      var q = !st.days.length ? "once" : daysText(st.days) === "Weekdays" ? "wk" : daysText(st.days) === "Weekends" ? "we" : st.days.length === 7 ? "all" : "";
      var qs = sh.querySelectorAll(".qdays .chip");
      for (var j = 0; j < qs.length; j++) {
        var sel = qs[j].getAttribute("data-q") === q;
        if (sel !== qs[j].classList.contains("sel")) qs[j].classList.toggle("sel");
      }
    }
    paintDays();

    function timeStr() {
      var hr = hourW.value(), mn = minW.value();
      if (!h24) hr = (hr + 1) % 12 + (apW.value() === 1 ? 12 : 0);
      return (hr < 10 ? "0" : "") + hr + ":" + (mn < 10 ? "0" : "") + mn;
    }
    function busy(on) {
      var bs = sh.querySelectorAll(".sbtn.save,.sdel");
      for (var i = 0; i < bs.length; i++) if (on !== bs[i].classList.contains("wait")) bs[i].classList.toggle("wait");
    }

    sh.addEventListener("click", function (ev) {
      var t = ev.target.closest ? ev.target.closest("[data-s],[data-day],[data-q]") : null;
      if (!t) { if (ev.target === sh) self._closeSheet(); return; }
      if (t.hasAttribute("data-day")) {
        var dd = t.getAttribute("data-day"), ix = st.days.indexOf(dd);
        if (ix === -1) st.days.push(dd); else st.days.splice(ix, 1);
        st.days = DAY_KEYS.filter(function (k) { return st.days.indexOf(k) !== -1; });
        paintDays();
        return;
      }
      if (t.hasAttribute("data-q")) {
        var q = t.getAttribute("data-q");
        st.days = q === "once" ? [] : q === "wk" ? ["mon", "tue", "wed", "thu", "fri"] : q === "we" ? ["sat", "sun"] : DAY_KEYS.slice();
        st.days = DAY_KEYS.filter(function (k) { return st.days.indexOf(k) !== -1; });
        paintDays();
        return;
      }
      var s = t.getAttribute("data-s");
      if (s === "cancel") { self._closeSheet(); return; }
      err.textContent = "";
      busy(true);
      var label = input.value.replace(/\s+/g, " ").trim();
      var time = timeStr();
      var steps = [];
      if (a && (s === "delete" || time !== a.time || label !== (a.label || "") || daysText(st.days) !== daysText(daysOf(a)))) {
        // No edit on the kiosk side: an edit is delete + set (as Kiosk Satellite's own docs suggest).
        steps.push({ action: "delete", time: a.time, label: a.label || "" });
      }
      if (s === "save" && (!a || steps.length || !a.on)) steps.push({ action: "set", time: time, days: st.days, label: label });
      var last = null, chain = Promise.resolve({ ok: true });
      steps.forEach(function (stp) {
        chain = chain.then(function (r) {
          if (r && r.ok === false) return r;
          return self._req(stp).then(function (rr) { last = rr; return rr; });
        });
      });
      chain.then(function (r) {
        busy(false);
        if (r && r.ok === false) { err.textContent = self._errText(r); self._alarmsLoad(true); return; }
        self._closeSheet();
        if (s === "save" && last && last.alarm && last.alarm.next_ring) {
          var t2 = parseNextRing(last.alarm.next_ring);
          self._toast("Alarm set for " + dayWord(t2).toLowerCase() + " " + self._fmtTime(time) + ", " + fmtIn(t2 - Date.now()) + ".");
        } else if (s === "delete") self._toast("Alarm deleted.");
        self._alarmsLoad(true);
      });
    });
  };

  EchoClockCard.prototype._closeSheet = function () {
    if (!this._sheet) return;
    if (this._sheet.parentNode) this._sheet.parentNode.removeChild(this._sheet);
    this._sheet = null;
  };

  // ---------- timers (this display's Kiosk Satellite timers) ----------

  EchoClockCard.prototype._timersOn = function () {
    var T = timers(), self = this;
    if (!T || this._tmUnsub) return;
    this._tmUnsub = T.subscribe(function () { if (self._built) self._update(); });
    if (this._config && this._config.other_timers === false) return;
    this._otUnsub = T.subscribeOthers(function () { if (self._built) self._update(); });
  };

  // The list as the tiles need it: { id, name (label), state: active/paused/done, duration, t (store item) }.
  EchoClockCard.prototype._timerItems = function () {
    var T = timers();
    if (!T) return [];
    var order = { done: 0, active: 1, paused: 2 };
    return T.list().map(function (t) {
      return { id: t.id, name: T.label(t), state: t.finished ? "done" : t.active ? "active" : "paused", duration: t.total, t: t };
    }).sort(function (a, b) { return order[a.state] - order[b.state] || T.left(a.t)-T.left(b.t); });
  };

  EchoClockCard.prototype._item = function (id) {
    var items = this._items || [];
    for (var i = 0; i < items.length; i++) if (items[i].id === id) return items[i];
    return null;
  };

  EchoClockCard.prototype._left = function (it) {
    var T = timers();
    return it && T ? T.left(it.t) : 0;
  };

  EchoClockCard.prototype._update = function () {
    if (!this._hass) return;
    var T = timers(), items = this._timerItems();
    var status = T ? T.status(this._hass) : "none";
    var sig = status + JSON.stringify(items.map(function (x) { return [x.id, x.name, x.state, x.duration, Math.round(x.t.ends / 1000), x.state === "paused" ? Math.round(x.t.left) : 0]; }));
    if (sig !== this._sig) {
      var wasDone = (this._items || []).some(function (x) { return x.state === "done"; });
      if (this._sig) this._touch();
      this._sig = sig;
      this._status = status;
      this._items = items;
      if (this._adj) {
        var a = this._item(this._adj.id);
        if (!a || a.state === "done") this._adj = null;
      }
      var nowDone = items.some(function (x) { return x.state === "done"; });
      if (nowDone && !wasDone) this._adj = null;
      if (nowDone && !wasDone && this._tab !== "timers" && !this._sheet) this._setTab("timers", false);
      else this._render();
      this._badges();
    }
    this._updateOthers();
    if (items.concat(this._others).some(function (x) { return x.state === "active" || x.active; })) this._startTick(); else this._stopTick();
  };

  // ---- the other kiosks' timers ----

  EchoClockCard.prototype._updateOthers = function () {
    var T = timers(), had = !!(this._others && this._others.length);
    this._others = T && this._otUnsub ? T.others() : [];
    var h = this._others.map(function (t) {
      var id = esc(t.id), btn = function (act, cls, icon) {
        return '<div class="rb ' + cls + '" role="button" data-oact="' + act + '" data-id="' + id + '"><ha-icon icon="mdi:' + icon + '"></ha-icon></div>';
      };
      return '<div class="ot ' + (t.finished ? "done" : t.active ? "active" : "paused") + '"><div class="ow"><div class="or">' + esc(t.room) + '</div><div class="on">' + esc(T.label(t)) + "</div></div>" +
        '<div class="oc"></div>' + (t.finished ? "" : (t.active ? btn("pause", "pause", "pause") : btn("resume", "play", "play")) + btn("cancel", "", "close")) + "</div>";
    }).join("");
    if (h !== this._otherH) { this._otherH = h; this._otherEl.innerHTML = h; }
    this._paintOthers();
    if (had !== !!this._others.length) this._render();     // this display's timers make room for the row
  };

  EchoClockCard.prototype._paintOthers = function () {
    var T = timers(), els = this._otherEl.querySelectorAll(".oc"), list = this._others || [];
    for (var i = 0; i < els.length && i < list.length; i++) {
      var txt = list[i].finished ? "Done" : fmtClock(T.left(list[i]));
      if (els[i].textContent !== txt) els[i].textContent = txt;
    }
  };

  EchoClockCard.prototype._startTick = function () {
    if (this._tick) return;
    var self = this;
    this._tick = every(function () { self._paintTimes(); }, 1000);
  };

  EchoClockCard.prototype._stopTick = function () {
    if (this._tick) { stopEvery(this._tick); this._tick = null; }
  };

  EchoClockCard.prototype._render = function () {
    if (!this._built || this._tab !== "timers") return;
    if (this._mainEl.querySelector(".recall[open]") && !this._items?.some(it=>it.state === "done")) return;
    if (this._typing()) {
      this._renderLater = true;
      return;
    }
    var items = this._items || [];
    if (this._status !== "ok" && !items.length) {
      this._mainEl.className = "main solo";
      this._mainEl.innerHTML = this._unsupportedHtml();
      return;
    }
    var list = this._mainEl.querySelector(".liveList");
    var offset = list ? list.scrollTop : 0;
    this.shadowRoot
      .querySelectorAll(".sg")
      .forEach((el) => el.classList.toggle("sel", el.dataset.tab === "timers"));
    this._mainEl.className = "main focusTimers" + (items.length > 3 ? " many" : "");
    this._rootEl.classList.toggle("resting", !items.length && !this._adding);
    if (this._adding) this._mainEl.innerHTML = this._adderHtml();

    else {
      const presets = EchoShow.timerPresets(this._config.presets);
      // Reuse the idle keypad targets when coming back from another tab.
      // Time, volume and the next alarm each have their own updater.
      if (!items.length && this._mainEl.querySelector(".idleClock") &&
          this._idlePresets === JSON.stringify(presets)) {
        this._paintTimes();
        this._paintTimerVolume();
        return;
      }
      if (!items.length) this._idlePresets = JSON.stringify(presets);
      const volumeText = this._timerVolume == null ? "Vol" : EchoShow.timerLevel(this._timerVolume) + "%";
      const plain = presets.filter((p) => !p.name);
      const quick =
        '<button class="editQuick volQuick" data-act="timer-volume">'+EchoFocus.icon("volume")+'<span>'+volumeText+'</span></button><div class="quick">' +
        plain.map((p) => quickButton(p, false)).join("") +
        '</div><button class="corner plus focusPrimary" data-act="add-open">＋ Timer</button>';
      const alarm = this._config.tabs.includes("alarms")
        ? '<button class="alarmJump" data-act="alarms"><span class="nextSummary">' +
          (this._nextSummary || "") +
          "</span><b>All alarms  ›</b></button>"
        : "";
      const rows = items.map((it, i) => this._timerHtml(it, i)).join("");
      this._mainEl.innerHTML = items.length
        ? '<div class="running">' + timerFace(items) + '<div class="liveList">' + rows + '</div></div><div class="fastRow">' + quick + '</div><div class="timeFoot"><button class="editQuick seeHistory" data-act="timer-history"><ha-icon icon="mdi:history"></ha-icon>History</button>' + alarm + '</div>'
        : idleTimers(presets, alarm, volumeText);
      if (items.length) this._mainEl.querySelector(".liveList").scrollTop = offset;
    }
    if (this._adj) {
      const selected = this._item(this._adj.id);
      this._mainEl.insertAdjacentHTML("beforeend", this._adjustHtml(selected, items.indexOf(selected)));
      const dialog = this._mainEl.querySelector(".adj");
      dialog.oncancel = () => { this._adj = null; };
      dialog.onclick = ev => {
        if (ev.target === dialog) this._action("adj-cancel");
      };
      dialog.showModal();
    }
    var nin = this._mainEl.querySelector(".tname");
    if (nin) {
      nin.value = this._tname || "";
      this._paintAdder();
    }
    this._paintAdjust();
    this._paintTimes();
  };

  const colors = ["var(--accent)", "#79e1d4", "#bba2ff", "#ff997f", "#8ecbff"];
  function historyList() {
    try {
      const list = JSON.parse(localStorage.getItem("echo-focus-history") || "null");
      if (Array.isArray(list)) return list.filter((p) => p && p.secs > 0 && typeof p.name === "string");
    } catch (e) {}
    return recentsLoad().map((secs) => ({ secs, name: "", uses: 1 }));
  }
  function remember(name, secs) {
    let list = historyList(),
      old = list.find((p) => p.name === name && p.secs === secs);
    list = list.filter((p) => p !== old);
    list.unshift({ name, secs, uses: old ? old.uses + 1 : 1 });
    try {
      localStorage.setItem("echo-focus-history", JSON.stringify(list.slice(0, 40)));
    } catch (e) {}
    recentsAdd(secs);
  }
  function quickButton(p, full) {
    return (
      '<button data-act="quick" data-sec="' +
      Number(p.secs) +
      '" data-name="' +
      esc(p.name) +
      '">' +
      (full
        ? "<span>" + esc(p.name || "Timer") + "</span><b>" + fmtClock(p.secs) + "</b><i>▶</i>"
        : esc(fmtLen(p.secs))) +
      "</button>"
    );
  }
  function shortcuts(presets) {
    const named=presets.filter(p=>p.name).map(({name,secs})=>'<button data-act="quick" data-sec="'+secs+'" data-name="'+esc(name)+'"><span>'+esc(name)+'</span><b>'+fmtClock(secs).padStart(5,"0")+'</b></button>').join("");
    const lengths = presets.filter(p => !p.name).map(({secs}) => {
      const parts = fmtLen(secs).split(" ");
      const text = parts.length === 2 ? '<b>'+parts[0]+'</b><span>'+parts[1]+'</span>' : fmtClock(secs);
      return '<button data-act="quick" data-sec="'+secs+'" data-name="">'+text+'</button>';
    }).join("");
    return '<div class="namedGrid">'+named+'</div><div class="timeGrid">'+lengths+'</div>';
  }
  function idleTimers(presets,alarm,volumeText){
    return '<div class="idleClock"><div class="todayDate"></div><div class="wallTime"></div>'+alarm+'</div>'+
    '<div class="startLine"><h2>Quick start</h2><button class="editQuick seeHistory" data-act="timer-history"><ha-icon icon="mdi:history"></ha-icon>History</button><button class="editQuick volQuick" data-act="timer-volume">'+EchoFocus.icon("volume")+'<span>'+volumeText+'</span></button><button class="editQuick" data-act="edit-presets">Edit presets</button><button class="corner plus focusPrimary" data-act="add-open">'+EchoFocus.icon("plus",32)+'New timer</button></div>'+shortcuts(presets);
  }
  function historyHtml() {
    const list = historyList();
    return (
      '<div class="historyList"><h2>Frequently used</h2><div>' +
      list
        .slice()
        .sort((a, b) => b.uses - a.uses)
        .slice(0, 3)
        .map((p) => quickButton(p, true))
        .join("") +
      "</div><h2>Recent timers</h2><div>" +
      list.map((p) => quickButton(p, true)).join("") +
      "</div>" +
      (!list.length ? "Your timers appear here after you start them." : "") +
      "</div>"
    );
  }
  function marks(count) {
    return Array.from(
      { length: count },
      (_, i) =>
        '<path transform="rotate(' +
        (360 * i) / count +
        ')" stroke="currentColor" stroke-width="' +
        (i % 5 ? 0.6 : 1.4) +
        '" d="M0 -96v' +
        (i % 5 ? 3 : 6) +
        '"/>'
    ).join("");
  }
  function stopwatchFace() {
    return (
      '<svg class="dialWatch" viewBox="-105 -105 210 210"><circle r="100" fill="#faf6ea" stroke="#678094" stroke-width="3"/>' +
      marks(60) +
      Array.from(
        { length: 12 },
        (_, i) =>
          '<text x="' +
          Math.sin((i * Math.PI) / 6) * 79 +
          '" y="' +
          (Math.cos((i * Math.PI) / 6) * -79 + 4) +
          '">' +
          (i * 5 || 60) +
          "</text>"
      ).join("") +
      '<g transform="translate(0 -40) scale(.25)"><circle r="100" fill="#cdd9da"/>' +
      marks(60) +
      Array.from({length:6},(_,i)=>'<text style="font-size:20px" x="'+Math.sin(i*Math.PI/3)*64+'" y="'+(7-Math.cos(i*Math.PI/3)*64)+'">'+(i*10||60)+'</text>').join("")+
      '<path class="minutesHand" stroke="#14293a" stroke-width="7" d="M0 10V-80"/></g><text y="41" style="font-size:6px;letter-spacing:1px">SECONDS</text><path class="secondsHand" stroke="#ea4d23" stroke-width="2.4" d="M0 18V-92"/><circle r="5" fill="#132c43"/><circle r="2.6" fill="#ea4d23"/></svg>'
    );
  }
  function timerFace(items) {
    const span = Math.max(
      300,
      Math.ceil(Math.max(...items.slice(0, 3).map((it) => Math.max(it.duration || 0, timers().left(it.t)))) / 300) *
        300
    );
    const scale = fraction => Number((span * fraction / 60).toFixed(2));
    const rings = items
      .slice(0, 3)
      .map((it, i) => {
        const base = '<circle cx="0" cy="0" r="' + (84 - i * 12) + '" stroke-width="8" fill="none" ';
        return (
          base +
          'stroke="' +
          colors[i] +
          '" opacity=".14"/>' +
          base +
          'class="timerArc" data-span="' +
          span +
          '" pathLength="100" stroke="' +
          colors[i] +
          '" stroke-linecap="round" transform="rotate(-90)"/>'
        );
      })
      .join("");
    return (
      '<div class="timerFace"><svg viewBox="-110 -105 220 210">' +
      rings +
      '<g fill="currentColor" font-size="8" text-anchor="middle"><text y="-92">'+(span/60)+' min</text><text x="99" y="3">'+scale(.25)+'</text><text y="98">'+(span/120)+'</text><text x="-99" y="3">'+scale(.75)+'</text></g>' +
      '</svg><div class="wallTime"></div></div>'
    );
  }

  // What's missing on this display for timers to show here.
  EchoClockCard.prototype._unsupportedHtml = function () {
    var s = this._status, msg;
    if (s === "old") msg = "Update Kiosk Satellite on this display to 2026.10.14 or later to see and start its timers here.";
    else if (s === "unknown") msg = "This page doesn't know which display it is on. Open it on a Kiosk Satellite display, or add ?echo_display=&lt;display name&gt; to the address.";
    else msg = "Home Assistant has no Kiosk Satellite timer actions for this display. In Kiosk Satellite, run Voice Satellite natively and turn on Settings › ESPHome › Expose kiosk entities.";
    return '<div class="tile tmsg"><ha-icon icon="mdi:timer-off-outline"></ha-icon><b>Timers aren\'t available</b><div class="msg">' + msg + "</div></div>";
  };

  EchoClockCard.prototype._typing = function () {
    var ae = this.shadowRoot && this.shadowRoot.activeElement;
    return !!(ae && ae.classList && ae.classList.contains("tname"));
  };

  EchoClockCard.prototype._timerHtml = function (it, n) {
    var ctl, id = esc(it.id);
    if (it.state === "done") {
      ctl = '<div class="ctl">' +
        '<div class="wide more" role="button" data-act="more" data-id="' + id + '">+1 min</div>' +
        '<div class="wide dismiss" role="button" data-act="stop" data-id="' + id + '">Stop</div></div>';
    } else {
      var paused = it.state === "paused";
      ctl = '<div class="ctl">' +
        '<div class="rb" role="button" data-act="cancel" data-id="' + id + '"><ha-icon icon="mdi:close"></ha-icon></div>' +
        '<div class="rb minute" role="button" data-act="minute" data-id="' + id + '">+1 min</div>' +
        '<button class="rb adjust" data-act="adjust" data-id="' + id + '" aria-label="Adjust ' + esc(it.name) + '">Adjust</button>' +
        '<div class="rb ' + (paused ? "play" : "pause") + '" role="button" data-act="' + (paused ? "resume" : "pause") + '" data-id="' + id + '">' +
        '<ha-icon icon="' + (paused ? "mdi:play" : "mdi:pause") + '"></ha-icon></div></div>';
    }
    return '<div class="tcol '+it.state+'" style="--tone:'+colors[n%colors.length]+'" data-id="'+id+'">'+
      '<div class="rowTop"><span class="nm">'+esc(it.name)+'</span><span class="sub"></span></div>'+
      '<div class="rowControls"><div class="ring" role="button" data-act="adjust" data-id="'+id+'"><div class="clock"></div></div>'+ctl+'</div><div class="progress"><div></div></div></div>';
  };

  EchoClockCard.prototype._adjustHtml = function (it, index) {
    const steps = [-5, -1, 1, 5].map(n =>
      `<button data-act="adj-step" data-step="${n}">${n < 0 ? "−" : "+"}${Math.abs(n)} min</button>`
    ).join("");
    const limit = ADJ.length - 1;
    return `<dialog class="adj" data-id="${esc(it.id)}" aria-labelledby="adjustTitle" style="--tone:${colors[index % colors.length]}">
      <div class="adjustBody">
        <div id="adjustTitle">${esc(it.name)}</div>
        <div class="big"></div>
        <div class="adjustInfo"><strong class="delta"></strong><span class="finish"></span></div>
        <div class="adjustSteps">${steps}</div>
        <input class="atrack" type="range" aria-label="Adjust time" min="-${limit}" max="${limit}" value="0">
        <div class="adjustActions">
          <button data-act="adj-cancel">Cancel</button>
          <button data-act="adj-apply" data-id="${esc(it.id)}">Apply</button>
        </div>
      </div>
    </dialog>`;
  };

  // Presets: minutes (5), or named ones ({name: Pasta, minutes: 10} / {name: Eggs, seconds: 390}).
  EchoClockCard.prototype._adderHtml = function () {
    return '<div class="tile add"><div class="entry"><div class="entryTitle">Quick start<button class="editQuick seeHistory" data-act="timer-history"><ha-icon icon="mdi:history"></ha-icon>History</button><button class="editQuick" data-act="edit-presets">Edit presets</button></div>'+shortcuts(EchoShow.timerPresets(this._config.presets))+
    '<div class="hint">Tap a preset to start it immediately.</div></div>'+
    '<div class="customTimer"><div class="entryTitle">New timer<button data-act="add-close">×</button></div><div class="digits"></div><div class="units"><span>hours</span><span>minutes</span><span>seconds</span></div><div class="ends"></div><input class="tname" maxlength="30" placeholder="Name (optional)" autocomplete="off"><div class="pad">'+
    ["1","2","3","4","5","6","7","8","9","Clear","0","⌫"].map(k=>'<button data-act="digit">'+k+'</button>').join("")+
    '<button data-act="start" class="go focusPrimary">Start timer</button></div></div></div>';
  };
  EchoClockCard.prototype._paintAdder = function () {
    const el = this._mainEl,
      {secs, text, valid} = EchoShow.timerEntry(this._digits || "");
    el.querySelector(".digits").textContent = text;
    el.querySelector(".ends").textContent =
      secs >= 86400
        ? "Maximum 23 hr 59 min 59 sec"
        : secs
          ? "Ends at " + fmtEnds(Date.now() + secs * 1000)
          : "Enter a duration";
    el.querySelectorAll(".chip").forEach((c) =>
      c.classList.toggle("sel", c.dataset.name ? c.dataset.name === this._pname : +c.dataset.sec === secs)
    );
    el.querySelector(".go").disabled = !valid;
  };

  // ---- adjust mode ----

  EchoClockCard.prototype._maxRemove = function () {
    var it = this._adj ? this._item(this._adj.id) : null;
    return Math.max(0, Math.floor((this._left(it) - 10) / 60));
  };

  EchoClockCard.prototype._setAdjustment = function (minutes) {
    this._adj.delta = minutes;
    this._paintAdjust();
    this._paintTimes();
  };

  EchoClockCard.prototype._tileOf = function (cls, id) {
    var els = this._mainEl.querySelectorAll(cls);
    for (var i = 0; i < els.length; i++) if (els[i].getAttribute("data-id") === id) return els[i];
    return null;
  };

  EchoClockCard.prototype._paintAdjust = function () {
    if (!this._adj) return;
    var tile = this._tileOf(".adj", this._adj.id);
    if (!tile) return;
    const min = -Math.min(ADJ[ADJ.length - 1], this._maxRemove());
    const max = Math.max(0, Math.floor((86399 - this._left(this._item(this._adj.id))) / 60));
    const d = this._adj.delta = Math.max(min, Math.min(max, this._adj.delta));
    const slider = tile.querySelector(".atrack");
    const idx = ADJ.findIndex(m => m >= Math.abs(d)) * Math.sign(d);
    slider.value = idx;
    const pct = 50 + idx * 50 / (ADJ.length - 1);
    slider.style.setProperty("--start", Math.min(50, pct) + "%");
    slider.style.setProperty("--end", Math.max(50, pct) + "%");
    const delta = d === 0 ? "No change" : (d > 0 ? "+" : "−") + fmtMinutes(Math.abs(d));
    tile.querySelector(".delta").textContent = delta;
    slider.setAttribute("aria-valuetext", delta);
    tile.querySelector('[data-act="adj-apply"]').disabled = !d;
    tile.querySelectorAll("[data-step]").forEach(button => {
      const value = d + Number(button.dataset.step);
      button.disabled = value < min || value > max;
    });
  };

  EchoClockCard.prototype._paintTimes = function () {
    if(this._tab==="alarms") {
      const now = this._aList.querySelector(".alarmNow");
      if(now) now.innerHTML = this._fmtTime(fmtHM(Date.now()),true);
      return;
    }
    if (this._tab !== "timers") return;
    this._paintOthers();
    var wall = this._mainEl.querySelector(".wallTime");
    if (wall) {
      const parts = this._fmtTime(fmtHM(Date.now())).split(" ");
      const time = parts[0] + "<small>" + (parts[1] || "") + "</small>";
      if (wall.innerHTML !== time) {
        wall.innerHTML = time;
        const date = this._mainEl.querySelector(".todayDate");
        if(date) date.textContent = new Date().toLocaleDateString(undefined,{ weekday:"long", month:"long", day:"numeric" });
      }
    }
    var arcs = this._mainEl.querySelectorAll(".timerArc");

    var items = this._items || [];
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var left = this._left(it);
      if (this._adj && this._adj.id === it.id) {
        var at = this._tileOf(".adj", it.id), big = at && at.querySelector(".big");
        if (big) {
          if (this._adj.delta < -this._maxRemove()) this._paintAdjust();
          var remaining = Math.max(0, left + this._adj.delta * 60);
          var nt = fmtClock(remaining);
          var finish = it.state === "paused" ? "Paused" : "Ends " + fmtEnds(Date.now() + remaining * 1000);
          var endLabel = at.querySelector(".finish");
          if (endLabel.textContent !== finish) endLabel.textContent = finish;
          if (big.textContent !== nt) big.textContent = nt;
        }
      }
      var col = this._tileOf(".tcol", it.id);
      if (!col) continue;
      var total = it.duration > 0 ? Math.max(it.duration, left) : Math.max(left, 1);
      var frac = it.state === "done" ? 1 : Math.max(0, Math.min(1, left / total));
      var clock = col.querySelector(".clock");
      var txt = it.state === "done" ? "0:00" : fmtClock(left);
      if (clock.textContent !== txt) {
        clock.textContent = txt;
        var long = txt.length > 5;
        if (long !== clock.classList.contains("long")) clock.classList.toggle("long");
      }
      col.querySelector(".progress div").style.width=(frac*100)+"%";
      if(arcs[i])arcs[i].setAttribute("stroke-dasharray",Math.min(100,left/arcs[i].dataset.span*100)+" 100");
      var sub = col.querySelector(".sub");
      var subHtml;
      if (it.state === "active") subHtml = '<ha-icon icon="mdi:bell-outline"></ha-icon>' + fmtEnds(Date.now() + left * 1000);
      else if (it.state === "paused") subHtml = "Paused";
      else subHtml = "Done";
      if (sub.getAttribute("data-h") !== subHtml) { sub.innerHTML = subHtml; sub.setAttribute("data-h", subHtml); }
    }
  };

  // ---------- timer actions ----------

  var VERB = { pause: "pause", resume: "resume", cancel: "cancel", add: "change", remove: "change" };

  // A change through Kiosk Satellite (on the kiosk) or Home Assistant (elsewhere); says why when it fails.
  EchoClockCard.prototype._ctl = function (id, action, secs) {
    var T = timers(), self = this;
    if (!T) return;
    T.control(id, action, secs).then(null, function (e) {
      if (T.clash(id)) {
        var t = T.list().filter(function (x) { return x.id === id; })[0];
        self._toast("Home Assistant can't tell this timer apart from " + (t && t.name ? "another named " + T.label(t) : "another unnamed " + fmtLen(t ? t.total : 0) + " one") +
          ", so it can't change just one. Say \u201ccancel all timers\u201d or let one run out. Named timers avoid this.");
      }
      else self._toast("Couldn't " + VERB[action] + " the timer" + (e && e.message ? ": " + e.message : "."));
      T.refresh();
    });
  };

  EchoClockCard.prototype._action = function (act, id, el) {
    var hass = this._hass,
      T = timers(),
      self = this;
    if (!hass || !T) return;
    var it = id ? this._item(id) : null;
    if (act === "alarms") {
      this._setTab("alarms", true);
      return;
    }
    if (act === "edit-presets") { EchoShow.openSettings(this, { tab: "timers" }); return; }
    if (act === "timer-volume") { this._editTimerVolume(); return; }
    if(act==="timer-history"){
      const sheet=document.createElement("dialog");
      sheet.className="recall";
      sheet.innerHTML='<div class="recallTitle">Timer history<button aria-label="Close history">'+EchoFocus.icon("close",30)+'</button></div>'+historyHtml();
      this._mainEl.append(sheet);
      sheet.querySelector(".recallTitle button").onclick=()=>sheet.close();
      sheet.onclose=()=>{ sheet.remove(); this._render(); };
      sheet.addEventListener("click",e=>{if(e.target===sheet||e.target.closest("[data-act=quick]"))sheet.close()});
      sheet.showModal();
      return;
    }
    if (act === "minute") {
      this._ctl(id, "add", 60);
      return;
    }
    if (act === "digit") {
        const k = el.textContent,
          d = this._digits || "";
        this._digits = k === "Clear" ? "" : k === "⌫" ? d.slice(0, -1) : (d + k).replace(/^0+/, "").slice(0, 6);
      this._paintAdder();
    } else if (act === "start" || act === "quick") {
      var now = Date.now(),
        secs = act === "quick" ? Number(el.dataset.sec) : EchoShow.timerEntry(this._digits || "").secs;
      if (!secs || secs >= 86400) return;
      if (this._pending.start && now - this._pending.start < 1500) return; // debounce double taps
      this._pending.start = now;
      var name = act === "quick" ? el.dataset.name : (this._tname || "").trim() || this._pname || "";
      this._digits = "";

      this._adding = false;
      this._tname = "";
      this._pname = "";
      var ae = this.shadowRoot.activeElement;
      if (ae && ae.blur) ae.blur(); // closes the keyboard
      T.start(name, secs).then(
        function () {
          remember(name, secs);
        },
        function (e) {
          self._toast("Couldn't start the timer" + (e && e.message ? ": " + e.message : "."));
        }
      );
      this._render();
    } else if (act === "pause" || act === "resume" || act === "cancel") {
      this._ctl(id, act);
    } else if (act === "stop") {
      T.stop(id).then(null, function (e) {
        self._toast("Couldn't stop the alert" + (e && e.message ? ": " + e.message : "."));
      });
    } else if (act === "more") {
      // A finished timer can't take more time: silence it and start the same name again for a minute.
      var nm = it && it.t.name ? it.t.name : "";
      T.stop(id)
        .then(function () {
          return T.start(nm, 60);
        })
        .then(null, function (e) {
          self._toast("Couldn't add a minute" + (e && e.message ? ": " + e.message : "."));
        });
    } else if (act === "add-open") {
      this._adding = true;

      this._digits = "";
      this._tname = "";
      this._pname = "";
      this._render();
    } else if (act === "add-close") {
      this._adding = false;
      this._render();
    } else if (act === "adjust") {
      if (!it || it.state === "done") return;
      this._adj = { id: id, delta: 0 };
      this._render();
    } else if (act === "adj-step" && this._adj) {
      this._setAdjustment(this._adj.delta + Number(el.dataset.step));
    } else if (act === "adj-cancel") {
      this._adj = null;
      this._render();
    } else if (act === "adj-apply") {
      var d = this._adj ? Math.max(-this._maxRemove(), this._adj.delta) : 0;
      this._adj = null;
      if (it && d) this._ctl(id, d > 0 ? "add" : "remove", Math.abs(d) * 60);
      this._render();
    }
  };

  // The same card under its old name, so existing dashboards keep working.
  function EchoTimerCardAlias() {
    var self = Reflect.construct(HTMLElement, [], new.target || EchoTimerCardAlias);
    initCard(self);
    return self;
  }
  EchoTimerCardAlias.prototype = Object.create(EchoClockCard.prototype);
  EchoTimerCardAlias.prototype.constructor = EchoTimerCardAlias;
  Object.setPrototypeOf(EchoTimerCardAlias, HTMLElement);

  if (!customElements.get("echo-clock-card")) customElements.define("echo-clock-card", EchoClockCard);
  if (!customElements.get("echo-timer-card")) customElements.define("echo-timer-card", EchoTimerCardAlias);
  window.EchoClockWheel = TimeWheel;
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "echo-clock-card",
    name: "Echo Clock Card",
    description: "Full-screen clock for wall tablets: Kiosk Satellite alarms, stopwatch and timers",
  });
  console.info("%c echo-clock-card " + VERSION + " ", "background:#ff9f0a;color:#000;border-radius:3px");
})();

/* ===== ../legacy/echo-bedside-card.js ===== */
(() => {
  var VERSION = "1.1.0";
  if (customElements.get("echo-bedside-card")) return;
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
section{height:86vh;overflow:hidden}
echo-clock-card{display:block;height:100vh;transform:scale(.85);transform-origin:top center}
[hidden]{display:none!important}
output{position:absolute;bottom:2vh;left:50%;transform:translateX(-50%);border-radius:3vh;padding:2vh 4vh;background:#472d27;pointer-events:none;text-align:center}
output:empty{display:none}
.grid{display:grid;grid-template-columns:repeat(6,1fr);gap:1vh}
.grid div{background:#ffffff08;border-radius:3vh;text-align:center;padding:2vh 0;font-size:3.7vh}
b{display:block;font-size:6vh}
img{height:19vh;border-radius:2vh;vertical-align:middle;margin-right:3vh}
input{width:45vw;accent-color:var(--accent);height:9vh;vertical-align:middle}
`;
  class Bedside extends HTMLElement {
    constructor() {
      super();
      const root = this.attachShadow({ mode: "open" });
      root.innerHTML =
        "<style>" +
        style +
        "</style><main></main><section hidden><echo-clock-card></echo-clock-card></section><output></output>";
      this.main = root.querySelector("main");
      this.clock = root.querySelector("echo-clock-card");
      this.output = root.querySelector("output");
      this.view = "home";
      this.touch = Date.now();
      this.hours = [];
      this.main.onclick = (e) => {
        const id = this.main.dataset.id || e.target.closest("button")?.dataset.id;
        if (id) this.act(id).catch((e) => this.note(e.message));
      };
      root.addEventListener("pointerdown", () => (this.touch = Date.now()));
      this.main.onpointerdown = (e) => (this.drag = e.target.tagName === "INPUT");
      this.main.onpointerup = this.main.onpointercancel = () => (this.drag = false);
      this.main.onchange = (e) => this.volume(+e.target.value).catch((err) => this.note(err.message));
    }
    setConfig(c) {
      this.c = {
        night_start: 22,
        night_end: 7,
        night_brightness: 35,
        noise_volume: 15,
        fade_seconds: 6,
        ...c,
      };
      this.clock.setConfig({ ...c, tabs: ["alarms"], default_tab: "alarms", buttons: [], idle_timeout: 0 });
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
      if (this.isConnected) this.clock.hass = h;
      if (reconnect) {
        this.clock.refreshAlarms();
        this.subscribe();
      }
      this.render();
    }
    getCardSize() {
      return 12;
    }
    connectedCallback() {
      if (this.h) this.clock.hass = this.h;
      this.subscribe();
      this.tick = setInterval(() => this.render(), 1000);
      this.refresh = setInterval(() => {
        if (this.h?.connected !== false && this.h) this.clock.refreshAlarms();
      }, 300000);
      this.render();
    }
    disconnectedCallback() {
      clearInterval(this.tick);
      clearInterval(this.refresh);
      clearTimeout(this.toast);
      this.unsubscribe();
      this.releaseSession(true);
      this.deadline = 0;
      window.echoNotify?.bedsideQuiet(false);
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
    get matching() {
      return (
        !!this.c.noise_url &&
        this.player?.attributes.media_content_id === (this.c.noise_id || this.c.noise_url)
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
    async startLocal(standby = false) {
      this.gain = null;
      const ctx = (this.ctx = new AudioContext());
      try {
        await ctx.resume();
        if (ctx !== this.ctx) return;
        const buffer = ctx.createBuffer(1, ctx.sampleRate * 12, ctx.sampleRate);
        const samples = buffer.getChannelData(0);
        for (let i = 0; i < samples.length; i++) samples[i] = 2 * Math.random() - 1;
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        src.loop = true;
        const gain = ctx.createGain();
        this.gain = gain.gain;
        this.gain.setValueAtTime(0, ctx.currentTime);
        if (!standby)
          this.gain.linearRampToValueAtTime(this.level / 100, ctx.currentTime + this.c.fade_seconds);
        src.connect(gain).connect(ctx.destination);
        src.start();
      } catch (err) {
        if (ctx === this.ctx) this.stopLocal(true);
        throw err;
      }
    }
    stopLocal(immediate = false) {
      const ctx = this.ctx;
      if (!ctx) return;
      this.ctx = null;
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
      if ((this.local || this.backup) && this.view !== "sonos") {
        if (this.backup) this.backupLevel = n;
        else this.level = n;
        if (this.ctx && this.gain) {
          this.gain.cancelScheduledValues(this.ctx.currentTime);
          this.gain.setTargetAtTime(n / 100, this.ctx.currentTime, 0.04);
        }
      } else {
        await this.media("volume_set", { volume_level: n / 100 });
        if (this.matching) this.level = n;
      }
      this.render();
    }
    play(url, type = "music") {
      return this.media("play_media", { media_content_id: url, media_content_type: type });
    }
    async noise() {
      if (this.busy) return;
      if (this.local) {
        if (this.ctx) {
          this.stopLocal();
          this.deadline = 0;
        } else await this.startLocal();
        return;
      }
      if (this.backup || this.lost || (this.matching && this.player.state === "playing")) {
        await this.endNoise();
        return;
      }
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
        await this.play(this.c.noise_url);
        if (this.session !== session) return;
        this.confirmed = false;
        this.retried = false;
        this.lost = 0;
        this.ready = 0;
        this.owned = true;
        this.started = Date.now();
      } catch (error) {
        if (this.session === session) this.releaseSession(true);
        throw error;
      } finally {
        this.busy = false;
      }
    }
    releaseSession(immediate = false) {
      this.session = null;
      if (!this.local || immediate) this.stopLocal(immediate);
      this.stable = 0;
      this.owned = false;
      this.lost = 0;
      this.confirmed = false;
    }
    async endNoise() {
      if (this.local) this.stopLocal();
      this.releaseSession();
      this.deadline = 0;
      if (!this.local && this.matching && !this.offline && !this.grouped && this.player.state === "playing")
        await this.media("media_stop");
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
      if (this.alarm.ringing || (!this.offline && (this.grouped || this.player.attributes.is_volume_muted))) {
        this.releaseSession();
        return;
      }
      if (this.offline) {
        if (this.confirmed) {
          this.lost ||= now;
        }
        this.ready = this.stable = 0;
        if (this.lost && now - this.lost >= 3000) this.fadeBackup(true);
        return;
      }
      if (this.matching && this.player.state === "playing") {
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
      if (!this.confirmed && this.player.state === "playing")
        this.note("Check noise_id in the card configuration");
      const state = this.player.state;
      if (
        !this.lost ||
        !["idle", "buffering"].includes(state) ||
        (!this.matching && this.player.attributes.media_content_id)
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
        this.play(this.c.noise_url).catch((e) => this.note(e.message));
      }
    }
    async act(id) {
      const c = this.c,
        a = this.alarm;
      this.touch = Date.now();
      this.morningUntil = 0;
      if (["home", "weather", "room", "audio", "sonos", "alarms"].includes(id)) this.view = id;
      else if (id === "settings") window.EchoShow.openSettings(this);
      else if (id === "sleep") {
        this.manual = true;
        this.touch = 0;
        this.view = "home";
      } else if (id === "wake") this.view = "home";
      else if (id === "day") {
        this.manual = false;
        this.view = "home";
      } else if (id === "blank") this.blank = !this.blank;
      else if (id === "dim") this.dim = this.dim >= 60 ? 10 : +this.dim + 10;
      else if (id === "noise") await this.noise();
      else if (id === "output") {
        if (this.busy || this.ctx || this.owned || (this.matching && this.player.state === "playing"))
          throw Error("Stop white noise before switching");
        this.local = !this.local;
        this.deadline = 0;
      } else if (id === "plus" || id === "minus") await this.volume(this.vol + (id === "plus" ? 2 : -2));
      else if (id === "stop" || id === "snooze") await this.call("button", "press", a[id]);
      else if (id.startsWith("timer")) {
        const minutes = +id.slice(5);
        this.timerTrack = this.player?.attributes.media_content_id;
        this.deadline = minutes === -1 ? a.next : minutes ? Date.now() + minutes * 60000 : 0;
      } else if (id.startsWith("media_")) {
        await this.media(id);
        this.releaseSession();
      } else if (id.startsWith("fav")) {
        const f = c.favorites[+id.slice(3)];
        await this.play(f.url, f.type);
        this.releaseSession();
        this.deadline = 0;
      } else if (id === "night" || id === "morning") {
        if (id === "night" && !this.ctx && !(this.matching && this.player?.state === "playing"))
          await this.noise();
        if (c[id]) await this.call("homeassistant", "turn_on", c[id]);
        this.manual = id === "night";
        this.touch = this.manual ? 0 : Date.now();
        this.view = "home";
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
        hr = date.getHours(),
        c = this.c;
      const a = this.clock.bedsideAlarm(),
        p = this.player,
        attrs = p?.attributes || {};
      const scheduled =
        c.night_start > c.night_end
          ? hr >= c.night_start || hr < c.night_end
          : hr >= c.night_start && hr < c.night_end;
      if (this.scheduled !== scheduled) {
        if (this.scheduled && !scheduled && this.manual !== false && !(a.until > now))
          this.morningUntil = now + 1800000;
        this.manual = null;
        this.scheduled = scheduled;
      }
      if (a.ringing && !this.alarm?.ringing) {
        this.endNoise().catch((e) => this.note(e.message));
        this.view = "home";
      }
      if (!a.ringing && this.alarm?.ringing) {
        this.dismissed = now;
        this.clock.refreshAlarms();
      }
      if (this.dismissed && now - this.dismissed > 2500) {
        this.manual = a.until > now;
        if (!this.manual) this.morningUntil = now + 1800000;
        this.touch = this.manual ? 0 : now;
        this.dismissed = 0;
      }
      this.alarm = a;
      if (this.deadline && now >= this.deadline) {
        this.deadline = 0;
        if (
          !this.local &&
          !this.matching &&
          this.timerTrack &&
          this.timerTrack === attrs.media_content_id &&
          p?.state === "playing"
        )
          this.media("media_pause").catch((e) => this.note(e.message));
        else this.endNoise().catch((e) => this.note(e.message));
      }
      this.recover(now);
      const night = this.manual ?? scheduled;
      window.echoNotify?.bedsideQuiet(!!(night && c.quiet !== false));
      if (now - this.touch > 90000 && this.view !== "alarms") this.view = "home";
      if (a.until > now) this.morningUntil = 0;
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
      const active = local ? !!this.ctx : this.matching && p?.state === "playing";
      this.vol = local
        ? this.backup
          ? this.backupLevel
          : this.level
        : Math.round((attrs.volume_level ?? 0) * 100);
      const vol = row(
        btn("minus", "−"),
        '<input aria-label="Volume" type="range" value="' + this.vol + '">' + this.vol + "%",
        btn("plus", "+"),
      );
      const noise = btn("noise", active ? "Ⅱ  White noise" : "▶  White noise", active ? "" : "primary");
      const hours = this.hours.filter((f) => Date.parse(f.datetime) > now - 3600000);
      const weather = this.h.states[c.weather];
      const wake = hours.find((f) => Math.abs(Date.parse(f.datetime) - a.next) <= 1800000);
      const rain = hours
        .slice(0, 12)
        .find((f) => f.precipitation_probability >= 50 || /rain|pouring/.test(f.condition));
      const temp = (f) => (f?.temperature != null ? Math.round(f.temperature) + "°" : "—");
      let forecast = bad(weather)
        ? "Weather unavailable"
        : temp(weather.attributes) + " " + conditions(weather.state);
      if (wake && (night || hr >= 17)) forecast += " · " + temp(wake) + " at wake";
      else if (rain) forecast += " · Rain " + time(rain.datetime).replace(":00", "");
      const today = this.daily?.[0];
      const range =
        today && today.templow != null
          ? "High " + temp(today) + " · Low " + Math.round(today.templow) + "°"
          : "";
      const room = this.h.states[c.temperature],
        calendar = this.h.states[c.calendar]?.attributes;
      const warnings = (c.checks || [])
        .map((id) => this.h.states[id])
        .filter((s) => s && ["on", "unlocked", "open"].includes(s.state))
        .map((s) => s.attributes.friendly_name || s.entity_id);
      const dateLabel = date.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      });
      let html = "";
      this.clock.parentNode.hidden = view !== "alarms";
      this.main.style.height = view === "alarms" ? "14vh" : "100%";
      this.main.style.padding = view === "alarms" ? "0 5vh" : "";
      this.main.className = view === "sleep" ? "sleep" : hr >= 7 && hr < 17 && !night ? "day" : "";
      this.main.style.opacity = view === "sleep" ? Math.max(0.03, Math.min(1, this.dim / 100)) : 1;
      this.main.dataset.id = view === "sleep" ? "wake" : "";
      if (view === "home" && now < this.morningUntil) {
        html =
          head("Good morning · " + time(now)) +
          "<aside>" +
          esc(forecast) +
          "</aside><aside>" +
          esc([range, calendar?.message].filter(Boolean).join(" · ") || dateLabel) +
          "</aside>" +
          row(
            c.morning && btn("morning", "Start morning", "primary"),
            btn("sonos", "Sonos"),
            btn("room", "Bedroom"),
          );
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
      else if (view === "alarms")
        html = head(
          a.next
            ? "Wake in " +
                Math.floor((a.next - now) / 3600000) +
                "h " +
                Math.floor(((a.next - now) / 60000) % 60) +
                "m"
            : "Alarms",
        );
      else if (view === "weather") {
        html =
          head(range || forecast) +
          '<div class="grid">' +
          hours
            .slice(0, 12)
            .map(
              (f) =>
                "<div>" +
                esc(time(f.datetime).replace(":00", "")) +
                "<b>" +
                temp(f) +
                "</b>" +
                esc(f.precipitation_probability ?? "–") +
                "% rain</div>",
            )
            .join("") +
          "</div><aside>" +
          (hours.length ? "Hourly temperature · Chance of rain" : "Hourly forecast unavailable") +
          "</aside>";
      } else if (view === "room") {
        html =
          head(
            "Bedroom" + (bad(room) ? "" : " · " + room.state + (room.attributes.unit_of_measurement || "")),
          ) +
          "<aside>" +
          esc(
            warnings.join(" · ") ||
              (calendar?.message ? calendar.message + " · " + calendar.start_time : dateLabel),
          ) +
          "</aside>" +
          row(
            btn("night", "Good night", "primary"),
            c.morning && btn("morning", "Good morning"),
            btn("day", "Stay awake"),
            c.settings_link && btn("settings", "Settings"),
          ) +
          row(
            c.light && btn("light", "Lights"),
            c.light && btn("dimmer", "−"),
            c.light && btn("brighter", "+"),
            c.nightlight && btn("nightlight", "Nightlight"),
            c.phone && btn("phone", "Find phone"),
          ) +
          row(
            btn("dim", "Night " + this.dim + "%"),
            btn("blank", this.blank ? "Blank screen" : "Dim clock"),
            btn("sleep", "Sleep"),
          );
      } else if (view === "audio") {
        html =
          head("White noise · " + (this.backup ? "Echo backup" : local ? "Echo" : "Sonos")) +
          row(
            noise,
            c.noise_url && !this.backup && btn("output", local ? "Use Sonos" : "Use Echo"),
            btn("sonos", "Sonos ›"),
          ) +
          vol +
          "<aside>" +
          (this.deadline ? "Stop at " + time(this.deadline) : "Play continuously") +
          "</aside>" +
          row(
            ...[30, 60, 90].map((n) => btn("timer" + n, n + " min")),
            a.next && btn("timer-1", "Alarm"),
            btn("timer0", "∞"),
          );
      } else if (view === "sonos") {
        const art = attrs.entity_picture;
        html =
          head(
            this.grouped ? "Grouped · Controls locked" : this.offline ? "Sonos unavailable" : "Bedroom Sonos",
          ) +
          "<aside>" +
          (art ? '<img src="' + esc(art) + '">' : "") +
          esc(attrs.media_title || "Ready") +
          "</aside>" +
          row(
            btn("media_previous_track", "Previous"),
            btn("media_play_pause", p?.state === "playing" ? "Pause" : "Play", "primary"),
            btn("media_next_track", "Next"),
          ) +
          vol +
          row(
            btn("audio", "Noise ›"),
            ...(c.favorites || []).slice(0, 3).map((f, i) => btn("fav" + i, f.name)),
          );
      } else {
        html =
          "<header>" +
          btn("room", (warnings.length ? "! " : "") + dateLabel + " ›") +
          btn("weather", forecast) +
          btn("sleep", "☾ Sleep") +
          "</header>" +
          face +
          "<aside>" +
          btn("alarms", summary + "  ›") +
          "</aside><footer>" +
          noise +
          btn("minus", "−") +
          btn(
            "audio",
            (local ? "Echo " : this.offline ? "Offline" : this.grouped ? "Grouped" : "Sonos ") +
              (local || (!this.offline && !this.grouped) ? this.vol + "%" : ""),
            "player",
          ) +
          btn("plus", "+") +
          "</footer>";
      }
      if (this.html !== html && (!this.drag || view === "ring")) {
        this.main.innerHTML = html;
        this.html = html;
      }
    }
  }
  customElements.define("echo-bedside-card", Bedside);
})();

/* ===== echo-media-card.js ===== */
/*
 * echo-media-card
 * Full-screen Sonos "now playing" page for an Echo Show 8 kiosk (companion to
 * echo-weather-card and echo-timer-card). Controls Sonos speakers exposed in Home
 * Assistant; nothing is ever played on the tablet itself, so the Kiosk Satellite's
 * voice assistant (and its audio ducking) is never interrupted by this card.
 *
 *  - Now playing: album art left, info + controls right. Without art the info block
 *    re-centres and grows to fill the screen.
 *  - Speakers panel: group / ungroup rooms, per-speaker volume and mute.
 *  - Browse: radio (with a SomaFM station menu), the Music Assistant library and Spotify.
 *  - Queue: live from the Music Assistant server when ma_url + ma_token are set.
 *  - Goes back to the home view after a timeout, but never while music is playing.
 *
 * Plain JavaScript. Run node build.js to bundle the cards and Focus styles.
 */
(function () {
  "use strict";

  var VERSION = "2.3.2";

  // media_player supported_features bits
  var F_PAUSE = 1, F_SEEK = 2, F_VOLUME = 4, F_MUTE = 8, F_PREV = 16, F_NEXT = 32, F_SHUFFLE = 32768, F_REPEAT = 262144;
  var PLAYING = { playing: 1, buffering: 1 };
  var ACTIVE = { playing: 1, paused: 1, buffering: 1 };

  // An entity's name (EchoShow.entName, which also works without friendly_name).
  function entName(hass, id) { return window.EchoShow && window.EchoShow.entName ? window.EchoShow.entName(hass, id) : id; }
  function esc(s) {
    return String(s === undefined || s === null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function fmtTime(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return (h ? h + ":" + (m < 10 ? "0" : "") : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }

  function navigate(path) {
    window.history.pushState(null, "", path);
    window.dispatchEvent(new Event("location-changed", { bubbles: true, composed: true }));
  }

  // ---------- which display is this? (same scheme as the weather/timer cards) ----------

  function echoDisplayName() {
    if (window.__echoDisplayP) return window.__echoDisplayP;
    var forced = null;
    try {
      var m = /[?&]echo_display=([^&]+)/.exec(window.location.search);
      if (m) window.localStorage.setItem("echo-display", decodeURIComponent(m[1]));
      forced = window.localStorage.getItem("echo-display");
    } catch (e) { /* storage unavailable */ }
    if (forced) window.__echoDisplayP = Promise.resolve(forced);
    else if (window.kioskSatellite && window.kioskSatellite.getDeviceInfo) {
      window.__echoDisplayP = window.kioskSatellite.getDeviceInfo().then(function (d) {
        return d ? String(d.name || d.model || "") : "";
      }, function () { return ""; });
    } else window.__echoDisplayP = Promise.resolve("");
    return window.__echoDisplayP;
  }

  function matchDisplay(devices, name) {
    if (!devices || !name) return null;
    var n = String(name).toLowerCase();
    for (var i = 0; i < devices.length; i++) {
      var mt = devices[i].match;
      if (mt && n.indexOf(String(mt).toLowerCase()) !== -1) return devices[i];
    }
    return null;
  }

  // ---------- styles ----------

  var STYLE = [
    ":host{display:block;height:100vh;width:100%;overflow:hidden;font-family:var(--es-font,var(--ha-font-family-body,Roboto,'Helvetica Neue',Arial,sans-serif));color:#fff;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;}",
    ".root{position:relative;height:100vh;width:100%;overflow:hidden;box-sizing:border-box;background:var(--es-base,#0a1022);}",
    ".bg0{position:absolute;left:0;top:0;right:0;bottom:0;background:var(--es-bg,radial-gradient(110% 90% at 0% 0%,#223567 0%,rgba(34,53,103,0) 60%),radial-gradient(90% 80% at 100% 100%,#0d3b4f 0%,rgba(13,59,79,0) 60%),#0a1022);}",
    ".bgart{position:absolute;left:-10%;top:-10%;right:-10%;bottom:-10%;background-size:cover;background-position:center;filter:blur(60px) saturate(1.3);opacity:0;transition:opacity 1.2s;}",
    ".bgart.on{opacity:.55;}",
    ".bgshade{position:absolute;left:0;top:0;right:0;bottom:0;background:linear-gradient(180deg,rgba(var(--es-shade-rgb,6,10,22),.35),rgba(var(--es-shade-rgb,6,10,22),.7));}",
    ".content{position:relative;z-index:1;height:100vh;box-sizing:border-box;padding:2vh 2.5vh 2vh 2.5vh;display:flex;flex-direction:column;}",
    ".main{position:relative;flex:1 1 auto;min-height:0;}",
    "ha-icon{display:inline-flex;}",
    /* ---- now playing ---- */
    ".np{position:absolute;left:0;top:0;right:0;bottom:0;display:flex;align-items:center;padding:0 1vh;box-sizing:border-box;}",
    ".art{flex:0 0 auto;width:74vh;height:74vh;margin-right:5vh;border-radius:2.6vh;overflow:hidden;background:rgba(255,255,255,.06);box-shadow:0 2.4vh 6vh rgba(0,0,0,.55);position:relative;}",
    ".art img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;}",
    ".info{flex:1 1 auto;min-width:0;height:100%;display:flex;flex-direction:column;justify-content:space-between;padding:1vh 0 1.4vh;box-sizing:border-box;}",

    /* header */
    ".hdr{display:flex;align-items:center;flex:0 0 auto;}",
    ".grow{flex:1 1 auto;}",
    ".chip{height:7.4vh;border-radius:3.7vh;padding:0 2.2vh 0 1.8vh;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.1);display:flex;align-items:center;font-size:3.1vh;cursor:pointer;max-width:70%;box-sizing:border-box;}",
    ".chip ha-icon{--mdc-icon-size:3.8vh;width:3.8vh;height:3.8vh;margin-right:1.2vh;opacity:.85;}",
    ".chip .rn{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
    ".chip .rc{margin-left:1.2vh;font-size:2.4vh;padding:.4vh 1.2vh;border-radius:2vh;background:rgba(var(--es-acc-rgb,255,159,10),.25);color:var(--es-hi2,#ffc266);white-space:nowrap;}",
    ".chip .rc:empty{display:none;}",
    ".chip .chev{margin:0 0 0 .8vh;opacity:.6;}",
    ".ib{flex:0 0 auto;width:7.4vh;height:7.4vh;border-radius:50%;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;cursor:pointer;box-sizing:border-box;margin-left:1.4vh;}",
    ".ib ha-icon{--mdc-icon-size:4vh;width:4vh;height:4vh;}",
    ".ib.plain{background:none;border-color:transparent;}",
    /* meta */
    ".meta{display:flex;flex-direction:column;align-items:center;text-align:center;min-width:0;}",
    ".src{font-size:2.3vh;letter-spacing:.14em;text-transform:uppercase;opacity:.55;margin-bottom:1.2vh;display:flex;align-items:center;justify-content:center;}",
    ".src ha-icon{--mdc-icon-size:2.6vh;width:2.6vh;height:2.6vh;margin-right:.8vh;}",
    ".src:empty{display:none;}",
    ".ttl{font-size:5.6vh;font-weight:500;line-height:1.14;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word;}",
    ".by{font-size:3.7vh;opacity:.88;margin-top:1.2vh;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;}",
    ".alb{font-size:2.8vh;opacity:.55;margin-top:.8vh;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;}",
    ".by:empty,.alb:empty{display:none;}",
    /* progress */
    ".prog{flex:0 0 auto;}",
    ".prog.hide{visibility:hidden;}",
    ".bar{position:relative;padding:1.6vh 0;cursor:pointer;touch-action:none;}",
    ".bar .trk{height:1vh;border-radius:.5vh;background:rgba(255,255,255,.16);overflow:hidden;}",
    ".bar .pf{height:100%;width:100%;background:rgba(255,255,255,.9);transform-origin:left;transform:scaleX(0);}",
    ".times{display:flex;justify-content:space-between;font-size:2.3vh;opacity:.6;font-variant-numeric:tabular-nums;margin-top:-.4vh;}",
    /* transport */
    ".tp{display:flex;align-items:center;justify-content:space-between;flex:0 0 auto;}",
    ".tb{width:11vh;height:11vh;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;}",
    ".tb ha-icon{--mdc-icon-size:7vh;width:7vh;height:7vh;}",
    ".tb.big{width:15vh;height:15vh;background:#fff;color:#0d1322;box-shadow:0 1vh 3vh rgba(0,0,0,.35);}",
    ".tb.big ha-icon{--mdc-icon-size:8.5vh;width:8.5vh;height:8.5vh;}",
    ".tb.sm ha-icon{--mdc-icon-size:4.6vh;width:4.6vh;height:4.6vh;}",
    ".tb.sm{opacity:.5;}",
    ".tb.sm.on{opacity:1;color:var(--es-hi,#ffb340);}",
    ".tb.dis{opacity:.2 !important;pointer-events:none;}",
    ".tb:active,.ib:active,.chip:active,.btn:active,.go:active,.tab:active,.fc:active,.gbtn:active,.wide:active,.tile:active,.so:active{transform:scale(.95);}",
    /* volume */
    ".vol{display:flex;align-items:center;flex:0 0 auto;}",
    ".vol .ib{margin-left:0;}",
    ".vol .ib.last{margin-left:1.8vh;}",
    ".vtrack{position:relative;flex:1 1 auto;height:7.4vh;border-radius:3.7vh;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.08);overflow:hidden;touch-action:none;cursor:ew-resize;margin-left:1.8vh;box-sizing:border-box;}",
    ".vfill{position:absolute;left:0;top:0;bottom:0;width:100%;background:linear-gradient(90deg,rgba(255,255,255,.5),rgba(255,255,255,.82));transform-origin:left;transform:scaleX(0);}",
    ".vtrack.muted .vfill{background:rgba(255,255,255,.22);}",
    ".vv{position:absolute;right:2.2vh;top:0;bottom:0;display:flex;align-items:center;font-size:2.6vh;font-variant-numeric:tabular-nums;color:rgba(255,255,255,.85);text-shadow:0 0 .6vh rgba(0,0,0,.5);pointer-events:none;}",
    ".vlab{position:absolute;left:2.2vh;top:0;bottom:0;display:flex;align-items:center;font-size:2.4vh;letter-spacing:.1em;text-transform:uppercase;color:rgba(10,16,34,.75);pointer-events:none;}",
    ".vlab:empty{display:none;}",
    /* ---- nothing playing ---- */
    ".idle{position:absolute;left:0;top:0;right:0;bottom:0;display:none;flex-direction:column;padding:1vh 1vh 0;box-sizing:border-box;}",
    ".main.isidle .np{display:none;}",
    ".main.isidle .idle{display:flex;}",
    ".ibody{flex:1 1 auto;min-height:0;display:flex;align-items:center;justify-content:center;position:relative;}",
    ".idle.hasq .ibody{justify-content:space-between;padding:0 1.5vh 0 3vh;}",
    ".go{height:9vh;border-radius:4.5vh;padding:0 4.4vh;background:linear-gradient(180deg,var(--es-acc1,#ffab2e),var(--es-acc2,#ff8a00));color:var(--es-on-acc,#1a1000);display:flex;align-items:center;justify-content:center;font-size:3.4vh;font-weight:500;cursor:pointer;}",
    ".acts .go{box-shadow:0 1.2vh 3vh rgba(var(--es-acc-rgb,255,159,10),.28);}",
    ".go ha-icon{--mdc-icon-size:4.4vh;width:4.4vh;height:4.4vh;margin-right:1.4vh;}",
    ".acts .go.alt{margin-left:1.6vh;padding:0;width:9vh;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.14);color:#fff;box-shadow:none;box-sizing:border-box;}",
    ".acts .go.alt ha-icon{margin:0;}",
    /* radio: up to six stations on the right */
    ".qf{flex:0 0 auto;display:none;}",
    ".idle.hasq .qf{display:block;}",
    ".qh{display:flex;align-items:center;margin-bottom:2vh;}",
    ".qh .sh{margin:0;flex:1 1 auto;}",
    ".qh .all{display:flex;align-items:center;font-size:2.4vh;opacity:.7;cursor:pointer;padding:1vh 0 1vh 2vh;}",
    ".qh .all ha-icon{--mdc-icon-size:3vh;width:3vh;height:3vh;}",
    ".qh .all:active{opacity:1;}",
    ".qfg{display:grid;grid-template-columns:repeat(3,22vh);grid-gap:2.6vh 2.6vh;}",
    ".qf .ti{border-radius:2.2vh;box-shadow:0 1.4vh 3vh rgba(0,0,0,.45),0 0 0 1px rgba(255,255,255,.08);}",
    ".qf .ti:before{content:'';position:absolute;right:1.2vh;bottom:1.2vh;width:5.6vh;height:5.6vh;border-radius:50%;background:rgba(8,12,24,.72);z-index:1;}",
    ".qf .ti:after{content:'';position:absolute;right:3.05vh;bottom:2.75vh;width:0;height:0;border-style:solid;border-width:1.25vh 0 1.25vh 2vh;border-color:transparent transparent transparent #fff;z-index:2;}",
    ".qf .tt{font-size:2.5vh;margin-top:1.3vh;-webkit-line-clamp:1;text-align:left;}",
    ".qf .ts{display:none;}",
    ".qf .tile.folder .ti:before,.qf .tile.folder .ti:after{display:none;}",
    /* ---- overlays ---- */
    ".ov{position:absolute;left:0;top:0;right:0;bottom:0;z-index:5;border-radius:3vh;background:#0c1224;border:1px solid rgba(255,255,255,.08);box-shadow:0 2vh 6vh rgba(0,0,0,.5);display:flex;flex-direction:column;padding:2.4vh 2.8vh;box-sizing:border-box;}",
    ".hidden{display:none !important;}",
    ".ovh{display:flex;align-items:center;flex:0 0 auto;}",
    ".ovh h2{margin:0;font-size:4.2vh;font-weight:400;}",
    ".tab{height:7vh;padding:0 3vh;margin-right:1.4vh;border-radius:3.5vh;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.08);display:flex;align-items:center;font-size:3vh;cursor:pointer;white-space:nowrap;box-sizing:border-box;}",
    ".tab ha-icon{--mdc-icon-size:3.6vh;width:3.6vh;height:3.6vh;margin-right:1.1vh;}",
    ".tab.sel{background:rgba(var(--es-acc-rgb,255,159,10),.2);border-color:rgba(var(--es-acc-rgb,255,159,10),.6);color:var(--es-hi2,#ffc266);}",
    ".tgt{height:7vh;padding:0 2vh 0 2.2vh;border-radius:3.5vh;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.12);font-size:2.6vh;white-space:nowrap;overflow:hidden;margin-left:1vh;display:flex;align-items:center;cursor:pointer;box-sizing:border-box;flex:0 1 auto;min-width:0;}",
    ".tgt b{font-weight:500;margin-left:.8vh;overflow:hidden;text-overflow:ellipsis;}",
    ".tgt ha-icon{--mdc-icon-size:3vh;width:3vh;height:3vh;margin-right:.8vh;flex:0 0 auto;}",
    ".tgt .chev{margin:0 0 0 .6vh;opacity:.6;}",
    ".tgt:active{transform:scale(.95);}",
    ".spn h3{margin:0 0 1.6vh;font-size:3.4vh;font-weight:400;}",
    ".so .sx{flex:1 1 auto;min-width:0;}",
    ".so .sx div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
    ".so .sx .ss{font-size:2.1vh;opacity:.55;margin-top:.2vh;}",
    ".so.cur{background:rgba(var(--es-acc-rgb,255,159,10),.18);color:var(--es-hi2,#ffc266);}",
    ".so.na{opacity:.35;pointer-events:none;}",
    ".ovf{display:flex;align-items:center;margin-top:2vh;flex:0 0 auto;}",
    ".ovf:empty{display:none;}",
    ".srch{flex:0 1 56vh;min-width:20vh;height:6.6vh;border-radius:3.3vh;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);display:flex;align-items:center;padding:0 2.2vh;box-sizing:border-box;margin-right:1.6vh;}",
    ".srch ha-icon{--mdc-icon-size:3.4vh;width:3.4vh;height:3.4vh;opacity:.6;margin-right:1.2vh;}",
    ".srch input{flex:1 1 auto;min-width:0;background:none;border:none;outline:none;color:#fff;font-size:2.8vh;font-family:inherit;}",
    ".srch input::placeholder{color:rgba(255,255,255,.45);}",
    ".srch .clr{opacity:.6;cursor:pointer;margin:0 0 0 1vh;}",
    ".fc{height:6vh;padding:0 2.3vh;margin-right:1.1vh;border-radius:3vh;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);display:flex;align-items:center;font-size:2.6vh;cursor:pointer;white-space:nowrap;box-sizing:border-box;}",
    ".fc.sel{background:rgba(255,255,255,.2);border-color:rgba(255,255,255,.3);}",
    ".fc.sort{margin-left:auto;margin-right:0;}",
    ".fc.sort ha-icon{--mdc-icon-size:3vh;width:3vh;height:3vh;margin-right:.8vh;}",
    ".ah{flex:1 1 auto;min-width:0;display:flex;align-items:center;}",
    ".ah .ib{margin:0 1.8vh 0 0;}",
    ".ah .av{flex:0 0 auto;width:7vh;height:7vh;border-radius:50%;background:rgba(255,255,255,.08) center/cover no-repeat;margin-right:1.8vh;}",
    ".ah .an{font-size:3.6vh;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
    ".ah .as{font-size:2.2vh;opacity:.55;margin-top:.3vh;}",
    ".go.mix{margin:0 0 0 1.6vh;height:6.8vh;font-size:2.8vh;padding:0 3.2vh;flex:0 0 auto;}",
    ".go.mix.alt{background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.12);box-sizing:border-box;}",
    ".ah .av.sq{border-radius:1.2vh;}",
    ".trow{grid-column:1/-1;display:flex;align-items:center;height:8.4vh;padding:0 1.6vh;border-radius:1.6vh;cursor:pointer;background:rgba(255,255,255,.035);}",
    ".trow + .trow{margin-top:-1.4vh;}",
    ".trow:active{background:rgba(255,255,255,.1);}",
    ".trow .tn{flex:0 0 5vh;font-size:2.6vh;opacity:.5;font-variant-numeric:tabular-nums;}",
    ".trow .tx{flex:1 1 auto;min-width:0;}",
    ".trow .tt1{font-size:2.9vh;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
    ".trow .ts1{font-size:2.1vh;opacity:.55;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
    ".trow .ts1:empty{display:none;}",
    ".trow .more{position:static;flex:0 0 auto;background:none;}",
    ".trow.cur{background:rgba(var(--es-acc-rgb,255,159,10),.14);}",
    ".trow.cur .tn{color:var(--es-hi,#ffb340);opacity:1;}",
    ".trow.static{cursor:default;}",
    ".trow .qi{flex:0 0 auto;width:6vh;height:6vh;border-radius:.8vh;background:rgba(255,255,255,.08) center/cover no-repeat;margin-right:1.8vh;}",
    ".trow .du{flex:0 0 auto;font-size:2.3vh;opacity:.5;font-variant-numeric:tabular-nums;margin-left:1.6vh;}",
    ".qmeta{font-size:2.4vh;opacity:.6;margin-left:2.4vh;white-space:nowrap;}",
    ".qlive{font-size:2.2vh;margin-left:1.6vh;padding:.5vh 1.4vh;border-radius:2vh;background:rgba(48,209,88,.16);color:#6fe38f;white-space:nowrap;}",
    ".qlive.off{background:rgba(255,255,255,.08);color:rgba(255,255,255,.55);}",
    ".trow.past{opacity:.42;}",
    ".go.mix ha-icon{--mdc-icon-size:3.6vh;width:3.6vh;height:3.6vh;margin-right:1vh;}",
    ".grid{flex:1 1 auto;min-height:0;margin-top:2vh;overflow-y:auto;-webkit-overflow-scrolling:touch;display:grid;grid-template-columns:repeat(6,1fr);grid-gap:2.2vh 2vh;align-content:start;padding-right:.6vh;}",
    ".grid::-webkit-scrollbar{width:.6vh;}",
    ".grid::-webkit-scrollbar-thumb{background:rgba(255,255,255,.2);border-radius:.3vh;}",
    ".sh{grid-column:1/-1;font-size:2.4vh;letter-spacing:.14em;text-transform:uppercase;opacity:.55;margin-top:1vh;}",
    ".sh:first-child{margin-top:0;}",
    ".msg{grid-column:1/-1;text-align:center;padding:6vh 2vh;font-size:3vh;opacity:.6;}",
    ".tile{position:relative;cursor:pointer;min-width:0;}",
    ".ti{position:relative;padding-top:100%;border-radius:1.6vh;overflow:hidden;background:rgba(255,255,255,.07);}",
    ".ti ha-icon{position:absolute;left:50%;top:50%;margin:-3vh 0 0 -3vh;--mdc-icon-size:6vh;width:6vh;height:6vh;opacity:.3;}",
    ".ti img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;background:#1a2238;}",
    ".tile.round .ti{border-radius:50%;}",
    ".tt{font-size:2.35vh;line-height:1.25;margin-top:1vh;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word;}",
    ".tile.round .tt{text-align:center;}",
    ".ts{font-size:2vh;opacity:.55;margin-top:.3vh;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
    ".tile.round .ts{text-align:center;}",
    ".ts:empty{display:none;}",
    ".more{position:absolute;right:.8vh;top:.8vh;width:5.8vh;height:5.8vh;border-radius:50%;background:rgba(8,12,24,.7);display:flex;align-items:center;justify-content:center;}",
    ".more ha-icon{--mdc-icon-size:3.4vh;width:3.4vh;height:3.4vh;}",
    ".tile.round .more{right:0;top:0;}",
    /* action sheet */
    ".sheet{position:absolute;left:0;top:0;right:0;bottom:0;z-index:8;background:rgba(3,6,14,.6);display:flex;align-items:center;justify-content:center;border-radius:3vh;}",
    ".spn{width:64vh;background:linear-gradient(180deg,var(--es-pan1,#1c2540),var(--es-pan2,#141b30));border:1px solid rgba(255,255,255,.1);border-radius:3vh;padding:2.4vh;box-sizing:border-box;box-shadow:0 2vh 5vh rgba(0,0,0,.55);}",
    ".spn .st{display:flex;align-items:center;margin-bottom:1.6vh;}",
    ".spn .st img{width:10vh;height:10vh;border-radius:1.2vh;object-fit:cover;margin-right:2vh;flex:0 0 auto;}",
    ".spn .st .n{font-size:3.2vh;line-height:1.2;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}",
    ".spn .st .s{font-size:2.3vh;opacity:.55;margin-top:.4vh;}",
    ".so{height:8vh;border-radius:1.8vh;display:flex;align-items:center;padding:0 2vh;font-size:3.1vh;cursor:pointer;}",
    ".so + .so{margin-top:.8vh;}",
    ".so{background:rgba(255,255,255,.06);}",
    ".so ha-icon{--mdc-icon-size:4vh;width:4vh;height:4vh;margin-right:2vh;opacity:.85;}",
    /* speakers */
    ".slist{flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;margin-top:2vh;}",
    /* Kiosk Satellite's Disable scrolling (2026.11.1+) adds *{touch-action:pinch-zoom !important} to every shadow root: keep our lists scrollable. */
    ".grid,.grid *,.slist,.slist *{touch-action:pan-y !important;}",
    ".slist .vtrack,.slist .vtrack *{touch-action:none !important;}",
    /* toast */
    ".toast{position:absolute;left:50%;bottom:15vh;z-index:30;transform:translateX(-50%);background:rgba(28,37,64,.97);border:1px solid rgba(255,255,255,.12);padding:1.8vh 3.4vh;border-radius:3.4vh;font-size:2.8vh;white-space:nowrap;max-width:80vw;overflow:hidden;text-overflow:ellipsis;opacity:0;transition:opacity .25s;pointer-events:none;box-shadow:0 1vh 3vh rgba(0,0,0,.4);}",
    ".toast.show{opacity:1;}",
    /* navigation buttons (same look as the weather/timer cards) */
    ".btns{display:flex;gap:1.5vh;margin-top:2vh;height:9vh;flex:0 0 auto;}",
    ".btn{flex:1 1 0;border-radius:1.6vh;background:rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;cursor:pointer;}",
    ".btn.active{background:rgba(255,255,255,.24);}",
    ".btn ha-icon{--mdc-icon-size:5vh;width:5vh;height:5vh;display:inline-flex;color:rgba(255,255,255,.9);}",
    ".btn .bdg{margin-left:1.2vh;font-size:3.8vh;line-height:1;font-variant-numeric:tabular-nums;color:var(--es-hi,#ffb340);white-space:nowrap;}",
    ".btn .bdg:empty{display:none;}",
    ".btn .bdg.done{color:#ff6b61;animation:emc-blink 1s steps(1) infinite;}",
    "@keyframes emc-blink{50%{opacity:.25;}}",
  ].join("");

  // Music Assistant media types shown as filter chips in the Library tab.
  var LIB_TYPES = [
    { t: "playlist", label: "Playlists" },
    { t: "artist", label: "Artists" },
    { t: "album", label: "Albums" },
    { t: "track", label: "Tracks" },
    { t: "podcast", label: "Podcasts" },
  ];
  // Spotify tab: what has been saved from Spotify into the Music Assistant library.
  var SPOT_TYPES = [
    { t: "playlist", label: "Playlists" },
    { t: "album", label: "Albums" },
    { t: "artist", label: "Artists" },
    { t: "liked", label: "Liked songs" },
    { t: "recent", label: "Recently played" },
  ];
  var SPOT_IMG = /scdn\.co|spotifycdn/;
  // SomaFM stations ("SomaFM: Groove Salad") get their own menu behind one tile in the Radio tab.
  var SOMA = /^soma\s*fm\b\s*:?\s*/i;
  var SOMA_URI = /^somafm/i;
  var TYPE_ICON = { playlist: "mdi:playlist-music", artist: "mdi:account-music", album: "mdi:album", track: "mdi:music-note", radio: "mdi:radio", somafm: "mdi:radio", podcast: "mdi:podcast", audiobook: "mdi:book-music", favorite: "mdi:star" };
  var SEARCH_SECTIONS = [["tracks", "Songs"], ["albums", "Albums"], ["artists", "Artists"], ["playlists", "Playlists"], ["radio", "Radio"], ["podcasts", "Podcasts"], ["audiobooks", "Audiobooks"]];

  // ---------- direct Music Assistant connection (live queue) ----------
  // Home Assistant only relays Music Assistant's current / next song, so for the queue the
  // card talks to the Music Assistant server itself (its WebSocket API, with a long-lived
  // token). One connection per page, shared by every card and kept open between views.

  var MA_CONNS = {};

  function maConn(urls, token) {
    var key = urls.join(",") + "|" + token;
    if (!MA_CONNS[key]) MA_CONNS[key] = new MaClient(urls, token);
    return MA_CONNS[key];
  }

  function MaClient(urls, token) {
    this.urls = urls;
    this.token = token;
    this.state = "idle";      // idle | connecting | ready | down
    this.error = "";
    this.base = null;         // http(s) base of the server we're connected to (for images)
    this.ws = null;
    this.seq = 0;
    this.pending = {};
    this.queues = {};         // queue_id -> PlayerQueue
    this.items = {};          // queue_id -> Promise<QueueItem[]>
    this.listeners = [];
    this.urlIdx = 0;
    this.retry = 0;
    this.authFailed = false;
  }

  MaClient.prototype.start = function () {
    if (this.state === "idle") this._connect();
  };

  MaClient.prototype.on = function (fn) {
    var l = this.listeners;
    l.push(fn);
    return function () { var i = l.indexOf(fn); if (i >= 0) l.splice(i, 1); };
  };

  MaClient.prototype._emit = function (qid) {
    var l = this.listeners.slice();
    for (var i = 0; i < l.length; i++) { try { l[i](qid); } catch (e) { /* listener error */ } }
  };

  MaClient.prototype._connect = function () {
    var self = this;
    var base = String(this.urls[this.urlIdx % this.urls.length] || "").replace(/\/+$/, "");
    if (!/^https?:\/\//i.test(base)) base = "http://" + base;
    var wsUrl = base.replace(/^http/i, "ws") + "/ws";
    this.state = "connecting";
    this.authFailed = false;
    var ws, authed = false, gotInfo = false;
    try { ws = new WebSocket(wsUrl); } catch (e) {
      this.error = "Can't open " + wsUrl;
      this._closed(false);
      return;
    }
    this.ws = ws;
    var guard = setTimeout(function () { if (!authed) { try { ws.close(); } catch (e) { /* ignore */ } } }, 10000);
    ws.onmessage = function (ev) {
      var m;
      try { m = JSON.parse(ev.data); } catch (e) { return; }
      if (!gotInfo && m.server_id) {
        gotInfo = true;
        self._send("auth", { token: self.token }).then(function () {
          authed = true;
          clearTimeout(guard);
          self.base = base;
          self.state = "ready";
          self.error = "";
          self.retry = 0;
          return self._loadAll();
        }, function (err) {
          self.authFailed = true;
          self.error = "Music Assistant didn't accept the token (" + (err && err.message ? err.message : "error") + ")";
          try { ws.close(); } catch (e) { /* ignore */ }
        });
        return;
      }
      if (m.event) { self._event(m); return; }
      var p = m.message_id !== undefined ? self.pending[m.message_id] : null;
      if (!p) return;
      if (m.error_code !== undefined) {
        delete self.pending[m.message_id];
        p.rej(new Error(m.details || ("error " + m.error_code)));
      } else if (m.partial) {
        p.acc = (p.acc || []).concat(m.result || []);
      } else {
        delete self.pending[m.message_id];
        p.res(p.acc ? p.acc.concat(m.result || []) : m.result);
      }
    };
    ws.onerror = function () { /* onclose follows */ };
    ws.onclose = function () {
      clearTimeout(guard);
      if (!authed && !self.authFailed && !self.error) self.error = "Can't reach Music Assistant at " + base;
      self._closed(authed);
    };
  };

  MaClient.prototype._closed = function (wasReady) {
    var self = this;
    this.ws = null;
    this.state = "down";
    for (var id in this.pending) { try { this.pending[id].rej(new Error("disconnected")); } catch (e) { /* ignore */ } }
    this.pending = {};
    this.items = {};
    this._emit(null);
    var delay;
    if (this.authFailed) delay = 300000;                       // bad token: don't hammer the server
    else if (wasReady) { delay = 2000; } // dropped: reconnect to the same server
    else {
      this.urlIdx++;
      // Try the other addresses straight away, then back off.
      delay = this.urlIdx % this.urls.length !== 0 ? 300 : Math.min(60000, 3000 * Math.pow(2, this.retry++));
    }
    setTimeout(function () { self._connect(); }, delay);
  };

  MaClient.prototype._send = function (command, args) {
    var self = this, ws = this.ws;
    if (!ws || ws.readyState !== 1) return Promise.reject(new Error("Not connected to Music Assistant"));
    var id = "emc" + (++this.seq);
    return new Promise(function (res, rej) {
      self.pending[id] = { res: res, rej: rej };
      ws.send(JSON.stringify({ message_id: id, command: command, args: args || {} }));
      setTimeout(function () {
        if (self.pending[id]) { delete self.pending[id]; rej(new Error("Music Assistant didn't answer")); }
      }, 15000);
    });
  };

  MaClient.prototype.call = function (command, args) {
    if (this.state !== "ready") return Promise.reject(new Error(this.error || "Not connected to Music Assistant"));
    return this._send(command, args);
  };

  MaClient.prototype._loadAll = function () {
    var self = this;
    return this._send("player_queues/all", {}).then(function (list) {
      self.queues = {};
      (list || []).forEach(function (q) { if (q && q.queue_id) self.queues[q.queue_id] = q; });
      self.items = {};
      self._emit(null);
    }, function () { self._emit(null); });
  };

  MaClient.prototype._event = function (m) {
    var d = m.data, qid = m.object_id || (d && d.queue_id);
    if (m.event === "queue_updated" || m.event === "queue_added") {
      if (d && d.queue_id) this.queues[d.queue_id] = d;
      this._emit(qid);
    } else if (m.event === "queue_items_updated") {
      if (d && d.queue_id) this.queues[d.queue_id] = d;
      delete this.items[qid];
      this._emit(qid);
    }
  };

  MaClient.prototype.getItems = function (qid) {
    var self = this;
    if (!this.items[qid]) {
      this.items[qid] = this.call("player_queues/items", { queue_id: qid, limit: 1000, offset: 0 })
        .then(function (r) { return r || []; }, function (e) { delete self.items[qid]; throw e; });
    }
    return this.items[qid];
  };

  MaClient.prototype.imageUrl = function (img, size) {
    if (!img) return "";
    if (img.proxy_id && this.base) return this.base + "/imageproxy/" + encodeURIComponent(img.proxy_id) + "?size=" + (size || 128);
    if (img.remotely_accessible && /^https?:\/\//.test(String(img.path || ""))) return img.path;
    return "";
  };

  // ---------- the card ----------

  // Shared by the media card and the custom page transport. Leave bedside alarms and sleep sounds alone.
function bedroomLock(states, required, options = {}) {
  const key = options.entity || "input_boolean.bedroom_audio_lock";
  const names = new Set(options.players || [
    "media_player.bedroom_sonos",
    "media_player.bedroom_sonos_ma",
    "media_player.bedroom_echo_show_5",
    "media_player.bedroom_echo_show_5_2",
    "media_player.kitchen_living_room_bedroom",
  ]);
  let seen = required;
  const locked = () => {
    const value = states()[key];
    if (value) seen = true;
    return value ? value.state !== "off" : seen;
  };
  const list = (value) =>
    Array.isArray(value) ? value : typeof value === "string" ? value.split(/,\s*/) : [];
  function protectedId(id) {
    if (typeof id !== "string" || !id) return false;
    if (names.has(id) || (!options.players && /^media_player\.bedroom_echo_show_5(_\d+)?$/.test(id))) return true;
    const ids = [id, id.endsWith("_ma") ? id.slice(0, -3) : id + "_ma"];
    return ids.some((k) => names.has(k) || list(states()[k]?.attributes?.group_members).some((member) => names.has(member)));
  }
  const blocked = (r) => !!r && locked() && (protectedId(r.entity) || protectedId(r.ma));
  function deny(msg) {
    if (msg?.type !== "call_service" || !locked()) return false;
    const data = msg.service_data || {},
      target = msg.target || {};
    if (msg.domain === "script" && msg.service === (options.controller || "office_bridge_control"))
      return !["end", "remove", "silent"].includes(data.command);
    if (
      !["music_assistant", "media_player", "sonos", "tts", "notify", "script", "homeassistant"].includes(
        msg.domain,
      )
    )
      return false;
    if (["get_library", "get_queue", "search"].includes(msg.service)) return false;
    if (msg.domain === "notify" && msg.service.includes("bedroom_echo_show")) return true;
    return [
      target.entity_id,
      data.entity_id,
      data.group_members,
      data.source_player,
      data.media_player_entity_id,
      data.target,
    ].some((value) => list(value).some((id) => typeof id === "string" && protectedId(id)));
  }
  return { key, deny, locked, blocked };
}


  function EchoMediaCard() {
    var self = Reflect.construct(HTMLElement, [], EchoMediaCard);
    self._hass = null;
    self._config = null;
    self._sel = -1;          // index of the room being shown
    self._manual = false;    // true once the user picked a room (until the view is left)
    self._volLocal = {};     // entity -> { v, until } while dragging / waiting for HA
    self._pendGroup = {};    // room index -> expected membership during a join/unjoin
    self._localSlug = null;  // this display's Kiosk Satellite name; its own player becomes a room of its own
    self._br = { tab: "radio", ltype: "playlist", stype: "playlist", sort: "name", q: "", items: [], offset: 0, more: false, loading: false, req: 0, stack: [] };
    self._stCache = null;
    // Keep touch gestures inside this card so the kiosk's swipe-between-views doesn't fire.
    ["touchstart", "touchmove", "touchend", "touchcancel"].forEach(function (type) {
      self.addEventListener(type, function (ev) { if (!self._config || self._config.block_swipe) ev.stopPropagation(); }, { passive:true });
    });
    return self;
  }
  EchoMediaCard.prototype = Object.create(HTMLElement.prototype);
  EchoMediaCard.prototype.constructor = EchoMediaCard;
  Object.setPrototypeOf(EchoMediaCard, HTMLElement);

  EchoMediaCard.prototype._sendService = function (domain, service, service_data, target) {
    if (this._guard.deny({ type: "call_service", domain, service, service_data, target })) return Promise.resolve();
    return this._hass.callService(domain, service, service_data, target);
  };

  EchoMediaCard.prototype.setConfig = function (config) {
    if (!config || !config.players || !config.players.length) {
      throw new Error("echo-media-card: add your speakers under 'players'");
    }
    this._raw = config;
    this._applyProfile(null);
    if (!this._devL) {   // this display's device (area, timers) becomes known after the first render
      this._devL = true;
      var me = this;
      window.addEventListener("echo-show-device", function () { if (me._hass) { me._sig = ""; me.hass = me._hass; } });
    }
    var self = this;
    echoDisplayName().then(function (name) {
      var prof = matchDisplay(config.devices, name);
      if (!prof) return;
      self._applyProfile(prof);
      if (!self._manual) self._sel = -1;
      if (self._built && self._hass) self._update(true);
    });
  };

  // Card config plus the matching per-display overrides.
  EchoMediaCard.prototype._applyProfile = function (prof) {
    this._prof = prof;
    var c = {}, k;
    for (k in this._raw) c[k] = this._raw[k];
    if (prof) for (k in prof) if (k !== "match") c[k] = prof[k];
    var rooms = [];
    for (var i = 0; i < c.players.length; i++) {
      var p = c.players[i];
      if (typeof p === "string") p = { entity: p };
      var slug = String(p.name || String(p.entity).split(".")[1] || "").toLowerCase().replace(/_sonos$/, "").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
      rooms.push({ i: i, entity: p.entity, ma: p.ma_entity || null, name: p.name || null, icon: p.icon || "mdi:speaker",
        src: p.queue_helper || ("input_text.echo_media_src_" + slug), maId: p.ma_player_id || null });
    }
    // This display's own player (its Music Assistant entity): a target of its own that is never grouped
    // with the speakers, and the only Echo Show offered (not the other displays).
    var lp = c.local_player !== false && this._localSlug ? "media_player." + this._localSlug : null;
    if (lp && this._hass && this._hass.states[lp]) {
      var have = false;
      for (var j = 0; j < rooms.length; j++) if (rooms[j].entity === lp || rooms[j].ma === lp) have = true;
      if (!have) rooms.push({ i: rooms.length, entity: lp, ma: lp, name: c.local_name || null, icon: "mdi:tablet-dashboard",
        src: "input_text.echo_media_src_" + this._localSlug, maId: null, local: true });
    }
    this._bridgeConfig = c.office_bridge || window.EchoShowPage?.officeBridge;
    this._guard = bedroomLock(() => this._hass?.states || {}, !!c.bedroom_lock?.required,
      { controller: this._bridgeConfig?.controller, ...c.bedroom_lock });
    for (const output of this._bridgeConfig?.outputs || []) {
      if (!rooms.some(r => r.entity === output.entity || r.ma === output.entity)) {
        rooms.push({...output, i: rooms.length, ma:output.entity, bridgeOutput:true});
      }
    }
    this._rooms = rooms;
    this._bridge = this._readBridge();
    this._config = {
      ma_config_entry: c.ma_config_entry || null,
      default_player: c.default_player || null,
      group_sets: window.EchoShowPage?.speakerGroups ?? c.group_sets,
      follow_playing: c.follow_playing !== false,
      follow_all: !!c.follow_all,                   // also rooms that have their own display
      idle_timeout: c.idle_timeout !== undefined ? c.idle_timeout : 180,
      idle_path: c.idle_path || null,
      stay_while: c.stay_while || "shown",          // "shown" | "any": what counts as playing for the idle return
      buttons: c.buttons || [],
      settings: c.settings || {},
      block_swipe: c.block_swipe !== false,
      tap_sound: !!c.tap_sound,
      page_size: c.page_size || 60,
      quick_favorites: c.quick_favorites !== undefined ? c.quick_favorites : 8,
      spotify_prefix: c.spotify_prefix || "spotify",
      somafm: c.somafm !== false,
      somafm_logo: c.somafm_logo || "/local/resources/radio-logos/SomaFM-logo.png",
      ma_urls: c.ma_url ? [].concat(c.ma_url) : [],
      ma_token: c.ma_token || null,
    };
    // A default room set for this display (devices entry or settings panel) beats the area guess.
    this._defFixed = !!(prof && prof.default_player !== undefined);
    // This display's choices from the settings panel.
    var P = window.EchoShow ? window.EchoShow.prefs : null;
    if (P) {
      var room = P.get("media_room"), fol = P.get("media_follow");
      if (room !== null && room !== undefined) { this._config.default_player = room || null; this._defFixed = true; }
      if (fol !== null && fol !== undefined) this._config.follow_playing = !!fol;
    }
  };

  EchoMediaCard.prototype.getCardSize = function () { return 12; };

  // Which Kiosk Satellite display this is, to offer its own player as a room.
  EchoMediaCard.prototype._findLocal = function (hass) {
    var ES = window.EchoShow, self = this;
    if (this._localAsked || !ES || !ES.deviceSlug) return;
    this._localAsked = true;
    ES.deviceSlug(hass).then(function (slug) {
      if (!slug || slug === self._localSlug) return;
      self._localSlug = slug;
      self._applyProfile(self._prof || null);
      if (self._built && self._hass) self._update(true);
    });
  };

  Object.defineProperty(EchoMediaCard.prototype, "hass", {
    set: function (hass) {
      this._hass = hass;
      if (!this._config) return;
      this._findLocal(hass);
      if (!this._built) { this._build(); this._startIdle(); }
      this._update(false);
      this._maHook();
      if (this._settingsEl) this._settingsEl.hass = hass;
    },
    get: function () { return this._hass; },
  });

  EchoMediaCard.prototype.connectedCallback = function () {
    var self = this;
    if (!this._onPrefs) this._onPrefs = function (ev) {
      var k = ev.detail && ev.detail.key;
      if (k === "theme_active") { self._paintSoundscape(); return; }
      if (k !== "media_room" && k !== "media_follow") return;
      self._applyProfile(self._prof || null);
      if (!self._manual) self._sel = -1;
      if (self._built && self._hass) self._update(true);
    };
    window.addEventListener("echo-show-prefs", this._onPrefs);
    if (this._built) { this._startIdle(); this._update(true); }
  };

  EchoMediaCard.prototype.disconnectedCallback = function () {
    if (this._onPrefs) window.removeEventListener("echo-show-prefs", this._onPrefs);
    this._stopIdle();
    this._stopSoundscape();
    this._stopTick();
    if (window.EchoShow && window.EchoShow.timerBadgesDetach) window.EchoShow.timerBadgesDetach(this);
    this._closeOverlays();
    if (this._maOff) { this._maOff(); this._maOff = null; }
    if (this._settingsEl) this._settingsEl.close();
    // Next time the page opens, pick the room again (follow whatever is playing).
    this._manual = false;
    this._sel = -1;
  };

  // ---------- state helpers ----------

  EchoMediaCard.prototype._st = function (id) { return id && this._hass ? this._hass.states[id] : null; };

  EchoMediaCard.prototype._roomName = function (r) {
    if (r.name) return r.name;
    var s = this._st(r.entity) || this._st(r.ma);
    return s ? entName(this._hass, s.entity_id) : r.entity;
  };

  EchoMediaCard.prototype._roomOf = function (entityId) {
    for (var i = 0; i < this._rooms.length; i++) {
      if (this._rooms[i].entity === entityId || this._rooms[i].ma === entityId) return this._rooms[i];
    }
    return null;
  };

  EchoMediaCard.prototype._available = function (r) {
    if (this._guard.blocked(r)) return false;
    var s = this._st(r.entity);
    return !!s && s.state !== "unavailable" && s.state !== "unknown";
  };

  // The server owns the lifetime of a session. Only the opted-in display
  // offers mixed groups. Native joins never bypass group_sets.
  EchoMediaCard.prototype._readBridge = function () {
    const cfg = this._bridgeConfig;
    if (!cfg) return null;
    const leader = this._roomOf(cfg.leader);
    if (!leader) return null;
    const text = this._st(cfg.helper)?.state;
    let snapshot;
    try { snapshot = text && JSON.parse(text); } catch (_) { return null; }
    if (!snapshot?.phase) return null;
    const source = this._roomOf(snapshot.src);
    const ids = this._st(leader.ma)?.attributes.group_members || [];
    const members = this._rooms.filter(r => r === leader || r === source || (r.ma && ids.includes(r.ma)));
    return {...snapshot, leader, source, members, silent:snapshot.phase !== "audible",
      busy: !["silent","audible"].includes(snapshot.phase)};
  };

  EchoMediaCard.prototype._bridgeAction = function (coord, r) {
    if (this._guard.locked()) return "";
    const cfg = this._bridgeConfig;
    if (!cfg || !r || !coord) return "";
    const session = this._bridge;
    if (session) {
      if (r === session.leader) return session.silent ? "audible" : "silent";
      if (session.members.includes(r)) {
        const side = cfg.legacy.includes(r.entity) ? cfg.legacy : cfg.external;
        return r === session.source || !session.members.some(x => x !== r && side.includes(x.entity)) ? "end" : "remove";
      }
      return cfg.legacy.includes(r.entity) || cfg.external.includes(r.entity) ? "add" : "";
    }
    if ((cfg.legacy.includes(coord.entity) && cfg.external.includes(r.entity)) ||
        (cfg.external.includes(coord.entity) && cfg.legacy.includes(r.entity))) return "start";
    return "";
  };

  EchoMediaCard.prototype._requestBridge = async function (command, coord, room) {
    const cfg = this._bridgeConfig, session = this._bridge;
    if (!cfg || this._bridgePending || session?.busy || (command === "end" && room && room === session?.source)) return;
    const leader = this._roomOf(cfg.leader);
    if (command === "start") {
      if (!leader || !this._available(leader) || this._st(cfg.guard)?.state !== "on")
        return this._toast("Bedroom protection is unavailable");
      if ([leader.entity,leader.ma].some(id => PLAYING[this._st(id)?.state]) ||
          this._membersOf(this._coordOf(leader)).length > 1)
        return this._toast("Bedroom is in use · playback protected");
    }
    if (["start","add"].includes(command) && (this._isPlaying(room) || !this._available(room)))
      return this._toast("Choose an available, idle speaker");
    if (command === "start" && this._isPlaying(coord) && this._st(coord.ma)?.attributes.source !== "Music Assistant Queue")
      return this._toast("Start playback in Music Assistant to bridge rooms");
    this._volEnd();
    this._bridgePending = true;
    this._renderSpeakers(false);
    try {
      const data = {command};
      if (session) data.expected = session.start;
      if (command === "start") data.source = coord.ma;
      if (room) data.room = room.ma;
      await this._sendService("script",cfg.controller,data);
      // Script stop conditions can complete successfully without changing membership.
      await new Promise(resolve => setTimeout(resolve, 450));
      const now = this._readBridge();
      if (command === "start" && !now) this._toast("Couldn’t bridge · check Bedroom and the source queue");
      if (command === "add" && !now?.members.includes(room)) this._toast("Speaker didn’t join");
      if (command === "end" && session?.source) this._sel = session.source.i;
    } catch (err) {
      this._toast(command === "end" ? "Checking speaker restoration…" : "Couldn’t change group · check speakers");
    } finally {
      this._bridgePending = false;
      if (this.isConnected) this._paint();
    }
  };

  // Group leader (Sonos coordinator) of a room.
  EchoMediaCard.prototype._coordOf = function (r) {
    if (this._bridge?.members.includes(r)) return this._bridge.leader;
    if (r.local) return r;
    var s = this._st(r.entity);
    var gm = s && s.attributes.group_members;
    if (gm && gm.length && gm[0] !== r.entity) return this._roomOf(gm[0]) || r;
    return r;
  };

  // Rooms in the same group as the leader (leader first).
  EchoMediaCard.prototype._membersOf = function (coord) {
    if (this._bridge?.leader === coord) return this._bridge.members;
    if (coord.local) return [coord];
    var s = this._st(coord.entity);
    var gm = (s && s.attributes.group_members) || [];
    var out = [coord];
    for (var i = 0; i < gm.length; i++) {
      var r = this._roomOf(gm[i]);
      if (r && !r.local && out.indexOf(r) === -1) out.push(r);
    }
    return out;
  };

  // The entity that is really driving playback in a room: Music Assistant when it is
  // playing through it, otherwise the Sonos entity (radio, Sonos app, AirPlay, ...).
  EchoMediaCard.prototype._activeOf = function (r) {
    if (this._guard.blocked(r)) return null;
    var m = this._st(r.ma), n = this._st(r.entity);
    if (r === this._bridge?.leader) return m && ACTIVE[m.state] ? m : null;
    if (m && PLAYING[m.state]) return m;
    if (n && ACTIVE[n.state] && m && this._maOwns(n, m)) {
      // Music Assistant's stream is on the Sonos, but MA reports its player idle and stops
      // updating it (its title/position go stale). Show the Sonos' live track info and play
      // state, but send the controls to MA, which owns the queue (shuffle, repeat, next ...).
      var na = n.attributes, ma = m.attributes, attrs = {}, k;
      for (k in na) attrs[k] = na[k];
      var same = !!ma.media_title && ma.media_title === na.media_title;
      attrs.shuffle = ma.shuffle;
      attrs.repeat = ma.repeat;
      attrs.supported_features = ma.supported_features || na.supported_features;
      attrs.app_id = "music_assistant";
      attrs.media_content_id = same ? ma.media_content_id : "";
      // Artwork: the Sonos' own first; MA's only if it is about the same song.
      attrs._art = [na.entity_picture, na.entity_picture_local].concat(same ? [ma.entity_picture, ma.entity_picture_local] : []);
      return { entity_id: m.entity_id, state: n.state, attributes: attrs, merged: true };
    }
    if (n && PLAYING[n.state]) return n;
    if (m && m.state === "paused" && m.attributes.media_title) return m;
    if (n && ACTIVE[n.state]) return n;
    return null;
  };

  // Is the Sonos playing a Music Assistant stream?
  EchoMediaCard.prototype._maOwns = function (n, m) {
    var id = String(n.attributes.media_content_id || "");
    if (/:8097\//.test(id) || /\/(single|flow)\/[^/]+\/RINCON_/.test(id)) return true;
    var t = m.attributes.media_title;
    return !!t && t === n.attributes.media_title;
  };

  EchoMediaCard.prototype._isPlaying = function (r) {
    var a = this._activeOf(r);
    return !!a && !!PLAYING[a.state];
  };

  EchoMediaCard.prototype._room = function () {
    if (this._sel < 0 || this._sel >= this._rooms.length) this._autoSelect();
    return this._rooms[this._sel] || this._rooms[0];
  };
  EchoMediaCard.prototype._coord = function () { return this._coordOf(this._room()); };
  EchoMediaCard.prototype._members = function () { return this._membersOf(this._coord()); };

  // Pick the room to show: this display's room, unless it is quiet and another room is
  // playing (then show that one). A room with its own display is passed over: its music shows
  // there (`follow_all: true` includes it). Stays put once the user has chosen a room.
  EchoMediaCard.prototype._defaultRoom = function () {
    var def = 0, dp = this._config.default_player;
    if (!this._defFixed) { var ar = this._areaRoom(); if (ar) dp = ar.entity; }
    if (dp) {
      var d = this._roomOf(dp);
      if (d) def = d.i;
    }
    if (this._guard.blocked(this._rooms[def])) {
      return this._rooms.find(r => this._available(r)) || this._rooms[def];
    }
    return this._rooms[def];
  };

  // Resolve an idle destination without mounting Media or connecting to its queue.
  EchoMediaCard.defaultPlaying = function (config, hass, name, slug) {
    if (!config.players?.length) return false;
    const player = Object.create(EchoMediaCard.prototype);
    player._raw = config;
    player._hass = hass;
    player._localSlug = slug;
    player._applyProfile(matchDisplay(config.devices, name));
    return player._isPlaying(player._coordOf(player._defaultRoom()));
  };

  EchoMediaCard.prototype._autoSelect = function () {
    var def = this._defaultRoom().i;
    var pick = def;
    if (this._config.follow_playing && this._hass && !this._isPlaying(this._coordOf(this._rooms[def]))) {
      var ES = window.EchoShow, taken = !this._config.follow_all && ES && ES.displayAreas ? ES.displayAreas(this._hass) : {};
      for (var i = 0; i < this._rooms.length; i++) {
        var area = ES && ES.areaOf ? ES.areaOf(this._hass, this._rooms[i].entity) : null;
        if (i !== def && area && taken[area]) continue;
        if (this._isPlaying(this._coordOf(this._rooms[i]))) { pick = this._coordOf(this._rooms[i]).i; break; }
      }
    }
    this._sel = pick;
  };

  // The speaker in this display's Home Assistant area, if exactly one of the rooms is there.
  EchoMediaCard.prototype._areaRoom = function () {
    var ES = window.EchoShow, h = this._hass;
    if (!ES || !ES.ownArea || !h) return null;
    var area = ES.ownArea(h), hit = [];
    if (!area) return null;
    for (var i = 0; i < this._rooms.length; i++) if (!this._rooms[i].local && ES.areaOf(h, this._rooms[i].entity) === area) hit.push(this._rooms[i]);
    return hit.length === 1 ? hit[0] : null;
  };

  // Local music and the hardware music buttons share the KS Media fader.
  EchoMediaCard.prototype._devVolEnt = function (entityId) {
    const room = this._roomOf(entityId);
    if (!room?.local || !this._localSlug) return null;
    return window.EchoShow?.devEnt(this._hass, this._localSlug, "number", "media_volume");
  };

  EchoMediaCard.prototype._volOf = function (entityId) {
    var l = this._volLocal[entityId];
    if (l && (l.drag || l.until > Date.now())) return l.v;
    var dv = this._devVolEnt(entityId), ds = dv ? this._st(dv) : null;
    if (ds && !isNaN(parseFloat(ds.state))) return clamp(parseFloat(ds.state) / 100, 0, 1);
    var s = this._st(entityId);
    var v = s ? s.attributes.volume_level : null;
    return typeof v === "number" ? v : 0;
  };

  EchoMediaCard.prototype._mutedOf = function (entityId) {
    var s = this._st(entityId);
    return !!(s && s.attributes.is_volume_muted);
  };

  // Repeats fn, resting while the screensaver covers the page (echo-show-common).
  function every(fn, ms) { var ES = window.EchoShow; return ES && ES.tick ? { es: ES.tick(fn, ms) } : { t: setInterval(fn, ms) }; }
  function stopEvery(h) { if (h.es) window.EchoShow.untick(h.es); else clearInterval(h.t); }

  function srcLabel(st) {
    if (!st) return null;
    var a = st.attributes, id = String(a.media_content_id || "");
    if (a.app_id === "music_assistant" || a.mass_player_type) {
      if (/^spotify/.test(id)) return ["mdi:spotify", "Spotify"];
      if (/^(tunein|radiobrowser|somafm)/.test(id) || a.media_content_type === "radio") return ["mdi:radio", "Radio"];
      if (/^library:\/\/radio/.test(id)) return ["mdi:radio", "Radio"];
      if (/^library/.test(id)) return ["mdi:bookshelf", "Library"];
      if (/^(filesystem|smb)/.test(id)) return ["mdi:folder-music", "Library"];
      return ["mdi:music-box-multiple", "Music Assistant"];
    }
    if (/spotify/.test(id)) return ["mdi:spotify", "Spotify"];
    if (/^x-file-cifs|^x-smb/.test(id)) return ["mdi:folder-music", "Music library"];
    if (/x-rincon-stream|line-in/i.test(id) || a.source === "Line-in") return ["mdi:audio-input-rca", "Line-in"];
    if (/x-sonos-htastream/.test(id)) return ["mdi:television", "TV"];
    if (/airconnect|airplay/i.test(String(a.media_title || "")) || /x-sonos-vli/.test(id)) return ["mdi:cast-audio-variant", "AirPlay"];
    if (a.media_channel || /^(aac|x-rincon-mp3radio|x-sonosapi-stream|x-sonosapi-radio|hls-radio)/.test(id)) return ["mdi:radio", "Radio"];
    return null;
  }

  // Artwork URLs to try, best first. A station logo from /local/ comes as http://<ip>:8123/..., which
  // an https dashboard blocks, so it goes through fixImg like the Browse tiles.
  function artUrls(st) {
    if (!st) return [];
    var a = st.attributes;
    var list = a._art || [a.entity_picture_local, a.entity_picture];
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var u = fixImg(list[i]);
      if (u && out.indexOf(u) === -1) out.push(u);
    }
    return out;
  }

  // ---------- DOM ----------

  function volRow(key, extraBtn) {
    return '<div class="vol"><div class="ib" role="button" data-act="mute" data-k="' + key + '"><ha-icon icon="mdi:volume-high"></ha-icon></div>' +
      '<div class="vtrack liveRange" data-vol="' + key + '"><input type="range" min="0" max="100" class="nativeRange" aria-label="Music volume"><div class="vfill"></div><div class="vlab"></div><div class="vv"></div></div>' +
      (extraBtn || "") + "</div>";
  }

  function headerHtml(withQueue, noBrowse) {
    return '<div class="hdr"><div class="chip" role="button" data-act="quick-speakers"><ha-icon icon="mdi:speaker"></ha-icon><span class="rn"></span><span class="rc"></span><ha-icon class="chev" icon="mdi:chevron-down"></ha-icon></div>' +
      '<div class="grow"></div>' +
      (withQueue ? '<div class="ib" role="button" data-act="queue"><ha-icon icon="mdi:playlist-music"></ha-icon></div>' : "") +
      (noBrowse ? "" : '<div class="ib" role="button" data-act="browse"><ha-icon icon="mdi:music-box-multiple-outline"></ha-icon></div>') + "</div>";
  }

  EchoMediaCard.prototype._build = function () {
    var root = this.attachShadow({ mode: "open" });
    var buttons = this._config.buttons;
    var btnHtml = "";
    for (var i = 0; i < buttons.length; i++) {
      btnHtml += '<div class="btn' + (buttons[i].active ? " active" : "") + '" role="button" data-i="' + i + '"><ha-icon icon="' + esc(buttons[i].icon || "mdi:help") + '"></ha-icon>' +
        (buttons[i].timers ? '<span class="bdg" data-i="' + i + '"></span>' : "") + "</div>";
    }
    root.innerHTML = "<style>" + STYLE + EchoFocus.css.base + EchoFocus.css.media + EchoFocus.rangeCSS + "</style>" +
      '<div class="root media"><div class="bg0"></div><div class="bgart"></div><div class="bgshade"></div>' +
      '<div class="content"><div class="main">' +
      // now playing
      '<div class="np noart"><div class="art"><img alt=""></div><div class="info">' + headerHtml(true) +
      '<div class="meta"><div class="src"></div><div class="ttl"></div><div class="by"></div><div class="alb"></div></div>' +
      '<div class="prog"><div class="bar"><div class="trk"><div class="pf"></div></div></div><div class="times"><span class="pos"></span><span class="dur"></span></div></div>' +
      '<div class="tp">' +
      '<div class="tb sm" role="button" data-act="shuffle"><ha-icon icon="mdi:shuffle-variant"></ha-icon></div>' +
      '<div class="tb" role="button" data-act="prev"><ha-icon icon="mdi:skip-previous"></ha-icon></div>' +
      '<div class="tb big" role="button" data-act="playpause"><ha-icon icon="mdi:play"></ha-icon></div>' +
      '<div class="tb" role="button" data-act="next"><ha-icon icon="mdi:skip-next"></ha-icon></div>' +
      '<div class="tb sm" role="button" data-act="repeat"><ha-icon icon="mdi:repeat-off"></ha-icon></div></div>' +
      volRow("main", '<div class="ib last" role="button" data-act="speakers"><ha-icon icon="mdi:tune-vertical-variant"></ha-icon></div>') +
      "</div></div>" +
      // nothing playing
      '<div class="idle">' + headerHtml(false, true) + '<div class="ibody">' +
      '<div class="hero"><div class="soundscape" aria-hidden="true"></div>' +
      '<div class="welcome"><span>Music</span><strong></strong></div>' +
      '<div class="acts">' +
      '<button data-act="browse" data-source="lib">' + EchoFocus.icon("browse") + 'Library</button>' +
      '<button data-act="browse" data-source="spot"><ha-icon icon="mdi:spotify"></ha-icon>Spotify</button>' +
      '<button data-act="speakers" aria-label="Speakers">' + EchoFocus.icon("speaker") + '</button></div>' +
      volRow("main") + "</div>" +
      '<div class="qf"></div></div></div>' +
      // overlays
      // The countdown is moved to the root so it stays visible over the panels.
      '<echo-timer-overlay hidden auto-pos="media" ></echo-timer-overlay>' +
      '<div class="ov browse hidden"></div>' +
      '<div class="ov spk hidden"></div>' +
      '<div class="ov queue hidden"></div>' +
      "</div>" +
      (buttons.length ? '<div class="btns">' + btnHtml + "</div>" : "") +
      '</div><div class="toast"></div></div>';

    this._rootEl = root.querySelector(".root");
    EchoFocus.navigation(root, buttons);
    this._mainEl = root.querySelector(".main");
    root.querySelector(".qf").addEventListener("error", function (ev) {
      if (ev.target.tagName === "IMG") ev.target.style.visibility = "hidden";
    }, true);
    this._npEl = root.querySelector(".np");
    this._npEl.insertAdjacentHTML("beforeend",'<div class="mediaTools">'+
      [["browse","music-box-multiple-outline","Browse"],["queue","playlist-music","Queue"],["speakers","speaker-multiple","Speakers"]].map(x=>'<div role="button" data-act="'+x[0]+'"><ha-icon icon="mdi:'+x[1]+'"></ha-icon>'+x[2]+'</div>').join("")+'</div>');
    this._artEl = root.querySelector(".art");
    this._imgEl = root.querySelector(".art img");
    this._bgArt = root.querySelector(".bgart");
    this._brEl = root.querySelector(".ov.browse");
    this._spEl = root.querySelector(".ov.spk");
    this._quEl = root.querySelector(".ov.queue");
    this._ovEl = root.querySelector("echo-timer-overlay");
    this._rootEl.appendChild(this._ovEl);
    this._toastEl = root.querySelector(".toast");
    var self = this;

    root.addEventListener("pointerdown", function () { self._touch(); }, true);
    root.addEventListener("click", function (ev) {
      if (self._config.tap_sound && window.EchoAlarmSound && window.EchoAlarmSound.tick &&
          ev.target.closest && ev.target.closest('[role="button"]')) window.EchoAlarmSound.tick();
    }, true);

    // Taps on anything with data-act (now playing, idle page, overlays).
    this._mainEl.addEventListener("click", function (ev) {
      var t = ev.target.closest ? ev.target.closest("[data-act]") : null;
      if (!t || !self._mainEl.contains(t)) return;
      self._action(t.getAttribute("data-act"), t, ev);
    });

    this._mainEl.addEventListener("pointerdown", ev => {
      const bar = ev.target.closest(".bar");
      if (bar) self._seek(bar, ev.clientX);
    });
    EchoFocus.bindLiveRanges(this._mainEl);
    this._mainEl.addEventListener("input", ev => {
      if (!ev.target.matches("input.nativeRange")) return;
      const track = ev.target.parentElement;
      if (self._vdrag?.track !== track) {
        self._volEnd();
        self._volStart(track);
      }
      self._volMove(ev.target.valueAsNumber / 100);
    });
    for (const type of ["change","pointercancel","pointerup"]) {
      this._mainEl.addEventListener(type, () => self._volEnd());
    }

    // Album art loading (fall back to the centred layout if it fails).
    this._imgEl.addEventListener("load", function () { if (self._imgEl.getAttribute("src") === self._artUrl) self._setArt(true); });
    this._imgEl.addEventListener("error", function () {
      if (self._imgEl.getAttribute("src") !== self._artUrl) return;
      // Try the next candidate before giving up and switching to the no-art layout.
      self._artIdx++;
      if (self._artList && self._artIdx < self._artList.length) { self._artUrl = self._artList[self._artIdx]; self._imgEl.setAttribute("src", self._artUrl); self._artWait(); }
      else self._setArt(false);
    });

    var btnEls = root.querySelectorAll(".btn");
    for (var b = 0; b < btnEls.length; b++) {
      btnEls[b].addEventListener("click", function (ev) {
        var i2 = parseInt(ev.currentTarget.getAttribute("data-i"), 10);
        self._buttonTap(buttons[i2]);
      });
    }

    if (window.ResizeObserver) {
      this._ro = new ResizeObserver(function () { self._layoutArt(); });
      this._ro.observe(this._npEl);
    } else {
      window.addEventListener("resize", function () { self._layoutArt(); });
    }
    this._built = true;
  };

  // Square art as tall as the page allows, but never more than 38% of the width.
  EchoMediaCard.prototype._layoutArt = function () {
    var h = this._npEl.clientHeight, w = this._npEl.clientWidth;
    if (!h || !w) return;
    var size = Math.floor(Math.min(h - innerHeight*.315, w * 0.38));
    if(size<=0)return;
    this._artEl.style.width = size + "px";
    this._artEl.style.height = size + "px";
  };

  EchoMediaCard.prototype._buttonTap = function (btn) {
    if (!btn) return;
    if ((btn.action === "settings" || btn.action === "timer-settings") && window.EchoShow && window.EchoShow.openSettings) {
      window.EchoShow.openSettings(this, {});
    } else if (btn.action === "timer-settings") {
      if (!window.EchoAlarmSettingsOpen) return; // provided by echo-timer-card.js
      var sc = {}, k;
      for (k in (btn.settings || {})) sc[k] = btn.settings[k];
      for (k in (this._config.settings || {})) sc[k] = this._config.settings[k];
      window.EchoAlarmSettingsOpen(this, this._rootEl, sc);
    } else if (btn.navigation_path) {
      navigate(btn.navigation_path);
    } else if (btn.url) {
      window.open(btn.url, "_self");
    }
  };

  // ---------- update / paint ----------

  EchoMediaCard.prototype._update = function (force) {
    if (!this._hass || !this._built) return;
    // Only repaint when one of our speakers changed (hass updates arrive for every entity).
    const locked = this._guard.locked();
    if (locked !== this._bedLocked) force = true;
    this._bedLocked = locked;
    if (this._guard.blocked(this._rooms[this._sel])) {
      this._manual = false;
      this._sel = -1;
      this._vdrag = null;
    }
    var changed = !!force, st = this._hass.states;
    this._refs = this._refs || {};
    if (this._bridgeConfig) {
      const id = this._bridgeConfig.helper;
      if (this._refs[id] !== st[id]) {
        this._refs[id] = st[id];
        this._volEnd();
        changed = true;
      }
    }
    for (var i = 0; i < this._rooms.length; i++) {
      var r = this._rooms[i];
      if (st[r.entity] !== this._refs[r.entity]) { this._refs[r.entity] = st[r.entity]; changed = true; }
      if (r.ma && st[r.ma] !== this._refs[r.ma]) { this._refs[r.ma] = st[r.ma]; changed = true; }
      var dvn = r.local ? this._devVolEnt(r.entity) : null;   // the tablet's volume buttons moved
      if (dvn && st[dvn] !== this._refs[dvn]) { this._refs[dvn] = st[dvn]; changed = true; }
      // Another display saved a new "playing from": only the open queue needs it.
      if (r.src && st[r.src] !== this._refs[r.src]) { this._refs[r.src] = st[r.src]; if (this._quEl && !this._quEl.classList.contains("hidden")) changed = true; }
    }
    if (changed && this._bridgeConfig) {
      const previous = this._bridge;
      this._bridge = this._readBridge();
      if (previous && !this._bridge && previous.source && previous.members.includes(this._rooms[this._sel]))
        this._sel = previous.source.i;
    }
    if (force && !this._manual) this._sel = -1;
    if (changed) {
      const preferred = this._defaultRoom();
      if (this._trackPlayback(preferred) && !this._manual && !this._vdrag) this._sel = preferred.i;
      this._paint();
    }
    this._updateBadges();
    this._updateOverlay();
  };

  EchoMediaCard.prototype._paint = function () {
    var room = this._room();
    var coord = this._coordOf(room);
    var members = this._membersOf(coord);
    var act = this._activeOf(coord);
    var root = this.shadowRoot;

    // header chip(s)
    const linked = this._bridge?.leader === coord;
    if (linked && this._bridge.silent) members = members.filter(r => r !== coord);
    var nm = this._roomName(linked ? this._bridge.source || coord : coord);
    var extra = members.length > 1 ? "+" + (members.length - 1) : "";
    var rns = root.querySelectorAll(".rn"), rcs = root.querySelectorAll(".rc");
    for (var i = 0; i < rns.length; i++) { if (rns[i].textContent !== nm) rns[i].textContent = nm; if (rcs[i].textContent !== extra) rcs[i].textContent = extra; }

    var idle = !act;
    if (idle !== this._mainEl.classList.contains("isidle")) this._mainEl.classList.toggle("isidle");
    if (idle) {
      this._paintIdle(members);
      this._wantArt([]);
    } else {
      this._stopSoundscape();
      this._paintNowPlaying(act);
    }
    if (!this._spEl.classList.contains("hidden")) this._renderSpeakers(false);
    else this._paintVolumes();
    if (!this._brEl.classList.contains("hidden")) this._paintTarget();
    // Queue open and the song changed: refresh it.
    if (!this._quEl.classList.contains("hidden") && this._qKey(coord, act) !== this._qTitle) this._renderQueue();
    this._layoutArt();
  };

  EchoMediaCard.prototype._stopSoundscape = function () {
    if (this._soundClock) stopEvery(this._soundClock);
    if (this._soundMotion) stopEvery(this._soundMotion);
    this._soundClock = this._soundMotion = null;
    if (this._motionQuery) this._motionQuery.removeEventListener("change", this._motionChanged);
    this._motionQuery = null;
  };

  EchoMediaCard.prototype._paintSoundscape = function () {
    if (!this.isConnected || !this._mainEl?.classList.contains("isidle")) return;
    const zone = this._hass.config?.time_zone;
    let hour = new Date().getHours();
    if (zone) {
      try {
        hour = Number(new Intl.DateTimeFormat("en-US", { timeZone: zone, hour: "numeric", hourCycle: "h23" }).format(new Date()));
      } catch (_) { /* Use the device clock if the configured time zone is unavailable. */ }
    }
    const phase = hour < 5 || hour >= 21 ? "night" : hour < 12 ? "morning" : hour < 17 ? "afternoon" : "evening";
    const theme = EchoShow.theme().id;
    const scene = this.shadowRoot.querySelector(".soundscape");
    const key = theme + "-" + phase;
    if (scene.dataset.scene !== key) {
      scene.dataset.scene = key;
      scene.innerHTML = EchoFocus.soundscape(theme, phase);
      this.shadowRoot.querySelector(".welcome strong").textContent = "Good\n" + (phase === "night" ? "evening" : phase);
      this._drawBars = EchoFocus.soundBars(scene.querySelector(".soundBars"));
      this._drawBars(0);
    }
    if (this._soundClock) return;
    this._soundClock = every(() => this._paintSoundscape(), 60000);
    this._motionQuery = matchMedia("(prefers-reduced-motion: reduce)");
    this._motionChanged = () => {
      if (this._soundMotion) stopEvery(this._soundMotion);
      this._soundMotion = null;
      if (this._motionQuery.matches) return;
      this._soundMotion = every(() => {
        if (document.hidden || !this._brEl.classList.contains("hidden") ||
            !this._spEl.classList.contains("hidden") || !this._quEl.classList.contains("hidden")) return;
        this._drawBars(performance.now() / 1000);
      }, 50);
    };
    this._motionQuery.addEventListener("change", this._motionChanged);
    this._motionChanged();
  };

  EchoMediaCard.prototype._paintIdle = function (members) {
    var self = this, root = this.shadowRoot;
    this._paintSoundscape();
    const group = members.slice(1).map(room => this._roomName(room)).join(", ");
    root.querySelector(".idle .chip").title = group ? "Grouped with " + group : "Speakers";
    this._stopTick();
    // Up to six radio stations from the Music Assistant library, beside the room controls.
    var qn = Math.min(this._config.quick_favorites || 0, 6);
    var idle = root.querySelector(".idle"), qf = root.querySelector(".qf");
    var show = function (list) {
      var sig = JSON.stringify(list.map(x => [x.id, x.title, x.sub, x.img]));
      if (qf.getAttribute("data-sig") === sig) return;
      qf.setAttribute("data-sig", sig);
      self._quick = list;
      idle.classList.toggle("hasq", list.length > 0);
      if (!list.length) { qf.innerHTML = ""; return; }
      var h = '<div class="qh"><div class="sh">Radio</div><div class="all" role="button" data-act="radio-all">All stations<ha-icon icon="mdi:chevron-right"></ha-icon></div></div><div class="qfg">';
      for (var k = 0; k < list.length; k++) {
        var th = self._tileHtml(list[k], "q" + k, false);
        h += list[k].mtype === "somafm" ? th.replace('class="tile', 'class="tile folder') : th;
      }
      qf.innerHTML = h + "</div>";
    };
    if (!qn || !this._config.ma_config_entry) { show([]); return; }
    // SomaFM's stations are one tile in the last slot (its menu), as on Browse's Radio tab.
    var soma = this._config.somafm;
    this._loadStations().then(function (items) {
      var rest = soma ? items.filter(function (x) { return !SOMA.test(x.title); }) : items;
      if (!soma || qn < 2) { show(rest.slice(0, qn)); return; }
      var inLib = items.length - rest.length;
      var withSoma = function (n) { show(n ? rest.slice(0, qn - 1).concat([self._somaTile(n)]) : rest.slice(0, qn)); };
      if (inLib) {
        // Its menu holds the library's SomaFM stations, as when Browse's Radio tab lists them.
        if (!self._soma || Date.now() - self._soma.t >= 600000) {
          var lib = items.filter(function (x) { return SOMA.test(x.title); }).map(function (x) {
            var t = {}; for (var k in x) t[k] = x[k];
            t.title = x.title.replace(SOMA, "") || x.title; t.sub = "SomaFM"; return t; }).sort(byTitle);
          self._soma = { t: Date.now(), p: Promise.resolve(lib) };
        }
        withSoma(inLib);
      } else if (self._somaN !== undefined) withSoma(self._somaN);
      else {
        show(rest.slice(0, qn - 1));
        self._somaStations().then(function (l) { self._somaN = l.length; withSoma(l.length); }, function () { self._somaN = 0; withSoma(0); });
      }
    }, function () { /* library unavailable */ });
  };

  EchoMediaCard.prototype._paintNowPlaying = function (st) {
    var a = st.attributes, root = this.shadowRoot;
    var title = a.media_title || a.media_channel || "Unknown";
    var by = a.media_artist || (a.media_channel && a.media_channel !== title ? a.media_channel : "") || "";
    var album = a.media_album_name || "";
    var src = srcLabel(st);
    var live = !a.media_duration && /radio|soma|tunein/i.test([a.media_content_type,a.media_content_id,a.media_channel,src && src[1]].join(" "));
    var srcHtml = (src && !(live && src[1] === "Radio") ? esc(src[1]) + " / " : "") + (live ? "Live radio" : st.state === "paused" ? "Paused" : "Now playing");
    this._npEl.classList.toggle("liveRadio",live);
    var srcEl = root.querySelector(".src");
    this._artEl.dataset.initial = Array.from(title)[0].toUpperCase();
    if (srcEl.getAttribute("data-h") !== srcHtml) { srcEl.innerHTML = srcHtml; srcEl.setAttribute("data-h", srcHtml); }
    var set = function (sel, v) { var el = root.querySelector(sel); if (el.textContent !== v) el.textContent = v; };
    set(".ttl", title);
    set(".by", by);
    set(".alb", album !== title ? album : "");
    this._wantArt(this._withLogo(st, artUrls(st)));

    // transport
    var f = a.supported_features || 0;
    var playing = !!PLAYING[st.state];
    var pp = root.querySelector('[data-act="playpause"] ha-icon');
    var ppIcon = playing ? ((f & F_PAUSE) ? "mdi:pause" : "mdi:stop") : "mdi:play";
    if (pp.getAttribute("icon") !== ppIcon) pp.setAttribute("icon", ppIcon);
    this._flag('[data-act="prev"]', "dis", !(f & F_PREV));
    this._flag('[data-act="next"]', "dis", !(f & F_NEXT));
    this._flag('[data-act="shuffle"]', "dis", !(f & F_SHUFFLE));
    this._flag('[data-act="repeat"]', "dis", !(f & F_REPEAT));
    var shuf = this._optimistic("shuffle", !!a.shuffle);
    this._flag('[data-act="shuffle"]', "on", shuf);
    var rp = this._optimistic("repeat", a.repeat || "off");
    this._flag('[data-act="repeat"]', "on", rp !== "off");
    var ri = root.querySelector('[data-act="repeat"] ha-icon');
    var rIcon = rp === "one" ? "mdi:repeat-once" : rp === "all" ? "mdi:repeat" : "mdi:repeat-off";
    if (ri.getAttribute("icon") !== rIcon) ri.setAttribute("icon", rIcon);

    // progress
    this._prog = { st: st, dur: a.media_duration || 0, pos: a.media_position || 0, at: a.media_position_updated_at ? Date.parse(a.media_position_updated_at) : Date.now(), playing: playing, seek: !!(f & F_SEEK) };
    this._flag(".prog", "hide", !(this._prog.dur > 0));
    this._paintProgress();
    if (playing && this._prog.dur > 0) this._startTick(); else this._stopTick();
  };

  // Shuffle / repeat show the new setting straight away, until HA reports it (or 5 s).
  EchoMediaCard.prototype._optimistic = function (key, real) {
    var o = this._optim && this._optim[key];
    if (!o) return real;
    if (o.v === real || Date.now() > o.until) { delete this._optim[key]; return real; }
    return o.v;
  };

  EchoMediaCard.prototype._setOptimistic = function (key, v) {
    var self = this;
    this._optim = this._optim || {};
    this._optim[key] = { v: v, until: Date.now() + 5000 };
    this._paint();
    setTimeout(function () { self._paint(); }, 5200);
  };

  EchoMediaCard.prototype._flag = function (sel, cls, on) {
    var el = this.shadowRoot.querySelector(sel);
    if (el && on !== el.classList.contains(cls)) el.classList.toggle(cls);
  };

  EchoMediaCard.prototype._paintProgress = function () {
    var p = this._prog;
    if (!p || !(p.dur > 0)) return;
    var pos = p.pos + (p.playing ? (Date.now() - p.at) / 1000 : 0);
    pos = clamp(pos, 0, p.dur);
    var root = this.shadowRoot;
    root.querySelector(".pf").style.transform = "scaleX(" + (pos / p.dur).toFixed(4) + ")";
    var a = fmtTime(pos), b = fmtTime(p.dur);
    var pe = root.querySelector(".pos"), de = root.querySelector(".dur");
    if (pe.textContent !== a) pe.textContent = a;
    if (de.textContent !== b) de.textContent = b;
  };

  EchoMediaCard.prototype._startTick = function () {
    if (this._tick) return;
    var self = this;
    this._tick = every(function () { self._paintProgress(); }, 1000);
  };
  EchoMediaCard.prototype._stopTick = function () {
    if (this._tick) { stopEvery(this._tick); this._tick = null; }
  };

  // Music Assistant radio: until it has found the song's album art, its picture is the station
  // logo fetched through its own image proxy, which can stall. The logo straight from the
  // library (as Browse shows it) goes last in the list, so it shows instead.
  EchoMediaCard.prototype._withLogo = function (st, list) {
    var id = String(st.attributes.media_content_id || "");
    if (!/^library:\/\/radio\//.test(id) || !this._config.ma_config_entry) return list;
    var self = this;
    // (Re)read the stations when there are none yet, or when this one was added since (at most once a minute).
    var known = this._logos && this._logos[id] !== undefined;
    if (!known && !(this._logosAt > Date.now() - (this._logos ? 60000 : 300000))) {
      this._logosAt = Date.now();
      this._maCall("get_library", { media_type: "radio", limit: 500, offset: 0 }).then(function (r) {
        var m = {};
        (r.items || []).forEach(function (x) { if (x.uri) m[x.uri] = typeof x.image === "string" && x.image ? fixImg(x.image) : ""; });
        self._logos = m;
        if (self._hass && self._built) self._paint();
      }, function () { /* try again in a few minutes */ });
    }
    var u = this._logos && this._logos[id];
    return u && list.indexOf(u) === -1 ? list.concat([u]) : list;
  };

  // Album art: preload, then switch layouts only once we know whether it loads.
  EchoMediaCard.prototype._wantArt = function (list) {
    var key = list.join("|");
    if (key === this._artKey) return;
    this._artKey = key;
    this._artList = list;
    this._artIdx = 0;
    this._artUrl = list[0] || "";
    if (!this._artUrl) { this._setArt(false); this._imgEl.removeAttribute("src"); return; }
    this._imgEl.setAttribute("src", this._artUrl);
    this._artWait();
  };

  // A picture that hasn't loaded after a few seconds is skipped for the next one, if any.
  EchoMediaCard.prototype._artWait = function () {
    var self = this, url = this._artUrl;
    clearTimeout(this._artTimer);
    this._artTimer = setTimeout(function () {
      var img = self._imgEl;
      if (self._artUrl !== url || (img.complete && img.naturalWidth) || !self._artList || self._artIdx + 1 >= self._artList.length) return;
      self._artUrl = self._artList[++self._artIdx];
      img.setAttribute("src", self._artUrl);
      self._artWait();
    }, 4000);
  };

  EchoMediaCard.prototype._setArt = function (ok) {
    if (ok === this._npEl.classList.contains("noart")) this._npEl.classList.toggle("noart");
    if (ok) {
      this._bgArt.style.backgroundImage = 'url("' + String(this._artUrl).replace(/"/g, "%22") + '")';
      this._bgArt.classList.add("on");
      this._layoutArt();
    } else {
      this._bgArt.classList.remove("on");
    }
    if (!this._spEl.classList.contains("hidden")) this._renderSpeakers(false);
  };

  // ---------- volume ----------

  // Volume sliders: "main" (whole group; scales every speaker proportionally) or
  // "r<i>" (one room). Values are shown immediately and sent at most every 100 ms during a drag, plus the final level.
  EchoMediaCard.prototype._volTargets = function (key) {
    const targets = key === "main" ? this._members() : [this._rooms[parseInt(key.slice(1), 10)]];
    return targets.filter(r => r && !(this._bridge?.silent && r === this._bridge.leader));
  };

  EchoMediaCard.prototype._paintVolumes = function () {
    var tracks = this.shadowRoot.querySelectorAll(".vtrack");
    for (var i = 0; i < tracks.length; i++) {
      var key = tracks[i].getAttribute("data-vol");
      var rooms = this._volTargets(key);
      if (!rooms.length) continue;
      var sum = 0, muted = true;
      for (var j = 0; j < rooms.length; j++) { sum += this._volOf(rooms[j].entity); if (!this._mutedOf(rooms[j].entity)) muted = false; }
      var v = sum / rooms.length;
      const input = tracks[i].querySelector(".nativeRange");
      if (this._vdrag?.track !== tracks[i] && input.valueAsNumber !== Math.round(v*100)) input.value = Math.round(v*100);
      tracks[i].querySelector(".vfill").style.transform = "scaleX(" + v.toFixed(3) + ")";
      var vv = tracks[i].querySelector(".vv"), txt = muted ? "Muted" : Math.round(v * 100) + "%";
      if (vv.textContent !== txt) vv.textContent = txt;
      if (muted !== tracks[i].classList.contains("muted")) tracks[i].classList.toggle("muted");
      var lab = tracks[i].querySelector(".vlab");
      var lt = key === "main" && rooms.length > 1 ? "Group" : "";
      if (lab && lab.textContent !== lt) lab.textContent = lt;
      if (this._spEl.contains(tracks[i])) {
        tracks[i].style.setProperty("--level", (v*100).toFixed(2)+"%");
        const mute = tracks[i].parentNode.querySelector('[data-act="mute"]');
        const label = rooms.length > 1 ? "group" : this._roomName(rooms[0]);
        input.setAttribute("aria-label", label+" volume");
        if (mute.dataset.muted !== String(muted)) {
          mute.dataset.muted = String(muted);
          mute.innerHTML = EchoFocus.icon(muted ? "mute" : "volume");
        }
        mute.setAttribute("aria-label", (muted ? "Unmute " : "Mute ")+label);
        continue;
      }
      var mb = tracks[i].parentNode.querySelector('[data-act="mute"] ha-icon');
      var ic = muted ? "mdi:volume-off" : v < 0.34 ? "mdi:volume-low" : v < 0.67 ? "mdi:volume-medium" : "mdi:volume-high";
      if (mb && mb.getAttribute("icon") !== ic) mb.setAttribute("icon", ic);
    }
  };

  EchoMediaCard.prototype._volStart = function (track) {
    var key = track.getAttribute("data-vol");
    var rooms = this._volTargets(key);
    if (!rooms.length || this._bridge?.busy || this._bridgePending) return;
    var base = {}, sum = 0;
    for (var i = 0; i < rooms.length; i++) { base[rooms[i].entity] = this._volOf(rooms[i].entity); sum += base[rooms[i].entity]; }
    this._vdrag = { key: key, track: track, rooms: rooms, base: base, avg: sum / rooms.length, sent: 0, pend: null, timer: null };
  };

  EchoMediaCard.prototype._volMove = function (f) {
    var d = this._vdrag;
    if (!d) return;
    var vols = {};
    for (var i = 0; i < d.rooms.length; i++) {
      var e = d.rooms[i].entity;
      vols[e] = d.rooms.length === 1 || d.avg < 0.01 ? f : clamp(d.base[e] * f / d.avg, 0, 1);  // keep the speakers' balance
      vols[e] = Math.round(vols[e] * 100) / 100;
      this._volLocal[e] = { v: vols[e], drag: true, until: 0 };
    }
    if (d.rooms.length === 1) {
      const id = d.rooms[0].entity;
      EchoShow.previewVolume(this._hass, this._devVolEnt(id) || id, vols[id]*100);
    }
    this._paintVolumes();
    d.pend = vols;
    var now = Date.now(), self = this;
    if (now - d.sent >= 100) this._volFlush();
    else if (!d.timer) d.timer = setTimeout(function () { d.timer = null; self._volFlush(); }, 100 - (now - d.sent));
  };

  EchoMediaCard.prototype._volFlush = function () {
    var d = this._vdrag;
    if (!d || !d.pend) return;
    var vols = d.pend;
    d.pend = null;
    d.sent = Date.now();
    // Compare against the previous request, since the reported HA state
    // can still be the starting volume when the user slides back to it.
    const previous = d.previous;
    d.previous = vols;
    for (var e in vols) {
      if (previous && previous[e] === vols[e]) continue;
      var dv = this._devVolEnt(e);
      if (dv) { this._sendService("number", "set_value", { entity_id: dv, value: Math.round(vols[e] * 100) }); continue; }
      var s = this._st(e);
      if (!previous && s && Math.abs((s.attributes.volume_level || 0) - vols[e]) < 0.005) continue;
      this._sendService("media_player", "volume_set", { entity_id: e, volume_level: vols[e] });
    }
  };

  EchoMediaCard.prototype._volEnd = function () {
    var d = this._vdrag;
    if (!d) return;
    if (d.timer) { clearTimeout(d.timer); d.timer = null; }
    this._volFlush();
    this._vdrag = null;
    var until = Date.now() + 2500;
    for (var i = 0; i < d.rooms.length; i++) {
      var l = this._volLocal[d.rooms[i].entity];
      if (l) { l.drag = false; l.until = until; }
    }
  };

  EchoMediaCard.prototype._toggleMute = function (key) {
    if (this._bridgePending || this._bridge?.busy) return;
    var rooms = this._volTargets(key);
    var anyOn = false;
    for (var i = 0; i < rooms.length; i++) if (!this._mutedOf(rooms[i].entity)) anyOn = true;
    for (var j = 0; j < rooms.length; j++) {
      this._sendService("media_player", "volume_mute", { entity_id: rooms[j].entity, is_volume_muted: anyOn });
    }
  };

  EchoMediaCard.prototype._seek = function (bar, x) {
    var p = this._prog;
    if (!p || !p.seek || !(p.dur > 0)) return;
    var r = bar.getBoundingClientRect();
    var pos = clamp((x - r.left) / r.width, 0, 1) * p.dur;
    this._sendService("media_player", "media_seek", { entity_id: p.st.entity_id, seek_position: Math.round(pos) });
    p.pos = pos; p.at = Date.now();
    this._paintProgress();
  };

  // ---------- actions ----------

  EchoMediaCard.prototype._action = function (act, el, ev) {
    var hass = this._hass;
    if (!hass) return;
    var coord = this._coord();
    var st = this._activeOf(coord);
    var target = st ? st.entity_id : coord.entity;
    var i;
    switch (act) {
      case "playpause":
        if (st && PLAYING[st.state]) this._sendService("media_player", (st.attributes.supported_features & F_PAUSE) ? "media_pause" : "media_stop", { entity_id: target });
        else this._sendService("media_player", "media_play", { entity_id: target });
        break;
      case "next": this._sendService("media_player", "media_next_track", { entity_id: target }); break;
      case "prev": this._sendService("media_player", "media_previous_track", { entity_id: target }); break;
      case "shuffle":
        var sh = !this._optimistic("shuffle", !!(st && st.attributes.shuffle));
        this._sendService("media_player", "shuffle_set", { entity_id: target, shuffle: sh });
        this._setOptimistic("shuffle", sh);
        break;
      case "repeat":
        var rp = this._optimistic("repeat", (st && st.attributes.repeat) || "off");
        var nr = rp === "off" ? "all" : rp === "all" ? "one" : "off";
        this._sendService("media_player", "repeat_set", { entity_id: target, repeat: nr });
        this._setOptimistic("repeat", nr);
        break;
      case "mute": this._toggleMute(el.getAttribute("data-k")); break;
      case "quick-speakers": this._openSpeakers(true); break;
      case "speakers": this._openSpeakers(); break;
      case "browse": this._openBrowse(el.dataset.source); break;
      case "radio-all": this._openBrowse("radio"); break;
      case "queue": this._openQueue(); break;
      case "qitem": this._queuePlayFrom(parseInt(el.getAttribute("data-k"), 10)); break;
      case "qplay": this._maPlayItem(el.getAttribute("data-k"), el.getAttribute("data-t")); break;
      case "close": this._closeOverlays(); break;
      // speakers panel
      case "pick":
        i = parseInt(el.getAttribute("data-i"), 10);
        this._sel = i; this._manual = true;
        this._closeOverlays();
        this._paint();
        break;
      case "group": this._toggleGroup(parseInt(el.getAttribute("data-i"), 10)); break;
      case "group-all": this._groupAll(); break;
      case "ungroup-all": this._ungroupAll(); break;
      // browse
      case "tab": this._br.stack = []; this._br.tab = el.getAttribute("data-t"); this._br.q = ""; this._renderBrowse(true); break;
      case "ltype": this._br.stack = []; this._br.ltype = el.getAttribute("data-t"); this._renderBrowse(true); break;
      case "stype": this._br.stack = []; this._br.stype = el.getAttribute("data-t"); this._renderBrowse(true); break;
      case "sort": this._br.stack = []; this._br.sort = this._br.sort === "name" ? "last_played_desc" : "name"; this._renderBrowse(true); break;
      case "clear": this._br.stack = []; this._br.q = ""; this._renderBrowse(true); break;
      case "view-back": this._closeView(); break;
      case "view-play": var vw = this._view(); if (vw) this._playView(vw, false); break;
      case "view-shuffle": var vs = this._view(); if (vs) this._playView(vs, true); break;
      case "item":
        var it = this._itemFor(el.getAttribute("data-k"));
        if (!it) break;
        if (it.mtype === "somafm" && el.getAttribute("data-k").charAt(0) === "q") { this._openBrowse("radio"); this._openView(it); break; }
        if (ev && ev.target.closest && ev.target.closest(".more")) this._openSheet(it);
        else if (it.kind === "ma" && (it.mtype === "artist" || it.mtype === "album")) this._openView(it);
        else if (it.mtype === "somafm") this._openView(it);
        else if (it.row) this._playFrom(parseInt(el.getAttribute("data-k").slice(1), 10));
        else this._play(it, null, false);
        break;
      case "sheet-close": this._closeSheet(); break;
      case "target-pick": this._openTargetPicker(); break;
      case "target":
        this._closeSheet();
        this._sel = parseInt(el.getAttribute("data-i"), 10); this._manual = true;
        this._paint();
        this._paintTarget();
        break;
      case "target-group": this._closeSheet(); this._openSpeakers(); break;
      case "sheet":
        var o = el.getAttribute("data-o"), s = this._sheetItem;
        this._closeSheet();
        if (s) this._play(s, o === "radio" ? null : o, o === "radio");
        break;
    }
  };

  EchoMediaCard.prototype._toast = function (msg) {
    var t = this._toastEl, self = this;
    t.textContent = msg;
    t.classList.add("show");
    if (this._toastT) clearTimeout(this._toastT);
    this._toastT = setTimeout(function () { self._toastEl.classList.remove("show"); }, 2600);
  };

  EchoMediaCard.prototype._closeOverlays = function () {
    if (this._brEl) this._brEl.classList.add("hidden");
    if (this._spEl && !this._spEl.classList.contains("hidden")) {
      this._spEl.classList.add("hidden");
      this._spEl.replaceChildren();
    }
    if (this._quEl) this._quEl.classList.add("hidden");
    this._closeSheet();
  };

  // ---------- queue ----------
  // Home Assistant only exposes Music Assistant's current + next song and the queue length,
  // so the full list shown is the album / playlist last started from any of these screens.
  // It is kept in a per-room input_text helper (shared by every display); without the
  // helper it falls back to this browser's storage.

  EchoMediaCard.prototype._srcMap = function () {
    if (this._qsrc) return this._qsrc;
    try { this._qsrc = JSON.parse(window.localStorage.getItem("echo-media-qsrc") || "{}") || {}; } catch (e) { this._qsrc = {}; }
    return this._qsrc;
  };

  EchoMediaCard.prototype._roomOfMa = function (ma) {
    for (var i = 0; i < this._rooms.length; i++) if (this._rooms[i].ma === ma) return this._rooms[i];
    return null;
  };

  EchoMediaCard.prototype._srcHelper = function (ma) {
    var r = this._roomOfMa(ma);
    return r && r.src && this._hass && this._hass.states[r.src] ? r.src : null;
  };

  EchoMediaCard.prototype._getSrc = function (ma) {
    var h = this._srcHelper(ma);
    if (h) {
      var v = this._hass.states[h].state;
      if (!v || v === "unknown" || v === "unavailable" || v.charAt(0) !== "{") return null;
      try {
        var o = JSON.parse(v);
        return { mtype: o.m, id: o.id || null, title: o.t || "", sub: o.s || "" };
      } catch (e) { return null; }
    }
    return this._srcMap()[ma] || null;
  };

  // Compact JSON that fits the helper's 255 characters.
  function packSrc(src) {
    var o = { m: src.mtype };
    if (src.id) o.id = src.id;
    var t = String(src.title || ""), s = String(src.sub || "");
    for (var n = 0; n < 4; n++) {
      o.t = t; if (s) o.s = s; else delete o.s;
      var j = JSON.stringify(o);
      if (j.length <= 255) return j;
      if (s.length > 40) s = s.slice(0, 39) + "…";
      else if (t.length > 60) t = t.slice(0, 59) + "…";
      else { s = ""; t = t.slice(0, 30); }
    }
    delete o.s; o.t = "";
    return JSON.stringify(o).slice(0, 255);
  }

  EchoMediaCard.prototype._setSrc = function (ma, src) {
    var h = this._srcHelper(ma);
    if (h) {
      this._sendService("input_text", "set_value", { entity_id: h, value: src ? packSrc(src) : "" });
      return;
    }
    var m = this._srcMap();
    if (src) m[ma] = src; else delete m[ma];
    try { window.localStorage.setItem("echo-media-qsrc", JSON.stringify(m)); } catch (e) { /* storage unavailable */ }
  };

  // Changes when the song or the saved "playing from" changes (from any display).
  EchoMediaCard.prototype._qKey = function (coord, act) {
    var h = coord && coord.ma ? this._srcHelper(coord.ma) : null;
    var n = coord ? this._st(coord.entity) : null;
    return (act ? act.attributes.media_title || "" : "") + "|" + (h ? this._hass.states[h].state : "") + "|" + (n ? n.attributes.media_content_id || "" : "");
  };

  EchoMediaCard.prototype._openQueue = function () {
    this._brEl.classList.add("hidden");
    this._spEl.classList.add("hidden");
    this._quEl.classList.remove("hidden");
    this._renderQueue();
  };

  // "Song (2011 Remaster)" / "Song - Live" / "Song [feat. X]" all compare as "song".
  function normTitle(t) {
    return String(t || "").toLowerCase().replace(/\s*[\(\[][^\)\]]*[\)\]]/g, "").replace(/\s+-\s+.*$/, "").replace(/[^a-z0-9]+/g, " ").trim();
  }

  // Scroll a list so an item sits in the middle (scrollIntoView would also scroll the page).
  function centerIn(box, item) {
    if (!box || !item) return;
    var b = box.getBoundingClientRect(), r = item.getBoundingClientRect();
    box.scrollTop += (r.top - b.top) - (b.height - r.height) / 2;
  }

  function splitName(name) {
    var t = String(name || ""), cut = t.indexOf(" - ");
    return cut > 0 ? { t: t.slice(cut + 3), s: t.slice(0, cut) } : { t: t, s: "" };
  }

  function qRow(cls, num, img, title, sub, dur, act, key) {
    return '<div class="trow ' + cls + '"' + (act ? ' role="button" data-act="' + act + '" data-k="' + key + '"' : "") + ">" +
      (num !== null ? '<div class="tn">' + num + "</div>" : "") +
      '<div class="qi"' + (img ? ' style="background-image:url(&quot;' + esc(img) + '&quot;)"' : "") + "></div>" +
      '<div class="tx"><div class="tt1">' + esc(title) + '</div><div class="ts1">' + esc(sub || "") + "</div></div>" +
      (dur ? '<div class="du">' + fmtTime(dur) + "</div>" : "") + "</div>";
  }

  EchoMediaCard.prototype._renderQueue = function () {
    var self = this, el = this._quEl, coord = this._coord(), act = this._activeOf(coord);
    this._qTitle = this._qKey(coord, act);
    var req = this._qReq = (this._qReq || 0) + 1;
    var head = '<div class="ovh"><h2>Queue</h2><div class="qmeta"></div><div class="grow"></div>' +
      '<div class="ib" role="button" data-act="close"><ha-icon icon="mdi:close"></ha-icon></div></div>';
    var viaMa = !!coord.ma && !!act && (act.merged || act.attributes.app_id === "music_assistant");
    if (!viaMa) {
      el.innerHTML = head + '<div class="grid"><div class="msg">' + (act ?
        "This music isn't playing through Music Assistant (for example a Sonos favorite or the Sonos app), so there's no queue to show here." :
        "Nothing is playing.") + "</div></div>";
      return;
    }
    var mc = this._ma(), ref = this._maQueueRef(coord);
    if (mc && mc.state === "ready" && ref.qid && mc.queues[ref.qid]) { this._renderLiveQueue(mc, ref, act, head, req); return; }
    this._liveSig = null;
    if (mc) head = head.replace('<div class="grow">', '<span class="qlive off">' + (mc.state === "connecting" || mc.state === "idle" ? "Connecting to Music Assistant…" : "Not live") + '</span><div class="grow">');
    if (!el.querySelector(".grid") || this._qWasLive) el.innerHTML = head + '<div class="grid"><div class="msg">Loading…</div></div>';
    this._qWasLive = false;
    var src = this._getSrc(coord.ma);
    var qp = this._hass.callWS({ type: "call_service", domain: "music_assistant", service: "get_queue", target: { entity_id: coord.ma }, return_response: true })
      .then(function (r) { return (r && r.response && r.response[coord.ma]) || {}; }, function () { return {}; });
    var lp;
    if (src && src.mtype === "tracks") lp = Promise.resolve(src.items || []);
    else if (src && src.id && (src.mtype === "album" || src.mtype === "playlist")) {
      lp = this._hass.callWS({ type: "media_player/browse_media", entity_id: coord.ma, media_content_type: src.mtype, media_content_id: src.id }).then(function (r) {
        return (r.children || []).filter(function (c) { return c.can_play; }).map(function (c) {
          var n = splitName(c.title);
          return { t: n.t, s: n.s, id: c.media_content_id, img: c.thumbnail || "" };
        });
      }, function () { return []; });
    } else lp = Promise.resolve(null);
    Promise.all([qp, lp]).then(function (res) {
      if (req !== self._qReq || el.classList.contains("hidden")) return;
      // Music Assistant's "next_item" is not kept up to date for these Sonos players, so it
      // is not used. "Now playing" comes from the Sonos (live); "Up next" from the known list.
      var q = res[0], list = res[1];
      var cur = q.current_item;
      var curUri = cur && cur.media_item ? cur.media_item.uri : "";
      var a = act.attributes, nowT = a.media_title || "";
      var h = '<div class="sh">Now playing</div>' +
        qRow("static cur", null, artUrls(act)[0] || "", nowT || "Unknown", a.media_artist || "", a.media_duration || 0);
      var ci = -1;
      if (list) {
        // The Sonos title is live; Music Assistant's current item can lag, so it's only a fallback.
        for (var k2 = 0; k2 < list.length && ci < 0; k2++) if (nowT && list[k2].t.toLowerCase() === nowT.toLowerCase()) ci = k2;
        var nn = normTitle(nowT);
        for (var k3 = 0; k3 < list.length && ci < 0; k3++) if (nn && normTitle(list[k3].t) === nn) ci = k3;
        for (var k = 0; k < list.length && ci < 0 && !nowT; k++) if (curUri && list[k].id === curUri) ci = k;
      }
      var shuffled = !!(q.shuffle_enabled || a.shuffle);
      if (list && list.length && ci >= 0 && !shuffled) {
        var nx = list[ci + 1] || (q.repeat_mode === "all" ? list[0] : null);
        h += '<div class="sh">Up next</div>' + (nx ? qRow("static", null, nx.img, nx.t, nx.s, 0) : '<div class="msg" style="padding:2vh">End of the list</div>');
      } else if (list && list.length && shuffled) {
        h += '<div class="sh">Up next</div><div class="msg" style="padding:2vh">Shuffle is on, so the next song is picked at random</div>';
      }
      // A saved list that doesn't contain the current song is from earlier music: don't show it.
      if (list && list.length && ci < 0) { list = null; src = null; }
      self._qList = list;
      if (list && list.length) {
        h += '<div class="sh">Playing from · ' + esc(src.title) + (src.sub ? " · " + esc(src.sub) : "") + "</div>";
        for (var i = 0; i < list.length; i++) {
          h += qRow("trk" + (i === ci ? " cur" : ""), i + 1, list[i].img, list[i].t, list[i].s, 0, "qitem", i);
        }
      } else if (src && src.title) {
        h += '<div class="msg">Playing from ' + esc(src.title) + ". The full song list isn't available for " +
          (src.mtype === "artist" ? "artist mixes" : src.mtype === "radio" ? "radio" : "this") + ".</div>";
      } else {
        h += '<div class="msg">This music was started outside these screens (for example the Music Assistant or Sonos app, or by voice), so its song list isn\'t available here.</div>';
      }
      if (mc && mc.state !== "ready" && mc.error) h += '<div class="msg" style="padding:2vh;font-size:2.4vh">' + esc(mc.error) + "</div>";
      var meta = (q.items ? q.items + " song" + (q.items === 1 ? "" : "s") : "") + (q.shuffle_enabled ? " · Shuffle on" : "") +
        (q.repeat_mode && q.repeat_mode !== "off" ? " · Repeat " + q.repeat_mode : "");
      el.innerHTML = head + '<div class="grid">' + h + "</div>";
      el.querySelector(".qmeta").textContent = meta;
      centerIn(el.querySelector(".grid"), el.querySelector(".trk.cur"));
    });
  };

  // Tap a song in the "Playing from" list: play the list from that song on.
  EchoMediaCard.prototype._queuePlayFrom = function (idx) {
    var list = this._qList || [], coord = this._coord();
    if (!list[idx] || !coord.ma) return;
    var uris = [];
    for (var i = idx; i < list.length; i++) uris.push(list[i].id);
    var src = this._getSrc(coord.ma) || {};
    this._sendService("media_player", "shuffle_set", { entity_id: coord.ma, shuffle: false });
    this._sendService("music_assistant", "play_media", { entity_id: coord.ma, media_id: uris, media_type: "track", enqueue: "replace" });
    // The saved source (album / playlist) still describes this list, so it stays as it is.
    if (!src.id) this._setSrc(coord.ma, { title: src.title || list[idx].t, sub: src.sub || "", mtype: "tracks", items: list.slice(idx) });
    this._toast("Playing " + list[idx].t);
    var self = this;
    setTimeout(function () { if (!self._quEl.classList.contains("hidden")) self._renderQueue(); }, 1500);
  };

  // ---------- live queue (direct Music Assistant connection) ----------

  EchoMediaCard.prototype._ma = function () {
    var c = this._config;
    if (!c || !c.ma_token || !c.ma_urls.length) return null;
    var m = maConn(c.ma_urls, c.ma_token);
    m.start();
    return m;
  };

  EchoMediaCard.prototype._maHook = function () {
    if (this._maOff) return;
    var mc = this._ma(), self = this;
    if (!mc) return;
    if (window.EchoShow) window.EchoShow.mediaStatus = function () {
      return mc.state === "ready" ? { label: "Connected", detail: "Connected to " + mc.base }
        : { label: mc.state === "down" ? "Not connected" : "Connecting", detail: mc.error || "Connecting to Music Assistant…" };
    };
    this._maOff = mc.on(function (qid) {
      if (!self._quEl || self._quEl.classList.contains("hidden")) return;
      if (qid && qid !== self._maQueueRef(self._coord()).qid) return;
      // Events come in bursts: redraw once they settle.
      if (self._maT) clearTimeout(self._maT);
      self._maT = setTimeout(function () { self._maT = null; self._renderQueue(); }, 250);
    });
  };

  // Which Music Assistant queue is playing on this room, and which item of it. The Sonos'
  // stream address names both (".../single/<session>/<queue>/<item>/<player>.flac"), which is
  // live even when Music Assistant's own "current song" has gone stale.
  EchoMediaCard.prototype._maQueueRef = function (coord) {
    var n = this._st(coord.entity), m = this._st(coord.ma), ref = { qid: null, item: null };
    var id = n ? String(n.attributes.media_content_id || "") : "";
    var mm = /\/(single|flow)\/[^/]+\/([^/]+)\/([^/]+)\/[^/?]+\.\w+/.exec(id);
    if (mm) {
      ref.qid = decodeURIComponent(mm[2]);
      if (mm[1] === "single") ref.item = decodeURIComponent(mm[3]);
    }
    if (!ref.qid && m && m.attributes.active_queue) ref.qid = m.attributes.active_queue;
    if (!ref.qid) ref.qid = coord.maId || null;
    return ref;
  };

  function qiTitle(it) {
    return it.media_item && it.media_item.name ? it.media_item.name : splitName(it.name).t;
  }

  function qiArtist(it) {
    var mi = it.media_item;
    if (mi && mi.artists && mi.artists.length) return artistNames(mi);
    return splitName(it.name).s;
  }

  EchoMediaCard.prototype._renderLiveQueue = function (mc, ref, act, head, req) {
    var self = this, el = this._quEl;
    var liveHead = head.replace('<div class="grow">', '<span class="qlive">● Live</span><div class="grow">');
    if (!this._qWasLive) el.innerHTML = liveHead + '<div class="grid"><div class="msg">Loading…</div></div>';
    this._qWasLive = true;
    mc.getItems(ref.qid).then(function (items) {
      if (req !== self._qReq || el.classList.contains("hidden")) return;
      var q = mc.queues[ref.qid] || {};
      var a = act.attributes, nowT = a.media_title || "";
      var ci = -1, k;
      if (ref.item) for (k = 0; k < items.length && ci < 0; k++) if (items[k].queue_item_id === ref.item) ci = k;
      if (ci < 0 && nowT) {
        var nn = normTitle(nowT), start = typeof q.current_index === "number" ? q.current_index : 0;
        // closest match to where Music Assistant thinks it is (albums can repeat a title)
        var best = -1;
        for (k = 0; k < items.length; k++) {
          if (normTitle(qiTitle(items[k])) === nn && (best < 0 || Math.abs(k - start) < Math.abs(best - start))) best = k;
        }
        ci = best;
      }
      // Music Assistant's own position is only a last resort (it can lag far behind the Sonos).
      if (ci < 0 && !ref.item && typeof q.current_index === "number" && items[q.current_index]) ci = q.current_index;
      var rep = q.repeat_mode || "off";
      var sig = ref.qid + "|" + ci + "|" + items.length + "|" + (items[0] ? items[0].queue_item_id : "") + "|" +
        (items.length ? items[items.length - 1].queue_item_id : "") + "|" + !!q.shuffle_enabled + "|" + rep + "|" + nowT;
      if (sig === self._liveSig && el.querySelector(".trk")) return;
      self._liveSig = sig;

      var h = '<div class="sh">Now playing</div>' +
        qRow("static cur", null, artUrls(act)[0] || "", nowT || "Unknown", a.media_artist || "", a.media_duration || 0);
      var nx = ci >= 0 ? (rep === "one" ? items[ci] : items[ci + 1] || (rep === "all" ? items[0] : null)) : null;
      if (items.length) {
        h += '<div class="sh">Up next</div>' + (nx ?
          qRow("static", null, mc.imageUrl(nx.image || (nx.media_item && nx.media_item.image), 128), qiTitle(nx), qiArtist(nx), nx.duration || 0) :
          '<div class="msg" style="padding:2vh">' + (ci >= 0 ? "End of the queue" + (q.autoplay_enabled ? " · Music Assistant will keep going with similar songs" : "") : "Not sure where in the queue this is") + "</div>");
      }
      var src = q.sources && q.sources.length ? q.sources[0] : null;
      h += '<div class="sh">' + (src && src.name ? "Playing from · " + esc(src.name) : "Queue") + "</div>";
      if (!items.length) h += '<div class="msg">The queue is empty.</div>';
      for (var i = 0; i < items.length; i++) {
        var it = items[i];
        h += qRow("trk" + (i === ci ? " cur" : ci >= 0 && i < ci ? " past" : ""), i + 1,
          mc.imageUrl(it.image || (it.media_item && it.media_item.image), 128), qiTitle(it), qiArtist(it), it.duration || 0, "qplay", esc(it.queue_item_id)).replace(
          'data-act="qplay"', 'data-act="qplay" data-t="' + esc(qiTitle(it)) + '"');
      }
      var meta = items.length + " song" + (items.length === 1 ? "" : "s") + (q.shuffle_enabled ? " · Shuffle on" : "") +
        (rep !== "off" ? " · Repeat " + rep : "");
      el.innerHTML = liveHead + '<div class="grid">' + h + "</div>";
      el.querySelector(".qmeta").textContent = meta;
      centerIn(el.querySelector(".grid"), el.querySelector(".trk.cur"));
    }, function (err) {
      if (req !== self._qReq || el.classList.contains("hidden")) return;
      self._liveSig = null;
      el.innerHTML = liveHead + '<div class="grid"><div class="msg">Couldn\'t load the queue: ' + esc(err && err.message ? err.message : "error") + "</div></div>";
    });
  };

  // Tap a song in the live queue: jump to it (the rest of the queue stays as it is).
  EchoMediaCard.prototype._maPlayItem = function (itemId, title) {
    var mc = this._ma(), coord = this._coord(), ref = this._maQueueRef(coord), self = this;
    if (!mc || !ref.qid || !itemId) return;
    mc.call("player_queues/play_index", { queue_id: ref.qid, index: itemId }).then(function () {
      self._toast("Playing " + (title || "song"));
    }, function (e) { self._toast("Couldn't play: " + (e && e.message ? e.message : "error")); });
  };

  // ---------- speakers (grouping + per-room volume) ----------

  // A group set is a closed list of native player IDs. Also check membership
  // reported by Sonos and MA: a join can otherwise pull in an outside room.
  EchoMediaCard.prototype._canJoin = function (coord, room) {
    if (this._bridge || !coord || !room || coord === room || coord.local || room.local ||
        !this._available(coord) || !this._available(room)) return false;
    const sets = this._config.group_sets;
    if (sets == null) return true;
    if (!Array.isArray(sets)) return false;
    const set = sets.find(ids => Array.isArray(ids) && ids.includes(coord.entity));
    if (!set || !set.includes(room.entity)) return false;
    const allowed = id => {
      const r = this._roomOf(id);
      return !!r && !r.local && set.includes(r.entity);
    };
    return [this._room(), coord, room, this._coordOf(room)].every(r =>
      allowed(r.entity) && [r.entity, r.ma].every(id => {
        const members = this._st(id)?.attributes.group_members;
        return !members || (Array.isArray(members) && members.every(allowed));
      }));
  };

  EchoMediaCard.prototype._openSpeakers = function (quick = false) {
    this._brEl.classList.add("hidden");
    this._quEl.classList.add("hidden");
    this._spEl.classList.toggle("quick", quick);
    this._spEl.classList.remove("hidden");
    this._renderSpeakers(true);
  };

  function speakerIcon(room) {
    if (room.bridgeOutput) return room.icon;
    if (room.local) return "display";
    const id = room.entity.toLowerCase();
    return ["kitchen", "living", "bedroom", "garage"].find(k => id.includes(k)) || "speaker";
  }

  EchoMediaCard.prototype._renderSpeakers = function (full) {
    const coord = this._coord(), members = this._membersOf(coord);
    const quick = this._spEl.classList.contains("quick");

    // Keep room targets in place as the group changes, including during a drag.
    const sig = this._rooms.map(r => r.entity).join(",");
    if (full || (this._spSig !== sig && !this._vdrag)) {
      this._spSig = sig;
      const icon = EchoFocus.icon;
      const rows = this._rooms.map(r => {
        const name = '<button class="sname" data-act="pick" data-i="'+r.i+'"><span class="roomGlyph">'+
          icon(speakerIcon(r))+icon("music")+'</span><span class="roomText"><span class="n"></span><span class="s"></span></span>'+
          '<span class="chosen">'+icon("check")+'</span></button>';
        const action = r.local && !this._bridgeConfig ? "" : '<button class="gbtn" data-act="group" data-i="'+r.i+'"></button>';
        return '<div class="srow'+(r.local?' loc':'')+'" data-i="'+r.i+'">'+name+
          (quick ? "" : volRow("r"+r.i)+'<div class="gslot">'+action+'</div>')+'</div>';
      }).join("");
      const header = quick ?
        '<h2>Choose speaker</h2><button class="ib" data-act="close" aria-label="Close">'+icon("close")+'</button>' :
        '<button class="ib" data-act="close" aria-label="Back to player">'+icon("arrow-left")+'</button><h2>Speakers</h2>'+
        '<button class="wide" data-act="group-all">'+icon("multiSpeaker")+'Group all</button>'+
        '<button class="wide" data-act="ungroup-all">'+icon("unlink")+'Ungroup all</button>';
      const master = '<div class="speakerNow"><div class="speakerCover">'+icon("speaker")+'</div>'+
        '<div class="speakerMeta"><div class="groupCaption"></div><div class="songTitle"></div><div class="s"></div></div>'+
        volRow("main")+'</div>';
      this._spEl.innerHTML = (quick ? '<div class="dismissQuick" data-act="close"></div>' : '')+
        '<div class="speakerPanel"><div class="speakerHead">'+header+'</div>'+(quick ? "" : master)+
        '<div class="slist">'+rows+'</div>'+(quick ? '<button class="manage" data-act="speakers">'+
        icon("tune")+'Manage speakers</button>' : '')+'</div>';
    }
    this._paintSpeakerRows(this._rooms, members, coord);
    this._paintVolumes();
  };

  EchoMediaCard.prototype._paintSpeakerRows = function (order, members, coord) {
    const panel = this._spEl, selected = this._room(), quick = panel.classList.contains("quick");
    const session = this._bridge, linked = session?.leader === coord;
    const volumeCount = linked && session.silent ? members.length - 1 : members.length;
    const working = this._bridgePending || session?.busy;
    panel.classList.toggle("expanded", order.length > 5);
    const text = (el, value) => { if (el.textContent !== value) el.textContent = value; };
    if (!quick) {
      const act = this._activeOf(coord), attrs = act?.attributes || {};
      const grouped = members.length > 1;
      const add = panel.querySelector('[data-act="group-all"]');
      const remove = panel.querySelector('[data-act="ungroup-all"]');
      const canAdd = order.some(r => !members.includes(r) && this._canJoin(coord,r));
      const mixed = order.some(r => this._bridgeAction(coord,r));
      add.hidden = !!session || (!grouped && !canAdd);
      remove.hidden = !session && !grouped && !canAdd;
      panel.classList.toggle("noGroups", !mixed && add.hidden && remove.hidden);
      add.disabled = !canAdd || !!working;
      remove.disabled = !!working || (!session && !grouped);
      const endLabel = session ? "End bridge" : "Ungroup all";
      if (remove.lastChild.textContent !== endLabel) remove.lastChild.textContent = endLabel;
      const locked = this._bridgeConfig && this._bedLocked;
      const caption = working ? "Updating speakers…" : locked && !grouped ? "Bedroom locked · Bridge off" : linked ? "Bridge · "+volumeCount+" audible rooms" :
        grouped ? "Group volume · "+volumeCount+" rooms" : "Speaker volume";
      text(panel.querySelector(".groupCaption"), caption);
      text(panel.querySelector(".songTitle"), attrs.media_title || attrs.media_channel || this._roomName(coord));
      text(panel.querySelector(".speakerMeta .s"), linked ?
        (session.silent ? "Bedroom muted" : "Bedroom audio on") : act ? attrs.media_artist || this._roomName(coord) : "Idle");
      const art = panel.querySelector(".speakerCover");
      const image = act && !this._npEl.classList.contains("noart") ? this._bgArt.style.backgroundImage : "";
      if (art.style.backgroundImage !== image) art.style.backgroundImage = image;
      art.classList.toggle("hasArt", !!image);
    }
    for (const r of order) {
      const row = panel.querySelector('.srow[data-i="'+r.i+'"]');
      if (!row) continue;
      const avail = this._available(r), rc = this._coordOf(r), a = this._activeOf(rc);
      const playing = !!a && !!PLAYING[a.state];
      const bridgeRoom = session?.leader === r;
      const sleeping = this._guard.blocked(r);
      row.toggleAttribute("inert", sleeping);
      const status = sleeping ? "Bedroom sleeping" : !avail ? "Unavailable" : bridgeRoom ? (session.silent ? "Silent bridge" : "Bridge · Audio on") :
        session?.members.includes(r) ? "Bridged" : rc !== r ? "With "+this._roomName(rc) :
        playing ? "Playing" : a ? "Paused" : "Idle";
      row.classList.toggle("na", !avail);
      row.classList.toggle("selected", r === selected);
      row.classList.toggle("sounding", playing && r === selected);
      row.querySelector(".sname").disabled = !avail;
      text(row.querySelector(".n"), this._roomName(r));
      text(row.querySelector(".s"), r.local ? "This display · "+status : status);
      if (quick) continue;
      row.classList.toggle("protected", !!(bridgeRoom && session.silent));
      row.querySelector("input").disabled = !avail || !!working || !!(bridgeRoom && session.silent);
      const button = row.querySelector(".gbtn");
      if (!button) continue;
      if (sleeping) {
        button.hidden = false;
        button.disabled = true;
        button.dataset.label = "locked";
        button.setAttribute("aria-label", status);
        text(button, "Locked");
        continue;
      }
      const op = this._bridgeAction(coord,r);
      if (op) {
        const origin = session?.source === r;
        const label = origin ? "Source" : {start:"Bridge", add:"Add", remove:"Joined", end:"Leave", audible:"Enable audio", silent:"Silence"}[op];
        button.hidden = false;
        button.disabled = !!working || !avail || origin;
        button.className = "gbtn"+(["remove","silent","audible"].includes(op) ? " on" : "");
        button.dataset.label = "bridge-"+op;
        button.setAttribute("aria-label",label+" · "+this._roomName(r));
        text(button,label);
        continue;
      }
      const joined = members.includes(r);
      const fixed = joined && members.length === 1;
      const allowed = !joined && this._canJoin(coord,r);
      const busy = !!this._pendGroup[r.i];
      button.hidden = panel.classList.contains("noGroups") || (!joined && !allowed);
      button.disabled = fixed || busy || !avail;
      button.className = "gbtn"+(fixed ? " fixed" : joined ? " on" : "")+(busy ? " busy" : "");
      const label = fixed ? "This room" : joined ? "Joined" : "Add";
      if (button.dataset.label !== label || button.textContent === "Locked") {
        button.dataset.label = label;
        button.innerHTML = (fixed ? "" : EchoFocus.icon(joined ? "check" : "plus")) + label;
        button.setAttribute("aria-label", fixed ? label : (joined ? "Remove " : "Add ")+this._roomName(r));
      }
      if (busy && this._pendGroup[r.i].joined === joined) {
        delete this._pendGroup[r.i];
        button.disabled = fixed || !avail;
        button.classList.remove("busy");
      }
    }
  };

  EchoMediaCard.prototype._pendingMembership = function (i, joined) {
    const pending = this._pendGroup[i] = {joined};
    setTimeout(() => {
      if (this._pendGroup[i] !== pending) return;
      delete this._pendGroup[i];
      if (this.isConnected && !this._spEl.classList.contains("hidden")) this._renderSpeakers(false);
    }, 6000);
  };

  EchoMediaCard.prototype._toggleGroup = function (i) {
    if (this._guard.blocked(this._rooms[i]) || this._guard.blocked(this._coord())) return;
    var r = this._rooms[i];
    if (!r) return;
    var coord = this._coord(), members = this._membersOf(coord);
    const op = this._bridgeAction(coord,r);
    if (op) return this._requestBridge(op,coord,r);
    if (r.local || this._bridge || this._bridgePending) return;
    if (coord.local) return;
    var inG = members.indexOf(r) !== -1;
    if (inG && members.length === 1) return;
    if (!inG && !this._canJoin(coord, r)) return;
    this._pendingMembership(i, !inG);
    if (inG) {
      // Keep controlling the rest of the group if the shown room is the one leaving.
      if (r === this._room()) {
        for (var k = 0; k < members.length; k++) if (members[k] !== r) { this._sel = members[k].i; this._manual = true; break; }
      }
      this._sendService("media_player", "unjoin", { entity_id: r.entity });
    } else {
      this._sendService("media_player", "join", { entity_id: coord.entity, group_members: [r.entity] });
    }
    this._renderSpeakers(false);
  };

  EchoMediaCard.prototype._groupAll = function () {
    if (this._bridge || this._bridgePending) return;
    var coord = this._coord(), members = this._membersOf(coord), add = [];
    if (coord.local) return;
    for (var i = 0; i < this._rooms.length; i++) {
      var r = this._rooms[i];
      if (!members.includes(r) && this._canJoin(coord, r)) {
        add.push(r.entity);
        this._pendingMembership(r.i, true);
      }
    }
    if (add.length) this._sendService("media_player", "join", { entity_id: coord.entity, group_members: add });
    this._renderSpeakers(false);
  };

  EchoMediaCard.prototype._ungroupAll = function () {
    if (this._bridge) return this._requestBridge("end",this._coord());
    if (this._bridgePending) return;
    var coord = this._coord(), members = this._membersOf(coord);
    if (coord.local) return;
    for (var i = 0; i < members.length; i++) {
      if (members[i] === coord) continue;
      this._pendingMembership(members[i].i, false);
      this._sendService("media_player", "unjoin", { entity_id: members[i].entity });
    }
    this._sel = coord.i; this._manual = true;
    this._renderSpeakers(false);
  };

  // ---------- browse ----------

  EchoMediaCard.prototype._openBrowse = function (tab) {
    var br = this._br, reset = !br.items.length;
    if (tab && (br.tab !== tab || br.stack.length || br.q)) { br.tab = tab; br.stack = []; br.q = ""; reset = true; }
    this._spEl.classList.add("hidden");
    this._quEl.classList.add("hidden");
    this._brEl.classList.remove("hidden");
    if (!this._brBuilt) this._buildBrowse();
    this._renderBrowse(reset);
  };

  EchoMediaCard.prototype._buildBrowse = function () {
    var self = this;
    this._brEl.innerHTML =
      '<div class="ovh">' +
      '<div class="tab" role="button" data-act="tab" data-t="radio"><ha-icon icon="mdi:radio"></ha-icon>Radio</div>' +
      '<div class="tab" role="button" data-act="tab" data-t="lib"><ha-icon icon="mdi:bookshelf"></ha-icon>Local library</div>' +
      '<div class="tab" role="button" data-act="tab" data-t="spot"><ha-icon icon="mdi:spotify"></ha-icon>Spotify</div>' +
      '<div class="grow"></div><div class="tgt" role="button" data-act="target-pick"></div>' +
      '<div class="ib" role="button" data-act="close"><ha-icon icon="mdi:close"></ha-icon></div></div>' +
      '<div class="ovf"></div><div class="grid"></div><div class="mini"></div>';
    this._gridEl = this._brEl.querySelector(".grid");
    this._ovfEl = this._brEl.querySelector(".ovf");
    this._gridEl.addEventListener("scroll", function () {
      var g = self._gridEl;
      if (self._br.more && !self._br.loading && g.scrollTop + g.clientHeight > g.scrollHeight - 400) self._loadPage(false);
    }, {passive:true});
    // Broken artwork: show the placeholder icon instead.
    this._brEl.addEventListener("error", function (ev) {
      if (ev.target && ev.target.tagName === "IMG") ev.target.style.visibility = "hidden";
    }, true);
    this._brBuilt = true;
  };

  EchoMediaCard.prototype._paintTarget = function () {
    var el = this._brEl.querySelector(".tgt");
    if (!el) return;
    var coord = this._coord(), n = this._membersOf(coord).length;
    const mini = this._brEl.querySelector(".mini"),
      act = this._activeOf(coord);
    if (mini) {
      const a = act && act.attributes;
      const icon = act && PLAYING[act.state] ? (a.supported_features & F_PAUSE ? "pause" : "stop") : "play";
      const content = act
        ? '<div role="button" data-act="close"><b>' +
          esc(a.media_title || a.media_channel || this._roomName(coord)) +
          "</b> " +
          esc(a.media_artist || "") +
          "</div>" +
          '<button data-act="playpause" aria-label="' +
          icon +
          '"><ha-icon icon="mdi:' +
          icon +
          '"></ha-icon></button>' +
          (a.supported_features & F_NEXT
            ? '<button data-act="next" aria-label="Next"><ha-icon icon="mdi:skip-next"></ha-icon></button>'
            : "") + '<button class="toQueue" data-act="queue">Queue</button>'
        : "";
      if (mini.dataset.html !== content) {
        mini.innerHTML = content;
        mini.dataset.html = content;
      }
    }

    var h = '<ha-icon icon="mdi:speaker"></ha-icon>Play on <b>' + esc(this._roomName(coord)) + (n > 1 ? " +" + (n - 1) : "") + '</b><ha-icon class="chev" icon="mdi:chevron-down"></ha-icon>';
    if (el.getAttribute("data-h") !== h) { el.innerHTML = h; el.setAttribute("data-h", h); }
  };

  EchoMediaCard.prototype._renderBrowse = function (reload) {
    var br = this._br, self = this;
    var tabs = this._brEl.querySelectorAll(".tab");
    for (var i = 0; i < tabs.length; i++) {
      var on = tabs[i].getAttribute("data-t") === br.tab;
      if (on !== tabs[i].classList.contains("sel")) tabs[i].classList.toggle("sel");
    }
    this._paintTarget();
    // filter row
    var f = "";
    var vw = this._view();
    if (vw) {
      var ar = vw.item, isArtist = ar.mtype === "artist", srcName = /^library:/.test(ar.id) ? "Library" : "Spotify";
      if (ar.mtype === "somafm") f = '<div class="ah"><div class="ib" role="button" data-act="view-back"><ha-icon icon="mdi:arrow-left"></ha-icon></div>' +
        '<div class="av sq"' + (ar.img ? ' style="background-image:url(&quot;' + esc(ar.img) + '&quot;)"' : "") + '></div>' +
        '<div style="min-width:0"><div class="an">' + esc(ar.title) + '</div><div class="as">' + esc(ar.sub) + "</div></div></div>";
      else f = '<div class="ah"><div class="ib" role="button" data-act="view-back"><ha-icon icon="mdi:arrow-left"></ha-icon></div>' +
        '<div class="av' + (isArtist ? "" : " sq") + '"' + (ar.img ? ' style="background-image:url(&quot;' + esc(ar.img) + '&quot;)"' : "") + '></div>' +
        '<div style="min-width:0"><div class="an">' + esc(ar.title) + '</div><div class="as">' +
        esc(isArtist ? "Artist · " + srcName : (ar.artist ? ar.artist + " · " : "") + "Album · " + srcName) + "</div></div></div>" +
        (isArtist ? '<div class="go mix" role="button" data-act="view-play"><ha-icon icon="mdi:shuffle-variant"></ha-icon>Play artist mix</div>' :
          '<div class="go mix alt" role="button" data-act="view-shuffle"><ha-icon icon="mdi:shuffle-variant"></ha-icon>Shuffle</div>' +
          '<div class="go mix" role="button" data-act="view-play"><ha-icon icon="mdi:play"></ha-icon>Play album</div>');
    } else {
      f += '<div class="srch"><ha-icon icon="mdi:magnify"></ha-icon><input type="search" enterkeyhint="search" placeholder="' +
        (br.tab === "spot" ? "Search Spotify" : br.tab === "radio" ? "Search radio stations" : "Search your library") + '" value="' + esc(br.q) + '">' +
        (br.q ? '<ha-icon class="clr" role="button" data-act="clear" icon="mdi:close-circle"></ha-icon>' : "") + "</div>";
    }
    if (br.tab === "lib" && !vw) {
      for (var t = 0; t < LIB_TYPES.length; t++) {
        f += '<div class="fc' + (LIB_TYPES[t].t === br.ltype ? " sel" : "") + '" role="button" data-act="ltype" data-t="' + LIB_TYPES[t].t + '">' + LIB_TYPES[t].label + "</div>";
      }
      f += '<div class="fc sort" role="button" data-act="sort"><ha-icon icon="' + (br.sort === "name" ? "mdi:sort-alphabetical-ascending" : "mdi:history") + '"></ha-icon>' + (br.sort === "name" ? "A–Z" : "Recent") + "</div>";
    }
    if (br.tab === "spot" && !vw && !br.q) {
      for (var u = 0; u < SPOT_TYPES.length; u++) {
        f += '<div class="fc' + (SPOT_TYPES[u].t === br.stype ? " sel" : "") + '" role="button" data-act="stype" data-t="' + SPOT_TYPES[u].t + '">' + SPOT_TYPES[u].label + "</div>";
      }
    }
    var fSig = br.tab + "|" + br.ltype + "|" + br.stype + "|" + br.sort + "|" + (br.q ? 1 : 0) + "|" + (vw ? vw.item.id : "");
    if (this._ovfEl.getAttribute("data-sig") !== fSig) {
      this._ovfEl.innerHTML = f;
      this._ovfEl.setAttribute("data-sig", fSig);
      var inp = this._ovfEl.querySelector("input");
      if (inp) {
        inp.addEventListener("input", function () {
          self._touch();
          if (self._qT) clearTimeout(self._qT);
          self._qT = setTimeout(function () {
            var q = inp.value.trim();
            if (q === self._br.q || (q.length === 1)) return;
            self._br.q = q;
            self._renderBrowse(true);
          }, 700);
        });
        inp.addEventListener("keydown", function (ev) {
          if (ev.key === "Enter") { if (self._qT) clearTimeout(self._qT); self._br.q = inp.value.trim(); self._renderBrowse(true); inp.blur(); }
        });
      }
    }
    if (reload) this._loadPage(true);
  };

  // Load (or append) the grid for the current tab / filter.
  EchoMediaCard.prototype._loadPage = function (reset) {
    var br = this._br, self = this;
    if (reset) { br.items = []; br.offset = 0; br.more = false; this._gridEl.scrollTop = 0; }
    br.loading = true;
    var req = ++br.req;
    if (reset) this._gridEl.innerHTML = '<div class="msg">Loading…</div>';
    var p;
    var top = this._view();
    if (top) p = top.item.mtype === "somafm" ? this._somaList() : top.item.mtype === "artist" ? this._artistAlbums(top.item) : this._albumTracks(top.item);
    else if (br.tab === "radio") p = this._radioList(br.q);
    else if (br.tab === "lib") p = br.q ? this._maSearch(br.q, "library") : this._maLibrary(br.ltype, br.offset, br.sort, "");
    else p = br.q ? this._maSearch(br.q, "spotify") : this._spotifyLib(br.stype, br.offset);
    p.then(function (res) {
      if (req !== br.req) return;
      br.loading = false;
      br.items = br.items.concat(res.items);
      br.offset += res.count || res.items.length;
      br.more = !!res.more;
      self._renderGrid(!reset, res.items);
      // Spotify pages are filtered down from the whole library: keep going while the grid is short.
      if (res.soma) res.soma.then(function (tile) {
        // SomaFM found through Music Assistant search after the stations were shown: put its tile first.
        if (!tile || req !== br.req || self._view()) return;
        br.items.unshift(tile);
        self._renderGrid(false, []);
      });
      if (br.tab === "spot" && br.more && br.items.length < 18 && (br.chain = (reset ? 0 : br.chain || 0) + 1) < 6) self._loadPage(false);
    }, function (err) {
      if (req !== br.req) return;
      br.loading = false;
      var msg = err && err.message ? err.message : "Couldn't load";
      self._gridEl.innerHTML = '<div class="msg">' + esc(msg) + "</div>";
    });
  };

  EchoMediaCard.prototype._renderGrid = function (append, added) {
    var br = this._br, h = "";
    this._gridEl.classList.toggle("stationShelf", br.tab === "radio" && !this._view() &&
      !br.more && br.items.length > 3 && br.items.length <= 6);
    if (!append) {
      if (!br.items.length && br.more) { this._gridEl.innerHTML = '<div class="msg">Loading…</div>'; return; }
      if (!br.items.length) {
        var vn = this._view();
        var none = vn && vn.item.mtype === "somafm" ? "No SomaFM stations found in Music Assistant" : vn ? (vn.item.mtype === "artist" ? "No albums found for " : "No songs found on ") + vn.item.title : br.q ? "No results for “" + br.q + "”" :
          br.tab === "spot" ? "Nothing from Spotify here yet. Save music in Spotify, or search for it above." : "Nothing here yet";
        this._gridEl.innerHTML = '<div class="msg">' + esc(none) + "</div>";
        return;
      }
      for (var i = 0; i < br.items.length; i++) h += this._tileHtml(br.items[i], "b" + i, true);
      this._gridEl.innerHTML = h;
    } else {
      var start = br.items.length - added.length;
      for (var j = 0; j < added.length; j++) h += this._tileHtml(added[j], "b" + (start + j), true);
      this._gridEl.insertAdjacentHTML("beforeend", h);
    }
  };

  // ---- artist page: their albums, plus a "Play artist mix" button ----

  // Drill-down pages (artist -> albums, album -> songs) are a stack; Back pops one level
  // and restores the list (and scroll position) underneath.
  EchoMediaCard.prototype._view = function () {
    var st = this._br.stack;
    return st && st.length ? st[st.length - 1] : null;
  };

  EchoMediaCard.prototype._openView = function (it) {
    var br = this._br;
    var parent = this._view();
    if (it.mtype === "album" && !it.artist && parent && parent.item.mtype === "artist") it.artist = parent.item.title;
    br.stack.push({ item: it, saved: { items: br.items, more: br.more, offset: br.offset, scroll: this._gridEl.scrollTop } });
    this._renderBrowse(true);
  };

  EchoMediaCard.prototype._closeView = function () {
    var br = this._br, v = br.stack.pop();
    br.req++;
    this._renderBrowse(false);
    if (v && v.saved && v.saved.items.length) {
      br.items = v.saved.items; br.more = v.saved.more; br.offset = v.saved.offset; br.loading = false;
      this._renderGrid(false, []);
      this._gridEl.scrollTop = v.saved.scroll;
    } else this._loadPage(true);
  };

  // Play the open artist (mix) or album (optionally shuffled).
  EchoMediaCard.prototype._playView = function (v, shuffle) {
    var coord = this._coord();
    if (shuffle && coord.ma) this._sendService("media_player", "shuffle_set", { entity_id: coord.ma, shuffle: true });
    else if (!shuffle && coord.ma && v.item.mtype === "album") this._sendService("media_player", "shuffle_set", { entity_id: coord.ma, shuffle: false });
    this._play(v.item, null, false);
  };

  // Tap a song in an album: play the album from that song on.
  EchoMediaCard.prototype._playFrom = function (idx) {
    var items = this._br.items, uris = [], first = items[idx];
    if (!first) return;
    for (var i = idx; i < items.length; i++) if (items[i].row) uris.push(items[i].id);
    var coord = this._coord();
    if (!coord.ma) { this._toast("No Music Assistant player set for " + this._roomName(coord)); return; }
    this._sendService("media_player", "shuffle_set", { entity_id: coord.ma, shuffle: false });
    var p = this._sendService("music_assistant", "play_media", { entity_id: coord.ma, media_id: uris, media_type: "track", enqueue: "replace" });
    var vw0 = this._view(), rows = [];
    if (vw0 && vw0.item.id && (vw0.item.mtype === "album" || vw0.item.mtype === "playlist")) {
      // Save the album itself; the queue shows the whole album with the current song marked.
      this._setSrc(coord.ma, { title: vw0.item.title, sub: vw0.item.artist || "", id: vw0.item.id, mtype: vw0.item.mtype });
    } else {
      for (var j = idx; j < items.length; j++) if (items[j].row) rows.push({ t: items[j].title, s: items[j].sub, id: items[j].id, img: items[j].img });
      this._setSrc(coord.ma, { title: vw0 ? vw0.item.title : first.title, sub: vw0 ? vw0.item.artist || "" : "", mtype: "tracks", items: rows });
    }
    var n = this._membersOf(coord).length, self = this;
    this._toast("Playing on " + this._roomName(coord) + (n > 1 ? " +" + (n - 1) : "") + " · " + first.title);
    if (p && p.then) p.then(null, function (e) { self._toast("Couldn't play: " + (e && e.message ? e.message : "error")); });
    setTimeout(function () { self._closeOverlays(); }, 700);
  };

  // Songs on an album (library or Spotify), via Music Assistant's browse.
  EchoMediaCard.prototype._albumTracks = function (al) {
    var ma = this._coord().ma;
    for (var i = 0; !ma && i < this._rooms.length; i++) ma = this._rooms[i].ma;
    if (!ma) return Promise.reject(new Error("No Music Assistant player configured"));
    return this._hass.callWS({ type: "media_player/browse_media", entity_id: ma, media_content_type: al.mtype === "playlist" ? "playlist" : "album", media_content_id: al.id }).then(function (r) {
      var n = 0;
      var list = (r.children || []).filter(function (c) { return c.can_play; }).map(function (c) {
        // MA titles songs "Artist - Song"
        var t = String(c.title || ""), by = "", cut = t.indexOf(" - ");
        if (cut > 0) { by = t.slice(0, cut); t = t.slice(cut + 3); }
        n++;
        return { kind: "ma", row: true, n: n, title: t, sub: by, img: c.thumbnail || "", id: c.media_content_id, mtype: "track" };
      });
      if (!al.img && list.length && list[0].img) al.img = list[0].img;
      return { items: list, more: false };
    });
  };

  function albumSections(list) {
    var albums = [], singles = [], out = [];
    list.forEach(function (a) { (/single|ep/i.test(a.version || a.album_type || "") ? singles : albums).push(a); });
    if (albums.length) { out.push({ section: "Albums" }); albums.forEach(function (a) { out.push(a); }); }
    if (singles.length) { out.push({ section: "Singles & EPs" }); singles.forEach(function (a) { out.push(a); }); }
    return out;
  }

  EchoMediaCard.prototype._artistAlbums = function (ar) {
    var self = this;
    var name = ar.title, lname = String(name).toLowerCase();
    // Library artist: Music Assistant's own artist page (albums in the library).
    if (/^library:/.test(ar.id)) {
      var ma = this._coord().ma;
      for (var i = 0; !ma && i < this._rooms.length; i++) ma = this._rooms[i].ma;
      if (ma) {
        return this._hass.callWS({ type: "media_player/browse_media", entity_id: ma, media_content_type: "artist", media_content_id: ar.id }).then(function (r) {
          var pre = lname + " - ";
          var list = (r.children || []).filter(function (c) { return c.can_play; }).map(function (c) {
            var t = String(c.title || "");
            if (t.toLowerCase().indexOf(pre) === 0) t = t.slice(pre.length);
            return { kind: "ma", title: t, sub: "", img: c.thumbnail || "", id: c.media_content_id, mtype: "album", artist: name };
          });
          return { items: albumSections(list), more: false };
        });
      }
    }
    // Spotify (or other provider) artist: search their albums and keep the ones credited to them.
    return this._maCall("search", { name: name, artist: name, media_type: ["album"], limit: 50 }).then(function (r) {
      var all = r.albums || [];
      var byId = all.filter(function (a) { return (a.artists || []).some(function (x) { return x.uri === ar.id; }); });
      if (!byId.length) byId = all.filter(function (a) { return (a.artists || []).some(function (x) { return String(x.name || "").toLowerCase() === lname; }); });
      var seen = {};
      var list = byId.filter(function (a) { var k = String(a.name).toLowerCase() + "|" + (a.version || ""); if (seen[k]) return false; seen[k] = 1; return true; })
        .map(function (a) { var t = maTile(a); t.sub = a.version || ""; t.version = a.version || ""; t.artist = name; return t; });
      return { items: albumSections(list), more: false };
    });
  };

  EchoMediaCard.prototype._tileHtml = function (it, key, withMore) {
    if (it.section) return '<div class="sh">' + esc(it.section) + "</div>";
    if (it.row) {
      return '<div class="trow" role="button" data-act="item" data-k="' + key + '"><div class="tn">' + it.n + "</div>" +
        '<div class="tx"><div class="tt1">' + esc(it.title) + '</div><div class="ts1">' + esc(it.sub || "") + "</div></div>" +
        '<div class="more"><ha-icon icon="mdi:dots-horizontal"></ha-icon></div></div>';
    }
    var round = it.mtype === "artist";
    var title = it.title, subtitle = it.sub;
    if(it.mtype === "radio" && (!subtitle || subtitle === "Radio")){
      const match = title.match(/^([A-Z]{3,6}(?:-FM)?)\s+(\d{2,3}\.\d.*|[A-Z][a-z].*)$/);
      if(match){ title=match[1]; subtitle=match[2]; }
    }
    return '<div class="tile' + (round ? " round" : /^(radio|somafm)$/.test(it.mtype) ? " station" : "") + '" role="button" data-act="item" data-k="' + key + '">' +
      '<div class="ti"><ha-icon icon="' + (TYPE_ICON[it.mtype] || "mdi:music") + '"></ha-icon>' +
      (it.img ? '<img loading="' + (it.mtype === "radio" || it.mtype === "somafm" ? "eager" : "lazy") + '" src="' + esc(it.img) + '" alt="">' : "") + "</div>" +
      (withMore && it.kind === "ma" && it.mtype !== "radio" && it.mtype !== "somafm" ? '<div class="more"><ha-icon icon="mdi:dots-horizontal"></ha-icon></div>' : "") +
      '<div class="tt">' + esc(title) + '</div><div class="ts">' + esc(subtitle || "") + "</div></div>";
  };

  EchoMediaCard.prototype._itemFor = function (key) {
    if (!key) return null;
    var n = parseInt(key.slice(1), 10);
    if (key.charAt(0) === "q") return this._quick ? this._quick[n] : null;
    return this._br.items[n] || null;
  };

  // --- data sources ---

  // Radio stations in the Music Assistant library (the idle page's quick row). Cached for 10 min.
  EchoMediaCard.prototype._loadStations = function () {
    var self = this;
    if (this._stCache && Date.now() - this._stCache.t < 600000) return this._stCache.p;
    var p = this._maLibrary("radio", 0, "name", "").then(function (r) { return r.items; });
    this._stCache = { t: Date.now(), p: p };
    p.then(null, function () { self._stCache = null; });
    return p;
  };

  // Radio tab: the library's stations, with SomaFM's folded into one "SomaFM" tile up front.
  // SomaFM stations that aren't in the library are found by searching its provider (below);
  // that tile is added when the search comes back, so the other stations don't wait for it.
  EchoMediaCard.prototype._radioList = function (q) {
    var self = this, c = this._config;
    var p = this._maCall("get_library", { media_type: "radio", limit: 500, offset: 0, order_by: "sort_name", search: q || undefined });
    return p.then(function (r) {
      var all = (r.items || []).filter(function (x) { return x.name; }), soma = [], rest = [];
      all.forEach(function (x) { (c.somafm && !q && SOMA.test(x.name) ? soma : rest).push(x); });
      var items = rest.map(maTile), res = { items: items, more: false };
      if (!c.somafm || q) return res;
      if (soma.length) {
        self._soma = { t: Date.now(), p: Promise.resolve(soma.map(somaTile).sort(byTitle)) };
        items.unshift(self._somaTile(soma.length));
      } else {
        res.soma = self._somaStations().then(function (list) { return list.length ? self._somaTile(list.length) : null; }, function () { return null; });
      }
      return res;
    });
  };

  EchoMediaCard.prototype._somaTile = function (n) {
    return { kind: "folder", mtype: "somafm", id: "somafm", title: "SomaFM", sub: n + " stations", img: fixImg(this._config.somafm_logo) };
  };

  function byTitle(a, b) { return a.title.toLowerCase() < b.title.toLowerCase() ? -1 : 1; }

  function somaTile(x) {
    var t = maTile(x);
    t.title = String(x.name).replace(SOMA, "") || x.name;
    t.sub = "SomaFM";
    return t;
  }

  EchoMediaCard.prototype._somaList = function () {
    return this._somaStations().then(function (list) { return { items: list, more: false }; });
  };

  // SomaFM's stations as Music Assistant tiles, A–Z. Its provider can only be listed through
  // search, which matches station names, so a few searches together cover all of them. Cached 10 min.
  EchoMediaCard.prototype._somaStations = function () {
    var self = this;
    if (this._soma && Date.now() - this._soma.t < 600000) return this._soma.p;
    var qs = ["a", "e", "i", "o", "u", "y"];
    var p = Promise.all(qs.map(function (q) {
      return self._maCall("search", { name: q, media_type: ["radio"], limit: 100 }).then(function (r) { return r.radio || []; }, function () { return []; });
    })).then(function (lists) {
      var seen = {}, out = [];
      lists.forEach(function (l) {
        l.forEach(function (x) {
          if (!x.name || !x.uri || seen[x.uri] || !(SOMA_URI.test(x.uri) || SOMA.test(x.name))) return;
          seen[x.uri] = 1;
          out.push(somaTile(x));
        });
      });
      out.sort(byTitle);
      return out;
    });
    this._soma = { t: Date.now(), p: p };
    p.then(null, function () { self._soma = null; });
    return p;
  };

  EchoMediaCard.prototype._maCall = function (service, data) {
    if (!this._config.ma_config_entry) return Promise.reject(new Error("Set ma_config_entry in the card config to browse Music Assistant"));
    data.config_entry_id = this._config.ma_config_entry;
    return this._hass.callWS({ type: "call_service", domain: "music_assistant", service: service, service_data: data, return_response: true })
      .then(function (r) { return r && r.response ? r.response : {}; });
  };

  function artistNames(x) {
    return (x.artists || []).map(function (a) { return a.name; }).filter(function (n) { return !!n; }).join(", ");
  }

  // HA uploads can retain an old server address in Music Assistant. Resolve
  // them on the current HA origin, including on plain HTTP kiosks.
  function fixImg(u, loc) {
    loc = loc || window.location;
    if (typeof u !== "string" || !/^https?:\/\//i.test(u)) return u;
    var a;
    try { a = new URL(u); } catch (_) { return u; }
    if (a.pathname.startsWith("/local/")) return a.pathname + a.search + a.hash;
    if (a.protocol === "http:" && loc.protocol === "https:" && /^\/(api|hacsfiles)\//.test(a.pathname))
      return loc.origin + a.pathname + a.search;
    return u;
  }

  function maTile(x) {
    var sub = "";
    if (x.media_type === "track") sub = artistNames(x);
    else if (x.media_type === "album") sub = artistNames(x) || "Album";
    else if (x.media_type === "playlist") sub = x.owner || "Playlist";
    else if (x.media_type === "radio") sub = "Radio";
    else if (x.media_type === "podcast") sub = x.publisher || "Podcast";
    else if (x.media_type === "audiobook") sub = artistNames(x) || "Audiobook";
    return { kind: "ma", title: x.name || "Untitled", sub: sub, img: fixImg(x.image || (x.album && x.album.image) || ""), id: x.uri, mtype: x.media_type, artist: x.media_type === "album" ? artistNames(x) : "" };
  }

  EchoMediaCard.prototype._maLibrary = function (type, offset, sort, q) {
    var n = this._config.page_size;
    var data = { media_type: type, limit: n, offset: offset, order_by: sort === "name" ? (type === "track" ? "sort_name" : "sort_name") : sort };
    if (q) data.search = q;
    return this._maCall("get_library", data).then(function (r) {
      var items = (r.items || []).filter(function (x) { return x.name; }).map(maTile);
      return { items: items, count: (r.items || []).length, more: (r.items || []).length >= n };
    });
  };

  // which: "library" -> only items in the Music Assistant library, "spotify" -> only Spotify.
  EchoMediaCard.prototype._maSearch = function (q, which) {
    var pre = this._config.spotify_prefix;
    return this._maCall("search", { name: q, limit: 12 }).then(function (r) {
      var out = [];
      SEARCH_SECTIONS.forEach(function (sec) {
        var list = (r[sec[0]] || []).filter(function (x) {
          var u = String(x.uri || "");
          return which === "spotify" ? u.indexOf(pre) === 0 : u.indexOf("library://") === 0;
        });
        if (!list.length) return;
        out.push({ section: sec[1] });
        list.forEach(function (x) { out.push(maTile(x)); });
      });
      return { items: out, more: false };
    });
  };

  // Spotify tab before searching: what was saved from Spotify into the Music Assistant library
  // (recognised by Spotify-hosted artwork). "liked" = favourite songs, "recent" = last played.
  EchoMediaCard.prototype._spotifyLib = function (type, offset) {
    var self = this, big = 150, sec = "";
    var data = { media_type: type, limit: big, offset: offset || 0, order_by: "sort_name" };
    if (type === "liked") {
      // Spotify's Liked Songs arrive in Music Assistant as a playlist ("Liked Songs <user>"), not as favourites.
      return this._maCall("get_library", { media_type: "playlist", limit: 40, offset: 0, order_by: "sort_name", search: "Liked Songs" }).then(function (r) {
        var pl = (r.items || []).filter(function (x) { return /^liked songs/i.test(x.name || "") && SPOT_IMG.test(String(x.image || "")); })[0];
        if (!pl) return { items: [], more: false };
        return self._albumTracks({ id: pl.uri, mtype: "playlist", title: "Liked Songs" }).then(function (res) {
          return { items: res.items.slice(0, 300), more: false };
        });
      });
    }
    else if (type === "recent") {
      // Albums, then playlists: what was last played from Spotify.
      return Promise.all([this._maCall("get_library", { media_type: "album", limit: 60, offset: 0, order_by: "last_played_desc" }),
        this._maCall("get_library", { media_type: "playlist", limit: 60, offset: 0, order_by: "last_played_desc" })]).then(function (rs) {
        var out = [];
        [["Albums", rs[0]], ["Playlists", rs[1]]].forEach(function (g) {
          var list = (g[1].items || []).filter(function (x) { return x.name && SPOT_IMG.test(String(x.image || "")); }).slice(0, 12);
          if (!list.length) return;
          out.push({ section: g[0] });
          list.forEach(function (x) { out.push(maTile(x)); });
        });
        return { items: out, more: false };
      });
    }
    else sec = { playlist: "Your Spotify playlists", album: "Albums", artist: "Artists" }[type] || "";
    return this._maCall("get_library", data).then(function (r) {
      var raw = r.items || [];
      var list = raw.filter(function (x) { return x.name && SPOT_IMG.test(String(x.image || "")); });
      var out = [];
      if (list.length && !offset) out.push({ section: sec });
      list.forEach(function (x) { out.push(maTile(x)); });
      // A page of mostly local music is nearly empty after filtering: keep paging.
      return { items: out, count: raw.length, more: raw.length >= big && type !== "playlist" };
    });
  };

  // --- play ---

  EchoMediaCard.prototype._play = function (it, enqueue, radio) {
    var coord = this._coord(), n = this._membersOf(coord).length;
    var where = this._roomName(coord) + (n > 1 ? " +" + (n - 1) : "");
    var p;
    {
      if (!coord.ma) { this._toast("No Music Assistant player set for " + this._roomName(coord)); return; }
      // "replace" clears the old queue, so shuffle/next stay within what was just picked.
      var data = { entity_id: coord.ma, media_id: it.id, media_type: it.mtype, enqueue: enqueue || "replace" };
      if (radio) data.radio_mode = true;
      p = this._sendService("music_assistant", "play_media", data);
      if (!enqueue || enqueue === "replace") {
        this._setSrc(coord.ma, !radio && (it.mtype === "album" || it.mtype === "playlist") ?
          { title: it.title, sub: it.artist || "", id: it.id, mtype: it.mtype } : { title: it.title, mtype: radio ? "radio" : it.mtype });
      }
    }
    var verb = enqueue === "next" ? "Playing next on " : enqueue === "add" ? "Added to queue on " : radio ? "Starting radio on " : "Playing on ";
    this._toast(verb + where + " · " + it.title);
    var self = this;
    if (p && p.then) p.then(null, function (e) { self._toast("Couldn't play: " + (e && e.message ? e.message : "error")); });
    if (!enqueue || enqueue === "replace") setTimeout(function () { self._closeOverlays(); }, 700);
  };

  EchoMediaCard.prototype._openSheet = function (it) {
    this._closeSheet();
    this._sheetItem = it;
    var canRadio = it.mtype === "track" || it.mtype === "artist" || it.mtype === "album" || it.mtype === "playlist";
    var el = document.createElement("div");
    el.className = "sheet";
    el.setAttribute("data-act", "sheet-close");
    el.innerHTML = '<div class="spn">' +
      '<div class="st">' + (it.img ? '<img src="' + esc(it.img) + '" alt="">' : "") + '<div><div class="n">' + esc(it.title) + '</div><div class="s">' + esc(it.sub || "") + "</div></div></div>" +
      '<div class="so" role="button" data-act="sheet" data-o="replace"><ha-icon icon="mdi:play"></ha-icon>Play now</div>' +
      '<div class="so" role="button" data-act="sheet" data-o="next"><ha-icon icon="mdi:playlist-play"></ha-icon>Play next</div>' +
      '<div class="so" role="button" data-act="sheet" data-o="add"><ha-icon icon="mdi:playlist-plus"></ha-icon>Add to queue</div>' +
      (canRadio ? '<div class="so" role="button" data-act="sheet" data-o="radio"><ha-icon icon="mdi:radio-tower"></ha-icon>Start radio</div>' : "") +
      "</div>";
    this._mainEl.appendChild(el);
    this._sheetEl = el;
  };

  // "Play on" picker in the browse screen: choose which speaker (or group) music goes to.
  EchoMediaCard.prototype._openTargetPicker = function () {
    this._closeSheet();
    var coord = this._coord(), h = "<h3>Play on</h3>";
    for (var i = 0; i < this._rooms.length; i++) {
      var r = this._rooms[i], rc = this._coordOf(r), mem = this._membersOf(rc), a = this._activeOf(rc), sub;
      if (!this._available(r)) sub = "Unavailable";
      else if (rc !== r) sub = "Grouped with " + this._roomName(rc);
      else if (mem.length > 1) sub = "Group of " + mem.length + (a && PLAYING[a.state] ? " · Playing" : "");
      else if (a && PLAYING[a.state]) sub = "Playing · " + (a.attributes.media_title || "");
      else if (a) sub = "Paused";
      else sub = "Idle";
      if (r.local) sub = "This display · " + sub;
      var on = rc === coord;
      h += '<div class="so' + (on ? " cur" : "") + (this._available(r) ? "" : " na") + '" role="button" data-act="target" data-i="' + i + '">' +
        '<ha-icon icon="' + (on ? "mdi:check-circle" : r.local ? "mdi:tablet-dashboard" : mem.length > 1 ? "mdi:speaker-multiple" : "mdi:speaker") + '"></ha-icon>' +
        '<div class="sx"><div>' + esc(this._roomName(r)) + '</div><div class="ss">' + esc(sub) + "</div></div></div>";
    }
    h += '<div class="so" role="button" data-act="target-group"><ha-icon icon="mdi:tune-vertical-variant"></ha-icon><div class="sx"><div>Group speakers…</div></div></div>';
    var el = document.createElement("div");
    el.className = "sheet";
    el.setAttribute("data-act", "sheet-close");
    el.innerHTML = '<div class="spn">' + h + "</div>";
    this._mainEl.appendChild(el);
    this._sheetEl = el;
  };

  EchoMediaCard.prototype._closeSheet = function () {
    if (this._sheetEl && this._sheetEl.parentNode) this._sheetEl.parentNode.removeChild(this._sheetEl);
    this._sheetEl = null;
  };

  // ---------- back to the home view when nothing is playing ----------

  EchoMediaCard.prototype._touch = function () { this._lastAct = Date.now(); };

  EchoMediaCard.prototype._otherMusicOn = function () {
    if (this._config.stay_while === "any") {
      return this._rooms.some(r => this._isPlaying(this._coordOf(r)));
    }
    return this._isPlaying(this._coord());
  };

  // Start a full idle period on either Stop or Pause, even after hours of playback.
  EchoMediaCard.prototype._trackPlayback = function (preferred) {
    const playing = this._isPlaying(this._coordOf(preferred));
    if (this._wasPlaying && !playing) this._touch();
    this._wasPlaying = playing;
    return playing;
  };

  EchoMediaCard.prototype._idleCheck = function () {
    if (!this.isConnected || !this._hass || this._hass.connected === false) return;
    const preferred = this._defaultRoom();
    const playing = this._trackPlayback(preferred);
    const elapsed = Date.now() - this._lastAct;
    if (this._vdrag || this._settingsEl) { this._touch(); return; }
    if (playing) {
      // Respect a manual speaker choice while the user is interacting.
      if (elapsed >= this._config.idle_timeout * 1000) {
        this._closeOverlays();
        this._manual = false;
        if (this._sel !== preferred.i) {
          this._sel = preferred.i;
          this._paint();
        }
        this._touch();
      }
      return;
    }
    if (this._otherMusicOn()) { this._touch(); return; }
    if (elapsed < this._config.idle_timeout * 1000) return;
    this._touch();
    if (window.location.pathname !== this._config.idle_path) navigate(this._config.idle_path);
  };

  EchoMediaCard.prototype._startIdle = function () {
    this._touch();
    if (this._idleT || !this._config.idle_timeout || !this._config.idle_path) return;
    this._idleT = setInterval(() => this._idleCheck(), 5000);
  };

  EchoMediaCard.prototype._stopIdle = function () {
    this._wasPlaying = false;
    if (this._idleT) { clearInterval(this._idleT); this._idleT = null; }
  };

  // ---------- timer badges on nav buttons (same behaviour as echo-weather-card) ----------

  EchoMediaCard.prototype._updateBadges = function () {
    var ES = window.EchoShow;
    if (ES && ES.timerBadges) ES.timerBadges(this);
  };

  // The big countdown over this page (echo-show-common's <echo-timer-overlay>). Hidden
  // while a panel (browse / speakers / queue) is open.
  EchoMediaCard.prototype._updateOverlay = function () {
    var el = this._ovEl;
    if (!el || !el.update) return;
    var b = this._config.buttons || [];
    for (var i = 0; i < b.length; i++) if (b[i].timers) { el.path = b[i].navigation_path || null; break; }
    el.update(this._hass);
  };

  EchoMediaCard._fixImg = fixImg;
  if (!customElements.get("echo-media-card")) customElements.define("echo-media-card", EchoMediaCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "echo-media-card",
    name: "Echo Media Card",
    description: "Full-screen Sonos now playing, grouping and browsing for wall tablets",
  });
  console.info("%c echo-media-card " + VERSION + " ", "background:#ff8a00;color:#000;border-radius:3px");
})();

/* ===== echo-climate-card.js ===== */
/*
 * echo-climate-card
 * Full-screen thermostat page for an Echo Show 8 kiosk, driven by the Echo Show climate
 * package (homeassistant/packages/echo_climate.yaml + echo_house.yaml):
 *  - Now: a horizontal scale with the room temperature and draggable heat/cool setpoints, what the
 *    system is doing and why (schedule, hold, away, smart recovery), hold lengths, comfort
 *    profiles, mode and fan, room sensors and today's schedule.
 *  - Schedule: the weekly program; tap a day to edit it (times on wheels, copy to days).
 *  - Comfort: the profiles' temperatures and which rooms each one follows, and options.
 *  - Insights: the last 24 hours, run time this week, learned recovery rates, the filter.
 *  - The house-mode pill (top left) shows Home / Night / Away / Vacation and opens a sheet
 *    to override presence when it acts up, and to set guests and vacation.
 *
 * Plain JavaScript. Run node build.js to bundle the cards and Focus styles.
 */
(function () {
  "use strict";

  var VERSION = "2.3.0";

  // An entity's name (EchoShow.entName, which also works without friendly_name).
  function entName(hass, id) { return window.EchoShow && window.EchoShow.entName ? window.EchoShow.entName(hass, id) : id; }
  function esc(s) {
    return String(s === undefined || s === null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function num(v) { var n = parseFloat(v); return isNaN(n) ? null : n; }
  function copy(o) { return JSON.parse(JSON.stringify(o === undefined ? null : o)); }
  function fmtT(v, unit) {
    if (v === null || v === undefined || isNaN(v)) return "–";
    var r = unit === "C" ? Math.round(v * 2) / 2 : Math.round(v);
    return String(r);
  }

  // ---------- which display is this? (same as the other cards) ----------
  function echoDisplayName() {
    if (window.EchoShow && window.EchoShow.displayName) return window.EchoShow.displayName();
    return Promise.resolve("");
  }
  function matchDisplay(devices, name) {
    if (!devices || !name) return null;
    var n = String(name).toLowerCase();
    for (var i = 0; i < devices.length; i++) {
      var mt = devices[i].match;
      if (mt && n.indexOf(String(mt).toLowerCase()) !== -1) return devices[i];
    }
    return null;
  }
  function navigate(path) {
    window.history.pushState(null, "", path);
    window.dispatchEvent(new Event("location-changed", { bubbles: true, composed: true }));
  }

  // ---------- profiles ----------
  var PMETA = {
    home: { name: "Home", icon: "mdi:home-outline", color: "#ffda97" },
    wake: { name: "Wake", icon: "mdi:weather-sunset-up", color: "#86dfd3" },
    sleep: { name: "Sleep", icon: "mdi:weather-night", color: "#a291ff" },
    away: { name: "Away", icon: "mdi:home-export-outline", color: "#5cc2ff" },
    vacation: { name: "Vacation", icon: "mdi:airplane", color: "#ff987a" },
  };
  var PORDER = ["home", "wake", "sleep", "away", "vacation"];
  var EXTRA_COLORS = ["#ff8fb1", "#9be15d", "#f6a5ff", "#7ee8fa"];
  function pmeta(key, profiles) {
    var m = PMETA[key] || {};
    var p = (profiles || {})[key] || {};
    var i = Object.keys(profiles || {}).indexOf(key);
    return {
      key: key,
      name: p.name || m.name || String(key || "").replace(/^./, function (c) { return c.toUpperCase(); }),
      icon: p.icon || m.icon || "mdi:thermostat",
      color: p.color || m.color || EXTRA_COLORS[(i < 0 ? 0 : i) % EXTRA_COLORS.length],
    };
  }
  var HEAT = "#ff7a3d", COOL = "#3aa8ff";
  var DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
  var DAY_NAME = { mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday" };
  var DAY_SHORT = { mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri", sat: "Sat", sun: "Sun" };
  function dayKey(d) { return DAYS[(d.getDay() + 6) % 7]; }
  function hm2min(t) { var p = String(t || "0:0").split(":"); return (parseInt(p[0], 10) || 0) * 60 + (parseInt(p[1], 10) || 0); }
  function min2hm(m) { m = ((m % 1440) + 1440) % 1440; var h = Math.floor(m / 60), mm = m % 60; return (h < 10 ? "0" : "") + h + ":" + (mm < 10 ? "0" : "") + mm; }
  function sortDay(list) { return (list || []).slice().sort(function (a, b) { return hm2min(a.t) - hm2min(b.t); }); }

  var HOLD_CHOICES = [
    { id: "next", label: "Next change" },
    { id: "2h", label: "2 hours" },
    { id: "4h", label: "4 hours" },
    { id: "permanent", label: "Permanent" },
  ];

  // ---------- styles ----------
  var STYLE = [
    ":host{display:block;height:100vh;width:100%;overflow:hidden;font-family:var(--es-font,var(--ha-font-family-body,Roboto,'Helvetica Neue',Arial,sans-serif));color:#fff;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;}",
    ".root{position:relative;height:100vh;width:100%;overflow:hidden;box-sizing:border-box;background:var(--es-bg,radial-gradient(110% 90% at 0% 0%,#223567 0%,rgba(34,53,103,0) 60%),radial-gradient(90% 80% at 100% 100%,#0d3b4f 0%,rgba(13,59,79,0) 60%),#0a1022);}",
    ".content{position:relative;height:100vh;box-sizing:border-box;padding:2vh 2.5vh;display:flex;flex-direction:column;}",
    "ha-icon{display:inline-flex;}",
    "[role=button]{cursor:pointer;}",
    "[role=button]:active{transform:scale(.96);}",
    /* top bar */
    ".top{flex:0 0 auto;display:flex;align-items:center;justify-content:center;position:relative;height:8vh;margin-bottom:1.6vh;}",
    ".seg{display:flex;padding:.6vh;border-radius:3.4vh;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.08);}",
    ".sg{position:relative;min-width:17vh;height:6.4vh;padding:0 2.4vh;border-radius:2.8vh;display:flex;align-items:center;justify-content:center;font-size:2.9vh;color:rgba(255,255,255,.66);box-sizing:border-box;}",
    ".sg ha-icon{--mdc-icon-size:3.1vh;width:3.1vh;height:3.1vh;margin-right:1vh;}",
    ".sg.sel{background:rgba(255,255,255,.16);color:#fff;box-shadow:0 .3vh 1vh rgba(0,0,0,.25);}",
    ".sg .bdg{position:absolute;top:1vh;right:1.2vh;width:1.2vh;height:1.2vh;border-radius:50%;background:#ff6b61;display:none;}",
    ".sg .bdg.on{display:block;}",
    ".house{position:absolute;left:0;top:.6vh;height:6.8vh;padding:0 2.6vh 0 1.4vh;border-radius:3.4vh;display:flex;align-items:center;gap:1.2vh;font-size:2.8vh;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.1);max-width:34vh;box-sizing:border-box;}",
    ".house .hi{width:5vh;height:5vh;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.12);flex:0 0 auto;}",
    ".house .hi ha-icon{--mdc-icon-size:3.2vh;width:3.2vh;height:3.2vh;}",
    ".house .ht{display:flex;flex-direction:column;line-height:1.1;min-width:0;}",
    ".house .ht small{font-size:1.9vh;opacity:.6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
    ".house.ovr{border-color:rgba(var(--es-acc-rgb,255,159,10),.7);background:rgba(var(--es-acc-rgb,255,159,10),.14);}",
    ".house.ovr small{color:var(--es-hi2,#ffc266);opacity:1;}",
    ".house.away .hi{background:rgba(92,194,255,.25);color:#9bdcff;}",
    ".house.vacation .hi{background:rgba(82,224,189,.25);color:#8ff0d6;}",
    ".house.night .hi{background:rgba(162,145,255,.25);color:#c9bfff;}",
    ".tright{position:absolute;right:0;top:.6vh;display:flex;gap:1.2vh;}",
    ".save{height:6.8vh;padding:0 3.4vh;border-radius:3.4vh;display:none;align-items:center;font-size:2.9vh;font-weight:500;background:linear-gradient(180deg,var(--es-acc1,#ffab2e),var(--es-acc2,#ff8a00));color:var(--es-on-acc,#1a1000);}",
    ".save.on{display:flex;}",
    ".undo{height:6.8vh;padding:0 2.8vh;border-radius:3.4vh;display:none;align-items:center;font-size:2.7vh;background:rgba(255,255,255,.1);}",
    ".undo.on{display:flex;}",
    /* panes */
    ".pane{position:relative;flex:1 1 auto;min-height:0;display:none;}",
    ".root[data-tab=now] .p-now,.root[data-tab=schedule] .p-sched,.root[data-tab=comfort] .p-comfort,.root[data-tab=insights] .p-ins{display:flex;}",
    ".panel{border-radius:3vh;background:linear-gradient(180deg,rgba(255,255,255,.075),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.09);box-sizing:border-box;}",
    ".lbl{font-size:2.1vh;letter-spacing:.12em;text-transform:uppercase;opacity:.5;}",
    /* ===== now ===== */
    ".p-now{gap:2.4vh;}",
    ".dialw{position:relative;flex:0 0 auto;width:72vh;height:100%;display:flex;align-items:center;justify-content:center;}",
    ".dial{position:relative;width:70vh;height:70vh;flex:0 0 auto;}",
    ".dial svg{position:absolute;left:0;top:0;width:100%;height:100%;touch-action:none;overflow:visible;}",
    ".glow{position:absolute;left:12%;top:12%;width:76%;height:76%;border-radius:50%;opacity:0;transition:opacity .8s,background .8s;pointer-events:none;}",
    ".dial.heating .glow{opacity:1;background:radial-gradient(circle,rgba(255,122,61,.42) 0%,rgba(255,122,61,.12) 45%,rgba(255,122,61,0) 70%);animation:ecc-breathe 3.6s ease-in-out infinite;}",
    ".dial.cooling .glow{opacity:1;background:radial-gradient(circle,rgba(58,168,255,.42) 0%,rgba(58,168,255,.12) 45%,rgba(58,168,255,0) 70%);animation:ecc-breathe 3.6s ease-in-out infinite;}",
    "@keyframes ecc-breathe{0%,100%{transform:scale(.94);}50%{transform:scale(1.04);}}",
    ".mid{position:absolute;left:20%;top:18%;width:60%;height:60%;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;}",
    ".act{font-size:2.5vh;letter-spacing:.16em;text-transform:uppercase;opacity:.7;display:flex;align-items:center;gap:.8vh;}",
    ".act ha-icon{--mdc-icon-size:2.8vh;width:2.8vh;height:2.8vh;}",
    ".heating .act{color:#ffb08a;opacity:1;}.cooling .act{color:#9fd4ff;opacity:1;}",
    ".big{font-size:21vh;font-weight:200;line-height:.95;letter-spacing:-.04em;font-variant-numeric:tabular-nums;position:relative;}",
    ".big sup{font-size:7vh;font-weight:300;position:absolute;top:2vh;margin-left:.4vh;opacity:.8;}",
    ".roomlbl{font-size:2.3vh;opacity:.6;margin-top:.4vh;white-space:nowrap;}",
    ".sps{display:flex;gap:1.2vh;margin-top:1.6vh;pointer-events:auto;}",
    ".sp{display:flex;align-items:center;gap:.8vh;height:6.4vh;padding:0 2vh;border-radius:3.2vh;font-size:3.4vh;font-variant-numeric:tabular-nums;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);}",
    ".sp small{font-size:1.9vh;letter-spacing:.1em;text-transform:uppercase;opacity:.7;}",
    ".sp.heat{color:#ffb08a;}.sp.cool{color:#9fd4ff;}",
    ".sp.heat.sel{background:rgba(255,122,61,.24);border-color:rgba(255,122,61,.8);}",
    ".sp.cool.sel{background:rgba(58,168,255,.24);border-color:rgba(58,168,255,.8);}",
    ".sp.pend{animation:ecc-pend 1s ease-in-out infinite;}",
    "@keyframes ecc-pend{50%{opacity:.55;}}",
    ".pm{position:absolute;bottom:4%;width:10vh;height:10vh;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.14);}",
    ".pm ha-icon{--mdc-icon-size:5.4vh;width:5.4vh;height:5.4vh;}",
    ".pm.minus{left:15%;}.pm.plus{right:15%;}",
    ".pm.off{opacity:.25;pointer-events:none;}",
    ".offmsg{font-size:3vh;opacity:.6;margin-top:1vh;}",
    /* right column */
    ".side{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:1.6vh;}",
    ".status{padding:2vh 2.6vh;display:flex;gap:2vh;align-items:center;}",
    ".status .si{flex:0 0 auto;width:8vh;height:8vh;border-radius:2.4vh;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.1);}",
    ".status .si ha-icon{--mdc-icon-size:4.6vh;width:4.6vh;height:4.6vh;}",
    ".status .st{flex:1 1 auto;min-width:0;}",
    ".status .t1{font-size:3.4vh;line-height:1.15;}",
    ".status .t2{font-size:2.4vh;opacity:.68;margin-top:.6vh;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
    ".status .t2 b{font-weight:500;opacity:1;color:#fff;}",
    ".resume{flex:0 0 auto;height:7.4vh;padding:0 3vh;border-radius:3.7vh;display:flex;align-items:center;gap:1vh;font-size:2.8vh;font-weight:500;background:linear-gradient(180deg,var(--es-acc1,#ffab2e),var(--es-acc2,#ff8a00));color:var(--es-on-acc,#1a1000);}",
    ".resume ha-icon{--mdc-icon-size:3.2vh;width:3.2vh;height:3.2vh;}",
    ".row{display:flex;align-items:center;gap:1.2vh;}",
    ".row .lbl{width:11vh;flex:0 0 auto;}",
    ".chips{display:flex;gap:1vh;flex:1 1 auto;min-width:0;}",
    ".chip{flex:1 1 0;min-width:0;height:6.6vh;padding:0 1.2vh;box-sizing:border-box;border-radius:3.3vh;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;gap:.8vh;font-size:2.5vh;white-space:nowrap;overflow:hidden;}",
    ".chip ha-icon{--mdc-icon-size:2.9vh;width:2.9vh;height:2.9vh;flex:0 0 auto;}",
    ".chip.sel{background:rgba(var(--es-acc-rgb,255,159,10),.2);border-color:rgba(var(--es-acc-rgb,255,159,10),.7);color:var(--es-hi2,#ffc266);}",
    ".chip.prof.sel{background:rgba(var(--pc-rgb),.2);border-color:rgba(var(--pc-rgb),.75);color:var(--pc);}",
    ".chip.dis{opacity:.35;pointer-events:none;}",
    ".chip.m-heat.sel{background:rgba(255,122,61,.22);border-color:rgba(255,122,61,.8);color:#ffb08a;}",
    ".chip.m-cool.sel{background:rgba(58,168,255,.22);border-color:rgba(58,168,255,.8);color:#9fd4ff;}",
    ".chip.m-heat_cool.sel{background:linear-gradient(90deg,rgba(255,122,61,.22),rgba(58,168,255,.22));border-color:rgba(255,255,255,.5);color:#fff;}",
    ".chip.m-off.sel{background:rgba(255,255,255,.2);border-color:rgba(255,255,255,.5);color:#fff;}",
    ".rooms{display:flex;gap:1.2vh;}",
    ".room{flex:1 1 0;min-width:0;padding:1.4vh 1.8vh;border-radius:2.4vh;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);}",
    ".room .rn{font-size:2vh;opacity:.6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center;gap:.6vh;}",
    ".room .rn ha-icon{--mdc-icon-size:2.2vh;width:2.2vh;height:2.2vh;}",
    ".room .rv{font-size:4.2vh;font-weight:300;font-variant-numeric:tabular-nums;line-height:1.15;}",
    ".room .rv small{font-size:2.1vh;opacity:.6;margin-left:1vh;font-weight:400;}",
    ".room.used{border-color:rgba(var(--es-acc-rgb,255,159,10),.55);}",
    ".room.used .rn{color:var(--es-hi2,#ffc266);opacity:.95;}",
    ".room.dead .rv{font-size:2.3vh;line-height:1.3;opacity:.55;padding-top:.7vh;}",
    /* today strip */
    ".today{position:relative;padding:1.4vh 2vh 1.2vh;}",
    ".tbar{position:relative;height:4.6vh;border-radius:1.4vh;overflow:hidden;background:rgba(255,255,255,.05);margin-top:1vh;}",
    ".tseg{position:absolute;top:0;bottom:0;display:flex;align-items:center;padding-left:1vh;box-sizing:border-box;font-size:2vh;color:rgba(0,0,0,.78);font-weight:500;white-space:nowrap;overflow:hidden;border-right:2px solid rgba(10,16,34,.6);}",
    ".tnow{position:absolute;top:-.6vh;bottom:-.6vh;width:.5vh;margin-left:-.25vh;background:#fff;border-radius:.3vh;box-shadow:0 0 1vh rgba(255,255,255,.8);}",
    ".tax{position:relative;height:2.4vh;margin-top:.6vh;font-size:1.8vh;opacity:.45;}",
    ".tax span{position:absolute;transform:translateX(-50%);white-space:nowrap;}.tax span:last-child{transform:translateX(-100%);}",
    /* ===== schedule ===== */
    ".p-sched{flex-direction:column;gap:1vh;}",
    ".sh{display:flex;align-items:flex-end;}",
    ".sh .dl{width:14vh;flex:0 0 auto;}",
    ".sh .ax{position:relative;flex:1 1 auto;height:2.6vh;font-size:1.9vh;opacity:.5;}",
    ".sh .ax span{position:absolute;transform:translateX(-50%);white-space:nowrap;}",
    ".srow{display:flex;align-items:center;flex:1 1 0;min-height:0;}",
    ".srow .dl{width:14vh;flex:0 0 auto;font-size:2.8vh;}",
    ".srow .dl.tdy{color:var(--es-hi,#ffb340);font-weight:500;}",
    ".sbar{position:relative;flex:1 1 auto;height:78%;border-radius:1.8vh;overflow:hidden;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.07);}",
    ".sseg{position:absolute;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;padding-left:1.2vh;box-sizing:border-box;color:rgba(0,0,0,.8);white-space:nowrap;overflow:hidden;border-right:2px solid rgba(10,16,34,.55);}",
    ".sseg b{font-size:2.2vh;font-weight:600;}.sseg i{font-style:normal;font-size:1.8vh;opacity:.75;}",
    ".sedit{width:7vh;flex:0 0 auto;display:flex;justify-content:flex-end;opacity:.5;}",
    ".sedit ha-icon{--mdc-icon-size:3.4vh;width:3.4vh;height:3.4vh;}",
    ".legend{display:flex;gap:2.4vh;justify-content:center;font-size:2.2vh;opacity:.8;padding-top:.4vh;}",
    ".legend span{display:flex;align-items:center;gap:.8vh;}",
    ".legend i{width:2vh;height:2vh;border-radius:.6vh;display:inline-block;}",
    /* day editor sheet */
    ".sheet{position:absolute;left:0;top:0;right:0;bottom:0;z-index:30;display:flex;align-items:center;justify-content:center;background:rgba(3,6,14,.62);}",
    ".sbox{width:92vw;max-height:94vh;box-sizing:border-box;display:flex;flex-direction:column;background:linear-gradient(180deg,var(--es-pan1,#1c2540),var(--es-pan2,#141b30));border:1px solid rgba(255,255,255,.1);border-radius:3.4vh;box-shadow:0 20px 60px rgba(0,0,0,.6);overflow:hidden;}",
    ".shd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:2.2vh 2.8vh 1vh;}",
    ".shd h2{margin:0;font-size:3.8vh;font-weight:500;}",
    ".sbtn{font-size:3.1vh;padding:1.4vh 2.6vh;border-radius:3.2vh;color:var(--es-hi,#ffb340);justify-self:start;}",
    ".sbtn.ok{justify-self:end;background:linear-gradient(180deg,var(--es-acc1,#ffab2e),var(--es-acc2,#ff8a00));color:var(--es-on-acc,#1a1000);font-weight:500;padding:1.4vh 3.6vh;}",
    ".sbtn.wait{opacity:.5;pointer-events:none;}",
    ".sbody{display:flex;gap:3vh;padding:1vh 3vh 2.6vh;min-height:0;}",
    ".plist{flex:0 0 46vh;display:flex;flex-direction:column;gap:1vh;overflow-y:auto;max-height:62vh;touch-action:pan-y;}",
    /* Kiosk Satellite's Disable scrolling (2026.11.1+) adds *{touch-action:pinch-zoom !important} to every shadow root: keep our lists scrollable. */
    ".plist,.plist *{touch-action:pan-y !important;}",
    ".pitem{display:flex;align-items:center;gap:1.4vh;padding:1.2vh 1.6vh;border-radius:2.2vh;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);}",
    ".pitem.sel{background:rgba(var(--es-acc-rgb,255,159,10),.16);border-color:rgba(var(--es-acc-rgb,255,159,10),.65);}",
    ".pitem .pt{font-size:4vh;font-weight:300;font-variant-numeric:tabular-nums;width:17vh;}",
    ".pitem .pt small{font-size:2.2vh;margin-left:.6vh;}",
    ".pitem .pp{flex:1 1 auto;display:flex;align-items:center;gap:.8vh;font-size:2.7vh;}",
    ".pitem .pp i{width:1.8vh;height:1.8vh;border-radius:50%;display:inline-block;}",
    ".pitem .px{width:6vh;height:6vh;display:flex;align-items:center;justify-content:center;color:#ff6961;}",
    ".pitem .px ha-icon{--mdc-icon-size:3.6vh;width:3.6vh;height:3.6vh;}",
    ".padd{display:flex;align-items:center;justify-content:center;gap:1vh;height:7vh;border-radius:2.2vh;border:1px dashed rgba(255,255,255,.25);font-size:2.7vh;opacity:.85;flex:0 0 auto;}",
    ".pedit{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:2.2vh;}",
    ".pedit .wheels{display:flex;justify-content:center;gap:1vh;position:relative;--ww:13vh;--wrow:7vh;--wfs:5vh;}",
    ".wheels::before{content:'';position:absolute;left:0;right:0;top:50%;height:var(--wrow,6.6vh);margin-top:calc(var(--wrow,6.6vh) / -2);border-radius:1.8vh;background:rgba(255,255,255,.1);pointer-events:none;}",
    ".wheel{position:relative;height:calc(var(--wrow,6.6vh) * 5);width:var(--ww,13vh);touch-action:none;cursor:ns-resize;overflow:hidden;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 30%,#000 70%,transparent 100%);mask-image:linear-gradient(180deg,transparent 0,#000 30%,#000 70%,transparent 100%);}",
    ".wi{position:absolute;left:0;right:0;top:40%;height:var(--wrow,6.6vh);line-height:var(--wrow,6.6vh);text-align:center;font-size:var(--wfs,4.4vh);font-variant-numeric:tabular-nums;color:white;will-change:transform,opacity;}",
    ".wheel.ampm{width:11vh;}",
    ".pchips{display:flex;flex-wrap:wrap;gap:1vh;}",
    ".pchips .chip{flex:0 0 auto;min-width:15vh;}",
    ".copy{display:flex;align-items:center;gap:1vh;flex-wrap:wrap;}",
    ".dchip{width:6.6vh;height:6.6vh;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:2.6vh;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.1);}",
    ".dchip.on{background:var(--es-acc,#ff9f0a);border-color:transparent;color:var(--es-on-acc,#1a1000);font-weight:500;}",
    ".dchip.self{opacity:.35;pointer-events:none;}",
    ".copy .chip{flex:0 0 auto;height:5.8vh;font-size:2.3vh;}",
    /* ===== comfort ===== */
    ".p-comfort{flex-direction:column;gap:1.8vh;}",
    ".profs{display:flex;gap:1.6vh;flex:1 1 auto;min-height:0;}",
    ".pcard{flex:1 1 0;min-width:0;display:flex;flex-direction:column;gap:1.4vh;padding:2vh;border-top:.6vh solid var(--pc);}",
    ".pcard .ph{display:flex;align-items:center;gap:1vh;font-size:3vh;color:var(--pc);}",
    ".pcard .ph ha-icon{--mdc-icon-size:3.4vh;width:3.4vh;height:3.4vh;}",
    ".stp{display:flex;align-items:center;justify-content:space-between;}",
    ".stp .sl{font-size:1.9vh;letter-spacing:.1em;text-transform:uppercase;opacity:.6;}",
    ".stp .sv{font-size:5.4vh;font-weight:300;font-variant-numeric:tabular-nums;line-height:1;}",
    ".stp.heat .sv{color:#ffb08a;}.stp.cool .sv{color:#9fd4ff;}",
    ".stp .pmb{display:flex;gap:.8vh;}",
    ".stp .pmb div{width:6vh;height:6vh;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.1);}",
    ".stp .pmb ha-icon{--mdc-icon-size:3.4vh;width:3.4vh;height:3.4vh;}",
    ".pcard .rs{display:flex;flex-wrap:wrap;gap:.8vh;margin-top:auto;}",
    ".pcard .rs .chip{flex:0 0 auto;height:5vh;font-size:2.1vh;padding:0 1.4vh;}",
    ".opts{display:flex;gap:1.6vh;flex:0 0 auto;}",
    ".opt{flex:1 1 0;min-width:0;display:flex;align-items:center;gap:1.6vh;padding:1.8vh 2.2vh;}",
    ".opt .ot{flex:1 1 auto;min-width:0;}",
    
    ".opt .o1{font-size:2.5vh;line-height:1.15;}.opt .o2{font-size:1.9vh;opacity:.6;margin-top:.4vh;line-height:1.3;}",
    ".tg{flex:0 0 auto;position:relative;width:11vh;height:6.6vh;border-radius:3.3vh;background:rgba(255,255,255,.18);transition:background .2s;}",
    ".tg::after{content:'';position:absolute;top:.6vh;left:.6vh;width:5.4vh;height:5.4vh;border-radius:50%;background:#fff;box-shadow:0 .3vh .8vh rgba(0,0,0,.35);transition:transform .2s;}",
    ".tg.on{background:#34c759;}.tg.on::after{transform:translateX(4.4vh);}",
    ".opt.wide{flex:2.3 1 0;}",
    ".opt .chips .chip{height:5.8vh;font-size:2.2vh;padding:0 .8vh;}",
    /* ===== insights ===== */
    ".p-ins{gap:1.8vh;}",
    ".chart{flex:1.55 1 0;min-width:0;display:flex;flex-direction:column;padding:2vh 2.4vh;}",
    ".chart .ch{display:flex;align-items:center;gap:2.4vh;}",
    ".chart .ch .lbl{flex:1 1 auto;}",
    ".key{display:flex;align-items:center;gap:.8vh;font-size:1.9vh;opacity:.8;}",
    ".key i{width:2.4vh;height:.6vh;border-radius:.3vh;display:inline-block;}",
    ".chart svg{flex:1 1 auto;width:100%;min-height:0;margin-top:1vh;}",
    ".icol{flex:1 1 0;min-width:0;display:flex;flex-direction:column;gap:1.6vh;}",
    ".ibox{padding:1.8vh 2.2vh;}",
    ".bars{display:flex;align-items:flex-end;gap:1.2vh;height:16vh;margin-top:1.4vh;}",
    ".bar{flex:1 1 0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:.4vh;}",
    ".bar .bs{width:70%;display:flex;flex-direction:column-reverse;border-radius:.8vh;overflow:hidden;min-height:.4vh;background:rgba(255,255,255,.06);}",
    ".bar .bh{background:" + HEAT + ";}.bar .bc{background:" + COOL + ";}",
    ".bar .bl{font-size:1.8vh;opacity:.55;}",
    ".bar .bv{font-size:1.7vh;opacity:.75;font-variant-numeric:tabular-nums;}",
    ".bar.today .bl{color:var(--es-hi,#ffb340);opacity:1;}",
    ".ist{display:flex;gap:2vh;margin-top:1vh;}",
    ".ist div{flex:1 1 0;}",
    ".ist b{display:block;font-size:4vh;font-weight:300;font-variant-numeric:tabular-nums;}",
    ".ist span{font-size:1.9vh;opacity:.6;}",
    ".fbar{position:relative;height:2.2vh;border-radius:1.1vh;background:rgba(255,255,255,.08);overflow:hidden;margin:1.2vh 0 1vh;}",
    ".fbar div{position:absolute;left:0;top:0;bottom:0;border-radius:1.1vh;background:linear-gradient(90deg,#34c759,#ffd60a,#ff6b61);}",
    ".frow{display:flex;align-items:center;gap:1.6vh;font-size:2.3vh;}",
    ".frow .ft{flex:1 1 auto;opacity:.75;}",
    ".fdone{white-space:nowrap;flex:0 0 auto;height:6vh;padding:0 2.4vh;border-radius:3vh;display:flex;align-items:center;font-size:2.4vh;background:rgba(255,255,255,.12);}",
    ".fdone.due{background:linear-gradient(180deg,var(--es-acc1,#ffab2e),var(--es-acc2,#ff8a00));color:var(--es-on-acc,#1a1000);font-weight:500;}",
    ".loading{display:flex;align-items:center;justify-content:center;flex:1 1 auto;opacity:.45;font-size:2.6vh;}",
    /* house sheet */
    ".hbox{width:84vw;}",
    ".hb{display:flex;gap:3vh;padding:1vh 3vh 3vh;}",
    ".hcol{flex:1 1 0;min-width:0;display:flex;flex-direction:column;gap:2vh;}",
    ".hnow{display:flex;align-items:center;gap:2vh;}",
    ".hnow .hi{width:11vh;height:11vh;border-radius:3vh;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.1);}",
    ".hnow .hi ha-icon{--mdc-icon-size:6.4vh;width:6.4vh;height:6.4vh;}",
    ".hnow b{display:block;font-size:4.6vh;font-weight:400;}",
    ".hnow span{font-size:2.5vh;opacity:.65;}",
    ".people{display:flex;flex-direction:column;gap:1vh;}",
    ".person{display:flex;align-items:center;gap:1.4vh;font-size:2.8vh;padding:1.2vh 1.6vh;border-radius:2vh;background:rgba(255,255,255,.05);}",
    ".person ha-icon{--mdc-icon-size:3.4vh;width:3.4vh;height:3.4vh;opacity:.8;}",
    ".person .ps{margin-left:auto;font-size:2.3vh;opacity:.7;}",
    ".person.home .ps{color:#7ff09a;opacity:1;}",
    ".person.unknown .ps{color:#ffd60a;opacity:1;}",
    ".hrow{display:flex;align-items:center;gap:1.6vh;}",
    ".hrow .ot{flex:1 1 auto;}",
    ".hrow .o1{font-size:2.8vh;}.hrow .o2{font-size:2vh;opacity:.6;margin-top:.3vh;}",
    ".hnote{font-size:2.1vh;line-height:1.35;opacity:.55;}",
    /* toast */
    ".toast{position:absolute;left:50%;bottom:16vh;z-index:40;transform:translate(-50%,2vh);max-width:80vw;padding:2vh 3.2vh;border-radius:2.4vh;background:rgba(20,24,38,.96);border:1px solid rgba(255,255,255,.14);font-size:2.8vh;line-height:1.3;opacity:0;pointer-events:none;transition:opacity .25s,transform .25s;box-shadow:0 1vh 3vh rgba(0,0,0,.5);}",
    ".toast.on{opacity:1;transform:translate(-50%,0);}",
    /* navigation buttons */
    ".btns{display:flex;gap:1.5vh;margin-top:2vh;height:9vh;flex:0 0 auto;}",
    ".btn{flex:1 1 0;border-radius:1.6vh;background:rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;}",
    ".btn.active{background:rgba(255,255,255,.24);}",
    ".btn ha-icon{--mdc-icon-size:5vh;width:5vh;height:5vh;color:rgba(255,255,255,.9);}",
    ".btn .bdg{margin-left:1.2vh;font-size:3.8vh;line-height:1;font-variant-numeric:tabular-nums;color:var(--es-hi,#ffb340);white-space:nowrap;}",
    ".btn .bdg:empty{display:none;}",
    ".btn .bdg.done{color:#ff6b61;animation:ecc-blink 1s steps(1) infinite;}",
    "@keyframes ecc-blink{50%{opacity:.25;}}",
  ].join("");

  var TABS = [
    { id: "now", icon: "mdi:thermostat", label: "Now" },
    { id: "schedule", icon: "mdi:calendar-week", label: "Schedule" },
    { id: "comfort", icon: "mdi:tune-variant", label: "Comfort" },
    { id: "insights", icon: "mdi:chart-timeline-variant", label: "Insights" },
  ];

  function hexRgb(h) {
    var m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(h || "");
    return m ? parseInt(m[1], 16) + "," + parseInt(m[2], 16) + "," + parseInt(m[3], 16) : "255,255,255";
  }

  // ---------- the card ----------
  function EchoClimateCard() {
    var self = Reflect.construct(HTMLElement, [], new.target || EchoClimateCard);
    self._hass = null;
    self._draft = null;          // setpoints being dragged / waiting for the thermostat
    self._sel = null;            // which setpoint the +/- buttons change: "heat" | "cool"
    self._tab = null;
    ["touchstart", "touchmove", "touchend", "touchcancel"].forEach(function (type) {
      self.addEventListener(type, function (ev) { ev.stopPropagation(); }, { passive:true });
    });
    return self;
  }
  EchoClimateCard.prototype = Object.create(HTMLElement.prototype);
  EchoClimateCard.prototype.constructor = EchoClimateCard;
  Object.setPrototypeOf(EchoClimateCard, HTMLElement);

  EchoClimateCard.prototype.setConfig = function (config) {
    if (!config || !config.entity) throw new Error("echo-climate-card: set entity (your climate.* thermostat)");
    this._raw = config;
    this._apply(null);
    if (!this._devL) {   // this display's device (area, timers) becomes known after the first render
      this._devL = true;
      var me = this;
      window.addEventListener("echo-show-device", function () { if (me._hass) { me._sig = ""; me.hass = me._hass; } });
    }
    var self = this;
    echoDisplayName().then(function (name) {
      var prof = matchDisplay(config.devices, name);
      if (prof) { self._apply(prof); self._sig = ""; if (self._built && self._hass) self._update(); }
    });
  };

  EchoClimateCard.prototype._apply = function (prof) {
    var c = {}, k;
    for (k in this._raw) c[k] = this._raw[k];
    if (prof) for (k in prof) if (k !== "match") c[k] = prof[k];
    this._config = {
      entity: c.entity,
      plan: c.plan || "sensor.echo_climate_plan",
      settings: c.settings || "sensor.echo_climate_settings",
      house: c.house || "sensor.echo_house_mode",
      house_settings: c.house_settings || "sensor.echo_house_settings",
      hold_script: c.hold_script || "echo_climate_hold",
      set_script: c.set_script || "echo_climate_set",
      house_script: c.house_script || "echo_house_set",
      outdoor: c.outdoor || null,
      buttons: c.buttons || [],
      idle_timeout: c.idle_timeout !== undefined ? c.idle_timeout : 0,
      idle_path: c.idle_path || null,
      tabs: c.tabs || ["now", "schedule", "comfort", "insights"],
    };
  };

  EchoClimateCard.prototype.getCardSize = function () { return 12; };

  Object.defineProperty(EchoClimateCard.prototype, "hass", {
    set: function (hass) {
      this._hass = hass;
      if (!this._config) return;
      if (!this._built) this._build();
      this._update();
      if (this._settingsEl) this._settingsEl.hass = hass;
    },
    get: function () { return this._hass; },
  });

  EchoClimateCard.prototype.connectedCallback = function () {
    if(this._onTheme)window.addEventListener("echo-show-prefs",this._onTheme);
    if (this._built) this._update();
    this._startIdle();
  };
  EchoClimateCard.prototype.disconnectedCallback = function () {
    window.removeEventListener("echo-show-prefs",this._onTheme);
    this._stopIdle();
    this._closeSheet();
    if (window.EchoShow && window.EchoShow.timerBadgesDetach) window.EchoShow.timerBadgesDetach(this);
    if (this._settingsEl) this._settingsEl.close();
  };

  // ---------- state helpers ----------
  EchoClimateCard.prototype._st = function (id) { return id && this._hass ? this._hass.states[id] : null; };
  EchoClimateCard.prototype._plan = function () {
    var s = this._st(this._config.plan);
    return s && s.attributes && s.attributes.plan && typeof s.attributes.plan === "object" ? s.attributes.plan : {};
  };
  EchoClimateCard.prototype._store = function () {
    var s = this._st(this._config.settings);
    return s ? s.attributes || {} : {};
  };
  EchoClimateCard.prototype._unit = function () {
    var c = this._st(this._config.entity);
    var u = this._hass && this._hass.config && this._hass.config.unit_system ? this._hass.config.unit_system.temperature : null;
    if (u) return /C/.test(u) ? "C" : "F";
    return c && c.attributes.max_temp > 45 ? "F" : "C";
  };
  EchoClimateCard.prototype._step = function () {
    var c = this._st(this._config.entity);
    var o = this._store().options || {};
    return (c && c.attributes.target_temp_step) || o.step || (this._unit() === "C" ? 0.5 : 1);
  };
  EchoClimateCard.prototype._diff = function () {
    var o = this._store().options || {};
    return o.differential || (this._unit() === "C" ? 1.5 : 3);
  };
  EchoClimateCard.prototype._h24 = function () {
    var l = this._hass && this._hass.locale;
    if (l && l.time_format === "24") return true;
    if (l && l.time_format === "12") return false;
    try { return !/[ap]m/i.test(new Date(2020, 0, 1, 15).toLocaleTimeString(l && l.language || undefined)); } catch (e) { return false; }
  };
  EchoClimateCard.prototype._fmtTime = function (d, short) {
    if (!(d instanceof Date)) d = new Date(d);
    if (isNaN(d)) return "";
    var h = d.getHours(), m = d.getMinutes();
    if (this._h24()) return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m;
    var ap = h >= 12 ? "PM" : "AM";
    h = h % 12; if (h === 0) h = 12;
    if (short && m === 0) return h + " " + ap;
    return h + ":" + (m < 10 ? "0" : "") + m + " " + ap;
  };
  EchoClimateCard.prototype._fmtHM = function (hm, short) {
    var d = new Date(2020, 0, 1); var m = hm2min(hm);
    d.setHours(Math.floor(m / 60), m % 60, 0, 0);
    return this._fmtTime(d, short);
  };
  // "8:30 AM", "tomorrow 6:30 AM", "Sat 7:30 AM"
  EchoClimateCard.prototype._fmtWhen = function (iso) {
    var d = new Date(iso);
    if (isNaN(d)) return "";
    var now = new Date();
    var day0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    var dd = Math.floor((new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() - day0) / 864e5);
    var t = this._fmtTime(d);
    if (dd === 0) return t;
    if (dd === 1) return "tomorrow " + t;
    return DAY_SHORT[dayKey(d)] + " " + t;
  };

  EchoClimateCard.prototype._call = function (script, data) {
    var self = this;
    return this._hass.callService("script", script, data).catch(function (e) {
      self._toast("Couldn't reach Home Assistant: " + (e && e.message ? e.message : "error"));
      throw e;
    });
  };

  // ---------- DOM ----------
  EchoClimateCard.prototype._build = function () {
    var root = this.shadowRoot || this.attachShadow({ mode: "open" });
    var cfg = this._config, buttons = cfg.buttons;
    var btnHtml = "";
    for (var i = 0; i < buttons.length; i++) {
      btnHtml += '<div class="btn' + (buttons[i].active ? " active" : "") + '" role="button" data-i="' + i + '"><ha-icon icon="' + esc(buttons[i].icon || "mdi:help") + '"></ha-icon>' +
        (buttons[i].timers ? '<span class="bdg" data-i="' + i + '"></span>' : "") + "</div>";
    }
    var seg = "";
    TABS.forEach(function (t) {
      if (cfg.tabs.indexOf(t.id) === -1) return;
      seg += '<div class="sg" role="button" data-tab="' + t.id + '"><ha-icon icon="' + t.icon + '"></ha-icon>' + t.label + '<span class="bdg"></span></div>';
    });
    root.innerHTML = "<style>" + STYLE + EchoFocus.css.base + EchoFocus.css.climate + "</style>" +
      '<div class="root climate"><div class="content">' +
      '<div class="top"><button class="sectionBack" aria-label="Back to thermostat">' + EchoFocus.icon("arrow-left") + '</button><strong class="sectionTitle"></strong><div class="house" role="button"></div>' +
      (cfg.tabs.length > 1 ? '<div class="seg">' + seg + "</div>" : "") +
      '<div class="tright"><div class="undo" role="button">Undo</div><div class="save" role="button">Save</div></div></div>' +
      '<div class="pane p-now"></div><div class="pane p-sched"></div><div class="pane p-comfort"></div><div class="pane p-ins"></div>' +
      (buttons.length ? '<div class="btns">' + btnHtml + "</div>" : "") +
      '</div><echo-timer-overlay hidden auto-pos="top-right"></echo-timer-overlay><div class="toast"></div></div>';
    this._rootEl = root.querySelector(".root");
    EchoFocus.navigation(root, buttons);
    this._onTheme=()=>{if(this._hass&&this._tab==="now")EchoFocus.backdrop(this);};
    window.addEventListener("echo-show-prefs",this._onTheme);
    this._houseEl = root.querySelector(".house");
    this._nowEl = root.querySelector(".p-now");
    this._schedEl = root.querySelector(".p-sched");
    this._comfEl = root.querySelector(".p-comfort");
    this._insEl = root.querySelector(".p-ins");
    this._toastEl = root.querySelector(".toast");
    this._saveEl = root.querySelector(".save");
    this._undoEl = root.querySelector(".undo");
    this._ovEl = root.querySelector("echo-timer-overlay");
    var self = this;

    root.addEventListener("pointerdown", function () { self._touch(); }, true);
    var segEl = root.querySelector(".seg");
    if (segEl) segEl.addEventListener("click", function (ev) {
      var t = ev.target.closest ? ev.target.closest(".sg") : null;
      if (t) self._setTab(t.getAttribute("data-tab"), true);
    });
    root.querySelector(".sectionBack").onclick = () => {
      if (this._optionsOpen) {
        this._optionsOpen = false;
        this._renderComfort();
      } else this._setTab(this._config.tabs.includes("now") ? "now" : this._config.tabs[0], true);
    };
    this._houseEl.addEventListener("click", function () { self._openHouse(); });
    this._saveEl.addEventListener("click", function () { self._saveComfort(); });
    this._undoEl.addEventListener("click", function () { self._comfDraft = null; self._renderComfort(); });

    this._nowEl.addEventListener("click", function (ev) { self._nowClick(ev); });
    this._bindDial();
    this._schedEl.addEventListener("click", function (ev) {
      var t = ev.target.closest ? ev.target.closest("[data-day]") : null;
      if (t) self._openDay(t.getAttribute("data-day"));
    });
    this._comfEl.addEventListener("click", function (ev) { self._comfClick(ev); });
    this._insEl.addEventListener("click", function (ev) {
      var t = ev.target.closest ? ev.target.closest("[data-a]") : null;
      if (t && t.getAttribute("data-a") === "filter") self._filterDone();
    });

    var btnEls = root.querySelectorAll(".btn");
    for (var b = 0; b < btnEls.length; b++) {
      btnEls[b].addEventListener("click", function (ev) {
        self._buttonTap(buttons[parseInt(ev.currentTarget.getAttribute("data-i"), 10)]);
      });
    }
    this._built = true;
    var p = window.EchoShow && window.EchoShow.prefs ? window.EchoShow.prefs.get("climate_tab") : null;
    this._setTab(p || cfg.tabs[0], false);
  };

  EchoClimateCard.prototype._buttonTap = function (btn) {
    if (!btn) return;
    if (btn.action === "settings" || btn.action === "timer-settings") {
      if (window.EchoShow && window.EchoShow.openSettings) window.EchoShow.openSettings(this, {});
    } else if (btn.navigation_path) navigate(btn.navigation_path);
    else if (btn.url) window.open(btn.url, "_self");
  };

  EchoClimateCard.prototype._setTab = function (id, user) {
    if (this._config.tabs.indexOf(id) === -1) id = this._config.tabs[0];
    if (user && window.EchoShow && window.EchoShow.prefs) window.EchoShow.prefs.set("climate_tab", id);
    this._tab = id;
    this._optionsOpen = false;
    this._rootEl.querySelector(".sectionTitle").textContent = {schedule:"Weekly schedule",comfort:"Comfort profiles",insights:"Insights"}[id] || "";
    this._chooser = "";
    this._rootEl.setAttribute("data-tab", id);
    var sgs = this.shadowRoot.querySelectorAll(".sg");
    for (var i = 0; i < sgs.length; i++) {
      var on = sgs[i].getAttribute("data-tab") === id;
      if (on !== sgs[i].classList.contains("sel")) sgs[i].classList.toggle("sel");
    }
    this._sig = "";
    this._paintTopRight();
    this._update();
    if (id === "insights") this._loadHistory(false);
  };

  EchoClimateCard.prototype._toast = function (msg) {
    var el = this._toastEl;
    if (!el) return;
    el.textContent = msg;
    el.classList.add("on");
    clearTimeout(this._toastT);
    this._toastT = setTimeout(function () { el.classList.remove("on"); }, 3200);
  };

  // ---------- updates ----------
  EchoClimateCard.prototype._update = function () {
    if (!this._hass || !this._built) return;
    var c = this._st(this._config.entity);
    var pl = this._st(this._config.plan), se = this._st(this._config.settings);
    var ho = this._st(this._config.house), hs = this._st(this._config.house_settings);
    var store = this._store(), rooms = store.rooms || [];
    var sig = [EchoShow.theme().id,this._st("sun.sun")?.last_updated,c && c.last_updated, pl && pl.last_updated, se && se.last_updated, ho && ho.last_updated, hs && hs.last_updated, this._tab, Math.floor(Date.now() / 60000)];
    for (var i = 0; i < rooms.length; i++) {
      var r = this._st(rooms[i].entity), rh = this._st(rooms[i].humidity);
      sig.push(r ? r.state : "", rh ? rh.state : "");
    }
    var od = this._st(this._config.outdoor); sig.push(od ? od.last_updated : "");
    var ps = this._hass.states;
    if (this._hass.echoIndex) {
      for (const id of this._hass.echoIndex.people) sig.push(id + ps[id].state);
    } else {
      for (var k in ps) if (k.indexOf("person.") === 0) sig.push(k + ps[k].state);
    }
    sig = sig.join("|");
    this._updateBadges();
    this._updateOverlay();
    if (sig === this._sig) return;
    this._sig = sig;
    // a draft is done once the thermostat reports it (or after a while)
    if (this._draft && !this._draft.dragging && Date.now() - this._draft.at > 2500 && c) {
      var a = c.attributes, dr = this._draft, done = Date.now() - dr.at > 15000;
      if (c.state === "heat_cool" && a.target_temp_low === dr.low && a.target_temp_high === dr.high) done = true;
      if (c.state === "heat" && a.temperature === dr.low) done = true;
      if (c.state === "cool" && a.temperature === dr.high) done = true;
      if (done) this._draft = null;
    }
    this._paintHouse();
    if (this._houseSheet) this._paintHouseSheet();
    if (this._tab === "now") this._renderNow();
    else if (this._tab === "schedule") this._renderSched();
    else if (this._tab === "comfort") this._renderComfort();
    else if (this._tab === "insights") this._renderIns();
    this._paintTabBadges();
  };

  EchoClimateCard.prototype._paintTabBadges = function () {
    var f = this._store().filter || {};
    var due = (f.hours || 0) >= (f.limit || 300);
    var el = this.shadowRoot.querySelector('.sg[data-tab="insights"] .bdg');
    if (el && due !== el.classList.contains("on")) el.classList.toggle("on");
  };

  // ---------- house pill + sheet ----------
  var HOUSE = {
    home: { icon: "mdi:home", name: "Home" },
    night: { icon: "mdi:weather-night", name: "Night" },
    away: { icon: "mdi:home-export-outline", name: "Away" },
    vacation: { icon: "mdi:airplane", name: "Vacation" },
  };

  EchoClimateCard.prototype._paintHouse = function () {
    var h = this._st(this._config.house);
    var el = this._houseEl;
    if (!h) { el.style.display = "none"; return; }
    el.style.display = "";
    var m = HOUSE[h.state] || { icon: "mdi:home-question-outline", name: h.state };
    var a = h.attributes || {};
    var sub = a.override && a.override !== "auto" ? "Set by hand" : a.source === "vacation" ? "Vacation mode" : (a.reason || "Automatic");
    var html = '<div class="hi"><ha-icon icon="' + m.icon + '"></ha-icon></div><div class="ht">' + esc(m.name) + "<small>" + esc(sub) + "</small></div>";
    if (html !== this._houseHtml) { el.innerHTML = html; this._houseHtml = html; }
    el.className = "house " + h.state + (a.override && a.override !== "auto" ? " ovr" : "");
  };

  EchoClimateCard.prototype._openHouse = function () {
    if (!this._st(this._config.house)) return;
    this._closeSheet();
    var sh = document.createElement("div");
    sh.className = "sheet";
    sh.innerHTML = '<div class="sbox hbox"><div class="shd"><div></div><h2>House mode</h2><div class="sbtn ok" role="button" data-h="close">Done</div></div><div class="hb"></div></div>';
    var self = this;
    sh.addEventListener("click", function (ev) {
      if (ev.target === sh) { self._closeSheet(); return; }
      var t = ev.target.closest ? ev.target.closest("[data-h]") : null;
      if (!t) return;
      var a = t.getAttribute("data-h"), v = t.getAttribute("data-v");
      if (a === "close") self._closeSheet();
      else if (a === "ovr") self._call(self._config.house_script, { override: v });
      else if (a === "until") self._call(self._config.house_script, { override_until: v });
      else if (a === "guests" || a === "vacation" || a === "night") {
        var hs = self._st(self._config.house_settings), d = {};
        var cur = hs && hs.attributes ? hs.attributes[a] : false;
        d[a] = a === "night" ? cur === false : cur !== true;
        self._call(self._config.house_script, d);
      }
    });
    this._rootEl.appendChild(sh);
    this._houseSheet = sh;
    this._paintHouseSheet();
  };

  EchoClimateCard.prototype._paintHouseSheet = function () {
    var sh = this._houseSheet;
    if (!sh) return;
    var h = this._st(this._config.house), hs = this._st(this._config.house_settings);
    if (!h) return;
    var a = h.attributes || {}, s = hs ? hs.attributes || {} : {};
    var m = HOUSE[h.state] || { icon: "mdi:home", name: h.state };
    var ov = s.override || a.override || "auto", until = s.override_until || a.override_until || "manual";
    var people = [].concat(a.people_home || [], a.people_away || [], a.people_unknown || []);
    var self = this;
    var ppl = people.map(function (id) {
      var p = self._st(id), st = p ? p.state : "unknown";
      var cls = st === "home" ? "home" : (st === "unknown" || st === "unavailable") ? "unknown" : "away";
      var label = st === "home" ? "Home" : cls === "unknown" ? "Location unknown" : st === "not_home" ? "Away" : st;
      return '<div class="person ' + cls + '"><ha-icon icon="mdi:account' + (cls === "home" ? "" : "-outline") + '"></ha-icon>' +
        esc(entName(self._hass, id)) + '<span class="ps">' + esc(label) + "</span></div>";
    }).join("");
    var chip = function (attr, v, label, cur, icon) {
      return '<div class="chip' + (cur === v ? " sel" : "") + '" role="button" data-h="' + attr + '" data-v="' + v + '">' + (icon ? '<ha-icon icon="' + icon + '"></ha-icon>' : "") + label + "</div>";
    };
    var untilRow = "";
    if (ov === "away") untilRow = '<div class="row"><div class="chips">' + chip("until", "arrival", "Until someone gets home", until) + chip("until", "manual", "Until I switch back", until) + "</div></div>";
    if (ov === "home") untilRow = '<div class="row"><div class="chips">' + chip("until", "manual", "Until I switch back", until) + chip("until", "departure", "Until everyone leaves", until) + "</div></div>";
    var tg = function (attr, on, t1, t2) {
      return '<div class="hrow"><div class="ot"><div class="o1">' + t1 + '</div><div class="o2">' + t2 + '</div></div><div class="tg' + (on ? " on" : "") + '" role="button" data-h="' + attr + '"></div></div>';
    };
    var html = '<div class="hcol"><div class="hnow"><div class="hi"><ha-icon icon="' + m.icon + '"></ha-icon></div><div><b>' + esc(m.name) + "</b><span>" + esc(a.reason || "") + "</span></div></div>" +
      '<div class="lbl">People</div><div class="people">' + (ppl || '<div class="hnote">No people found. Add person entities in Home Assistant.</div>') + "</div>" +
      (a.people_unknown && a.people_unknown.length ? '<div class="hnote">Someone’s location is unknown, so they count as away. If that’s wrong, use Home below until it’s fixed.</div>' : "") +
      '</div><div class="hcol"><div class="lbl">Presence</div><div class="row"><div class="chips">' +
      chip("ovr", "auto", "Automatic", ov, "mdi:account-switch-outline") + chip("ovr", "home", "Home", ov, "mdi:home") + chip("ovr", "away", "Away", ov, "mdi:home-export-outline") +
      "</div></div>" + untilRow +
      '<div class="hnote">Automatic follows who is home. Home or Away overrides it when presence detection gets it wrong.</div>' +
      tg("guests", s.guests === true, "Guests are home", "Counts as home even when nobody’s phone is") +
      tg("vacation", s.vacation === true, "Vacation", "Deep energy savings until you turn it off") +
      tg("night", s.night !== false, "Night mode", "Home becomes Night from " + this._fmtHM(s.night_start || a.night_start || "22:30") + " to " + this._fmtHM(s.night_end || a.night_end || "06:30")) +
      "</div>";
    var hb = sh.querySelector(".hb");
    if (hb.innerHTML !== html) hb.innerHTML = html;
  };

  EchoClimateCard.prototype._closeSheet = function () {
    if (this._houseSheet) { this._houseSheet.remove(); this._houseSheet = null; }
    if (this._daySheet) { this._daySheet.remove(); this._daySheet = null; this._dayEdit = null; }
  };

  // ---------- NOW ----------
  EchoClimateCard.prototype._setpoints = function () {
    var c = this._st(this._config.entity);
    if (!c) return { mode: "unavailable" };
    var a = c.attributes, mode = c.state, plan = this._plan();
    var low = mode === "heat_cool" ? a.target_temp_low : mode === "heat" ? a.temperature : num(plan.set_low);
    var high = mode === "heat_cool" ? a.target_temp_high : mode === "cool" ? a.temperature : num(plan.set_high);
    if (this._draft) { low = this._draft.low; high = this._draft.high; }
    return { mode: mode, low: num(low), high: num(high), cur: num(a.current_temperature), action: a.hvac_action, hum: num(a.current_humidity) };
  };

  EchoClimateCard.prototype._range = function (sp) {
    var F = this._unit() === "F";
    var lo = F ? 50 : 10, hi = F ? 90 : 32;
    [sp.low, sp.high, sp.cur].forEach(function (v) {
      if (v === null || v === undefined) return;
      if (v - 3 < lo) lo = Math.floor(v - 3);
      if (v + 3 > hi) hi = Math.ceil(v + 3);
    });
    return [lo, hi];
  };

  EchoClimateCard.prototype._renderNow = function () {
    EchoFocus.backdrop(this);
    var c = this._st(this._config.entity);
    if (!c) { this._nowBuilt=false; this._nowEl.innerHTML = '<div class="loading">' + esc(this._config.entity) + " not found</div>"; return; }
    if (!this._nowBuilt) {
      this._nowEl.innerHTML = '<div class="dialw"><div class="dial"><div class="glow"></div><svg viewBox="0 0 1100 120" preserveAspectRatio="none"></svg>' +
        '<div class="mid"></div></div></div><div class="readouts"></div><div class="side"></div>';
      this._nowBuilt = true;
    }
    this._paintDial();
    this._paintSide();
  };

  EchoClimateCard.prototype._scaleX = function (v) {
    const rg = this._rg;
    return 40 + (1020 * (clamp(v, rg[0], rg[1]) - rg[0])) / (rg[1] - rg[0]);
  };

  EchoClimateCard.prototype._paintDial = function () {
    var sp = this._setpoints(),
      u = this._unit();
    if (!this._draft || !this._draft.dragging) this._rg = this._range(sp);
    var rg = this._rg,
      mode = sp.mode;
    var heatOn = mode === "heat" || mode === "heat_cool",
      coolOn = mode === "cool" || mode === "heat_cool";
    if (!this._sel || (this._sel === "heat" && !heatOn) || (this._sel === "cool" && !coolOn)) {
      this._sel =
        mode === "cool"
          ? "cool"
          : mode === "heat"
            ? "heat"
            : sp.cur !== null &&
                sp.high !== null &&
                sp.low !== null &&
                Math.abs(sp.cur - sp.high) < Math.abs(sp.cur - sp.low)
              ? "cool"
              : "heat";
    }
    var stepT = u === "C" ? 0.5 : 1,
      s = "";
    var heating = sp.action === "heating",
      cooling = sp.action === "cooling";
    const pos = (v) => this._scaleX(v);
    s =
      '<defs><linearGradient id="range"><stop stop-color="#ff9e55"/><stop offset="1" stop-color="#75ceff"/></linearGradient></defs>' +
      '<path d="M40 42H1060" stroke="#ffffff32" stroke-linecap="round" stroke-width="13"/>';
    if (heatOn && coolOn && sp.low != null && sp.high != null)
      s += '<path d="M' + pos(sp.low) + " 42H" + pos(sp.high) + '" stroke="url(#range)" stroke-width="12"/>';
    for (let v = rg[0], i = 0; v <= rg[1] + 0.001; v += stepT, i++) {
      const x = pos(v),
        major = i % Math.ceil((rg[1] - rg[0]) / stepT / 13) === 0;
      s += '<path stroke="#ffffff90" stroke-width="2" d="M' + x + " 64v" + (major ? 15 : 7) + '"/>';
      if (major)
        s +=
          '<text x="' +
          x +
          '" y="109" fill="#dae4ed" font-size="24" text-anchor="middle">' +
          fmtT(v, u) +
          "°</text>";
    }
    if (sp.cur != null) s += '<path fill="white" d="M' + pos(sp.cur) + ' 20l-11-15h22Z"/>';
    function knob(value, color, side) {
      return (
        '<g data-k="' +
        side +
        '"><circle cx="' +
        pos(value) +
        '" cy="42" r="16" fill="#102237" stroke="' +
        color +
        '" stroke-width="11"/></g>'
      );
    }
    if (heatOn && sp.low != null) s += knob(sp.low, HEAT, "heat");
    if (coolOn && sp.high != null) s += knob(sp.high, COOL, "cool");
    var svg = this._nowEl.querySelector(".dial > svg");
    svg.innerHTML = s;
    var dial = this._nowEl.querySelector(".dial");
    dial.className = "dial" + (heating ? " heating" : cooling ? " cooling" : "");

    // middle
    var plan = this._plan(),
      rooms = this._store().rooms || [];
    var act =
      mode === "off" ? "Off" : heating ? "Heating" : cooling ? "Cooling" : sp.action === "fan" ? "Fan" : "Idle";
    var aicon = heating
      ? "mdi:fire"
      : cooling
        ? "mdi:snowflake"
        : mode === "off"
          ? "mdi:power"
          : "mdi:check-circle-outline";
    var used = (plan.rooms_used || []).filter(function (k) {
      return k !== "thermostat";
    });
    var roomTxt = "";
    if (used.length && plan.room !== null && plan.room !== undefined) {
      var names = rooms
        .filter(function (r) {
          return used.indexOf(r.key) !== -1;
        })
        .map(function (r) {
          return r.name;
        });
      roomTxt = esc(names.join(" + ")) + " " + fmtT(plan.room, u) + "°";
    } else if (sp.hum !== null) roomTxt = "Humidity " + Math.round(sp.hum) + "%";
    if (used.length && sp.hum !== null && roomTxt.indexOf("Humidity") !== 0)
      roomTxt += (roomTxt ? " · " : "") + Math.round(sp.hum) + "% humidity";
    var pend = this._draft ? " pend" : "";
    function target(key, temp, label) {
      const step = (action, text) => '<div role="button" aria-label="'+action+' '+key+'" class="pm '+action+'" data-a="'+action+'" data-v="'+key+'">'+text+'</div>';
      return '<div class="target '+key+'"><small>'+label+' to</small><div class="steps">'+step("minus","−")+
        '<div role="button" class="sp '+key+pend+'" data-a="sel-'+key+'">'+fmtT(temp,u)+'°</div>'+step("plus","+")+'</div></div>';
    }
    const chips = (heatOn && sp.low!==null ? target("heat",sp.low,"Heat") : "") +
      (coolOn && sp.high!==null ? target("cool",sp.high,"Cool") : "");
    var mid =
      '<div class="act"><ha-icon icon="' +
      aicon +
      '"></ha-icon>' +
      "Indoors · " + act +
      "</div>" +
      '<div class="big">' +
      fmtT(sp.cur, u) +
      "<sup>°</sup></div>" +
      (roomTxt ? '<div class="roomlbl">' + roomTxt + "</div>" : "") +
      (mode === "off"
        ? '<div class="offmsg">Tap a mode to turn it on</div>'
        : '<div class="sps">' + chips + "</div>");
    var midEl = this._nowEl.querySelector(".mid");
    if (midEl.innerHTML !== mid) midEl.innerHTML = mid;
    var off = mode === "off" || mode === "unavailable";

  };

  EchoClimateCard.prototype._paintSide = function () {
    var c = this._st(this._config.entity), plan = this._plan(), store = this._store();
    var u = this._unit(), profiles = store.profiles || {};
    var src = plan.source || (this._st(this._config.plan) ? "schedule" : "none");
    var hold = plan.hold || {}, next = plan.next || {};
    var pm = pmeta(plan.profile, profiles);
    var icon = "mdi:calendar-clock", t1 = "", t2 = "", resume = false, color = pm.color;
    var range = function (lo, hi) { return lo !== null && lo !== undefined ? fmtT(lo, u) + "–" + fmtT(hi, u) + "°" : ""; };
    var nextTxt = next.start ? "Next: <b>" + esc(next.name || pmeta(next.profile, profiles).name) + "</b> at " + esc(this._fmtWhen(next.start)) + (next.low !== null && next.low !== undefined ? " · " + range(next.low, next.high) : "") : "";
    if (src === "none") { icon = "mdi:alert-circle-outline"; t1 = "Climate package not installed"; t2 = "Showing the thermostat only"; color = "#ffffff"; }
    else if (src === "off") { icon = "mdi:power"; t1 = "The system is off"; t2 = nextTxt; color = "#ffffff"; }
    else if (src === "hold") {
      icon = "mdi:hand-back-left-outline"; resume = true; color = "#ff9f6e";
      t1 = hold.type === "permanent" ? "Holding until you resume" : "Holding until " + esc(this._fmtWhen(hold.until));
      t2 = (hold.by === "thermostat" ? "Changed on the thermostat" : hold.by === "voice" ? "Set by voice" : hold.profile ? esc(pmeta(hold.profile, profiles).name) : "Set by hand") +
        (hold.type !== "permanent" && next.start ? " · then " + esc(next.name || "") : "");
    } else if (src === "away") { icon = "mdi:home-export-outline"; t1 = "Away: saving energy"; t2 = esc(pm.name) + " " + range(plan.want_low, plan.want_high) + " until someone gets home"; }
    else if (src === "vacation") { icon = "mdi:airplane"; t1 = "Vacation"; t2 = esc(pm.name) + " " + range(plan.want_low, plan.want_high); }
    else if (src === "preheat") {
      icon = "mdi:clock-fast";
      t1 = ((next.low > (plan.period || {}).low || next.high >= (plan.period || {}).high) ? "Warming up" : "Cooling down") + " for " + esc(pm.name);
      t2 = "Smart recovery started early so it’s " + range(plan.want_low, plan.want_high) + " by " + esc(this._fmtWhen(next.start));
    } else {
      icon = pm.icon; t1 = "Following schedule: " + esc(pm.name) + " " + range(plan.want_low, plan.want_high); t2 = nextTxt;
    }
    if (plan.offset && src !== "hold" && src !== "off") t2 += (t2 ? " · " : "") + "set " + (plan.offset > 0 ? "+" : "") + fmtT(plan.offset, u) + "° for the room";
    var h = '<div class="panel status"><div class="si" style="color:' + color + ";background:rgba(" + hexRgb(color) + ',.16)"><ha-icon icon="' + icon + '"></ha-icon></div>' +
      '<div class="st"><div class="t1">' + t1 + '</div><div class="t2">' + t2 + "</div></div>" +
      (resume ? '<div class="resume" role="button" data-a="resume"><ha-icon icon="mdi:calendar-sync"></ha-icon>Resume</div>' : "") + "</div>";

    var summary=h;
    h="";
    // hold length
    var hasPkg = src !== "none";
    var opts = store.options || {};
    var curHold = hold.active ? (hold.type === "permanent" ? "permanent" : hold.type === "until" ? this._holdLen(hold) : "next") : null;
    if (hasPkg && c && c.state !== "off") {
      h += '<div class="row"><div class="lbl">Hold</div><div class="chips">';
      HOLD_CHOICES.forEach(function (o) {
        h += '<div class="chip' + (curHold === o.id ? " sel" : "") + '" role="button" data-a="hold" data-v="' + o.id + '">' + o.label + "</div>";
      });
      h += "</div></div>";
    }
    // profiles
    if (hasPkg) {
      h += '<div class="row"><div class="lbl">Comfort</div><div class="chips">';
      var keys = PORDER.filter(function (k) { return k in profiles && k !== "vacation"; });
      Object.keys(profiles).forEach(function (k) { if (keys.indexOf(k) === -1 && k !== "vacation") keys.push(k); });
      var activeKey = src === "hold" ? hold.profile : plan.profile;
      keys.slice(0, 5).forEach(function (k) {
        var m = pmeta(k, profiles);
        h += '<div class="chip prof' + (activeKey === k ? " sel" : "") + (c && c.state === "off" ? " dis" : "") + '" style="--pc:' + m.color + ";--pc-rgb:" + hexRgb(m.color) + '" role="button" data-a="profile" data-v="' + esc(k) + '"><ha-icon icon="' + m.icon + '"></ha-icon>' + esc(m.name) + "</div>";
      });
      h += "</div></div>";
    }
    // mode + fan
    if (c) {
      var modes = (c.attributes.hvac_modes || []).slice();
      var order = ["off", "heat", "cool", "heat_cool", "auto"];
      modes.sort(function (a, b) { return order.indexOf(a) - order.indexOf(b); });
      var ML = { off: "Off", heat: "Heat", cool: "Cool", heat_cool: "Auto", auto: "Auto", dry: "Dry", fan_only: "Fan" };
      var MI = { off: "mdi:power", heat: "mdi:fire", cool: "mdi:snowflake", heat_cool: "mdi:sun-snowflake-variant", auto: "mdi:thermostat-auto", dry: "mdi:water-percent", fan_only: "mdi:fan" };
      h += '<div class="row"><div class="lbl">Mode</div><div class="chips">';
      modes.forEach(function (m) {
        h += '<div class="chip m-' + m + (c.state === m ? " sel" : "") + '" role="button" data-a="mode" data-v="' + m + '"><ha-icon icon="' + (MI[m] || "mdi:thermostat") + '"></ha-icon>' + (ML[m] || m) + "</div>";
      });
      h += "</div></div>";
      var fans = c.attributes.fan_modes || [];
      if (fans.length) {
        h += '<div class="row"><div class="lbl">Fan</div><div class="chips">';
        fans.forEach(function (f) {
          var lf = String(f).toLowerCase();
          var lab = /auto/.test(lf) ? "Auto" : /circ/.test(lf) ? "Circulate" : /^(on|low)$/.test(lf) ? "On" : f;
          h += '<div class="chip' + (c.attributes.fan_mode === f ? " sel" : "") + '" role="button" data-a="fan" data-v="' + esc(f) + '"><ha-icon icon="' + (/auto/.test(lf) ? "mdi:fan-auto" : /circ/.test(lf) ? "mdi:fan-clock" : "mdi:fan") + '"></ha-icon>' + esc(lab) + "</div>";
        });
        h += "</div></div>";
      }
    }
    // rooms
    var readouts=this._nowEl.querySelector(".readouts");
    summary+='<div class="rooms">'+this._roomsHtml()+'</div>';
    if(readouts.dataset.html!==summary){readouts.dataset.html=summary;readouts.innerHTML=summary;}
    const side = this._nowEl.querySelector(".side");
    const signature = h + this._chooser;
    if (this._choicesHTML === signature && side.childElementCount) return;
    this._choicesHTML = signature;
    side.innerHTML = h;
    const tools = document.createElement("div");
    tools.className = "horizonTools";
    for (const row of side.querySelectorAll(".row")) {
      const option = row.querySelector("[data-a]");
      if (!option) { row.remove(); continue; }
      const key = option.dataset.a;
      const selected = row.querySelector(".sel");
      const text = selected ? selected.textContent : "";
      const label = {mode:text||"Mode",fan:"Fan · "+(text||"Set"),hold:"Hold",profile:text||"Profile"}[key];
      const tool = document.createElement("button");
      tool.dataset.a = "choose";
      tool.dataset.v = key;
      tool.innerHTML = EchoFocus.icon({mode:"thermostat",fan:"music",profile:"home-outline",hold:"clock-outline"}[key],28)+esc(label);
      tools.appendChild(tool);
      row.hidden = this._chooser !== key;
      const heading = row.querySelector(".lbl");
      if (heading) heading.textContent = {mode:"System mode",fan:"Fan mode",hold:"Hold temperature",profile:"Use a profile"}[key] || heading.textContent;
      row.insertAdjacentHTML("beforeend",'<button data-a="choose" data-v="" aria-label="Close">×</button>');
    }
    side.prepend(tools);
    side.classList.toggle("choosing",!!this._chooser);
    side.onclick = ev => {
      if (ev.target === side && this._chooser) {
        this._chooser = "";
        this._paintSide();
      }
    };
    if (hasPkg) side.insertAdjacentHTML("beforeend",this._todayHtml());
  };

  EchoClimateCard.prototype._holdLen = function (hold) {
    if (!hold.at || !hold.until) return null;
    var hrs = Math.round((Date.parse(hold.until) - Date.parse(hold.at)) / 36e5);
    return hrs === 2 ? "2h" : hrs === 4 ? "4h" : null;
  };

  EchoClimateCard.prototype._roomsHtml = function () {
    var store = this._store(), rooms = store.rooms || [], plan = this._plan(), u = this._unit();
    var used = plan.rooms_used || [];
    var self = this, h = "";
    rooms.forEach(function (r) {
      if (r.key === "thermostat") return;
      var s = self._st(r.entity), sh = self._st(r.humidity), sb = self._st(r.battery);
      var v = s ? num(s.state) : null, hum = sh ? num(sh.state) : null;
      var bat = sb ? num(sb.state) : null, dead = v === null;
      var isUsed = used.indexOf(r.key) !== -1 && used.length && !(used.length === 1 && used[0] === "thermostat" && rooms.length === 1);
      h += '<div class="room' + (isUsed ? " used" : "") + (dead ? " dead" : "") + '"><div class="rn">' + (isUsed ? '<ha-icon icon="mdi:target"></ha-icon>' : "") + esc(r.name) +
        (bat !== null && bat <= 20 ? ' <ha-icon icon="mdi:battery-alert-variant-outline" style="color:#ffd60a"></ha-icon>' : "") + "</div>" +
        (dead ? '<div class="rv">Offline · check the battery</div>' :
          '<div class="rv">' + fmtT(v, u) + "°" + (hum !== null ? "<small>" + Math.round(hum) + "%</small>" : "") + "</div>") + "</div>";
    });
    var od = this._st(this._config.outdoor);
    if (od) {
      var ov = od.entity_id.indexOf("weather.") === 0 ? num(od.attributes.temperature) : num(od.state);
      h += '<div class="room"><div class="rn"><ha-icon icon="mdi:tree-outline"></ha-icon>Outside</div><div class="rv">' + fmtT(ov, u) + "°" +
        (od.entity_id.indexOf("weather.") === 0 && od.attributes.humidity !== undefined ? "<small>" + Math.round(od.attributes.humidity) + "%</small>" : "") + "</div></div>";
    }
    return h;
  };

  // The day's periods as segments [{p, from, to}] in minutes; the first one carries over
  // from the previous day's last period.
  EchoClimateCard.prototype._daySegs = function (week, key) {
    var list = sortDay(week[key]);
    var prevKey = DAYS[(DAYS.indexOf(key) + 6) % 7];
    var prevList = sortDay(week[prevKey]);
    var carry = prevList.length ? prevList[prevList.length - 1].p : (list.length ? list[list.length - 1].p : "home");
    var out = [], from = 0, p = carry;
    list.forEach(function (e) {
      var m = hm2min(e.t);
      if (m > from) out.push({ p: p, from: from, to: m });
      from = m; p = e.p;
    });
    out.push({ p: p, from: from, to: 1440 });
    return out.filter(function (s) { return s.to > s.from; });
  };

  EchoClimateCard.prototype._todayHtml = function () {
    var store = this._store(), week = store.week || {}, profiles = store.profiles || {};
    var now = new Date(), key = dayKey(now);
    var segs = this._daySegs(week, key);
    var self = this;
    var h = '<div class="panel today"><div class="lbl">Today</div><div class="tbar">';
    segs.forEach(function (s) {
      var m = pmeta(s.p, profiles), w = (s.to - s.from) / 14.4;
      h += '<div class="tseg" style="left:' + (s.from / 14.4) + "%;width:" + w + "%;background:" + m.color + '">' + (w > 9 ? esc(m.name) : "") + "</div>";
    });
    var nm = now.getHours() * 60 + now.getMinutes();
    h += '<div class="tnow" style="left:' + (nm / 14.4) + '%"></div></div><div class="tax">';
    [0, 360, 720, 1080, 1440].forEach(function (m) {
      h += '<span style="left:' + (m === 1440 ? 100 : Math.max(3, m / 14.4)) + '%">' + self._fmtHM(min2hm(m === 1440 ? 0 : m), true) + "</span>";
    });
    return h + "</div></div>";
  };

  EchoClimateCard.prototype._nowClick = function (ev) {
    var t = ev.target.closest ? ev.target.closest("[data-a]") : null;
    if (!t) return;
    var a = t.getAttribute("data-a"), v = t.getAttribute("data-v");
    var c = this._st(this._config.entity);
    if (!c) return;
    if (a === "choose") {
      this._chooser = this._chooser === v ? "" : v;
      this._paintSide();
      return;
    }
    if(this._chooser){this._chooser="";this._paintSide();}
    if (a === "minus" || a === "plus") {
      if (v) this._sel = v;
      this._nudge(a === "plus" ? 1 : -1);
    }
    else if (a === "sel-heat" || a === "sel-cool") { this._sel = a === "sel-heat" ? "heat" : "cool"; this._paintDial(); }
    else if (a === "resume") {
      this._draft = null;
      this._call(this._config.hold_script, { resume: true });
      this._toast("Back on the schedule");
    } else if (a === "hold") {
      var d = { by: "dashboard" };
      if (v === "next" || v === "permanent") d.until = v;
      else { d.until = "hours"; d.hours = parseFloat(v); }
      var sp = this._setpoints();
      if (sp.low !== null) d.low = sp.low;
      if (sp.high !== null) d.high = sp.high;
      this._call(this._config.hold_script, d);
      this._toast(v === "permanent" ? "Holding until you resume" : v === "next" ? "Holding until the next schedule change" : "Holding for " + parseFloat(v) + " hours");
    } else if (a === "profile") {
      this._draft = null;
      this._call(this._config.hold_script, { profile: v, by: "dashboard" });
      this._toast(pmeta(v, this._store().profiles).name + " until the next change");
    } else if (a === "mode") {
      this._hass.callService("climate", "set_hvac_mode", { entity_id: this._config.entity, hvac_mode: v });
    } else if (a === "fan") {
      this._hass.callService("climate", "set_fan_mode", { entity_id: this._config.entity, fan_mode: v });
    }
  };

  // +/- buttons: change the selected setpoint by one step, sent after a short pause.
  EchoClimateCard.prototype._nudge = function (dir) {
    var sp = this._setpoints();
    if (sp.mode === "off") return;
    var step = this._step(), diff = this._diff();
    var low = sp.low, high = sp.high;
    var side = sp.mode === "heat" ? "heat" : sp.mode === "cool" ? "cool" : this._sel;
    if (side === "heat" && low !== null) {
      low = low + dir * step;
      if (sp.mode === "heat_cool" && high !== null && high - low < diff) high = low + diff;
    } else if (high !== null) {
      high = high + dir * step;
      if (sp.mode === "heat_cool" && low !== null && high - low < diff) low = high - diff;
    }
    this._setDraft(low, high, false);
    this._commitSoon(1200);
  };

  EchoClimateCard.prototype._setDraft = function (low, high, dragging) {
    var c = this._st(this._config.entity);
    var mn = c ? num(c.attributes.min_temp) : null, mx = c ? num(c.attributes.max_temp) : null;
    if (mn !== null) { if (low !== null) low = Math.max(mn, low); if (high !== null) high = Math.max(mn, high); }
    if (mx !== null) { if (low !== null) low = Math.min(mx, low); if (high !== null) high = Math.min(mx, high); }
    this._draft = { low: low, high: high, at: Date.now(), dragging: !!dragging };
    this._paintDial();
  };

  EchoClimateCard.prototype._commitSoon = function (ms) {
    var self = this;
    clearTimeout(this._commitT);
    this._commitT = setTimeout(function () {
      var d = self._draft, c = self._st(self._config.entity);
      if (!d || !c) return;
      d.at = Date.now();
      var data = { by: "dashboard", until: "default" };
      if (c.state === "heat_cool") { data.low = d.low; data.high = d.high; }
      else if (c.state === "heat") data.low = d.low;
      else if (c.state === "cool") data.high = d.high;
      if (self._st(self._config.plan)) self._call(self._config.hold_script, data);
      else {
        var sd = { entity_id: self._config.entity };
        if (c.state === "heat_cool") { sd.target_temp_low = d.low; sd.target_temp_high = d.high; }
        else sd.temperature = c.state === "cool" ? d.high : d.low;
        self._hass.callService("climate", "set_temperature", sd);
      }
    }, ms);
  };

  // Drag the heat and cool targets along the scale.
  EchoClimateCard.prototype._bindDial = function () {
    var self = this, drag = null;
    function valAt(ev, r) {
      var x=clamp((ev.clientX-r.left)/r.width*1100,40,1060);
      var rg=self._rg,step=self._step();
      var v=rg[0]+(x-40)/1020*(rg[1]-rg[0]);
      return {v:Math.round(v/step)*step,a:x};
    }
    this._nowEl.addEventListener("pointerdown", function (ev) {
      var svg = ev.target.closest ? ev.target.closest(".dial > svg") : null;
      if (!svg) return;
      var sp = self._setpoints();
      if (sp.mode === "off" || sp.mode === "unavailable") return;
      const rect = svg.getBoundingClientRect();
      var hit = valAt(ev, rect);
      var cands = [];
      if ((sp.mode === "heat" || sp.mode === "heat_cool") && sp.low !== null) cands.push(["heat", self._scaleX(sp.low)]);
      if ((sp.mode === "cool" || sp.mode === "heat_cool") && sp.high !== null) cands.push(["cool", self._scaleX(sp.high)]);
      if (!cands.length) return;
      cands.sort(function (a, b) { return Math.abs(a[1] - hit.a) - Math.abs(b[1] - hit.a); });
      if (Math.abs(cands[0][1] - hit.a) > 40) return;
      drag = { side: cands[0][0], rect, id:ev.pointerId, last:hit.v };
      self._sel = drag.side;
      clearTimeout(self._commitT);
      try { svg.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ }
      ev.preventDefault();
      self._dragTo(drag, hit.v, sp);
    });
    // The scale stays fixed during a drag. Render only changed steps,
    // once per frame, and flush the final position before scheduling the hold.
    function flush() {
      drag.frame = null;
      if (drag.next === drag.last) return;
      drag.last = drag.next;
      self._dragTo(drag, drag.next, self._setpoints());
    }
    this._nowEl.addEventListener("pointermove", function (ev) {
      if (!drag || ev.pointerId !== drag.id) return;
      drag.next = valAt(ev, drag.rect).v;
      if (!drag.frame && drag.next !== drag.last) drag.frame = requestAnimationFrame(flush);
    });
    function end(ev) {
      if (!drag || ev.pointerId !== drag.id) return;
      if (drag.frame) cancelAnimationFrame(drag.frame);
      if (ev.type === "pointerup") {
        drag.next = valAt(ev, drag.rect).v;
        flush();
      }
      drag = null;
      if (self._draft) { self._draft.dragging = false; self._commitSoon(500); }
    }
    this._nowEl.addEventListener("pointerup", end);
    this._nowEl.addEventListener("pointercancel", end);
  };

  EchoClimateCard.prototype._dragTo = function (drag, v, sp) {
    var diff = this._diff(), low = sp.low, high = sp.high;
    if (drag.side === "heat") {
      low = v;
      if (sp.mode === "heat_cool" && high !== null && high - low < diff) high = low + diff;
    } else {
      high = v;
      if (sp.mode === "heat_cool" && low !== null && high - low < diff) low = high - diff;
    }
    if (this._draft && this._draft.dragging && this._draft.low === low && this._draft.high === high) return;
    this._setDraft(low, high, true);
  };

  // ---------- SCHEDULE ----------
  EchoClimateCard.prototype._renderSched = function () {
    var store = this._store(), week = store.week, profiles = store.profiles || {};
    if (!week) { this._schedEl.innerHTML = '<div class="loading">Install the climate package to use the schedule (see the README).</div>'; return; }
    var self = this, today = dayKey(new Date());
    var h = '<div class="sh"><div class="dl"></div><div class="ax">';
    [0, 180, 360, 540, 720, 900, 1080, 1260, 1440].forEach(function (m) {
      h += '<span style="left:' + Math.min(98, Math.max(2, m / 14.4)) + '%">' + self._fmtHM(min2hm(m === 1440 ? 0 : m), true) + "</span>";
    });
    h += '</div><div class="sedit"></div></div>';
    var now = new Date(), nm = now.getHours() * 60 + now.getMinutes();
    DAYS.forEach(function (d) {
      h += '<div class="srow" role="button" data-day="' + d + '"><div class="dl' + (d === today ? " tdy" : "") + '">' + DAY_NAME[d].slice(0, 3) + '</div><div class="sbar">';
      self._daySegs(week, d).forEach(function (s) {
        var m = pmeta(s.p, profiles), w = (s.to - s.from) / 14.4, pr = profiles[s.p] || {};
        h += '<div class="sseg" style="left:' + (s.from / 14.4) + "%;width:" + w + "%;background:" + m.color + '">' +
          (w > 7 ? "<b>" + esc(m.name) + "</b>" : "") + (w > 11 ? "<i>" + (s.from ? self._fmtHM(min2hm(s.from)) : "") + (pr.low !== undefined ? (s.from ? " · " : "") + fmtT(pr.low, self._unit()) + "–" + fmtT(pr.high, self._unit()) + "°" : "") + "</i>" : "") + "</div>";
      });
      if (d === today) h += '<div class="tnow" style="left:' + (nm / 14.4) + '%"></div>';
      h += '</div><div class="sedit"><ha-icon icon="mdi:pencil-outline"></ha-icon>Edit</div></div>';
    });
    h += '<div class="legend">';
    PORDER.concat(Object.keys(profiles).filter(function (k) { return PORDER.indexOf(k) === -1; })).forEach(function (k) {
      if (!(k in profiles)) return;
      var m = pmeta(k, profiles);
      h += '<span><i style="background:' + m.color + '"></i>' + esc(m.name) + " " + fmtT(profiles[k].low,self._unit()) + "–" + fmtT(profiles[k].high,self._unit()) + "°</span>";
    });
    h += "</div>";
    if (this._schedEl.innerHTML !== h) this._schedEl.innerHTML = h;
  };

  EchoClimateCard.prototype._openDay = function (day) {
    var store = this._store();
    if (!store.week) return;
    this._closeSheet();
    var list = sortDay(store.week[day]).map(function (e) { return { t: e.t, p: e.p }; });
    this._dayEdit = { day: day, list: list, sel: list.length ? 0 : -1, copy: {} };
    var sh = document.createElement("div");
    sh.className = "sheet";
    sh.innerHTML = '<div class="sbox"><div class="shd"><div class="sbtn" role="button" data-d="cancel">Cancel</div><h2>' + DAY_NAME[day] + '</h2><div class="sbtn ok" role="button" data-d="save">Save</div></div>' +
      '<div class="sbody"><div class="plist"></div><div class="pedit"></div></div><div class="dayCopy"><div class="copy"></div></div></div>';
    var self = this;
    sh.addEventListener("click", function (ev) {
      if (ev.target === sh) { self._closeSheet(); return; }
      var t = ev.target.closest ? ev.target.closest("[data-d]") : null;
      if (!t) return;
      var a = t.getAttribute("data-d"), v = t.getAttribute("data-v"), de = self._dayEdit;
      if (!de) return;
      if (a === "cancel") self._closeSheet();
      else if (a === "save") self._saveDay(t);
      else if (a === "pick") { de.sel = parseInt(v, 10); self._paintDay(true); }
      else if (a === "del") { de.list.splice(parseInt(v, 10), 1); de.sel = Math.min(de.sel, de.list.length - 1); self._paintDay(true); }
      else if (a === "add") {
        var last = de.list.length ? hm2min(de.list[de.list.length - 1].t) : 360;
        de.list.push({ t: min2hm(Math.min(1425, last + 120)), p: "home" });
        de.sel = de.list.length - 1;
        self._paintDay(true);
      } else if (a === "prof" && de.sel >= 0) { de.list[de.sel].p = v; self._paintDay(false); }
      else if (a === "copy") { de.copy[v] = !de.copy[v]; self._paintDay(false); }
      else if (a === "copyset") {
        DAYS.forEach(function (d) { de.copy[d] = false; });
        (v === "weekdays" ? ["mon", "tue", "wed", "thu", "fri"] : v === "weekend" ? ["sat", "sun"] : []).forEach(function (d) { if (d !== de.day) de.copy[d] = true; });
        self._paintDay(false);
      }
    });
    this._rootEl.appendChild(sh);
    this._daySheet = sh;
    this._paintDay(true);
  };

  EchoClimateCard.prototype._paintDay = function (wheels) {
    var de = this._dayEdit, sh = this._daySheet;
    if (!de || !sh) return;
    var store = this._store(), profiles = store.profiles || {}, self = this;
    // keep the list in time order, following the selected item
    var selItem = de.list[de.sel];
    de.list.sort(function (a, b) { return hm2min(a.t) - hm2min(b.t); });
    de.sel = selItem ? de.list.indexOf(selItem) : -1;
    var h = "";
    de.list.forEach(function (e, i) {
      var m = pmeta(e.p, profiles), t = self._fmtHM(e.t), ap = "";
      var mm = /^(.*) ([AP]M)$/.exec(t);
      if (mm) { t = mm[1]; ap = "<small>" + mm[2] + "</small>"; }
      h += '<div class="pitem' + (i === de.sel ? " sel" : "") + '" role="button" data-d="pick" data-v="' + i + '"><div class="pt">' + t + ap + '</div><div class="pp"><i style="background:' + m.color + '"></i>' + esc(m.name) + "</div>" +
        '<div class="px" role="button" data-d="del" data-v="' + i + '"><ha-icon icon="mdi:close-circle"></ha-icon></div></div>';
    });
    if (de.list.length < 8) h += '<div class="padd" role="button" data-d="add"><ha-icon icon="mdi:plus"></ha-icon>Add a change</div>';
    sh.querySelector(".plist").innerHTML = h;

    var pe = sh.querySelector(".pedit");
    if (wheels) {
      pe.innerHTML = de.sel >= 0 ? '<div class="lbl">Starts at</div><div class="wheels"></div><div class="lbl">Comfort</div><div class="pchips"></div>' :
        '<div class="hnote">No changes on this day: it keeps the last profile of the day before. Add one.</div>';
      this._mountDayWheels();
    }
    var pc = pe.querySelector(".pchips");
    if (pc && de.sel >= 0) {
      var ph = "";
      Object.keys(profiles).sort(function (a, b) { return (PORDER.indexOf(a) + 99) % 99 - (PORDER.indexOf(b) + 99) % 99; }).forEach(function (k) {
        var m = pmeta(k, profiles);
        ph += '<div class="chip prof' + (de.list[de.sel].p === k ? " sel" : "") + '" style="--pc:' + m.color + ";--pc-rgb:" + hexRgb(m.color) + '" role="button" data-d="prof" data-v="' + esc(k) + '"><ha-icon icon="' + m.icon + '"></ha-icon>' + esc(m.name) + "</div>";
      });
      pc.innerHTML = ph;
    }
    var cp = '<strong>Copy this day to</strong>';
    DAYS.forEach(function (d) {
      cp += '<div class="dchip' + (de.copy[d] ? " on" : "") + (d === de.day ? " self" : "") + '" role="button" data-d="copy" data-v="' + d + '">' + DAY_NAME[d].slice(0,3) + "</div>";
    });
    cp += '<div class="chip" role="button" data-d="copyset" data-v="weekdays">Weekdays</div><div class="chip" role="button" data-d="copyset" data-v="weekend">Weekend</div><div class="chip" role="button" data-d="copyset" data-v="clear">Clear</div>';
    sh.querySelector(".copy").innerHTML = cp;
    const copies = DAYS.filter(d=>de.copy[d] && d!==de.day);
    sh.querySelector('[data-d="save"]').textContent = copies.length ? "Save " + (copies.length+1) + " days" : "Save";
  };

  EchoClimateCard.prototype._mountDayWheels = function () {
    var de = this._dayEdit, W = window.EchoClockWheel;
    de.wheels = [];
    var host = this._daySheet && this._daySheet.querySelector(".wheels");
    if (!host || de.sel < 0) return;
    var m = hm2min(de.list[de.sel].t), h24 = this._h24(), self = this;
    var mins = []; for (var i = 0; i < 60; i += 5) mins.push((i < 10 ? "0" : "") + i);
    var hours = []; if (h24) for (var j = 0; j < 24; j++) hours.push((j < 10 ? "0" : "") + j); else for (var k = 1; k <= 12; k++) hours.push(String(k));
    var hh = Math.floor(m / 60), mi = Math.round((m % 60) / 5) % 12;
    var state = { h: h24 ? hh : (hh % 12 === 0 ? 11 : hh % 12 - 1), m: mi, ap: hh >= 12 ? 1 : 0 };
    var apply = function () {
      var H = h24 ? state.h : ((state.h + 1) % 12) + (state.ap ? 12 : 0);
      de.list[de.sel].t = min2hm(H * 60 + state.m * 5);
      self._paintDay(false);
    };
    if (!W) {         // no wheel (clock card not loaded): simple +/- 15 min buttons
      host.innerHTML = '<div class="chip" role="button" data-w="-15">−15 min</div><div class="chip" role="button" data-w="15">+15 min</div>';
      host.onclick = function (ev) {
        var t = ev.target.closest ? ev.target.closest("[data-w]") : null;
        if (!t) return;
        de.list[de.sel].t = min2hm(hm2min(de.list[de.sel].t) + parseInt(t.getAttribute("data-w"), 10));
        self._paintDay(false);
      };
      return;
    }
    host.innerHTML = "";
    var wh = new W({ values: hours, index: state.h, onChange: function (v) { state.h = v; apply(); } });
    var wm = new W({ values: mins, index: state.m, onChange: function (v) { state.m = v; apply(); } });
    host.appendChild(wh.el); host.appendChild(wm.el);
    var ws = [wh, wm];
    if (!h24) {
      var wa = new W({ values: ["AM", "PM"], index: state.ap, loop: false, cls: "ampm", onChange: function (v) { state.ap = v; apply(); } });
      host.appendChild(wa.el); ws.push(wa);
    }
    de.wheels = ws;
    ws.forEach(w => w.init());
  };

  EchoClimateCard.prototype._saveDay = function (btn) {
    var de = this._dayEdit;
    if (!de) return;
    de.wheels.forEach(w => w.settle());
    var seen = {}, list = [];
    de.list.forEach(function (e) { if (!seen[e.t]) { seen[e.t] = 1; list.push({ t: e.t, p: e.p }); } });
    var week = {}; week[de.day] = list;
    DAYS.forEach(function (d) { if (de.copy[d] && d !== de.day) week[d] = copy(list); });
    btn.classList.add("wait");
    var self = this, n = Object.keys(week).length;
    this._call(this._config.set_script, { data: { week: week } }).then(function () {
      self._closeSheet();
      self._toast(n > 1 ? "Saved " + n + " days" : "Saved " + DAY_NAME[de.day]);
    }, function () { btn.classList.remove("wait"); });
  };

  // ---------- COMFORT ----------
  EchoClimateCard.prototype._renderComfort = function () {
    var store = this._store();
    if (!store.profiles) { this._comfEl.innerHTML = '<div class="loading">Install the climate package to set comfort profiles (see the README).</div>'; return; }
    var profiles = this._comfDraft || store.profiles, u = this._unit(), rooms = store.rooms || [];
    var keys = PORDER.filter(function (k) { return k in profiles; }).concat(Object.keys(profiles).filter(function (k) { return PORDER.indexOf(k) === -1; }));
    const key = keys.includes(this._profileKey) ? this._profileKey : keys[0];
    if (!key) { this._comfEl.innerHTML = '<div class="loading">No comfort profiles available</div>'; return; }
    this._profileKey = key;
    this._rootEl.querySelector(".sectionTitle").textContent = this._optionsOpen ? "Comfort options" : "Comfort profiles";
    let h = "";
    if (!this._optionsOpen) {
      const p = profiles[key], meta = pmeta(key, profiles);
      const button = (action,k,label,value="") => '<button data-c="' + action + '" data-k="' + esc(k) +
        '" data-v="' + esc(value) + '">' + label + '</button>';
      const stepper = (field,label) => '<div class="adjust ' + field + '"><span>' + label + '</span>' +
        button(field,key,"−","-1") + '<b>' + fmtT(p[field],u) + '°</b>' + button(field,key,"+","1") + '</div>';
      h = '<div class="profileList">' + keys.map(k => {
        const m = pmeta(k,profiles), pr = profiles[k];
        return '<button data-c="select" data-k="' + esc(k) + '" aria-pressed="' + (key===k) + '">' +
          '<ha-icon style="color:' + esc(m.color) + '" icon="' + esc(m.icon) + '"></ha-icon>' + esc(m.name) +
          '<span>' + fmtT(pr.low,u) + '–' + fmtT(pr.high,u) + '°</span></button>';
      }).join("") + '</div><div class="profileDetail"><div class="profileHeading">' + esc(meta.name) +
        ' profile' + (key==="vacation" || this._comfDraft ? "" : button("apply",key,"Use now")) +
        '</div><div class="targets">' + stepper("low","Heat to") + stepper("high","Cool to") +
        '</div><strong>Temperature sensors</strong><div class="sensors">' +
        rooms.map(r => '<button data-c="room" data-k="' + esc(key) + '" data-v="' + esc(r.key) +
          '" aria-pressed="' + (p.sensors || ["thermostat"]).includes(r.key) + '">' + esc(r.name) + '</button>').join("") +
        '</div><p>Selected sensors guide the whole thermostat. Keep at least one selected.</p></div>' +
        '<div class="profileFoot">' + (this._comfDraft ? "Save changes before applying a profile." : key==="vacation" ? "Turn on Vacation in House mode." : "Use now applies the profile until the next change.") +
        button("options",key,"Options") + '</div>';
    } else {
    var o = store.options || {}, L = store.learn || {};
    var tg = function (key, on, t1, t2, wide) {
      return '<div class="panel opt' + (wide ? " wide" : "") + '"><div class="ot"><div class="o1">' + t1 + '</div><div class="o2">' + t2 + '</div></div><div class="tg' + (on ? " on" : "") + '" role="button" data-c="opt" data-v="' + key + '"></div></div>';
    };
    h += '<div class="opts">' +
      tg("preheat", o.preheat !== false, "Smart recovery", "Start early to reach the scheduled temperature on time") +
      tg("compensate", o.compensate !== false, "Room comfort", "Use the sensors selected for each profile") +
      tg("away", o.away !== false, "Auto away", "Follow the Away profile when nobody is home");
    var dh = o.default_hold || "next";
    h += '<div class="panel opt wide"><div class="ot"><div class="o1">Default hold for manual changes</div><div class="chips" style="margin-top:1vh">';
    HOLD_CHOICES.forEach(function (c) { h += '<div class="chip' + (dh === c.id ? " sel" : "") + '" role="button" data-c="dhold" data-v="' + c.id + '">' + c.label + "</div>"; });
    h += "</div></div></div></div>";
    }
    if (this._comfEl.innerHTML !== h) this._comfEl.innerHTML = h;
    this._paintTopRight();
  };

  EchoClimateCard.prototype._paintTopRight = function () {
    var dirty = this._tab === "comfort" && !!this._comfDraft;
    this._rootEl.classList.toggle("dirty",dirty);
    if (this._saveEl) this._saveEl.classList.toggle("on", dirty);
    if (this._undoEl) this._undoEl.classList.toggle("on", dirty);
  };

  EchoClimateCard.prototype._comfClick = function (ev) {
    var t = ev.target.closest ? ev.target.closest("[data-c]") : null;
    if (!t) return;
    var a = t.getAttribute("data-c"), k = t.getAttribute("data-k"), v = t.getAttribute("data-v");
    var store = this._store();
    if (a === "select" || a === "options") {
      this._profileKey = k;
      this._optionsOpen = a === "options";
      this._renderComfort();
      return;
    }
    if (a === "apply") {
      this._draft = null;
      this._call(this._config.hold_script,{profile:k,by:"dashboard"});
      this._toast(pmeta(k,store.profiles).name + " until the next change");
      return;
    }
    if (a === "opt") {
      var cur = (store.options || {})[v] !== false, d = {}; d[v] = !cur;
      this._call(this._config.set_script, { data: { options: d } });
      t.classList.toggle("on", !cur);
      return;
    }
    if (a === "dhold") { this._call(this._config.set_script, { data: { options: { default_hold: v } } }); return; }
    if (!this._comfDraft) this._comfDraft = copy(store.profiles || {});
    var p = this._comfDraft[k];
    if (!p) return;
    var step = this._step(), diff = this._diff();
    if (a === "low") {
      p.low = Math.round((p.low + parseInt(v, 10) * step) * 10) / 10;
      if (p.high - p.low < diff) p.high = p.low + diff;
    } else if (a === "high") {
      p.high = Math.round((p.high + parseInt(v, 10) * step) * 10) / 10;
      if (p.high - p.low < diff) p.low = p.high - diff;
    } else if (a === "room") {
      var s = (p.sensors || ["thermostat"]).slice(), i = s.indexOf(v);
      if (i === -1) s.push(v); else if (s.length > 1) s.splice(i, 1);
      p.sensors = s;
    }
    this._renderComfort();
  };

  EchoClimateCard.prototype._saveComfort = function () {
    if (!this._comfDraft) return;
    var self = this, d = this._comfDraft;
    this._saveEl.classList.add("wait");
    this._call(this._config.set_script, { data: { profiles: d } }).then(function () {
      self._comfDraft = null;
      self._saveEl.classList.remove("wait");
      self._renderComfort();
      self._toast("Comfort saved");
    }, function () { self._saveEl.classList.remove("wait"); });
  };

  // ---------- INSIGHTS ----------
  EchoClimateCard.prototype._loadHistory = function (force) {
    var self = this;
    if (!this._hass || this._histBusy) return;
    if (!force && this._hist && Date.now() - this._hist.at < 10 * 60000) return;
    this._histBusy = true;
    var end = new Date(), start = new Date(end.getTime() - 7 * 864e5);
    var rooms = (this._store().rooms || []).filter(function (r) { return r.key !== "thermostat" && r.entity; }).map(function (r) { return r.entity; });
    var day = new Date(end.getTime() - 864e5);
    Promise.all([
      this._hass.callWS({ type: "history/history_during_period", start_time: start.toISOString(), end_time: end.toISOString(), entity_ids: [this._config.entity], minimal_response: false, no_attributes: false, significant_changes_only: false }),
      rooms.length ? this._hass.callWS({ type: "history/history_during_period", start_time: day.toISOString(), end_time: end.toISOString(), entity_ids: rooms, minimal_response: true, no_attributes: true, significant_changes_only: false }) : Promise.resolve({}),
    ]).then(function (r) {
      self._histBusy = false;
      self._hist = { at: Date.now(), climate: (r[0] || {})[self._config.entity] || [], rooms: r[1] || {} };
      self._sig = "";
      self._update();
    }, function () { self._histBusy = false; self._hist = { at: Date.now(), climate: [], rooms: {}, err: true }; self._sig = ""; self._update(); });
  };

  function tsOf(e) { return (e.lu || e.lc || 0) * 1000 || Date.parse(e.last_updated || e.last_changed || 0); }

  EchoClimateCard.prototype._renderIns = function () {
    if (!this._hist) { this._insEl.innerHTML = '<div class="loading">Loading history…</div>'; return; }
    var u = this._unit(), store = this._store(), L = store.learn || {}, f = store.filter || {};
    var hist = this._hist.climate, now = Date.now(), day0 = now - 864e5;
    // walk the climate history: run time per day and the 24 h series
    var pts = [], runs = {}, prev = null, A = null;
    hist.forEach(function (e) {
      if (e.a) A = e.a;
      var t = tsOf(e), st = e.s !== undefined ? e.s : e.state;
      var cur = { t: t, s: st, a: A || {} };
      if (prev) {
        var act = prev.a.hvac_action, from = prev.t, to = t;
        if (act === "heating" || act === "cooling") addRun(runs, act, from, to);
      }
      prev = cur;
      if (t >= day0 - 3600e3) pts.push(cur);
    });
    if (prev && (prev.a.hvac_action === "heating" || prev.a.hvac_action === "cooling")) addRun(runs, prev.a.hvac_action, prev.t, now);
    if (prev) pts.push({ t: now, s: prev.s, a: prev.a });

    var h = '<div class="panel chart"><div class="ch"><div class="lbl">Last 24 hours</div>' +
      '<span class="key"><i style="background:#fff"></i>Thermostat</span>';
    var rooms = (store.rooms || []).filter(function (r) { return r.key !== "thermostat"; });
    var rcol = ["#c9b8ff", "#8ff0d6", "#ffd66b"];
    rooms.forEach(function (r, i) { h += '<span class="key"><i style="background:' + rcol[i % 3] + '"></i>' + esc(r.name) + "</span>"; });
    h += '<span class="key"><i style="background:' + HEAT + '"></i>Heat to</span><span class="key"><i style="background:' + COOL + '"></i>Cool to</span></div>';
    h += this._chartSvg(pts, day0, now, rooms, rcol) + "</div>";

    // week bars
    var days = [], max = 0.5;
    for (var i = 6; i >= 0; i--) {
      var d = new Date(now - i * 864e5), k = d.getFullYear() + "-" + d.getMonth() + "-" + d.getDate();
      var rr = runs[k] || { heating: 0, cooling: 0 };
      days.push({ d: d, h: rr.heating / 36e5, c: rr.cooling / 36e5 });
      max = Math.max(max, (rr.heating + rr.cooling) / 36e5);
    }
    var totH = 0, totC = 0;
    var bars = days.map(function (x, j) {
      totH += x.h; totC += x.c;
      return '<div class="bar' + (j === 6 ? " today" : "") + '"><div class="bv">' + (x.h + x.c >= 0.05 ? (x.h + x.c).toFixed(1) : "") + '</div><div class="bs" style="height:' + Math.max(1, (x.h + x.c) / max * 82) + '%">' +
        '<div class="bh" style="height:' + (x.h + x.c ? x.h / (x.h + x.c) * 100 : 0) + '%"></div><div class="bc" style="height:' + (x.h + x.c ? x.c / (x.h + x.c) * 100 : 0) + '%"></div></div>' +
        '<div class="bl">' + DAY_NAME[dayKey(x.d)].slice(0,3) + "</div></div>";
    }).join("");
    var fh = f.hours || 0, fl = f.limit || 300, due = fh >= fl;
    var c = this._st(this._config.entity), bat = null;
    if (c) { var bs = this._st("sensor." + this._config.entity.split(".")[1] + "_battery_level"); bat = bs ? num(bs.state) : null; }
    h += '<div class="icol"><div class="panel ibox"><div class="lbl">Seven-day runtime</div><div class="bars">' + bars + "</div>" +
      '<div class="ist"><div><b style="color:#ffb08a">' + totH.toFixed(1) + "h</b><span>heating</span></div><div><b style=\"color:#9fd4ff\">" + totC.toFixed(1) + "h</b><span>cooling</span></div></div></div>" +
      '<div class="panel ibox"><div class="lbl">Learned recovery rates</div><div class="ist"><div><b>' + fmtT(L.heat_rate, "C") + "°/h</b><span>warming up (" + (L.heat_n || 0) + " runs)</span></div><div><b>" + fmtT(L.cool_rate, "C") + "°/h</b><span>cooling down (" + (L.cool_n || 0) + " runs)</span></div></div></div>" +
      '<div class="panel ibox"><div class="lbl">Air filter</div><div class="fbar"><div style="width:' + Math.min(100, fh / fl * 100) + '%"></div></div>' +
      '<div class="frow"><div class="ft">' + Math.round(fh) + " of " + fl + " run hours" + (f.changed ? " · changed " + esc(new Date(f.changed + "T12:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric" })) : "") +
      (bat !== null ? " · thermostat battery " + Math.round(bat) + "%" : "") + '</div><div class="fdone' + (due ? " due" : "") + '" role="button" data-a="filter">' + (due ? "I changed it" : "Changed it") + "</div></div></div></div>";
    if (this._insEl.innerHTML !== h) this._insEl.innerHTML = h;
  };

  function addRun(runs, act, from, to) {
    while (from < to) {
      var d = new Date(from), k = d.getFullYear() + "-" + d.getMonth() + "-" + d.getDate();
      var next = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1).getTime();
      var e = Math.min(to, next);
      runs[k] = runs[k] || { heating: 0, cooling: 0 };
      runs[k][act] += e - from;
      from = e;
    }
  }

  EchoClimateCard.prototype._chartSvg = function (pts, t0, t1, rooms, rcol) {
    var W = 600, H = 300, padL = 43, padB = 29, padT = 12, self = this;
    if (!pts.length) return '<div class="loading">No history yet</div>';
    var vals = [];
    pts.forEach(function (p) {
      ["current_temperature", "target_temp_low", "target_temp_high", "temperature"].forEach(function (k) { var v = num(p.a[k]); if (v !== null) vals.push(v); });
    });
    var rs = this._hist.rooms || {};
    rooms.forEach(function (r) { (rs[r.entity] || []).forEach(function (e) { var v = num(e.s !== undefined ? e.s : e.state); if (v !== null) vals.push(v); }); });
    if (!vals.length) return '<div class="loading">No history yet</div>';
    var lo = Math.floor(Math.min.apply(null, vals) - 1), hi = Math.ceil(Math.max.apply(null, vals) + 1);
    var X = function (t) { return padL + (clamp(t, t0, t1) - t0) / (t1 - t0) * (W - padL - 4); };
    var Y = function (v) { return padT + (hi - v) / (hi - lo) * (H - padT - padB); };
    var s = '<svg viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="none">';
    // grid + labels
    var gs = hi - lo > 12 ? 5 : 2;
    for (var g = Math.ceil(lo / gs) * gs; g <= hi; g += gs) {
      s += '<line x1="' + padL + '" x2="' + W + '" y1="' + Y(g) + '" y2="' + Y(g) + '" style="stroke:rgba(255,255,255,.07)"/><text x="' + (padL - 5) + '" y="' + (Y(g) + 3.5) + '" text-anchor="end" style="fill:rgba(255,255,255,.4);font-size:10px">' + g + "°</text>";
    }
    for (var hh = 0; hh <= 24; hh += 6) {
      var tt = t0 + hh * 36e5, xx = X(tt);
      s += '<line x1="' + xx + '" x2="' + xx + '" y1="' + padT + '" y2="' + (H - padB) + '" style="stroke:rgba(255,255,255,.05)"/>' +
        '<text x="' + Math.min(W - 21, Math.max(padL + 14, xx)) + '" y="' + (H - 6) + '" text-anchor="middle" style="fill:rgba(255,255,255,.4);font-size:10px">' + (hh === 24 ? "now" : esc(self._fmtTime(new Date(tt), true))) + "</text>";
    }
    // running bands
    for (var i = 0; i < pts.length - 1; i++) {
      var act = pts[i].a.hvac_action;
      if (act === "heating" || act === "cooling") {
        var x1 = X(pts[i].t), x2 = X(pts[i + 1].t);
        if (x2 - x1 > 0.2) s += '<rect x="' + x1 + '" y="' + padT + '" width="' + (x2 - x1) + '" height="' + (H - padT - padB) + '" style="fill:' + (act === "heating" ? "rgba(255,122,61,.13)" : "rgba(58,168,255,.13)") + '"/>';
      }
    }
    var step = function (key, alt, col, dash) {
      var d = "", last = null;
      pts.forEach(function (p) {
        var v = num(p.a[key]);
        if (v === null && alt) v = alt(p);
        if (v === null) { last = null; return; }
        var x = X(p.t), y = Y(v);
        d += last === null ? "M" + x.toFixed(1) + " " + y.toFixed(1) : "H" + x.toFixed(1) + "V" + y.toFixed(1);
        last = y;
      });
      if (last !== null) d += "H" + X(t1).toFixed(1);
      return d ? '<path d="' + d + '" style="fill:none;stroke:' + col + ";stroke-width:" + (dash ? 1.6 : 2.2) + (dash ? ";stroke-dasharray:4 3" : "") + ';opacity:.95"/>' : "";
    };
    s += step("target_temp_low", function (p) { return p.s === "heat" ? num(p.a.temperature) : null; }, HEAT, true);
    s += step("target_temp_high", function (p) { return p.s === "cool" ? num(p.a.temperature) : null; }, COOL, true);
    rooms.forEach(function (r, ri) {
      var d = "", pen = false;
      (rs[r.entity] || []).forEach(function (e) {
        var v = num(e.s !== undefined ? e.s : e.state), t = tsOf(e);
        if (v === null) { pen = false; return; }
        d += (pen ? "L" : "M") + X(t).toFixed(1) + " " + Y(v).toFixed(1);
        pen = true;
      });
      if (d) s += '<path d="' + d + '" style="fill:none;stroke:' + rcol[ri % 3] + ';stroke-width:1.6;opacity:.85"/>';
    });
    var d2 = "", pen2 = false;
    pts.forEach(function (p) {
      var v = num(p.a.current_temperature);
      if (v === null) { pen2 = false; return; }
      d2 += (pen2 ? "L" : "M") + X(p.t).toFixed(1) + " " + Y(v).toFixed(1);
      pen2 = true;
    });
    s += '<path d="' + d2 + '" style="fill:none;stroke:#fff;stroke-width:2.6;stroke-linejoin:round"/>';
    return s + "</svg>";
  };

  EchoClimateCard.prototype._filterDone = function () {
    var self = this;
    var d = new Date(), iso = d.getFullYear() + "-" + (d.getMonth() < 9 ? "0" : "") + (d.getMonth() + 1) + "-" + (d.getDate() < 10 ? "0" : "") + d.getDate();
    this._call(this._config.set_script, { data: { filter: { hours: 0, changed: iso, notified: false } } }).then(function () {
      self._toast("Filter reset. Next reminder after " + ((self._store().filter || {}).limit || 300) + " run hours");
      self._hass.callService("persistent_notification", "dismiss", { notification_id: "echo_climate_filter" }).catch(function () {});
    });
  };

  // ---------- timers on the nav buttons + the countdown overlay (like the other pages) ----------
  EchoClimateCard.prototype._updateOverlay = function () {
    var el = this._ovEl;
    if (!el || !el.update) return;
    var b = this._config.buttons || [];
    for (var i = 0; i < b.length; i++) if (b[i].timers) { el.path = b[i].navigation_path || null; break; }
    el.update(this._hass);
  };
  EchoClimateCard.prototype._updateBadges = function () {
    var ES = window.EchoShow;
    if (ES && ES.timerBadges) ES.timerBadges(this);
  };

  // ---------- back to the home view after a while ----------
  EchoClimateCard.prototype._touch = function () { this._lastAct = Date.now(); };
  EchoClimateCard.prototype._startIdle = function () {
    var self = this;
    this._touch();
    if (this._idleT || !this._config || !this._config.idle_timeout || !this._config.idle_path) return;
    this._idleT = setInterval(function () {
      if (self._daySheet || self._houseSheet || self._settingsEl || self._comfDraft || (self._draft && self._draft.dragging)) { self._touch(); return; }
      if (Date.now() - self._lastAct >= self._config.idle_timeout * 1000) {
        self._touch();
        if (window.EchoShow?.idleReturn) window.EchoShow.idleReturn(self, navigate);
        else navigate(self._config.idle_path);
      }
    }, 5000);
  };
  EchoClimateCard.prototype._stopIdle = function () {
    if (this._idleT) { clearInterval(this._idleT); this._idleT = null; }
  };

  if (!customElements.get("echo-climate-card")) customElements.define("echo-climate-card", EchoClimateCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "echo-climate-card",
    name: "Echo Climate Card",
    description: "Full-screen thermostat for wall tablets: schedule, holds, comfort profiles, house mode",
  });
  console.info("%c echo-climate-card " + VERSION + " ", "background:#ff7a3d;color:#000;border-radius:3px");
})();

/* ===== echo-notify.js ===== */
/*
 * echo-notify
 * Full-screen, must-dismiss notification layer for the Echo Show kiosk dashboards
 * (companion to echo-weather-card / echo-timer-card / echo-media-card).
 *
 * Load it once as a dashboard resource. It stays idle on every dashboard except the
 * ones whose config has a top-level `echo_notify:` block, so desktop dashboards are
 * never affected. The overlay lives on document.body, above every view, so it keeps
 * showing while the cards navigate between Weather / Timers / Media.
 *
 * Sources (each can be turned on/off in the config):
 *   nws                      National Weather Service active alerts (api.weather.gov),
 *                            polled from this browser for the HA home location.
 *   persistent_notifications HA persistent notifications whose id starts with "echo_"
 *                            (create them from any automation; dismissing on the
 *                            display dismisses them in HA too).
 *   events                   `echo_notify` events on the HA bus (richer options; needs
 *                            the kiosk's HA user to be an administrator).
 * Other cards / the browser console can use window.echoNotify.show({...}).
 *
 * Plain JavaScript. Run node build.js to bundle the cards and Focus styles.
 */
(function () {
  "use strict";

  var VERSION = "2.1.0";
  if (window.echoNotify && window.echoNotify.version) return;  // loaded twice

  var LS_DISMISSED = "echo-notify-dismissed";

  var SEV = {
    info:     { rank: 0, color: "#4aa3ff", icon: "mdi:information-outline",  label: "Notice" },
    minor:    { rank: 1, color: "#4aa3ff", icon: "mdi:alert-circle-outline", label: "Minor" },
    moderate: { rank: 2, color: "#ffc233", icon: "mdi:alert-outline",        label: "Moderate" },
    severe:   { rank: 3, color: "#ff8a1f", icon: "mdi:alert",                label: "Severe" },
    extreme:  { rank: 4, color: "#ff3b3b", icon: "mdi:alert-octagon",        label: "Extreme" },
  };
  function sev(s) { s = String(s || "info").toLowerCase(); return SEV[s] ? s : "info"; }

  // Icons for common NWS event names (first match wins).
  var NWS_ICONS = [
    [/tornado/i, "mdi:weather-tornado"],
    [/hurricane|tropical/i, "mdi:weather-hurricane"],
    [/thunderstorm/i, "mdi:weather-lightning-rainy"],
    [/flood/i, "mdi:home-flood"],
    [/winter|snow|blizzard|ice|freez|frost|sleet/i, "mdi:snowflake-alert"],
    [/wind|gale/i, "mdi:weather-windy"],
    [/heat/i, "mdi:thermometer-alert"],
    [/cold|chill/i, "mdi:thermometer-low"],
    [/fire|red flag/i, "mdi:fire-alert"],
    [/smoke|air quality|dust/i, "mdi:smoke"],
    [/fog/i, "mdi:weather-fog"],
    [/tsunami|surf|marine|rip current|coastal/i, "mdi:waves"],
    [/earthquake/i, "mdi:earth"],
  ];

  var DEFAULTS = {
    sound: true,          // chime when a new notification appears
    sound_repeat: 0,      // seconds between repeat chimes for severe/extreme (0 = once)
    sources: {
      nws: { enabled: false, interval: 300, min_severity: "minor", exclude: [], latitude: null, longitude: null, zone: null },
      persistent_notifications: { enabled: true, prefix: "echo_" },
      events: { enabled: true, event_type: "echo_notify" },
    },
    devices: [],
  };

  function esc(s) {
    return String(s === undefined || s === null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function merge(a, b) {
    var o = {}, k;
    for (k in a) o[k] = a[k];
    if (b) for (k in b) {
      if (b[k] && typeof b[k] === "object" && !Array.isArray(b[k]) && a[k] && typeof a[k] === "object" && !Array.isArray(a[k])) o[k] = merge(a[k], b[k]);
      else o[k] = b[k];
    }
    return o;
  }
  function log() {
    var a = ["%c echo-notify ", "background:#ff8a1f;color:#000;border-radius:3px"];
    for (var i = 0; i < arguments.length; i++) a.push(arguments[i]);
    console.info.apply(console, a);
  }

  // ---------- which display is this? (same rules as the other echo cards) ----------
  function echoDisplayName() {
    if (window.__echoDisplayP) return window.__echoDisplayP;
    var forced = null;
    try {
      var m = /[?&]echo_display=([^&]+)/.exec(window.location.search);
      if (m) window.localStorage.setItem("echo-display", decodeURIComponent(m[1]));
      forced = window.localStorage.getItem("echo-display");
    } catch (e) { /* storage unavailable */ }
    if (forced) window.__echoDisplayP = Promise.resolve(forced);
    else if (window.kioskSatellite && window.kioskSatellite.getDeviceInfo) {
      window.__echoDisplayP = window.kioskSatellite.getDeviceInfo().then(function (d) {
        return d ? String(d.name || d.model || "") : "";
      }, function () { return ""; });
    } else window.__echoDisplayP = Promise.resolve("");
    return window.__echoDisplayP;
  }
  function matchDisplay(devices, name) {
    if (!devices || !name) return null;
    var n = String(name).toLowerCase();
    for (var i = 0; i < devices.length; i++) {
      var mt = devices[i].match;
      if (mt && n.indexOf(String(mt).toLowerCase()) !== -1) return devices[i];
    }
    return null;
  }

  // ---------- dismissed ids (per display, kept until the alert would have expired) ----------
  var Dismissed = {
    _load: function () {
      try { return JSON.parse(window.localStorage.getItem(LS_DISMISSED) || "{}") || {}; } catch (e) { return {}; }
    },
    has: function (id) { return !!this._load()[id]; },
    add: function (id, until) {
      var d = this._load(), now = Date.now(), k;
      d[id] = until && until > now ? until : now + 7 * 864e5;
      for (k in d) if (d[k] < now) delete d[k];
      try { window.localStorage.setItem(LS_DISMISSED, JSON.stringify(d)); } catch (e) { /* ignore */ }
    },
    clear: function () { try { window.localStorage.removeItem(LS_DISMISSED); } catch (e) { /* ignore */ } },
  };

  // ---------- chime (Web Audio, no files) ----------
  var Chime = (function () {
    var ctx = null;
    function play(level) {
      const gain = (window.EchoShow?.prefs.get("alert_gain") ?? 70) / 100;
      if (!(gain > 0)) return;
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try {
        if (!ctx) ctx = new AC();
        if (ctx.state === "suspended") ctx.resume();
        var notes = level >= 3 ? [880, 660, 880, 660] : [660, 880];
        var t = ctx.currentTime + 0.05;
        notes.forEach(function (f, i) {
          var o = ctx.createOscillator(), g = ctx.createGain();
          o.type = "sine"; o.frequency.value = f;
          g.gain.setValueAtTime(0.0001, t + i * 0.28);
          g.gain.exponentialRampToValueAtTime(0.5 * gain, t + i * 0.28 + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.28 + 0.26);
          o.connect(g); g.connect(ctx.destination);
          o.start(t + i * 0.28); o.stop(t + i * 0.28 + 0.3);
        });
      } catch (e) { /* audio unavailable */ }
    }
    return { play: play };
  })();

  // ---------- text helpers ----------
  // NWS text is hard-wrapped at ~70 chars with blank lines between paragraphs, and
  // sections like "* WHAT...Winds 25 mph". Turn it into readable HTML.
  function nwsText(s) {
    if (!s) return "";
    return String(s).replace(/\r/g, "").split(/\n\s*\n/).map(function (p) {
      p = p.replace(/\s*\n\s*/g, " ").trim();
      if (!p) return "";
      var m = /^\*\s*([A-Z][A-Z \/]+?)\.\.\.\s*([\s\S]*)$/.exec(p);
      if (m) return '<p><b>' + esc(m[1].charAt(0) + m[1].slice(1).toLowerCase()) + ':</b> ' + esc(m[2]) + "</p>";
      return "<p>" + esc(p) + "</p>";
    }).join("");
  }
  function rgba(hex, a) {
    var m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(hex || ""));
    if (!m) return "rgba(255,255,255," + a + ")";
    return "rgba(" + parseInt(m[1], 16) + "," + parseInt(m[2], 16) + "," + parseInt(m[3], 16) + "," + a + ")";
  }
  function plainText(s) {
    if (!s) return "";
    return String(s).split(/\n\s*\n/).map(function (p) { return "<p>" + esc(p).replace(/\n/g, "<br>") + "</p>"; }).join("");
  }
  function fmtTime(iso) {
    if (!iso) return "";
    var d = new Date(iso);
    if (isNaN(d)) return "";
    var today = new Date(), tm = new Date(today.getTime() + 864e5);
    var time = d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    if (d.toDateString() === today.toDateString()) return "today " + time;
    if (d.toDateString() === tm.toDateString()) return "tomorrow " + time;
    return d.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" }) + " " + time;
  }

  // ---------- the overlay ----------
  var STYLE = [
    ":host{all:initial;}",
    ".wrap{position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;background:rgba(2,4,10,.72);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);font-family:var(--es-font,var(--ha-font-family-body,Roboto,'Helvetica Neue',Arial,sans-serif));color:#fff;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;animation:fade .25s ease-out;}",
    "@keyframes fade{from{opacity:0}to{opacity:1}}",
    "@keyframes pop{from{transform:scale(.94);opacity:0}to{transform:scale(1);opacity:1}}",
    "@keyframes pulse{0%,100%{box-shadow:0 0 0 0 var(--c)}50%{box-shadow:0 0 0 1.4vh transparent}}",
    ".panel{position:relative;display:flex;flex-direction:column;width:86vw;max-height:90vh;box-sizing:border-box;background:linear-gradient(180deg,var(--es-pan1,#1c2540),var(--es-pan2,#121829));border:1px solid rgba(255,255,255,.1);border-radius:3.4vh;box-shadow:0 20px 60px rgba(0,0,0,.6);overflow:hidden;animation:pop .3s ease-out;}",
    ".bar{height:1.4vh;background:var(--c);flex:0 0 auto;}",
    ".hd{display:flex;align-items:center;gap:2.6vh;padding:3vh 3.6vh 2vh;flex:0 0 auto;}",
    ".ic{flex:0 0 auto;width:11vh;height:11vh;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--c22);color:var(--c);}",
    ".lv3 .ic,.lv4 .ic{animation:pulse 1.6s ease-in-out infinite;}",
    ".ic ha-icon{--mdc-icon-size:6.4vh;width:6.4vh;height:6.4vh;display:inline-flex;}",
    ".tt{flex:1 1 auto;min-width:0;}",
    ".kick{font-size:2.5vh;letter-spacing:.1em;text-transform:uppercase;color:var(--c);font-weight:500;margin-bottom:.6vh;}",
    ".title{font-size:5.2vh;line-height:1.1;font-weight:500;}",
    ".sub{font-size:2.8vh;opacity:.7;margin-top:.8vh;line-height:1.3;}",
    ".count{flex:0 0 auto;align-self:flex-start;font-size:2.6vh;padding:.8vh 1.8vh;border-radius:2vh;background:rgba(255,255,255,.1);opacity:.85;}",
    ".meta{display:flex;flex-wrap:wrap;gap:1.2vh;padding:0 3.6vh 1.6vh;flex:0 0 auto;}",
    ".chip{font-size:2.5vh;padding:.8vh 1.8vh;border-radius:2vh;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.08);}",
    ".body{flex:1 1 auto;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:0 3.6vh;font-size:3vh;line-height:1.45;color:rgba(255,255,255,.9);user-select:text;-webkit-user-select:text;touch-action:pan-y;}",
    /* Kiosk Satellite's Disable scrolling (2026.11.1+) adds *{touch-action:pinch-zoom !important} to every shadow root: keep our lists scrollable. */
    ".body,.body *{touch-action:pan-y !important;}",
    ".body p{margin:0 0 1.6vh;}",
    ".body b{color:#fff;font-weight:500;}",
    ".inst{margin-top:1vh;padding:1.8vh 2.2vh;border-radius:2vh;background:var(--c14);border-left:.6vh solid var(--c);}",
    ".inst h4{margin:0 0 1vh;font-size:2.5vh;letter-spacing:.1em;text-transform:uppercase;font-weight:500;color:var(--c);}",
    ".ft{display:flex;gap:2vh;padding:2.4vh 3.6vh 3vh;flex:0 0 auto;}",
    ".btn{flex:1 1 auto;height:10vh;border-radius:5vh;display:flex;align-items:center;justify-content:center;font-size:3.8vh;font-weight:500;cursor:pointer;background:var(--c);color:#0b0f1a;}",
    ".btn.all{flex:0 0 auto;padding:0 4vh;background:rgba(255,255,255,.12);color:#fff;font-weight:400;}",
    ".btn ha-icon{--mdc-icon-size:4.6vh;width:4.6vh;height:4.6vh;display:inline-flex;margin-right:1.2vh;}",
    ".btn:active{transform:scale(.97);}",
  ].join("");

  function Overlay(onDismiss, onDismissAll) {
    this.host = null;
    this.root = null;
    this.onDismiss = onDismiss;
    this.onDismissAll = onDismissAll;
  }
  Overlay.prototype._ensure = function () {
    if (this.host && this.host.isConnected) return;
    var host = document.createElement("echo-notify-layer");
    var root = host.attachShadow({ mode: "open" });
    var self = this;
    // Keep touches from reaching the kiosk's swipe-between-views handlers underneath.
    ["touchstart", "touchmove", "touchend", "pointerdown", "mousedown", "wheel", "keydown"].forEach(function (t) {
      host.addEventListener(t, function (ev) { ev.stopPropagation(); }, { passive: true });
    });
    root.addEventListener("click", function (ev) {
      var t = ev.target.closest ? ev.target.closest("[data-act]") : null;
      if (!t) return;
      ev.stopPropagation();
      if (t.getAttribute("data-act") === "dismiss") self.onDismiss();
      else if(t.dataset.act==="pick")self.onPick(t.dataset.key);
      else if(t.dataset.act==="all"){
        if(t.dataset.ask==="yes")self.onDismissAll();
        else{
          t.dataset.ask="yes";t.textContent="Confirm all";
          setTimeout(()=>{t.dataset.ask="";t.textContent="Dismiss all";},4000);
        }
      }
    });
    document.body.appendChild(host);
    this.host = host; this.root = root;
  };
  Overlay.prototype.hide = function () {
    if (this.host) { this.host.remove(); this.host = null; this.root = null; }
    this._shown = null;
  };
  Overlay.prototype.render = function (n, pos, total, queue) {
    this._ensure();
    var sig = n.key + "|" + JSON.stringify(queue.map((x) => [x.key, x.severity, x.title, x.message, x.ts]));
    if (this._shown === sig) return;
    var first = !this._shown || this._shown.split("|")[0] !== n.key;
    this._shown = sig;
    var s = SEV[n.severity];
    var col = n.color || s.color;
    var meta = (n.meta || [])
      .filter(Boolean)
      .map(function (m) {
        return '<span class="chip">' + esc(m) + "</span>";
      })
      .join("");
    var html =
      "<style>" +
      STYLE +
      EchoFocus.css.alerts +
      "</style>" +
      '<div class="wrap lv' +
      s.rank +
      '" style="--c:' +
      esc(col) +
      ";--c22:" +
      rgba(col, 0.22) +
      ";--c14:" +
      rgba(col, 0.14) +
      '">' +
      '<div class="panel" role="alertdialog" aria-modal="true">' +
      (total > 1
        ? "<nav>" +
          queue
            .map(
              (x) =>
                '<button data-act="pick" class="' +
                (n.key === x.key ? "picked" : "") +
                '" data-key="' +
                esc(x.key) +
                '" style="--tone:' +
                SEV[x.severity].color +
                '"><small>' +
                SEV[x.severity].label +
                "</small>" +
                esc(x.title || "Notification") +
                "</button>"
            )
            .join("") +
          "</nav>"
        : "") +
      '<section class="beacon"><div class="bar"></div>' +
      '<div class="hd">' +
      '<div class="ic"><ha-icon icon="' +
      esc(n.icon || s.icon) +
      '"></ha-icon></div>' +
      '<div class="tt">' +
      '<div class="kick">' +
      s.label +
      (n.kicker ? " · " + esc(n.kicker) : "") +
      "</div>" +
      '<div class="title">' +
      esc(n.title || "Notification") +
      "</div>" +
      (n.subtitle ? '<div class="sub">' + esc(n.subtitle) + "</div>" : "") +
      "</div>" +
      (total > 1 ? '<div class="count">' + pos + " of " + total + "</div>" : "") +
      "</div>" +
      (meta ? '<div class="meta">' + meta + "</div>" : "") +
      '<div class="body">' +
      (n.html || plainText(n.message)) +
      (n.instruction
        ? '<div class="inst"><h4>What to do</h4>' + (n.instructionHtml || plainText(n.instruction)) + "</div>"
        : "") +
      "</div>" +
      '<div class="ft">' +
      (total > 1 ? '<div class="btn all" data-act="all">Dismiss all</div>' : "") +
      '<div class="btn" data-act="dismiss"><ha-icon icon="mdi:check"></ha-icon>' +
      esc(n.button || (total > 1 ? "Dismiss & next" : "Dismiss")) +
      "</div>" +
      "</div></section></div></div>";
    this.root.innerHTML = html;
    if (!first) {
      var w = this.root.querySelector(".wrap"),
        p = this.root.querySelector(".panel");
      if (w) w.style.animation = "none";
      if (p) p.style.animation = "none";
    }
  };

  // ---------- the manager ----------
  function Manager() {
    this.hass = null;
    this.conn = null;
    this.cfg = null;           // effective config for the current dashboard, or null (idle)
    this.dash = null;          // url_path the config belongs to
    this.items = {};           // key -> notification
    this.sources = {};         // source name -> { stop() }
    this.overlay = new Overlay(this._dismissTop.bind(this), this._dismissAll.bind(this));
    this._seen = {};
    this._repeatT = null;
  }

  Manager.prototype.start = function () {
    var self = this;
    var tries = 0;
    (function wait() {
      var ha = document.querySelector("home-assistant");
      if (ha && ha.hass && ha.hass.connection) {
        self.hass = ha.hass;
        self.conn = ha.hass.connection;
        self._watchHass(ha);
        self._route();
        window.addEventListener("location-changed", function () { setTimeout(function () { self._route(); }, 50); });
        window.addEventListener("popstate", function () { self._route(); });
        self.conn.addEventListener("ready", function () { self._restartSources(); });
        return;
      }
      if (tries++ < 600) setTimeout(wait, 500);
    })();
  };

  // hass is replaced on every state change; keep a fresh reference.
  Manager.prototype._watchHass = function (ha) {
    var self = this;
    if (window.EchoShowPage?.stateEvents) {
      window.addEventListener("echo-hass", ev => { self.hass = ev.detail; });
    } else setInterval(function () { if (ha.hass) self.hass = ha.hass; }, 2000);
  };

  Manager.prototype._route = function () {
    var dash = (window.location.pathname.split("/")[1] || "lovelace");
    if (dash === this.dash) return;
    this.dash = dash;
    var self = this;
    this.hass.callWS({ type: "lovelace/config", url_path: dash === "lovelace" ? null : dash }).then(function (c) {
      if (self.dash !== dash) return;
      var raw = c && c.echo_notify;
      if (!raw) { self._deactivate(); return; }
      echoDisplayName().then(function (name) {
        var prof = matchDisplay(raw.devices, name);
        var cfg = merge(DEFAULTS, raw);
        if (prof) { var p = {}, k; for (k in prof) if (k !== "match") p[k] = prof[k]; cfg = merge(cfg, p); }
        self._display = name;
        self._activate(cfg);
      });
    }, function () { self._deactivate(); });
  };

  Manager.prototype._activate = function (cfg) {
    var same = this.cfg && JSON.stringify(this.cfg) === JSON.stringify(cfg);
    this.cfg = cfg;
    if (!same) this._restartSources();
    this._paint();
  };
  Manager.prototype._deactivate = function () {
    this.cfg = null;
    this._stopSources();
    this.items = {};
    this._paint();
  };

  Manager.prototype._stopSources = function () {
    for (var k in this.sources) { try { this.sources[k].stop(); } catch (e) { /* ignore */ } }
    this.sources = {};
  };
  Manager.prototype._restartSources = function () {
    this._stopSources();
    if (!this.cfg) return;
    var s = this.cfg.sources || {};
    if (s.nws && s.nws.enabled) this.sources.nws = NwsSource(this, s.nws);
    if (s.persistent_notifications && s.persistent_notifications.enabled) this.sources.pn = PnSource(this, s.persistent_notifications);
    if (s.events && s.events.enabled) this.sources.ev = EventSource(this, s.events);
  };

  // Replace all items from one source with a new set (sources call this).
  Manager.prototype.setSource = function (source, list) {
    var k;
    for (k in this.items) if (this.items[k].source === source) delete this.items[k];
    (list || []).forEach(function (n) { n.source = source; this._add(n); }, this);
    this._paint();
  };
  Manager.prototype.add = function (n) { this._add(n); this._paint(); return n.key; };
  Manager.prototype._add = function (n) {
    n.severity = sev(n.severity);
    n.key = n.source + ":" + (n.id || ("n" + Date.now() + Math.random().toString(36).slice(2, 6)));
    n.ts = n.ts || Date.now();
    if (n.persist !== false && Dismissed.has(n.key)) return;
    this.items[n.key] = n;
  };
  Manager.prototype.remove = function (source, id) {
    delete this.items[source + ":" + id];
    this._paint();
  };

  Manager.prototype._queue = function () {
    var list = [], k;
    for (k in this.items) list.push(this.items[k]);
    list.sort(function (a, b) { return (SEV[b.severity].rank - SEV[a.severity].rank) || (a.ts - b.ts); });
    return list;
  };

  // Chime on this display? The settings panel's per-display choice wins over the config.
  Manager.prototype._sound = function () {
    var p = window.EchoShow ? window.EchoShow.prefs.get("notify_sound") : null;
    return p !== null && p !== undefined ? !!p : !!(this.cfg && this.cfg.sound);
  };

  Manager.prototype._paint = function () {
    var q = this.cfg ? this._queue() : [];
    if (window.EchoShow?.bedsideQuiet) q = q.filter(n => ["severe", "extreme"].includes(n.severity));
    if (!q.length) { this.overlay.hide(); this._stopRepeat(); return; }
    var top = q[0];
    if(this._priority!==top.key)this._selected=null;
    this._priority=top.key;
    this.overlay.onPick=key=>{this._selected=key;this._paint();};
    const current=this.items[this._selected]||top;
    this.overlay.render(current,q.indexOf(current)+1,q.length,q);
    if (!this._seen[top.key]) {
      this._seen[top.key] = true;
      if (this._sound() && top.sound !== false) Chime.play(SEV[top.severity].rank);
      this._startRepeat(top);
    }
  };
  Manager.prototype._startRepeat = function (n) {
    this._stopRepeat();
    var every = Number(this.cfg.sound_repeat) || 0;
    if (!every || !this._sound() || n.sound === false || SEV[n.severity].rank < 3) return;
    var self = this;
    this._repeatT = setInterval(function () {
      var q = self._queue();
      if (!q.length || q[0].key !== n.key) { self._stopRepeat(); return; }
      Chime.play(SEV[n.severity].rank);
    }, every * 1000);
  };
  Manager.prototype._stopRepeat = function () { if (this._repeatT) { clearInterval(this._repeatT); this._repeatT = null; } };

  Manager.prototype._dismiss = function (n) {
    delete this.items[n.key];
    if (n.persist !== false) Dismissed.add(n.key, n.until);
    if (typeof n.onDismiss === "function") { try { n.onDismiss(n); } catch (e) { /* ignore */ } }
  };
  Manager.prototype._dismissTop = function () {
    var q = this._queue();
    if (q.length) this._dismiss(this.items[this._selected]||q[0]);
    this._selected=null;
    this._paint();
  };
  Manager.prototype._dismissAll = function () {
    this._queue().forEach(this._dismiss, this);
    this._paint();
  };

  // ---------- source: National Weather Service ----------
  var NWS_RANK = { unknown: 0, minor: 1, moderate: 2, severe: 3, extreme: 4 };

  function nwsToNote(f) {
    var p = f.properties || {};
    var s = String(p.severity || "").toLowerCase();
    var level = NWS_RANK[s] !== undefined ? s : "minor";
    if (level === "unknown") level = "minor";
    var icon = null;
    for (var i = 0; i < NWS_ICONS.length; i++) if (NWS_ICONS[i][0].test(p.event || "")) { icon = NWS_ICONS[i][1]; break; }
    var ends = p.ends || p.expires;
    return {
      id: p.id || f.id,
      severity: level,
      icon: icon || SEV[level].icon,
      kicker: "National Weather Service · " + (p.severity || "Alert"),
      title: p.event || "Weather alert",
      subtitle: p.headline || "",
      meta: [
        p.onset || p.effective ? "From " + fmtTime(p.onset || p.effective) : "",
        ends ? "Until " + fmtTime(ends) : "",
        p.urgency && p.urgency !== "Unknown" ? "Urgency: " + p.urgency : "",
        p.areaDesc ? p.areaDesc.split(";").slice(0, 3).join(";") + (p.areaDesc.split(";").length > 3 ? "…" : "") : "",
      ],
      html: nwsText(p.description),
      instruction: p.instruction || "",
      instructionHtml: nwsText(p.instruction),
      until: ends ? new Date(ends).getTime() + 36e5 : null,
    };
  }

  function nwsUrl(mgr, c) {
    if (c.zone) return "https://api.weather.gov/alerts/active?zone=" + encodeURIComponent([].concat(c.zone).join(","));
    var lat = c.latitude != null ? c.latitude : mgr.hass.config.latitude;
    var lon = c.longitude != null ? c.longitude : mgr.hass.config.longitude;
    return "https://api.weather.gov/alerts/active?status=actual&point=" + Number(lat).toFixed(4) + "," + Number(lon).toFixed(4);
  }

  function nwsFetch(url) {
    return fetch(url, { headers: { Accept: "application/geo+json" }, cache: "no-store" }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    });
  }

  function NwsSource(mgr, c) {
    var stopped = false, t = null, fails = 0;
    var min = NWS_RANK[String(c.min_severity || "minor").toLowerCase()] || 0;
    var exclude = [].concat(c.exclude || []).map(function (x) { return String(x).toLowerCase(); });
    var url = nwsUrl(mgr, c);
    function poll() {
      if (stopped) return;
      nwsFetch(url).then(function (j) {
        if (stopped) return;
        fails = 0;
        var list = (j.features || []).filter(function (f) {
          var p = f.properties || {};
          if (p.status && p.status !== "Actual") return false;
          if (p.messageType === "Cancel") return false;
          if (exclude.indexOf(String(p.event || "").toLowerCase()) !== -1) return false;
          var r = NWS_RANK[String(p.severity || "unknown").toLowerCase()] || 1;
          return r >= min;
        }).map(nwsToNote);
        mgr.setSource("nws", list);
        mgr.nwsStatus = { ok: true, at: new Date().toISOString(), count: list.length, url: url };
      }, function (e) {
        fails++;
        mgr.nwsStatus = { ok: false, at: new Date().toISOString(), error: String(e), url: url };
        log("NWS fetch failed", e);
      }).then(function () {
        if (stopped) return;
        var every = Math.max(60, Number(c.interval) || 300) * 1000;
        t = setTimeout(poll, fails ? Math.min(every, 60000 * fails) : every);
      });
    }
    poll();
    return { stop: function () { stopped = true; clearTimeout(t); mgr.setSource("nws", []); } };
  }

  // ---------- source: HA persistent notifications with id "echo_*" ----------
  // Optional severity in the id: echo_<info|minor|moderate|severe|extreme>_<anything>.
  // Optional target at the end: echo_<anything>@<part of a display's name>, e.g. echo_leak@kitchen_echo_show_5,
  // shows only on displays whose Kiosk Satellite name contains it (spaces and underscores are the same).
  function slugOf(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, ""); }
  function PnSource(mgr, c) {
    var prefix = c.prefix || "echo_";
    var all = {};
    function publish() {
      var list = [], id;
      for (id in all) {
        var p = all[id], at = id.lastIndexOf("@");
        if (at > 0 && slugOf(mgr._display).indexOf(slugOf(id.slice(at + 1))) === -1) continue;
        var m = new RegExp("^" + prefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(info|minor|moderate|severe|extreme)_").exec(id);
        list.push({
          id: id,
          severity: m ? m[1] : "info",
          kicker: "Home Assistant",
          title: p.title || "Notification",
          message: p.message || "",
          ts: p.created_at ? new Date(p.created_at).getTime() : Date.now(),
          persist: false,   // HA owns it: dismissing here dismisses it there
          onDismiss: function (n) {
            mgr.hass.callService("persistent_notification", "dismiss", { notification_id: n.id }).catch(function (e) { log("dismiss failed", e); });
          },
        });
      }
      mgr.setSource("pn", list);
    }
    var unsubP = mgr.conn.subscribeMessage(function (msg) {
      var n = msg.notifications || {}, id;
      if (msg.type === "current") all = {};
      if (msg.type === "removed") { for (id in n) delete all[id]; }
      else { for (id in n) if (id.indexOf(prefix) === 0) all[id] = n[id]; }
      publish();
    }, { type: "persistent_notification/subscribe" });
    unsubP.catch(function (e) { log("persistent_notification subscribe failed", e); });
    return { stop: function () { unsubP.then(function (u) { u(); }, function () {}); mgr.setSource("pn", []); } };
  }

  // ---------- source: echo_notify events ----------
  // data: { title, message, severity, icon, id, display (match), sound, color, button, dismiss: true }
  function EventSource(mgr, c) {
    var type = c.event_type || "echo_notify";
    if (mgr.hass.user && !mgr.hass.user.is_admin) {
      log("events source needs an admin HA user on this display; use persistent notifications (id echo_*) instead.");
      return { stop: function () {} };
    }
    var unsub = mgr.conn.subscribeEvents(function (ev) {
      var d = ev.data || {};
      if (d.display && slugOf(mgr._display).indexOf(slugOf(d.display)) === -1) return;
      if (d.dismiss) { if (d.id) mgr.remove("event", d.id); return; }
      mgr.add({
        source: "event", id: d.id, severity: d.severity, icon: d.icon, color: d.color,
        kicker: d.kicker || "Home Assistant", title: d.title, subtitle: d.subtitle,
        message: d.message, instruction: d.instruction, sound: d.sound, button: d.button,
        persist: !!d.id,
      });
    }, type);
    unsub.catch(function (e) { log("event subscribe failed", e); });
    return { stop: function () { unsub.then(function (u) { u(); }, function () {}); } };
  }

  // ---------- boot + public API ----------
  var mgr = new Manager();
  window.echoNotify = {
    previewChime: () => Chime.play(1),
    version: VERSION,
    // Show a notification from any card / the console. Returns its key.
    // echoNotify.show({ title, message, severity, icon, kicker, subtitle, instruction, id, persist })
    show: function (n) { n = n || {}; n.source = n.source || "api"; if (n.persist === undefined) n.persist = false; return mgr.add(n); },
    dismiss: function (key) { var n = mgr.items[key]; if (n) { mgr._dismiss(n); mgr._paint(); } },
    list: function () { return mgr._queue(); },
    bedsideQuiet: function (on) { if (!!window.EchoShow.bedsideQuiet !== on) { window.EchoShow.bedsideQuiet = on; mgr._paint(); } },
    status: function () { return { active: !!mgr.cfg, dashboard: mgr.dash, display: mgr._display, config: mgr.cfg, nws: mgr.nwsStatus }; },
    resetDismissed: function () { Dismissed.clear(); if (mgr.cfg) mgr._restartSources(); },
    // Show the current NWS alerts for any point (e.g. somewhere with active alerts), for testing the look.
    previewNws: function (lat, lon) {
      return nwsFetch("https://api.weather.gov/alerts/active?status=actual&point=" + lat + "," + lon).then(function (j) {
        var list = (j.features || []).map(nwsToNote).map(function (n) { n.persist = false; n.id = "preview-" + n.id; return n; });
        mgr.setSource("preview", list);
        if (!mgr.cfg) mgr.cfg = merge(DEFAULTS, {}); mgr._paint();
        return list.length;
      });
    },
  };
  mgr.start();
  log("v" + VERSION);
})();

;(function () {
  window.EchoShowDashboard = { version: "2.8.3", cards: ["echo-focus 1.3.8","echo-show-common 3.4.0","echo-weather-card 2.5.5","echo-clock-card 4.4.0","../legacy/echo-bedside-card 1.1.0","echo-media-card 2.3.2","echo-climate-card 2.3.0","echo-notify 2.1.0"] };
  console.info("%c Echo Show Dashboard 2.8.3 ", "background:#ff8a00;color:#000;border-radius:3px");
})();

;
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
