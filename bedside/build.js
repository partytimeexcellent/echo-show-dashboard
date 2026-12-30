// The bedroom bundle has no dependencies on the kitchen build or HA globals.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { version } = require("./package.json");
const read = (name) => fs.readFileSync(path.join(__dirname, "src", name), "utf8");
const source = read("display.js")
  .replace("/* NIGHT UI */", () => read("night.js"))
  .replace('/* NIGHT CSS */ ""', () => JSON.stringify(read("night.css")))
  .replace("/* BEDROOM CONTROLS */", () => read("controls.js"))
  .replace("/* ALARM CLIENT */", () => read("alarms.js"))
  .replace("__BUILD_VERSION__", version);
const out = "/*! Echo Bedside " + version + " */\n" + source;
new vm.Script(out);
const target = path.join(__dirname, "dist", "echo-bedside.js");
if (process.argv.includes("--check")) {
  if (fs.readFileSync(target, "utf8") !== out) throw Error("Rebuild with node bedside/build.js");
} else {
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, out);
}
console.log("Echo Bedside", version, Buffer.byteLength(out), "bytes");
