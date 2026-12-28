// Screenshots for the README (docs/*.png), one per page at the Echo Show 8's 1280×800,
// with real Material Design icons in place of the test page's initials.
//   npm i -g playwright && NODE_PATH=$(npm root -g) node test/readme-shots.js
const { chromium } = require("playwright");
const icons = require("../page/icons.json");
const path = require("path");

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  await p.addInitScript((icons) => {
    class Icon extends HTMLElement {
      static get observedAttributes() {
        return ["icon"];
      }
      connectedCallback() {
        this.r();
      }
      attributeChangedCallback() {
        this.r();
      }
      r() {
        const d =
          icons[(this.getAttribute("icon") || "").replace(/^mdi:/, "")] || "";
        this.style.cssText += ";align-items:center;justify-content:center";
        this.innerHTML =
          '<svg viewBox="0 0 24 24" style="width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px);fill:currentColor;display:block"><path d="' +
          d +
          '"/></svg>';
      }
    }
    try {
      localStorage.setItem(
        "echo-show-prefs",
        JSON.stringify({ overlay: "off" }),
      );
    } catch (e) {} // keep pages uncovered
    const define = customElements.define.bind(customElements);
    customElements.define = (name, cls, opts) =>
      define(name, name === "ha-icon" ? Icon : cls, opts);
  }, icons);
  const url = "file://" + path.join(__dirname, "index.html");
  for (const [view, name] of [
    ["weather", "weather"],
    ["clock-timers", "clock"],
    ["media", "media"],
    ["climate", "climate"],
    ["settings-quick", "settings"],
  ]) {
    await p.goto(url + "?rooms&focus#" + view);
    await p.reload();
    await p.waitForTimeout(1800);
    await p.screenshot({
      path: path.join(__dirname, "..", "docs", name + ".png"),
    });
  }
  for (const [view, name] of [
    ["clock-timers", "timer-start"],
    ["clock-alarms", "alarm-start"],
    ["media", "media-start"],
  ]) {
    await p.goto(url + "?kiosk&notimers&noalarms&radio#" + view);
    await p.reload();
    await p.waitForTimeout(950);
    if (view === "media") {
      await p.evaluate(() => {
        card._manual = true;
        card._sel = 1;
        card._paint();
      });
      await p.waitForSelector(".qfg .tile:nth-child(6)", { timeout: 5000 });
    }
    await p.screenshot({
      path: path.join(__dirname, "..", "docs", name + ".png"),
    });
  }
  await b.close();
})();
