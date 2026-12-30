const clockColors = {
  Amber: "#ff925c",
  Red: "#fa6055",
  Rose: "#ea839a",
  Sage: "#8cb696",
  Ice: "#8eaec9",
  Pearl: "#bdb4a6",
};
const nightStyle = /* NIGHT CSS */ "";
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
      : nightMode ? (dim ? "Lights off & start sounds" : "<span>Lights off &amp;<br>start sounds</span>")
      : "Start night mode";
    return btn(ready ? "day" : "night", I(ready ? "sun" : "moon") + label,
      dim ? "quietMode" : "modeButton primary");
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
        (card.blank
          ? '<div class="caption">Tap the screen to wake it.</div>'
          : pref("Clock brightness", "night_brightness", 3)) +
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
      head("Clock style", "quiet", "Back") +
        '<div class="flex center col"><div class="quietTime previewTime">' +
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
    const remaining = next ? Math.max(0, Math.ceil((next - now) / 60000)) : 0;
    const detail = a.stale
      ? "Last known"
      : next
        ? Math.floor(remaining / 60) + "h " + (remaining % 60) + "m left"
        : "Set an alarm";
    const [digits, period] = time(now).split(" ");
    const output = card.backup ? "Echo backup" : card.local ? "Echo" : "Sonos";
    return (
      '<section class="quietPanel">' +
      '<div class="quietTop"><div class="quietTime">' +
      digits +
      "<small>" +
      period +
      "</small></div>" +
      btn("nightLamp", I("lamp") + "<span>" + esc(card.nightScene.name) + "</span>" +
        (card.nightSceneOn ? "<small>Turn off</small>" : ""),
        "nightLamp" + (card.nightSceneOn ? " glowing" : "")) +
      btn(
        "alarms",
        I("alarm") +
          "<span>" +
          (next ? time(next) : a.unknown ? "Check alarms" : "No alarm") +
          "<small>" +
          (a.until > now ? "Snoozed · " : "") +
          detail +
          "</small></span>" +
          I("arrow"),
        "quietAlarm",
        "Adjust alarms",
      ) +
      "</div>" +
      '<div class="quietSound">' +
      btn(
        "noise",
        I(playing ? "pause" : "play"),
        "round",
        playing ? "Stop night sound" : "Start night sound",
      ) +
      '<div class="quietTrack">' +
      sounds[choice][1] +
      "<small>" +
      (playing ? output + " · " + timerText() : "Off · " + output) +
      "</small></div>" +
      btn("softer", "−", "", "Volume down one percent") +
      slider("volume", vol, "Night sound volume") +
      btn("louder", "+", "", "Volume up one percent") +
      "</div>" +
      '<div class="quietActions">' +
      btn("rest", I("moon") + (card.blank ? "Black screen" : "Dim clock"), "quietRest") +
      modeButton(true) +
      btn("clockLevel", "Clock style", "", "Clock style") +
      btn("dashboard", "Full dashboard " + I("arrow"), "quietFull") +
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
