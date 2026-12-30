#!/usr/bin/env node
/*
 * Builds dist/echo-show-dashboard.js: the 8-inch and bedside builds combined,
 * so Home Assistant only needs a single dashboard resource.
 *
 *   node build.js          build
 *   node build.js --check  fail if dist/ is out of date with src/ (used by CI)
 *
 * No dependencies. Each source file is a self-contained IIFE that guards its own
 * customElements.define(), so the bundle is safe to load next to old copies.
 */
"use strict";

var fs = require("fs");
var path = require("path");
var vm = require("vm");

var ROOT = __dirname;
var pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));

// Load order matters only for readability; the cards don't depend on each other at load time.
var FILES = [
  "echo-focus.js",
  "echo-show-common.js",
  "echo-weather-card.js",
  "echo-clock-card.js",
  "../legacy/echo-bedside-card.js", // Keep existing custom:echo-bedside-card dashboards working.
  "echo-media-card.js",
  "echo-climate-card.js",
  "echo-notify.js",
];

function versionOf(src) {
  var m = /var VERSION = "([^"]+)"/.exec(src);
  return m ? m[1] : "?";
}

var parts = [], versions = [];
FILES.forEach(function (f) {
  var src = fs.readFileSync(path.join(ROOT, "src", f), "utf8");
  if (f === "echo-media-card.js") src = injectGuard(src);
  if (f === "echo-focus.js") {
    var css = {};
    ["base", "weather", "clock", "climate", "media", "settings", "alerts"].forEach(function (name) {
      css[name] = fs.readFileSync(path.join(ROOT, "src", name + ".css"), "utf8");
    });
    src = src.replace(/\/\* focus styles \*\/\s*\{\}/, function () { return JSON.stringify(css); });
  }
  new vm.Script(src, { filename: f });              // syntax check
  versions.push(f.replace(/\.js$/, "") + " " + versionOf(src));
  parts.push("\n/* ===== " + f + " ===== */\n" + src.replace(/\s+$/, "") + "\n");
});

var banner =
  "/*!\n" +
  " * Echo Show Dashboard " + pkg.version + "\n" +
  " * " + pkg.homepage + "\n" +
  " * " + versions.join(", ") + "\n" +
  " * License: " + pkg.license + "\n" +
  " * Built from src/ by build.js. Edit the files in src/, not this one.\n" +
  " */\n";

var footer =
  "\n;(function () {\n" +
  "  window.EchoShowDashboard = { version: " + JSON.stringify(pkg.version) + ", cards: " + JSON.stringify(versions) + " };\n" +
  "  console.info(\"%c Echo Show Dashboard " + pkg.version + " \", \"background:#ff8a00;color:#000;border-radius:3px\");\n" +
  "})();\n";

var out = banner + parts.join("") + footer;
new vm.Script(out, { filename: "echo-show-dashboard.js" });

// The Kiosk Satellite custom page: page/echo-show.html with the icons from page/icons.json.
function injectGuard(source) {
  const guard = fs.readFileSync(path.join(ROOT, "page", "bedroom-lock.js"), "utf8");
  if (!source.includes("/*BEDROOM_GUARD*/")) throw Error("Missing bedroom guard marker");
  return source.replace("/*BEDROOM_GUARD*/", () => guard);
}
var tpl = fs.readFileSync(path.join(ROOT, "page", "echo-show.html"), "utf8");
var icons = JSON.stringify(JSON.parse(fs.readFileSync(path.join(ROOT, "page", "icons.json"), "utf8")));
if (tpl.indexOf("/*ICONS*/{}") === -1) throw new Error("page/echo-show.html: /*ICONS*/{} placeholder missing");
var page = injectGuard(tpl).replace("/*ICONS*/{}", function () { return icons; });

// Independent build for the 8-inch kiosk. Only the HACS packaging step needs both.
if (process.argv.includes("--display-only")) {
  fs.mkdirSync(path.join(ROOT, "build"), { recursive: true });
  fs.writeFileSync(path.join(ROOT, "build", "echo-show-8.js"), out);
  console.log("wrote build/echo-show-8.js");
  return;
}
require("./bedside/build.js");
const bedside = fs.readFileSync(path.join(ROOT, "bedside/dist/echo-bedside.js"), "utf8");
out += "\n;\n" + bedside;
new vm.Script(out, { filename: "echo-show-dashboard.js" });
var outputs = [["echo-show-dashboard.js", out], ["echo-show.html", page]];
if (process.argv.indexOf("--check") !== -1) {
  outputs.forEach(function (o) {
    var dest = path.join(ROOT, "dist", o[0]);
    var cur = fs.existsSync(dest) ? fs.readFileSync(dest, "utf8") : "";
    if (cur !== o[1]) {
      console.error("dist/" + o[0] + " is out of date. Run: node build.js");
      process.exit(1);
    }
  });
  console.log("dist/ is up to date (" + out.length + " + " + page.length + " bytes)");
} else {
  fs.mkdirSync(path.join(ROOT, "dist"), { recursive: true });
  outputs.forEach(function (o) { fs.writeFileSync(path.join(ROOT, "dist", o[0]), o[1]); });
  console.log("wrote dist/echo-show-dashboard.js (" + out.length + " bytes): " + versions.join(", "));
  console.log("wrote dist/echo-show.html (" + page.length + " bytes)");
}
