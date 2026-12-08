"use strict";
/* Neue Zeichnungen: Haus mit 3 Etagen, Salon, Tierarzt, Bus, Paris, London, Fernseher, mehr Lichter, Frisuren. */

const sign = (x, y, w, text, color = "#c9182f") => `<rect x="${x - w / 2}" y="${y - 18}" width="${w}" height="28" rx="8" fill="${color}" ${O}/><text x="${x}" y="${y + 2}" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">${text}</text>`;
const windows = (x, y, cols, rows, dx, dy) => [...Array(cols * rows)].map((_, i) => `<rect x="${x + i % cols * dx}" y="${y + Math.floor(i / cols) * dy}" width="13" height="17" fill="#ffe08a" stroke="#1d1424" stroke-width="2"/>`).join("");

/* ---------- Mehr Weihnachtslichter und eine Treppe ---------- */
for (const k of ["living", "kitchen", "bath", "bed", "styling", "closet", "pool"]) SCENES[k].back += lights(150);
SCENES.living.back += lights(366) +
  `<g><rect x="6" y="292" width="108" height="78" rx="8" fill="#17131c" ${O}/><rect id="screen" x="13" y="299" width="94" height="64" rx="3" fill="#2a2d38"/>
   <g id="tvshow"></g><rect x="30" y="370" width="60" height="10" fill="#4a2c1d" ${O}/></g>`;

/* ---------- Neue Räume ---------- */
SCENES.salon = { back: wall("#ffe3f1", "#a0707f") + planks + lights(130) + sign(200, 190, 190, "✂ Mimys Salon", "#7b3fbf") +
  `<rect x="30" y="220" width="90" height="130" rx="40" fill="#e8f7ff" stroke="#c9182f" stroke-width="8"/>
   <rect x="285" y="270" width="95" height="14" fill="#7b3fbf" ${O}/><text x="333" y="266" font-size="28" text-anchor="middle">🧴✂️</text>
   <rect x="292" y="284" width="10" height="95" fill="#555"/><rect x="362" y="284" width="10" height="95" fill="#555"/>
   <rect x="100" y="425" width="200" height="22" rx="8" fill="#555" ${O}/>`, front:"" };

SCENES.vet = { back: wall("#d9f2ec", "#7d9a96") + lights(130) + sign(200, 190, 170, "✚ Tierarzt", "#1f8f4e") +
  `<rect x="28" y="230" width="90" height="150" fill="#fff" ${O}/><path d="M73 250 v40 M53 270 h40" stroke="#e0314b" stroke-width="12"/>
   <text x="332" y="300" font-size="46" text-anchor="middle">🩺</text><rect x="290" y="320" width="85" height="60" fill="#fff" ${O}/>
   <rect x="90" y="428" width="220" height="24" rx="8" fill="#cfd8dc" ${O}/>`, front:"" };

const sky = (top, bottom, id) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs><rect x="-200" y="-300" width="800" height="680" fill="url(#${id})"/>`;
const ground = color => `<rect x="-200" y="370" width="800" height="200" fill="${color}"/><path d="M-200 425 H600 V478 H-200 Z" fill="#c3d0dc"/>`;
const bus = (x, y, color, label) => `<g transform="translate(${x} ${y})"><rect x="0" y="0" width="210" height="100" rx="18" fill="${color}" ${O}/>
  ${[14, 54, 94, 134].map(a => `<rect x="${a}" y="14" width="32" height="34" rx="4" fill="#bfe6ff" ${O}/>`).join("")}
  <rect x="172" y="14" width="26" height="76" fill="#8fc6ea" ${O}/><text x="86" y="78" font-size="19" font-weight="700" fill="#fff" text-anchor="middle">${label}</text>
  <circle cx="45" cy="100" r="18" fill="#222" stroke="#999" stroke-width="5"/><circle cx="165" cy="100" r="18" fill="#222" stroke="#999" stroke-width="5"/></g>`;

SCENES.bus = { back: sky("#6fa8e0", "#dcefff", "skyB") + house(20) + house(280) + xmasTree(160, 375, 130) + lights(150) + ground("#eef5fd") +
  `<rect x="30" y="285" width="7" height="100" fill="#555"/><circle cx="33" cy="280" r="20" fill="#ffd34d" ${O}/><text x="33" y="288" font-size="22" font-weight="800" text-anchor="middle">H</text>
   <g id="bus" style="transform:translateX(520px)">${bus(90, 275, "#2f6fb0", "WEIHNACHTSBUS")}</g>`, front:"" };

const eiffel = x => `<g stroke="#5a4636" stroke-width="5" fill="none" stroke-linejoin="round">
  <path d="M${x-75} 375 Q${x-22} 285 ${x-10} 140 M${x+75} 375 Q${x+22} 285 ${x+10} 140 M${x-38} 375 Q${x} 330 ${x+38} 375 M${x-37} 296 H${x+37} M${x-22} 232 H${x+22} M${x} 140 V118"/>
  <path d="M${x-33} 296 L${x+22} 232 M${x+33} 296 L${x-22} 232 M${x-18} 232 L${x+11} 165 M${x+18} 232 L${x-11} 165 M${x-52} 340 H${x+52}" stroke-width="2.5"/></g>
  ${[[0,125],[-12,185],[12,185],[-22,232],[22,232],[-37,296],[37,296],[-60,350],[60,350],[0,232],[0,296]].map(([a, y], i) => `<circle class="twinkle" style="animation-delay:${i % 4 * .3}s" cx="${x + a}" cy="${y}" r="4" fill="#ffd34d"/>`).join("")}`;

SCENES.paris = { back: sky("#2a2a66", "#f2a0a8", "skyP") +
  `<rect x="-20" y="290" width="110" height="90" fill="#e6d2b8" ${O}/><path d="M-20 290 l15 -28 h80 l15 28z" fill="#5d6c85" ${O}/>${windows(-5, 305, 4, 2, 24, 32)}
   <rect x="310" y="275" width="120" height="105" fill="#ead9c2" ${O}/><path d="M310 275 l15 -28 h90 l15 28z" fill="#5d6c85" ${O}/>${windows(325, 292, 4, 2, 24, 34)}` +
  eiffel(200) + sign(75, 165, 100, "PARIS") + lights(140) + ground("#b9a99a") +
  `<text x="40" y="412" font-size="30">🥐☕</text><text x="320" y="412" font-size="30">🎄🎨</text>`, front:"" };

SCENES.london = { back: sky("#53617d", "#b9c6d6", "skyL") +
  `<rect x="55" y="150" width="64" height="230" fill="#c9a56a" ${O}/><path d="M50 150 L87 92 L124 150 Z" fill="#5a6a5a" ${O}/>
   <circle cx="87" cy="192" r="24" fill="#fff" ${O}/><path d="M87 192 v-17 M87 192 l12 6" stroke="#1d1424" stroke-width="3"/>${windows(63, 232, 2, 4, 32, 34)}
   <rect x="118" y="300" width="130" height="80" fill="#b8955c" ${O}/>${windows(126, 312, 5, 2, 24, 30)}
   <rect x="330" y="285" width="38" height="95" rx="6" fill="#c9182f" ${O}/><rect x="337" y="300" width="24" height="55" fill="#bfe6ff" ${O}/>
   <g class="walker left" style="animation-duration:14s">${bus(0, 292, "#c9182f", "LONDON")}</g>` +
  sign(300, 175, 110, "LONDON") + lights(135) + ground("#9aa0a8") + `<text x="30" y="412" font-size="30">💂🎄</text>`, front:"" };

/* ---------- Immer neue Straßen zum Spazieren ---------- */
const shop = (x, color, name, goods) => `<rect x="${x-62}" y="265" width="124" height="110" fill="${color}" ${O}/><rect x="${x-50}" y="305" width="62" height="45" fill="#ffe9a8" ${O}/>
  <rect x="${x+22}" y="310" width="30" height="65" fill="#5a3320" ${O}/><text x="${x-19}" y="338" font-size="24" text-anchor="middle">${goods}</text>${sign(x, 285, 112, name, "#1d1424")}
  ${[-58,-38,-18,2,22,42,58].map((a, i) => `<circle class="twinkle" style="animation-delay:${i % 3 * .3}s" cx="${x+a}" cy="266" r="4.5" fill="${["#ff3b4e","#ffd34d","#7dff6a"][i % 3]}"/>`).join("")}`;
const garland = x => `<path d="M${x} 232 Q${x+100} 268 ${x+200} 232 T${x+400} 232" fill="none" stroke="#1f6b3a" stroke-width="5"/>
  ${[...Array(12)].map((_, i) => `<circle class="twinkle" style="animation-delay:${i % 4 * .25}s" cx="${x + 18 + i * 33}" cy="${[244,251,250,242,236,238,244,251,250,242,236,238][i]}" r="5" fill="${["#ff3b4e","#ffd34d","#4fd1ff","#7dff6a"][i % 4]}"/>`).join("")}`;
const SEGMENTS = [
  x => xmasTree(x + 70, 405, 190) + house(x + 145) + catTree(x + 300) + lamp(x + 380),
  x => shop(x + 80, "#b4483b", "BÄCKEREI", "🥨🍞") + shop(x + 220, "#2f6fb0", "SPIELZEUG", "🧸🚂") + snowman(x + 335, 385),
  x => stall(x + 70) + stall(x + 185) + xmasTree(x + 310, 385, 150) + lamp(x + 385),
  x => bench(x + 70) + xmasTree(x + 170, 380, 120) + xmasTree(x + 245, 385, 165) + snowman(x + 345, 385),
  x => `<ellipse cx="${x+190}" cy="378" rx="150" ry="22" fill="#bfe6ff" ${O}/><g transform="translate(${x+130} 378) scale(.7)">${person("#e0314b", "#2f6fb0")}</g><g transform="translate(${x+250} 380) scale(-.65 .65)">${person("#7b3fbf", "#1f6b3a")}</g>` + lamp(x + 30) + lamp(x + 360),
  x => shop(x + 90, "#1f6b3a", "ZOOLADEN", "🦴🐟") + catTree(x + 230) + house(x + 290),
  x => `<ellipse cx="${x+200}" cy="372" rx="80" ry="16" fill="#8aa3bd" ${O}/><rect x="${x+192}" y="305" width="16" height="66" fill="#c9d6e2" ${O}/><ellipse cx="${x+200}" cy="305" rx="38" ry="9" fill="#bfe6ff" ${O}/>` + xmasTree(x + 60, 385, 145) + bench(x + 340)
];
const STREET_W = SEGMENTS.length * 400;
function randomStreet() {
  const order = [...SEGMENTS].sort(() => Math.random() - .5);
  const row = order.map((s, i) => `<g transform="translate(${i * 400} 0)">${s(0)}${garland(0)}</g>`).join("");
  return [-STREET_W, 0, STREET_W].map(x => `<g transform="translate(${x} 0)">${row}</g>`).join("");
}

/* ---------- Langes Fell, Frisuren, lange Krallen (auf der Hündin von vorn) ---------- */
const longFur = () => furry(76, 176, 18, 30, "b", { rot:14, len:34, dense:1.5 }) + furry(224, 176, 18, 30, "b", { rot:-14, len:34, dense:1.5 }) +
  furry(120, 182, 17, 15, "w", { len:36, dense:1.6 }) + furry(180, 182, 17, 15, "w", { len:36, dense:1.6 }) + furry(150, 232, 34, 22, "w", { len:30 }) +
  furry(118, 264, 20, 10, "w", { len:22 }) + furry(182, 264, 20, 10, "w", { len:22 }) + furry(150, 56, 22, 16, "w", { len:34, dense:1.5 });

const ribbon = (x, y) => `<path d="M${x} ${y} l-15 -9 v18z M${x} ${y} l15 -9 v18z" fill="#e0314b" stroke="#1d1424" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="4.5" fill="#ffd34d"/>`;
const HAIRSTYLES = [
  { name:"Natürlich", svg:() => "" },
  { name:"Dutt", svg:() => furry(150, 34, 20, 19, "w", { len:12, dense:1.5 }) + ribbon(150, 54) },
  { name:"Zöpfchen", svg:() => furry(92, 58, 15, 28, "b", { rot:-40, len:20, dense:1.4 }) + furry(208, 58, 15, 28, "b", { rot:40, len:20, dense:1.4 }) + ribbon(104, 74) + ribbon(196, 74) },
  { name:"Punk", svg:() => `<path d="M126 66 L128 20 L141 52 L150 6 L159 52 L172 20 L174 66 Z" fill="#9b5de5" stroke="#1d1424" stroke-width="2.5" stroke-linejoin="round"/>` },
  { name:"Locken", svg:() => [[110,64],[130,50],[152,46],[174,50],[192,64]].map(([x, y]) => furry(x, y, 14, 13, "w", { len:9, dense:1.6 })).join("") }
];

/* ---------- Neue Kleidung (auch als Geschenk) ---------- */
Object.assign(SHOP, {
  pyjama: { slot:"body", icon:"😴", name:"Schlafanzug", price:30,
    svg:cloth(SHIRT, "#6fb7e8", dots("#fff", [[100,215],[130,235],[165,218],[196,238],[112,248],[182,250]])), side:cloth(SIDE_SHIRT, "#6fb7e8", dots("#fff", [[115,190],[150,215],[185,185],[200,215]])) },
  raincoat: { slot:"body", icon:"🧥", name:"Gelber Mantel", price:40,
    svg:cloth(DRESS, "#ffc93c", dots("#1d1424", [[150,206],[150,224],[150,242]])), side:cloth(SIDE_DRESS, "#ffc93c") },
  tutu: { slot:"body", icon:"🩰", name:"Ballett-Tutu", price:55,
    svg:cloth("M96 186 Q150 214 204 186 L198 222 L256 250 Q244 266 228 258 Q214 272 198 262 Q182 276 166 264 Q150 278 134 264 Q118 276 102 262 Q86 272 72 258 Q56 266 44 250 L102 222 Z", "#ff9ccb"),
    side:cloth(SIDE_DRESS, "#ff9ccb") },
  beret: { slot:"head", icon:"🇫🇷", name:"Pariser Mütze", price:35,
    svg:'<ellipse cx="158" cy="46" rx="52" ry="22" fill="#c9182f" stroke="#1d1424" stroke-width="3" transform="rotate(8 158 46)"/><path d="M158 24 v-12" stroke="#1d1424" stroke-width="6" stroke-linecap="round"/>',
    side:'<ellipse cx="224" cy="76" rx="36" ry="15" fill="#c9182f" stroke="#1d1424" stroke-width="3"/>' },
  tophat: { slot:"head", icon:"🎩", name:"Londoner Hut", price:35,
    svg:'<rect x="116" y="0" width="68" height="52" rx="6" fill="#1d1424"/><rect x="116" y="34" width="68" height="10" fill="#c9182f"/><ellipse cx="150" cy="54" rx="56" ry="10" fill="#1d1424"/>',
    side:'<rect x="200" y="40" width="46" height="42" rx="5" fill="#1d1424"/><rect x="200" y="66" width="46" height="8" fill="#c9182f"/><ellipse cx="223" cy="84" rx="40" ry="7" fill="#1d1424"/>' }
});
