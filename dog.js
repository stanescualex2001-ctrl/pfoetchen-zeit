"use strict";
/* Alle Zeichnungen: Mimy (nach dem Foto), Kleidung, Make-up und weihnachtliche Räume. */

const O = 'stroke="#1d1424" stroke-width="3" stroke-linejoin="round"';

/* ---------- Fell: viele einzelne Haare, immer gleich gewürfelt ---------- */
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const FURS = {
  w: { base:"url(#furW)", edge:"#eeebef", dark:"#c4bcc8", light:"#ffffff" },
  b: { base:"url(#furB)", edge:"#241b20", dark:"#0b0709", light:"#53444c" }
};

/* Ein flauschiges Oval. len = Haarlänge, rot = Drehung in Grad */
function furry(cx, cy, rx, ry, kind, { rot = 0, len = 8, dense = 1 } = {}) {
  const c = FURS[kind];
  len *= .62;                                        // kurz geschnitten, wie auf dem Foto
  const strand = (x, y, a, l) => {
    const bend = (rnd() - .5) * l * .7;
    return `M${x.toFixed(1)} ${y.toFixed(1)}q${(Math.cos(a) * l / 2 - Math.sin(a) * bend).toFixed(1)} ${(Math.sin(a) * l / 2 + Math.cos(a) * bend).toFixed(1)} ${(Math.cos(a) * l).toFixed(1)} ${(Math.sin(a) * l).toFixed(1)}`;
  };
  const flow = (dx, dy) => Math.atan2(dy + .8, dx) + (rnd() - .5) * .5;      // Haare fallen leicht nach unten
  let edge = "", dark = "", light = "";
  const rim = Math.round((rx + ry) * .75 * dense);
  for (let i = 0; i < rim; i++) {
    const t = i / rim * Math.PI * 2, x = Math.cos(t), y = Math.sin(t);
    edge += strand(cx + x * rx * .93, cy + y * ry * .93, flow(x, y), len * (.6 + rnd() * .7));
  }
  const inner = Math.round(rx * ry / 24 * dense);
  for (let i = 0; i < inner; i++) {
    const t = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * .88, x = Math.cos(t) * r, y = Math.sin(t) * r;
    const s = strand(cx + x * rx, cy + y * ry, flow(x, y), len * (.5 + rnd() * .8));
    if (y + rnd() - .5 > 0) dark += s; else light += s;
  }
  const line = (d, color, w, op = 1) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" opacity="${op}"/>`;
  return `<g transform="rotate(${rot} ${cx} ${cy})">${line(edge, c.edge, 2.6)}<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c.base}"/>${line(dark, c.dark, 1.3, .75)}${line(light, c.light, 1.3, kind === "b" ? .5 : .85)}</g>`;
}

const DOG_DEFS = `<defs>
  <radialGradient id="furW" cx=".45" cy=".35" r=".72"><stop offset=".5" stop-color="#fdfcfd"/><stop offset="1" stop-color="#dcd5de"/></radialGradient>
  <radialGradient id="furB" cx=".45" cy=".35" r=".7"><stop offset="0" stop-color="#3a2d34"/><stop offset="1" stop-color="#150f12"/></radialGradient>
  <radialGradient id="iris" cx=".4" cy=".35" r=".65"><stop offset="0" stop-color="#6d4326"/><stop offset="1" stop-color="#1c0d05"/></radialGradient>
  <radialGradient id="nose" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#4a444a"/><stop offset="1" stop-color="#070506"/></radialGradient>
</defs>`;

const eye = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r + 2.5}" fill="#0a0608"/>
  <path d="M${x - r - 2} ${y + 2} q${r + 2} ${r + 5} ${2 * r + 4} 0" fill="none" stroke="#e9e2e6" stroke-width="1.6" opacity=".55"/>
  <circle cx="${x}" cy="${y}" r="${r}" fill="url(#iris)"/><circle cx="${x}" cy="${y}" r="${r * .55}" fill="#070304"/>
  <circle cx="${x + r * .35}" cy="${y - r * .4}" r="${r * .3}" fill="#fff"/><circle cx="${x - r * .4}" cy="${y + r * .4}" r="${r * .14}" fill="#fff"/>`;

/* ---------- Mimy von vorn (eigene Koordinaten 300 × 300) ---------- */
const DOG_FRONT = `
<ellipse cx="150" cy="280" rx="92" ry="13" fill="#000" opacity=".2"/>
<g class="tail">${furry(240, 185, 22, 34, "w", { rot:35, len:16, dense:1.3 })}</g>
${furry(88, 235, 28, 38, "w", { rot:15 })}
${furry(214, 232, 30, 42, "b", { rot:-15 })}
${furry(150, 210, 58, 52, "w", { len:10 })}
${furry(150, 256, 12, 24, "b", { len:6 })}
${furry(121, 242, 20, 36, "w", { rot:4, len:7 })}
${furry(179, 242, 20, 36, "w", { rot:-4, len:7 })}
<g id="wear-body"></g>
${furry(118, 270, 23, 13, "w", { len:5 })}
${furry(182, 270, 23, 13, "w", { len:5 })}
<path d="M108 270 q1 8 2 11 M119 271 v11 M130 270 q-1 8 -2 11 M172 270 q1 8 2 11 M181 271 v11 M192 270 q-1 8 -2 11" fill="none" stroke="#a99fae" stroke-width="2" stroke-linecap="round"/>
<g id="mk-nails"></g>
<g id="wear-feet"></g>

${furry(150, 122, 70, 68, "w", { len:9 })}
${furry(113, 117, 34, 38, "b", { rot:20, len:7 })}
${furry(187, 117, 34, 38, "b", { rot:-20, len:7 })}
${furry(79, 135, 23, 55, "b", { rot:11, len:14, dense:1.2 })}
${furry(221, 135, 23, 55, "b", { rot:-11, len:14, dense:1.2 })}
${furry(150, 92, 10, 36, "w", { len:6, dense:1.4 })}
${furry(150, 60, 24, 14, "w", { len:12, dense:1.3 })}
<g id="mk-hair"></g>
<g id="mk-shadow"></g>
<g class="open">${eye(119, 122, 11)}${eye(181, 122, 11)}</g>
<g class="closed" fill="none" stroke="#d9cfd5" stroke-width="3" stroke-linecap="round">
  <path d="M105 124 q14 10 28 0"/><path d="M167 124 q14 10 28 0"/>
</g>
<g id="mk-lashes"></g>
${furry(150, 163, 34, 25, "w", { len:8, dense:1.2 })}
${furry(127, 172, 21, 17, "w", { rot:25, len:12, dense:1.3 })}
${furry(173, 172, 21, 17, "w", { rot:-25, len:12, dense:1.3 })}
<g id="mk-blush"></g>
<path class="tongue" d="M140 178 q10 24 20 0 z" fill="#f0768c" stroke="#8a2f45" stroke-width="1.5"/>
<g class="chew">
  <ellipse cx="150" cy="182" rx="16" ry="12" fill="#4a1623" stroke="#150f12" stroke-width="2.5"/>
  <path d="M139 175 h22 v4 h-22 z" fill="#fff"/>
</g>
<path d="M132 144 Q134 134 150 134 Q166 134 168 144 Q166 160 150 163 Q134 160 132 144 Z" fill="url(#nose)"/>
<ellipse cx="143" cy="141" rx="8" ry="3.5" fill="#fff" opacity=".35"/>
<ellipse cx="141" cy="151" rx="4" ry="3" fill="#000"/><ellipse cx="159" cy="151" rx="4" ry="3" fill="#000"/>
<g id="mk-lips"></g>
<path class="smile" d="M150 163 v7 q-8 11 -19 4 M150 170 q8 11 19 4" fill="none" stroke="#2a1d22" stroke-width="2.5" stroke-linecap="round"/>
<path class="frown" d="M150 163 v7 M138 183 q12 -11 24 0" fill="none" stroke="#2a1d22" stroke-width="2.5" stroke-linecap="round"/>
<ellipse id="mouthZone" cx="150" cy="175" rx="35" ry="22" fill="none"/>
<g id="wear-neck"></g>
<g id="wear-eyes"></g>
<g id="wear-head"></g>
<g id="foam"></g>`;

/* ---------- Mimy von der Seite, auf vier Beinen mit Knien (schaut nach rechts) ---------- */
const leg = (cls, x, kind) => `<g class="leg ${cls}" style="transform-origin:${x}px 205px">
  ${furry(x, 222, 15, 26, kind, { len:7 })}
  <g class="shin" style="transform-origin:${x}px 238px">
    ${furry(x + 1, 254, 10, 22, "w", { len:5 })}
    ${furry(x + 6, 274, 17, 9, "w", { len:4 })}
    <g class="nail" fill="none"><circle cx="${x + 10}" cy="279" r="3"/><circle cx="${x + 19}" cy="276" r="3"/></g>
    <path class="boot" d="M${x - 11} 258 h22 v10 q14 2 13 15 h-35 z" stroke-width="2.5"/>
  </g></g>`;

const DOG_SIDE = `
<ellipse cx="155" cy="282" rx="105" ry="11" fill="#000" opacity=".2"/>
<g id="side-flip"><g id="side-all">
  <g opacity=".82">${leg("l2", 114, "b")}${leg("l1", 204, "w")}</g>
  <g class="upper">
    <g class="tail">${furry(68, 142, 21, 38, "w", { rot:-35, len:17, dense:1.4 })}</g>
    ${furry(145, 192, 74, 44, "w", { len:10 })}
    ${furry(90, 188, 33, 40, "b", { len:9 })}
    ${furry(133, 170, 42, 23, "b", { len:8 })}
    ${furry(204, 187, 32, 41, "w", { rot:20, len:10 })}
    <g id="side-body"></g>
  </g>
  ${leg("l1 back", 94, "b")}${leg("l2", 184, "w")}
  <g class="head">
    ${furry(224, 128, 49, 48, "w", { len:8 })}
    ${furry(236, 118, 28, 29, "b", { rot:15, len:6 })}
    <g class="open">${eye(243, 117, 7)}</g>
    ${furry(261, 150, 26, 20, "w", { len:8, dense:1.2 })}
    ${furry(252, 164, 20, 11, "w", { len:10, dense:1.3 })}
    <path class="tongue" d="M258 166 q6 18 17 1 z" fill="#f0768c" stroke="#8a2f45" stroke-width="1.5"/>
    <path d="M281 150 q-3 17 -30 17" fill="none" stroke="#2a1d22" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M272 135 q14 -4 17 6 q-1 12 -11 12 q-11 -3 -6 -18z" fill="url(#nose)"/>
    ${furry(202, 134, 21, 47, "b", { rot:12, len:13, dense:1.2 })}
    ${furry(222, 82, 18, 12, "w", { len:10 })}
    <g id="side-hair"></g>
    <g id="side-neck"></g><g id="side-eyes"></g><g id="side-head"></g>
  </g>
</g></g>`;

/* ---------- Kleidung ---------- */
const SHIRT = "M92 184 C72 205 66 232 72 248 Q150 270 228 248 C234 232 228 205 208 184 Z";
const DRESS = "M96 186 L56 256 Q72 270 88 260 Q104 276 120 263 Q135 278 150 265 Q165 278 180 263 Q196 276 212 260 Q228 270 244 256 L204 186 Z";
const SIDE_SHIRT = "M96 150 Q155 136 210 154 Q234 190 220 226 Q160 244 88 222 Q76 178 96 150 Z";
const SIDE_DRESS = "M96 150 Q155 136 210 154 L248 238 Q230 252 214 242 Q198 256 182 244 Q164 258 148 246 Q130 258 114 244 Q96 254 74 238 L86 168 Z";
const cloth = (d, color, extra = "") => `<path d="${d}" fill="${color}" ${O}/>${extra}`;
const dots = (color, pts, r = 5) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`).join("");
const flake = (x, y, s) => `<path d="M${x-s} ${y} h${2*s} M${x} ${y-s} v${2*s} M${x-s*.7} ${y-s*.7} l${1.4*s} ${1.4*s} M${x+s*.7} ${y-s*.7} l${-1.4*s} ${1.4*s}" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none"/>`;
const star = (x, y) => `<path d="M${x} ${y} l7 15 17 2 -12 12 3 17 -15 -8 -15 8 3 -17 -12 -12 17 -2z" fill="#ffd34d"/>`;
const boot = x => `<path d="M${x-20} 258 h40 v12 q8 14 -8 16 h-26 q-14 -2 -6 -16 z" fill="#c9182f" ${O}/><rect x="${x-23}" y="253" width="46" height="10" rx="5" fill="#fff" ${O}/>`;

const SHOP = {
  santa:      { slot:"head", icon:"🎅", name:"Weihnachtsmütze", price:0,
                svg:'<path d="M92 72 Q104 6 170 14 Q232 22 252 96 Q256 128 240 134 Q232 100 206 72 Z" fill="#d31f35" stroke="#1d1424" stroke-width="3"/><path d="M86 80 Q150 36 214 76 Q220 92 206 96 Q150 62 94 98 Q80 94 86 80 Z" fill="#fff" stroke="#c9c0cc" stroke-width="3"/><circle cx="242" cy="136" r="17" fill="#fff" stroke="#c9c0cc" stroke-width="3"/>' + flake(176, 40, 5) + flake(220, 72, 4),
                side:'<path d="M184 88 Q196 36 238 44 Q268 52 262 90 L282 120 Q262 126 248 90 Z" fill="#d31f35" stroke="#1d1424" stroke-width="3"/><path d="M180 90 Q218 64 262 84 Q266 98 254 100 Q218 82 188 104 Q176 102 180 90 Z" fill="#fff" stroke="#c9c0cc" stroke-width="2.5"/><circle cx="280" cy="124" r="12" fill="#fff" stroke="#c9c0cc" stroke-width="2.5"/>' },
  antlers:    { slot:"head", icon:"🦌", name:"Rentier-Geweih", price:30,
                svg:'<path d="M112 66 Q90 40 94 8 M100 40 L78 28 M96 22 L112 8 M188 66 Q210 40 206 8 M200 40 L222 28 M204 22 L188 8" fill="none" stroke="#8a5a2b" stroke-width="9" stroke-linecap="round"/>',
                side:'<path d="M206 88 Q190 62 196 34 M196 62 L178 50 M196 46 L212 32 M238 88 Q254 60 250 34 M250 62 L268 50" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/>' },
  bow:        { slot:"head", icon:"🎀", name:"Rote Schleife", price:15,
                svg:'<path d="M150 52 L122 36 V68 Z M150 52 L178 36 V68 Z" fill="#e0314b" stroke="#1d1424" stroke-width="3"/><circle cx="150" cy="52" r="8" fill="#e0314b" stroke="#1d1424" stroke-width="3"/>',
                side:'<path d="M222 80 L200 66 V94 Z M222 80 L244 66 V94 Z" fill="#e0314b" stroke="#1d1424" stroke-width="3"/><circle cx="222" cy="80" r="7" fill="#e0314b" stroke="#1d1424" stroke-width="3"/>' },
  crown:      { slot:"head", icon:"👑", name:"Prinzessinnen-Krone", price:80,
                svg:'<path d="M116 56 L110 14 L132 34 L150 8 L168 34 L190 14 L184 56 Z" fill="#ffd34d" stroke="#1d1424" stroke-width="3"/><circle cx="150" cy="42" r="6" fill="#e0314b"/>',
                side:'<path d="M194 86 L190 50 L208 68 L222 44 L236 68 L254 50 L250 86 Z" fill="#ffd34d" stroke="#1d1424" stroke-width="3"/><circle cx="222" cy="76" r="5" fill="#e0314b"/>' },
  sweater:    { slot:"body", icon:"🧶", name:"Winterpulli", price:35,
                svg:cloth(SHIRT, "#c9182f", flake(150, 232, 12) + flake(104, 226, 7) + flake(196, 226, 7) + '<path d="M76 246 Q150 268 224 246" fill="none" stroke="#fff" stroke-width="8"/>'),
                side:cloth(SIDE_SHIRT, "#c9182f", flake(150, 188, 13) + flake(108, 206, 7) + flake(194, 204, 7)) },
  elf:        { slot:"body", icon:"🧝", name:"Elfen-Kostüm", price:45,
                svg:cloth(DRESS, "#1f8f4e", '<path d="M82 226 Q150 246 218 226" fill="none" stroke="#e0314b" stroke-width="10"/>' + dots("#ffd34d", [[150,206],[150,222],[150,255]])),
                side:cloth(SIDE_DRESS, "#1f8f4e", '<path d="M88 196 Q155 214 226 196" fill="none" stroke="#e0314b" stroke-width="10"/>') },
  shirtLila:  { slot:"body", icon:"👚", name:"Lila Streifenhemd", price:25,
                svg:cloth(SHIRT, "#7b3fbf", '<path d="M76 224 Q150 244 224 224 M74 240 Q150 262 226 240" fill="none" stroke="#fff" stroke-width="6"/>'),
                side:cloth(SIDE_SHIRT, "#7b3fbf", '<path d="M86 190 Q155 205 228 190 M86 212 Q155 230 224 212" fill="none" stroke="#fff" stroke-width="6"/>') },
  shirtRed:   { slot:"body", icon:"👕", name:"Rotes Hemd", price:20,
                svg:cloth(SHIRT, "#e0314b", dots("#fff", [[150,218],[150,234],[150,250]])), side:cloth(SIDE_SHIRT, "#e0314b") },
  shirtBlack: { slot:"body", icon:"⭐", name:"Sternenhemd", price:30,
                svg:cloth(SHIRT, "#1d1424", star(150, 210)), side:cloth(SIDE_SHIRT, "#1d1424", star(146, 168)) },
  dressLila:  { slot:"body", icon:"👗", name:"Lila Kleid", price:50,
                svg:cloth(DRESS, "#9b5de5", '<path d="M82 226 Q150 246 218 226" fill="none" stroke="#e0314b" stroke-width="9"/>'),
                side:cloth(SIDE_DRESS, "#9b5de5", '<path d="M88 196 Q155 214 226 196" fill="none" stroke="#e0314b" stroke-width="9"/>') },
  dressRed:   { slot:"body", icon:"💃", name:"Tupfenkleid", price:60,
                svg:cloth(DRESS, "#e0314b", dots("#fff", [[90,240],[115,225],[140,248],[162,224],[188,246],[212,232],[100,255],[205,255]])),
                side:cloth(SIDE_DRESS, "#e0314b", dots("#fff", [[115,185],[145,215],[170,180],[200,215],[125,232],[185,232]])) },
  scarf:      { slot:"neck", icon:"🧣", name:"Kuschelschal", price:20,
                svg:'<path d="M96 188 Q150 224 204 188" fill="none" stroke="#c9182f" stroke-width="18" stroke-linecap="round"/><path d="M174 206 l8 46 18 -4 -8 -46z" fill="#c9182f" stroke="#1d1424" stroke-width="2.5"/><path d="M96 188 Q150 224 204 188" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 14"/>',
                side:'<path d="M196 170 Q224 196 256 174" fill="none" stroke="#c9182f" stroke-width="15" stroke-linecap="round"/><path d="M208 182 l-8 36 15 4 8 -34z" fill="#c9182f" stroke="#1d1424" stroke-width="2.5"/>' },
  collar:     { slot:"neck", icon:"🔔", name:"Glöckchen-Halsband", price:25,
                svg:'<path d="M98 192 Q150 222 202 192" fill="none" stroke="#7b3fbf" stroke-width="12" stroke-linecap="round"/><circle cx="150" cy="215" r="11" fill="#ffd34d" stroke="#1d1424" stroke-width="3"/>',
                side:'<path d="M198 174 Q224 192 252 174" fill="none" stroke="#7b3fbf" stroke-width="11" stroke-linecap="round"/><circle cx="232" cy="191" r="9" fill="#ffd34d" stroke="#1d1424" stroke-width="3"/>' },
  boots:      { slot:"feet", icon:"👢", name:"Winterstiefel", price:30, svg:boot(118) + boot(182), side:"" },
  glasses:    { slot:"eyes", icon:"👓", name:"Coole Brille", price:40,
                svg:'<g fill="rgba(123,63,191,.35)" stroke="#e0314b" stroke-width="6"><circle cx="118" cy="122" r="23"/><circle cx="182" cy="122" r="23"/><path d="M141 122 h18" fill="none"/></g>',
                side:'<g fill="rgba(123,63,191,.35)" stroke="#e0314b" stroke-width="5"><circle cx="243" cy="117" r="17"/><path d="M226 115 L200 108" fill="none"/></g>' }
};

/* ---------- Make-up (nur im Spiel!) ---------- */
const COLORS = { rot:"#e0314b", lila:"#9b5de5", pink:"#ff6fae", gold:"#ffc93c", blau:"#4fb3ff" };
const MAKEUP = {
  lips:   { icon:"💋", name:"Lippenstift", choices:["rot","pink","lila"],
            svg:c => `<path d="M128 173 Q138 188 150 171 Q162 188 172 173 Q164 193 150 181 Q136 193 128 173 Z" fill="${c}" opacity=".92"/>` },
  shadow: { icon:"🎨", name:"Lidschatten", choices:["lila","pink","gold","blau"],
            svg:c => `<path d="M101 117 Q106 94 122 97 Q137 100 137 117 Q122 103 101 117 Z M199 117 Q194 94 178 97 Q163 100 163 117 Q178 103 199 117 Z" fill="${c}" stroke="${c}" stroke-width="5" stroke-linejoin="round"/>` },
  lashes: { icon:"👁️", name:"Wimpern", choices:["an"],
            svg:() => '<g class="open" fill="none" stroke="#f1e6ff" stroke-width="3" stroke-linecap="round"><path d="M106 116 q-6 -3 -10 -10 M111 110 q-4 -5 -5 -12 M119 107 q-1 -6 0 -12 M194 116 q6 -3 10 -10 M189 110 q4 -5 5 -12 M181 107 q1 -6 0 -12"/></g>' },
  blush:  { icon:"🌸", name:"Rouge", choices:["pink","rot"],
            svg:c => `<ellipse cx="104" cy="160" rx="13" ry="9" fill="${c}" opacity=".45"/><ellipse cx="196" cy="160" rx="13" ry="9" fill="${c}" opacity=".45"/>` },
  nails:  { icon:"💅", name:"Nagellack", choices:["rot","lila","pink","gold"],
            svg:c => dots(c, [[107,280],[119,281],[130,280],[170,280],[181,281],[193,280]], 4) },
  hair:   { icon:"💇", name:"Haarsträhne", choices:["lila","pink","rot","blau"],
            svg:c => `<path d="M145 62 C132 46 134 32 144 46 C146 28 154 24 153 44 C162 28 174 34 160 64 Z" fill="${c}"/>`,
            side:c => `<path d="M216 86 C208 72 210 64 218 74 C220 58 230 56 226 72 C236 62 244 70 232 88 Z" fill="${c}"/>` }
};

/* ---------- Weihnachtliche Räume (Bühne 400 × 480, Boden ab y = 380) ---------- */
const wall = (top, floor) => `<rect x="-200" y="-300" width="800" height="680" fill="${top}"/><rect x="-200" y="380" width="800" height="200" fill="${floor}"/>`;
const planks = '<path d="M-200 405 h800 M-200 438 h800 M-200 470 h800 M60 380 v25 M220 405 v33 M120 438 v32 M330 380 v25 M300 438 v32" stroke="#000" stroke-width="2" opacity=".25"/>';
const bricks = (y0, y1) => { let d = ""; for (let y = y0; y <= y1; y += 26) { d += `M-200 ${y} h800 `; for (let x = -200 + (y / 26 % 2) * 28; x < 600; x += 56) d += `M${x} ${y} v26 `; } return `<path d="${d}" stroke="#a8603c" stroke-width="2.5" opacity=".45"/>`; };
const lights = y => { let s = `<path d="M-10 ${y} Q50 ${y+26} 100 ${y} T200 ${y} T300 ${y} T410 ${y}" fill="none" stroke="#23422a" stroke-width="3"/>`;
  const col = ["#ff3b4e","#ffd34d","#4fd1ff","#7dff6a"];
  for (let i = 0; i < 16; i++) s += `<circle class="twinkle" style="animation-delay:${i % 4 * .35}s" cx="${12 + i * 25}" cy="${y + 11 + (i % 4 === 1 || i % 4 === 2 ? 3 : -3)}" r="5.5" fill="${col[i % 4]}"/>`;
  return s; };
const xmasTree = (x, y, h) => {
  const w = h * .42;
  let s = `<rect x="${x-7}" y="${y-8}" width="14" height="22" fill="#6b4423"/>`;
  for (let i = 0; i < 3; i++) { const top = y - h + i * h * .24, bot = y - h * .42 + i * h * .21, ww = w * (.55 + i * .22);
    s += `<path d="M${x} ${top} L${x+ww} ${bot} Q${x} ${bot+14} ${x-ww} ${bot} Z" fill="#1f6b3a" stroke="#12401f" stroke-width="3" stroke-linejoin="round"/>`; }
  const col = ["#ff3b4e","#ffd34d","#4fd1ff","#fff"];
  [[0,.76],[-.2,.62],[.25,.58],[-.05,.46],[-.45,.38],[.4,.34],[.08,.28],[-.3,.18],[.6,.14],[-.62,.1],[.15,.08]].forEach(([dx, dy], i) =>
    s += `<circle class="twinkle" style="animation-delay:${i % 5 * .3}s" cx="${x + dx * w}" cy="${y - dy * h - 6}" r="${h * .028}" fill="${col[i % 4]}"/>`);
  return s + `<text x="${x}" y="${y - h + 8}" font-size="${h * .17}" text-anchor="middle">⭐</text>`;
};
const gift = (x, y, s, c) => `<rect x="${x}" y="${y}" width="${s}" height="${s*.8}" rx="4" fill="${c}" ${O}/><path d="M${x+s/2} ${y} v${s*.8} M${x} ${y+s*.4} h${s}" stroke="#ffe9a8" stroke-width="6"/><path d="M${x+s/2} ${y} q-${s*.3} -${s*.3} 0 -2 q${s*.3} -${s*.3} 0 2" fill="none" stroke="#ffe9a8" stroke-width="5"/>`;
const snowWindow = (x, y) => `<rect x="${x}" y="${y}" width="95" height="90" rx="8" fill="#1d3461" ${O}/>
  ${[[15,10],[40,35],[70,18],[80,60],[28,65],[55,75]].map(([a, b], i) => `<circle class="snowdot" style="animation-delay:${i * .5}s" cx="${x+a}" cy="${y+b*.7}" r="2.5" fill="#fff"/>`).join("")}
  <path d="M${x+47} ${y} v90 M${x} ${y+45} h95" stroke="#7a4e28" stroke-width="6"/>`;
const snowman = (x, y) => `<g stroke="#8aa3bd" stroke-width="2.5" fill="#fff"><circle cx="${x}" cy="${y}" r="28"/><circle cx="${x}" cy="${y-40}" r="19"/><circle cx="${x}" cy="${y-69}" r="14"/></g>
  <path d="M${x} ${y-68} l17 4 -17 4z" fill="#ff8a1f"/><circle cx="${x-5}" cy="${y-73}" r="2.5" fill="#111"/><circle cx="${x+6}" cy="${y-73}" r="2.5" fill="#111"/>
  <path d="M${x-16} ${y-56} q16 9 32 0" stroke="#c9182f" stroke-width="7" fill="none"/><rect x="${x-11}" y="${y-98}" width="22" height="17" fill="#1d1424"/><rect x="${x-17}" y="${y-83}" width="34" height="5" fill="#1d1424"/>`;
const house = x => `<rect x="${x}" y="285" width="85" height="80" fill="#b4483b" ${O}/><path d="M${x-10} 290 L${x+42} 245 L${x+95} 290 Z" fill="#fff" ${O}/><rect x="${x+13}" y="305" width="24" height="24" fill="#ffe08a" ${O}/><rect x="${x+52}" y="320" width="22" height="45" fill="#5a3320" ${O}/>`;
const lamp = x => `<rect x="${x-3}" y="270" width="6" height="105" fill="#333a4a"/><circle cx="${x}" cy="262" r="22" fill="#ffe08a" opacity=".35"/><circle cx="${x}" cy="264" r="9" fill="#ffe08a" ${O}/>`;
/* ---------- Leben draußen: Leute, andere Hunde, Katze ---------- */
const limb = (cls, x, y, len, color, w) => `<path class="${cls}" style="transform-origin:${x}px ${y}px" d="M${x} ${y} v${len}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
/* Mensch mit Fuessen bei (0,0), schaut nach rechts: Hose, Stiefel, Mantel, Arme, Gesicht, Haare */
const pantsLeg = (cls, x, color) => `<g class="pleg ${cls}" style="transform-origin:${x}px -42px">
  <path d="M${x-7} -44 L${x+7} -44 L${x+6} -8 L${x-5} -8 Z" fill="${color}" ${O}/>
  <path d="M${x-6} -11 h11 q10 1 10 11 h-21 z" fill="#4a2c1d" ${O}/></g>`;
const arm = (cls, coat) => `<g class="pleg ${cls}" style="transform-origin:0px -76px">
  <path d="M-6 -78 Q6 -80 7 -70 L9 -48 Q3 -43 -2 -48 L-6 -70 Z" fill="${coat}" ${O}/><circle cx="4" cy="-45" r="5.5" fill="#c9182f" ${O}/></g>`;
const HAIR = ["#5a3320", "#222", "#d9a441", "#8a4b2e"];
const person = (coat, hat, scale = 1) => {
  const hair = HAIR[(coat.charCodeAt(1) + hat.charCodeAt(2)) % HAIR.length];
  return `<g transform="scale(${scale})">
  <ellipse cx="0" cy="1" rx="22" ry="4" fill="#000" opacity=".15"/>
  ${pantsLeg("a", -7, "#2f3550")}${pantsLeg("b", 7, "#3d4468")}
  <path d="M-17 -38 Q-20 -80 -8 -85 Q0 -88 9 -85 Q20 -80 18 -38 Q0 -32 -17 -38 Z" fill="${coat}" ${O}/>
  <path d="M3 -80 V-38" stroke="#000" stroke-width="1.5" opacity=".35"/>${dots("#ffd34d", [[7,-70],[7,-58],[7,-47]], 2)}
  <path d="M-16 -42 Q0 -36 17 -42" stroke="#fff" stroke-width="4" fill="none" opacity=".8"/>
  ${arm("b", coat)}
  <path d="M-14 -101 Q-18 -78 -8 -84 L-6 -100 Z" fill="${hair}"/>
  <ellipse cx="1" cy="-99" rx="13" ry="15" fill="#f1c7a3" ${O}/>
  <ellipse cx="6" cy="-101" rx="2" ry="2.6" fill="#2a1d22"/><path d="M12 -100 q5 3 0 6" fill="none" stroke="#b87f5f" stroke-width="1.8"/>
  <path d="M3 -90 q5 4 9 0" fill="none" stroke="#a8433f" stroke-width="2" stroke-linecap="round"/><circle cx="2" cy="-94" r="3" fill="#ee8f86" opacity=".6"/>
  <path d="M-13 -103 Q-9 -112 12 -109 Q4 -104 -4 -105 Z" fill="${hair}"/>
  <path d="M-14 -106 Q-10 -128 6 -125 Q17 -121 15 -108 Q0 -114 -14 -106 Z" fill="${hat}" ${O}/><circle cx="-2" cy="-128" r="5.5" fill="#fff"/>
  <path d="M-10 -86 Q1 -79 12 -86" stroke="${hat}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-6 -83 l-6 20" stroke="${hat}" stroke-width="6" stroke-linecap="round"/></g>`;
};
const miniDog = (fur, spot) => `${[-14, -7, 9, 16].map((x, i) => limb("pleg " + (i % 2 ? "a" : "b"), x, -14, 12, fur, 5)).join("")}
  <ellipse cx="0" cy="-18" rx="22" ry="11" fill="${fur}" ${O}/><circle cx="22" cy="-28" r="10" fill="${fur}" ${O}/>
  <ellipse cx="16" cy="-28" rx="5" ry="10" fill="${spot}" ${O}/><circle cx="25" cy="-30" r="2" fill="#111"/><circle cx="32" cy="-26" r="3" fill="#111"/>
  <path d="M-20 -22 q-12 -4 -10 -16" stroke="${fur}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
const owner = (coat, hat, fur, spot) => `<path d="M2 -40 Q26 -18 50 -24" fill="none" stroke="#c9182f" stroke-width="2"/>${person(coat, hat)}<g transform="translate(34 0)">${miniDog(fur, spot)}</g>`;
/* Läuft quer durchs Bild: dir 1 = nach rechts, -1 = nach links */
const walker = (cls, say_, y, secs, delay, dir, art, scale = .85) =>
  `<g class="walker ${dir > 0 ? "right" : "left"} ${cls}" data-say="${say_}" style="animation-duration:${secs}s;animation-delay:-${delay}s">
     <g transform="translate(0 ${y}) scale(${dir * scale} ${scale})">${art}</g></g>`;

const PEOPLE =
  walker("", "Frohe Weihnachten!", 372, 22, 2, 1, person("#2f6fb0", "#c9182f"), .75) +
  walker("", "Wuff! Ein brauner Freund!", 392, 28, 12, -1, owner("#1f6b3a", "#7b3fbf", "#b57a45", "#7a4a25"), .85) +
  walker("", "Hallo, kleiner Dalmatiner!", 380, 34, 27, 1, owner("#7b3fbf", "#1d1424", "#fff", "#222"), .8) +
  walker("fast", "Der joggt aber schnell!", 398, 11, 5, -1, person("#e0314b", "#1f6b3a"), .9) +
  walker("", "Ho ho ho! 🎅", 376, 40, 20, -1, person("#c9182f", "#c9182f") + '<circle cx="-16" cy="-48" r="13" fill="#8a5a2b" stroke="#1d1424" stroke-width="3"/><path d="M-6 -72 q8 18 16 0z" fill="#fff"/>', .95) +
  walker("slide", "Juhu, Schlitten fahren!", 396, 15, 9, 1, '<path d="M-26 -4 h48 q10 0 8 -9 M-18 -4 v-8 M14 -4 v-8 M-24 -12 h42" stroke="#8a5a2b" stroke-width="4" fill="none"/><g transform="translate(-4 -2)">' + person("#ff8a1f", "#2f6fb0", .65) + '</g>', .9);

const BIRDS = `<g class="walker right birds" style="animation-duration:19s"><path d="M0 200 q8 -9 16 0 q8 -9 16 0 M40 218 q6 -7 12 0 q6 -7 12 0 M16 236 q6 -7 12 0 q6 -7 12 0" fill="none" stroke="#33304a" stroke-width="3" stroke-linecap="round"/></g>`;

/* Kahler Baum, an dem eine schwarze Katze hoch- und runterklettert */
const catTree = x => `<path d="M${x-11} 385 L${x-7} 235 H${x+7} L${x+11} 385 Z" fill="#6b4423" ${O}/>
  <path d="M${x} 262 L${x-48} 225 M${x} 245 L${x+46} 205 M${x} 235 L${x-8} 185 M${x-28} 240 L${x-52} 250 M${x+24} 224 L${x+50} 232" stroke="#6b4423" stroke-width="9" stroke-linecap="round" fill="none"/>
  <path d="M${x-46} 220 l22 17 M${x+22} 218 l22 -14" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
  <g class="cat" data-say="Miau! Eine schwarze Katze klettert!"><g transform="translate(${x + 9} 345)">
    <path class="cattail" d="M2 18 q22 6 16 30" fill="none" stroke="#121014" stroke-width="7" stroke-linecap="round"/>
    <path d="M-3 -12 l-12 -8 M-3 8 l-13 6" stroke="#121014" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="3" cy="0" rx="11" ry="22" fill="#121014"/><circle cx="2" cy="-27" r="11" fill="#121014"/>
    <path d="M-8 -32 l-1 -14 l10 8z M4 -37 l10 -9 l-1 15z" fill="#121014"/>
    <circle cx="-2" cy="-28" r="2.8" fill="#b8f04a"/><circle cx="7" cy="-28" r="2.8" fill="#b8f04a"/></g></g>`;
const bench = x => `<path d="M${x-35} 358 h70 M${x-35} 345 h70 M${x-28} 345 v32 M${x+28} 345 v32" stroke="#8a5a2b" stroke-width="7"/><g transform="translate(${x} 368) scale(.7)">${person("#6d4a7e", "#2f6fb0")}</g>`;
const stall = x => `<rect x="${x-40}" y="320" width="80" height="55" fill="#8a5a2b" ${O}/><path d="M${x-48} 322 L${x-36} 288 H${x+36} L${x+48} 322 Z" fill="#c9182f" ${O}/><path d="M${x-20} 290 l-5 30 M${x+4} 290 v30 M${x+22} 290 l7 30" stroke="#fff" stroke-width="8"/><text x="${x}" y="347" font-size="22" text-anchor="middle">🍪🍎🕯️</text>`;

/* Straße zum Spazieren: wiederholt sich alle 800 Einheiten */
const street = xmasTree(60, 405, 190) + house(135) + catTree(300) + lamp(375) +
  stall(465) + snowman(560, 385) + bench(645) + xmasTree(740, 385, 120) + lamp(800);

const SCENES = {
  living: { back: wall("#e0a070", "#8a4b2e") + bricks(130, 366) + planks + snowWindow(20, 165) + lights(120) +
      `<rect x="150" y="262" width="150" height="120" fill="#7d3527" ${O}/><rect x="138" y="248" width="174" height="18" rx="4" fill="#5a3320" ${O}/>
       <path d="M180 382 v-62 q45 -38 90 0 v62 z" fill="#1c0f0b" ${O}/>
       <path class="fire" d="M200 378 q-8 -26 12 -42 q-2 18 12 22 q2 -22 16 -30 q-4 24 12 34 q6 12 -4 16z" fill="#ff8a1f"/><path class="fire" style="animation-delay:.2s" d="M214 378 q-3 -16 11 -26 q0 14 9 16 q4 -8 8 -12 q6 16 -2 22z" fill="#ffd34d"/>
       <text x="170" y="296" font-size="28">🧦</text><text x="252" y="296" font-size="28">🧦</text>
       ${xmasTree(345, 392, 215)}${gift(295, 385, 42, "#c9182f")}${gift(352, 398, 34, "#7b3fbf")}
       <text x="22" y="410" font-size="46">🧸</text>
       <ellipse cx="200" cy="448" rx="135" ry="26" fill="#b3202f"/><ellipse cx="200" cy="448" rx="105" ry="18" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="10 10"/>`, front:"" },
  kitchen: { back: wall("#f7e6d4", "#7a4a35") + planks + lights(125) +
      `<path d="M-200 250 h800 M-200 300 h800" stroke="#e8cdb4" stroke-width="3"/>
       <rect x="20" y="170" width="140" height="75" rx="8" fill="#a52a3a" ${O}/><path d="M90 170 v75" ${O}/>
       <rect x="20" y="310" width="170" height="80" fill="#a52a3a" ${O}/><rect x="12" y="298" width="186" height="16" rx="5" fill="#1d1424"/>
       <text x="30" y="296" font-size="30">🍪</text><text x="90" y="296" font-size="30">🕯️</text>
       <rect x="290" y="180" width="90" height="210" rx="12" fill="#e9eef2" ${O}/><path d="M290 260 h90 M303 220 v25 M303 275 v40" ${O}/>`,
    front:`<g id="bowl"><path d="M251 436 h88 l-12 34 h-64 z" fill="#c9182f" ${O}/><ellipse cx="295" cy="436" rx="44" ry="11" fill="#5a2a20" ${O}/></g>` },
  bath: { back: wall("#d6f1ff", "#4d3a63") +
      `<path d="M-200 150 h800 M-200 220 h800 M-200 290 h800 M40 -100 v480 M120 -100 v480 M200 -100 v480 M280 -100 v480 M360 -100 v480" stroke="#aedcf2" stroke-width="3"/>
       <rect x="275" y="190" width="80" height="105" rx="40" fill="#eefaff" ${O}/>
       <path d="M60 380 V210 q0 -20 40 -20" fill="none" stroke="#8d93a5" stroke-width="9"/><ellipse cx="108" cy="195" rx="22" ry="10" fill="#8d93a5" ${O}/>` + lights(120),
    front:`<path d="M50 405 H350 L325 470 H75 Z" fill="#fff" ${O}/><rect x="40" y="392" width="320" height="18" rx="9" fill="#c9182f" ${O}/>` },
  pool: { back:`<rect x="-200" y="-300" width="800" height="880" fill="#14264d"/><circle cx="330" cy="185" r="26" fill="#fff5c9"/>
       ${dots("#fff", [[30,150],[90,190],[160,140],[230,175],[280,130],[380,240],[60,260]], 2)}
       <path d="M-200 330 Q40 270 180 325 Q300 280 600 335 V580 H-200 Z" fill="#e8f2fb"/>
       ${xmasTree(45, 360, 150)}${xmasTree(362, 365, 130)}${lights(120)}
       <ellipse id="water" cx="200" cy="378" rx="168" ry="34" fill="#46c8e8" stroke="#6b4423" stroke-width="10"/>`,
    front:`<path id="water-front" d="M32 380 Q200 432 368 380 L368 392 Q200 446 32 392 Z" fill="#46c8e8" opacity=".92"/>
       <path d="M30 388 Q200 446 370 388 L352 472 Q200 492 48 472 Z" fill="#8a5a2b" ${O}/>
       <path d="M75 405 l6 70 M125 418 l3 65 M175 425 v62 M225 425 v62 M275 418 l-3 65 M325 405 l-6 70" stroke="#5a3a1b" stroke-width="3"/>
       <path d="M30 388 Q200 446 370 388" fill="none" stroke="#c98a4b" stroke-width="11" stroke-linecap="round"/>` },
  bed: { back: wall("#3c3470", "#4a2c26") + planks + snowWindow(270, 130) + lights(115) +
      `${xmasTree(45, 345, 130)}
       <rect x="35" y="260" width="330" height="170" rx="30" fill="#7a4a2b" ${O}/>
       <rect x="40" y="345" width="320" height="95" fill="#fff" ${O}/><ellipse cx="200" cy="345" rx="100" ry="30" fill="#fff" ${O}/>`,
    front:`<path id="blanket" d="M30 372 Q115 354 200 372 Q285 390 370 372 V455 H30 Z" fill="#c9182f" ${O}/>
       <rect x="30" y="448" width="340" height="22" rx="8" fill="#5a3320"/>
       ${[[75,405],[140,428],[205,406],[270,428],[325,405]].map(([x, y]) => flake(x, y, 10)).join("")}` },
  styling: { back: wall("#ffd6ec", "#6d4a7e") + lights(120) +
      `<rect x="95" y="160" width="210" height="220" rx="105" fill="#e8f7ff" stroke="#7b3fbf" stroke-width="14"/>
       ${dots("#fff3a8", [[100,250],[108,215],[135,178],[170,162],[230,162],[265,178],[292,215],[300,250],[300,300],[100,300]])}
       <text x="45" y="368" font-size="34">💄</text><text x="320" y="368" font-size="34">💅</text>
       <rect x="20" y="372" width="360" height="16" rx="6" fill="#e0314b" ${O}/>`, front:"" },
  closet: { back: wall("#ffd9d4", "#7a4a35") + planks + lights(125) +
      `<rect x="20" y="160" width="120" height="230" rx="10" fill="#a52a3a" ${O}/><path d="M80 160 v230 M68 265 v30 M92 265 v30" ${O}/>
       <rect x="285" y="170" width="95" height="210" rx="47" fill="#dff3ff" stroke="#ffd34d" stroke-width="10"/>
       <ellipse cx="200" cy="448" rx="130" ry="24" fill="#1f6b3a"/>`, front:"" },
  park: { back:`<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fa8e0"/><stop offset="1" stop-color="#dcefff"/></linearGradient></defs>
       <rect x="-200" y="-300" width="800" height="680" fill="url(#sky)"/>
       <path d="M-200 340 Q0 245 120 320 Q260 240 600 330 V380 H-200 Z" fill="#c9def0"/>
       <rect x="-200" y="355" width="800" height="220" fill="#f4f9ff"/>
       ${BIRDS}<g id="scroll">${[-800, 0, 800].map(x => `<g transform="translate(${x} 0)">${street}</g>`).join("")}</g>
       <path d="M-200 425 H600 V478 H-200 Z" fill="#d5e2ee"/>${PEOPLE}`, front:"" }
};
