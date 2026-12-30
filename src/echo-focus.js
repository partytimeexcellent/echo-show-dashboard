// Focus landscape artwork and shared presentation helpers. All SVG is generated locally.
(function () {
  "use strict";
  var VERSION = "1.3.8";
  const css = /* focus styles */ {};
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
