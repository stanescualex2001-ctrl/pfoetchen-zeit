"use strict";
/* Alle Zeichnungen: Hündin, Kleidung, Make-up und Räume. */

const O = 'stroke="#1d1424" stroke-width="3" stroke-linejoin="round"';
const FUR = 'stroke="#4a3d55" stroke-width="2.5" stroke-linejoin="round"';
const strands = (d, color = "#c9bfd4") => `<path d="${d}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round"/>`;

/* ---------- Hündin von vorn, sitzend (eigene Koordinaten 300 × 300) ---------- */
const DOG_FRONT = `
<defs>
  <radialGradient id="furW" cx=".5" cy=".35" r=".75"><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#d9d0e2"/></radialGradient>
  <linearGradient id="furB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#46374f"/><stop offset="1" stop-color="#17101d"/></linearGradient>
  <radialGradient id="iris" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#8a5a34"/><stop offset="1" stop-color="#241208"/></radialGradient>
</defs>
<ellipse cx="150" cy="282" rx="100" ry="13" fill="#000" opacity=".18"/>
<g ${FUR}>
  <path class="tail" d="M222 215 C272 220 292 165 262 144 Q266 158 256 158 Q266 172 246 174 Q252 188 215 188 Z" fill="url(#furW)"/>
  <path d="M88 180 C62 210 52 245 66 258 Q60 270 80 272 Q92 286 108 272 Q125 286 140 272 H162 Q176 286 192 272 Q208 286 220 272 Q240 270 234 258 C248 245 238 210 212 180 Z" fill="url(#furW)"/>
  <path d="M205 190 C240 215 248 252 226 266 Q224 252 214 256 C200 240 192 215 205 190 Z" fill="url(#furB)"/>
</g>
${strands("M84 220 q-8 18 -4 34 M100 232 q-6 16 -2 30 M216 225 q6 14 4 28 M150 232 v22 M140 214 q-3 14 -8 24 M162 214 q3 14 8 24")}
<g id="wear-body"></g>
<g ${FUR}>
  <path d="M104 258 q-8 22 18 24 q28 2 24 -22 z" fill="url(#furW)"/>
  <path d="M154 260 q-4 24 24 22 q26 -2 18 -24 z" fill="url(#furW)"/>
</g>
${strands("M116 270 v11 M129 270 v11 M171 270 v11 M184 270 v11", "#9d90aa")}
<g id="mk-nails"></g>
<g ${FUR}>
  <path d="M150 48 C85 48 62 95 68 140 Q62 160 78 166 Q76 182 96 184 Q106 206 150 205 Q194 206 204 184 Q224 182 222 166 Q238 160 232 140 C238 95 215 48 150 48 Z" fill="url(#furW)"/>
  <path d="M86 78 C40 90 28 160 46 206 Q54 194 58 214 Q66 196 72 206 Q76 190 86 198 C98 165 100 115 112 82 Z" fill="url(#furB)"/>
  <path d="M214 78 C260 90 272 160 254 206 Q246 194 242 214 Q234 196 228 206 Q224 190 214 198 C202 165 200 115 188 82 Z" fill="url(#furB)"/>
  <path d="M137 55 C122 36 128 16 142 34 C142 12 156 8 154 32 C164 12 182 22 163 55 Z" fill="url(#furW)"/>
</g>
${strands("M64 112 q-12 40 -6 76 M78 104 q-10 40 -8 80 M236 112 q12 40 6 76 M222 104 q10 40 8 80", "#6d5b7a")}
${strands("M150 58 v26 M132 62 q-10 8 -14 20 M168 62 q10 8 14 20")}
<g id="mk-hair"></g>
<path d="M116 86 q-34 4 -29 38 q2 28 31 30 q27 -4 28 -34 q-2 -34 -30 -34z" fill="url(#furB)"/>
<path d="M184 86 q34 4 29 38 q-2 28 -31 30 q-27 -4 -28 -34 q2 -34 30 -34z" fill="url(#furB)"/>
<g id="mk-shadow"></g>
<g class="open">
  <circle cx="119" cy="122" r="14" fill="#fff"/><circle cx="181" cy="122" r="14" fill="#fff"/>
  <circle cx="120" cy="123" r="11.5" fill="url(#iris)"/><circle cx="180" cy="123" r="11.5" fill="url(#iris)"/>
  <circle cx="120" cy="123" r="5" fill="#0d0710"/><circle cx="180" cy="123" r="5" fill="#0d0710"/>
  <circle cx="124" cy="118" r="4" fill="#fff"/><circle cx="184" cy="118" r="4" fill="#fff"/>
  <circle cx="116" cy="128" r="2" fill="#fff"/><circle cx="176" cy="128" r="2" fill="#fff"/>
</g>
<g class="closed" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round">
  <path d="M105 124 q14 10 28 0"/><path d="M167 124 q14 10 28 0"/>
</g>
<g id="mk-lashes"></g>
<path d="M150 134 C120 134 103 162 114 176 Q112 188 128 182 Q142 188 150 172 Q158 188 172 182 Q188 188 186 176 C197 162 180 134 150 134 Z" fill="url(#furW)" stroke="#d3c8dd" stroke-width="2"/>
${strands("M130 158 q-12 6 -18 18 M170 158 q12 6 18 18")}
<g id="mk-blush"></g>
<path class="tongue" d="M139 176 q11 28 22 0 z" fill="#ff7d93" stroke="#8a2f45" stroke-width="2"/>
<g class="chew">
  <ellipse cx="150" cy="181" rx="17" ry="13" fill="#5a1d2c" stroke="#1d1424" stroke-width="3"/>
  <path d="M138 173 h24 v5 h-24 z" fill="#fff"/>
</g>
<path d="M136 142 q14 -9 28 0 q-4 16 -14 17 q-10 -1 -14 -17z" fill="#1d1424"/>
<ellipse cx="144" cy="143" rx="5" ry="2.5" fill="#fff" opacity=".45"/>
<g id="mk-lips"></g>
<path class="smile" d="M150 158 v10 q-8 12 -20 5 M150 168 q8 12 20 5" fill="none" stroke="#1d1424" stroke-width="2.5" stroke-linecap="round"/>
<path class="frown" d="M150 158 v10 M136 182 q14 -14 28 0" fill="none" stroke="#1d1424" stroke-width="3" stroke-linecap="round"/>
<ellipse id="mouthZone" cx="150" cy="175" rx="35" ry="22" fill="none"/>
<g id="wear-neck"></g>
<g id="wear-eyes"></g>
<g id="wear-head"></g>
<g id="foam"></g>`;

/* ---------- Hündin von der Seite, auf vier Beinen (für draußen, schaut nach rechts) ---------- */
const leg = (cls, x, fill) => `<g class="leg ${cls}" style="transform-origin:${x}px 212px">
  <path d="M${x-15} 205 Q${x-19} 245 ${x-12} 268 Q${x-16} 283 ${x+2} 282 Q${x+22} 283 ${x+18} 272 Q${x+11} 266 ${x+12} 258 Q${x+17} 232 ${x+15} 205 Z" fill="${fill}" ${FUR}/>
  <g class="nail" fill="none"><circle cx="${x+4}" cy="278" r="3"/><circle cx="${x+13}" cy="276" r="3"/></g></g>`;

const DOG_SIDE = `
<ellipse cx="155" cy="282" rx="105" ry="11" fill="#000" opacity=".18"/>
<g id="side-flip"><g id="side-all">
  ${leg("l2", 112, "#cfc5d9")}${leg("l1", 198, "#cfc5d9")}
  <g class="upper">
    <path class="tail" d="M84 175 C40 175 22 128 52 104 Q50 120 62 118 Q58 98 82 100 Q78 112 92 112 Q76 130 106 158 Z" fill="url(#furW)" ${FUR}/>
    <path d="M78 168 Q96 140 150 146 Q208 142 226 176 Q240 205 224 228 Q214 244 204 232 Q194 250 180 234 Q168 252 154 236 Q142 252 128 236 Q114 250 102 232 Q86 242 76 220 Q64 190 78 168 Z" fill="url(#furW)" ${FUR}/>
    <path d="M96 152 Q135 138 166 148 Q168 190 138 200 Q108 202 96 180 Z" fill="url(#furB)"/>
    ${strands("M88 195 q2 20 10 32 M112 205 q0 18 6 28 M150 208 v26 M186 202 q2 18 -4 30 M210 195 q4 16 -2 30")}
    <g id="side-body"></g>
  </g>
  ${leg("l1 back", 94, "url(#furW)")}${leg("l2", 182, "url(#furW)")}
  <g class="head">
    <path d="M224 72 C188 74 170 108 176 140 Q178 170 204 178 Q230 190 252 174 Q282 176 284 154 Q288 134 270 130 C272 98 256 72 224 72 Z" fill="url(#furW)" ${FUR}/>
    <path d="M232 94 q30 2 28 28 q-6 22 -30 18 q-22 -8 -18 -28 q4 -18 20 -18z" fill="url(#furB)"/>
    <circle cx="241" cy="116" r="9" fill="#fff"/><circle cx="243" cy="117" r="7" fill="url(#iris)"/><circle cx="245" cy="114" r="2.5" fill="#fff"/>
    <ellipse cx="282" cy="140" rx="10" ry="9" fill="#1d1424"/>
    <path class="tongue" d="M254 168 q6 20 18 2 z" fill="#ff7d93" stroke="#8a2f45" stroke-width="2"/>
    <path d="M280 149 q-2 18 -34 18" fill="none" stroke="#1d1424" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M214 84 C186 90 164 140 176 198 Q184 188 188 204 Q196 188 204 198 Q208 182 214 188 C226 156 224 116 232 90 Z" fill="url(#furB)" ${FUR}/>
    ${strands("M194 112 q-14 34 -10 72 M208 112 q-6 34 -6 70", "#6d5b7a")}
    <path d="M214 76 C204 58 208 44 220 58 C220 38 236 36 232 56 C244 42 256 52 240 76 Z" fill="url(#furW)" ${FUR}/>
    <g id="side-hair"></g>
    <g id="side-neck"></g><g id="side-eyes"></g><g id="side-head"></g>
  </g>
</g></g>`;

/* ---------- Kleidung ---------- */
const SHIRT = "M92 184 C72 205 66 232 72 248 Q150 270 228 248 C234 232 228 205 208 184 Z";
const DRESS = "M96 186 L56 256 Q72 270 88 260 Q104 276 120 263 Q135 278 150 265 Q165 278 180 263 Q196 276 212 260 Q228 270 244 256 L204 186 Z";
const SIDE_SHIRT = "M100 150 Q155 138 208 154 Q232 190 220 226 Q160 244 92 222 Q82 178 100 150 Z";
const SIDE_DRESS = "M100 150 Q155 138 208 154 L246 238 Q230 252 214 242 Q198 256 182 244 Q164 258 148 246 Q130 258 114 244 Q96 254 78 238 L90 168 Z";
const cloth = (d, color, extra = "") => `<path d="${d}" fill="${color}" ${O}/>${extra}`;
const dots = (color, pts) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${color}"/>`).join("");
const sideDots = color => dots(color, [[115,185],[145,215],[170,180],[200,215],[125,232],[185,232]]);

const SHOP = {
  shirtRed:   { slot:"body", icon:"👕", name:"Rotes Hemd", price:20,
                svg:cloth(SHIRT, "#e0314b", dots("#fff", [[150,218],[150,234],[150,250]])), side:cloth(SIDE_SHIRT, "#e0314b") },
  shirtLila:  { slot:"body", icon:"👚", name:"Lila Streifenhemd", price:25,
                svg:cloth(SHIRT, "#7b3fbf", '<path d="M76 224 Q150 244 224 224 M74 240 Q150 262 226 240" fill="none" stroke="#fff" stroke-width="6"/>'),
                side:cloth(SIDE_SHIRT, "#7b3fbf", '<path d="M90 190 Q155 205 226 190 M90 212 Q155 230 222 212" fill="none" stroke="#fff" stroke-width="6"/>') },
  shirtBlack: { slot:"body", icon:"👕", name:"Schwarzes Sternenhemd", price:30,
                svg:cloth(SHIRT, "#1d1424", '<path d="M150 210 l7 15 17 2 -12 12 3 17 -15 -8 -15 8 3 -17 -12 -12 17 -2z" fill="#ffd34d"/>'),
                side:cloth(SIDE_SHIRT, "#1d1424", '<path d="M146 168 l7 15 17 2 -12 12 3 17 -15 -8 -15 8 3 -17 -12 -12 17 -2z" fill="#ffd34d"/>') },
  dressLila:  { slot:"body", icon:"👗", name:"Lila Kleid", price:50,
                svg:cloth(DRESS, "#9b5de5", '<path d="M82 226 Q150 246 218 226" fill="none" stroke="#e0314b" stroke-width="9"/>'),
                side:cloth(SIDE_DRESS, "#9b5de5", '<path d="M92 196 Q155 214 224 196" fill="none" stroke="#e0314b" stroke-width="9"/>') },
  dressRed:   { slot:"body", icon:"👗", name:"Rotes Tupfenkleid", price:60,
                svg:cloth(DRESS, "#e0314b", dots("#fff", [[90,240],[115,225],[140,248],[162,224],[188,246],[212,232],[100,255],[205,255]])),
                side:cloth(SIDE_DRESS, "#e0314b", sideDots("#fff")) },
  collar:     { slot:"neck", icon:"📿", name:"Lila Halsband", price:25,
                svg:'<path d="M98 192 Q150 222 202 192" fill="none" stroke="#7b3fbf" stroke-width="12" stroke-linecap="round"/><circle cx="150" cy="215" r="10" fill="#ffd34d" stroke="#1d1424" stroke-width="3"/>',
                side:'<path d="M200 178 Q226 192 250 176" fill="none" stroke="#7b3fbf" stroke-width="11" stroke-linecap="round"/><circle cx="234" cy="192" r="8" fill="#ffd34d" stroke="#1d1424" stroke-width="3"/>' },
  bow:        { slot:"head", icon:"🎀", name:"Rote Schleife", price:15,
                svg:'<path d="M150 48 L122 32 V64 Z M150 48 L178 32 V64 Z" fill="#e0314b" stroke="#1d1424" stroke-width="3"/><circle cx="150" cy="48" r="8" fill="#e0314b" stroke="#1d1424" stroke-width="3"/>',
                side:'<path d="M226 72 L204 58 V86 Z M226 72 L248 58 V86 Z" fill="#e0314b" stroke="#1d1424" stroke-width="3"/><circle cx="226" cy="72" r="7" fill="#e0314b" stroke="#1d1424" stroke-width="3"/>' },
  crown:      { slot:"head", icon:"👑", name:"Prinzessinnen-Krone", price:80,
                svg:'<path d="M116 50 L110 8 L132 28 L150 2 L168 28 L190 8 L184 50 Z" fill="#ffd34d" stroke="#1d1424" stroke-width="3"/><circle cx="150" cy="36" r="6" fill="#e0314b"/>',
                side:'<path d="M196 78 L192 42 L210 60 L224 36 L238 60 L256 42 L252 78 Z" fill="#ffd34d" stroke="#1d1424" stroke-width="3"/><circle cx="224" cy="68" r="5" fill="#e0314b"/>' },
  glasses:    { slot:"eyes", icon:"👓", name:"Coole Brille", price:40,
                svg:'<g fill="rgba(123,63,191,.35)" stroke="#e0314b" stroke-width="6"><circle cx="118" cy="122" r="23"/><circle cx="182" cy="122" r="23"/><path d="M141 122 h18" fill="none"/></g>',
                side:'<g fill="rgba(123,63,191,.35)" stroke="#e0314b" stroke-width="5"><circle cx="243" cy="117" r="17"/><path d="M226 115 L200 108" fill="none"/></g>' }
};

/* ---------- Make-up (nur im Spiel!) ---------- */
const COLORS = { rot:"#e0314b", lila:"#9b5de5", pink:"#ff6fae", gold:"#ffc93c", blau:"#4fb3ff" };
const MAKEUP = {
  lips:   { icon:"💋", name:"Lippenstift", choices:["rot","pink","lila"],
            svg:c => `<path d="M128 172 Q138 186 150 169 Q162 186 172 172 Q164 192 150 180 Q136 192 128 172 Z" fill="${c}" opacity=".92"/>` },
  shadow: { icon:"🎨", name:"Lidschatten", choices:["lila","pink","gold","blau"],
            svg:c => `<path d="M101 117 Q106 94 122 97 Q137 100 137 117 Q122 103 101 117 Z M199 117 Q194 94 178 97 Q163 100 163 117 Q178 103 199 117 Z" fill="${c}" stroke="${c}" stroke-width="5" stroke-linejoin="round"/>` },
  lashes: { icon:"👁️", name:"Wimpern", choices:["an"],
            svg:() => '<g class="open" fill="none" stroke="#f1e6ff" stroke-width="3" stroke-linecap="round"><path d="M106 116 q-6 -3 -10 -10 M111 110 q-4 -5 -5 -12 M119 107 q-1 -6 0 -12 M194 116 q6 -3 10 -10 M189 110 q4 -5 5 -12 M181 107 q1 -6 0 -12"/></g>' },
  blush:  { icon:"🌸", name:"Rouge", choices:["pink","rot"],
            svg:c => `<ellipse cx="102" cy="162" rx="13" ry="9" fill="${c}" opacity=".45"/><ellipse cx="198" cy="162" rx="13" ry="9" fill="${c}" opacity=".45"/>` },
  nails:  { icon:"💅", name:"Nagellack", choices:["rot","lila","pink","gold"],
            svg:c => dots(c, [[110,278],[123,279],[136,278],[165,278],[178,279],[191,278]]) },
  hair:   { icon:"💇", name:"Haarsträhne", choices:["lila","pink","rot","blau"],
            svg:c => `<path d="M145 52 C132 36 134 22 144 36 C146 18 154 14 153 34 C162 18 174 24 160 54 Z" fill="${c}"/><path d="M164 58 q22 10 26 34 q-18 -16 -32 -22z" fill="${c}"/>`,
            side:c => `<path d="M220 72 C212 58 214 50 222 60 C224 44 234 42 230 58 C240 48 248 56 236 74 Z" fill="${c}"/>` }
};

/* ---------- Räume (Bühne 400 × 480, Boden ab y = 380) ---------- */
const wall = (top, floor) => `<rect x="-200" y="-300" width="800" height="680" fill="${top}"/><rect x="-200" y="380" width="800" height="200" fill="${floor}"/>`;
const windowAt = (x, y) => `<rect x="${x}" y="${y}" width="100" height="90" rx="8" fill="#bfe6ff" ${O}/><path d="M${x+50} ${y} v90 M${x} ${y+45} h100" ${O}/>`;
const tree = (x, y, r) => `<path d="M${x-9} ${y} L${x-13} ${y+150} H${x+13} L${x+9} ${y} Z" fill="#7a4e28" ${O}/>
  <g fill="#3f9a4d" ${O}><circle cx="${x-r*.55}" cy="${y-5}" r="${r*.65}"/><circle cx="${x+r*.55}" cy="${y-10}" r="${r*.65}"/><circle cx="${x}" cy="${y-r*.6}" r="${r*.75}"/></g>
  <circle cx="${x}" cy="${y-8}" r="${r*.6}" fill="#4cae5a"/>`;
const fence = [...Array(16)].map((_, i) => `<rect x="${i*32-40}" y="322" width="10" height="48" rx="4" fill="#e9d3ae" stroke="#8a6a45" stroke-width="2"/>`).join("");
const grass = [[30,440],[95,466],[150,400],[210,468],[330,415],[370,455],[250,385]].map(([x, y]) => `M${x} ${y} l4 -12 M${x+7} ${y} v-15 M${x+14} ${y} l-4 -12`).join(" ");

const SCENES = {
  living: { back: wall("#cdb2f0", "#8a5a9e") + windowAt(40, 170) +
      `<rect x="260" y="180" width="95" height="70" rx="6" fill="#fff" ${O}/><text x="307" y="228" font-size="40" text-anchor="middle">🐾</text>
       <rect x="40" y="280" width="320" height="90" rx="30" fill="#e0314b" ${O}/><rect x="20" y="320" width="60" height="85" rx="22" fill="#c4243e" ${O}/>
       <rect x="320" y="320" width="60" height="85" rx="22" fill="#c4243e" ${O}/><rect x="70" y="340" width="260" height="55" rx="14" fill="#ef5269" ${O}/>
       <ellipse cx="200" cy="448" rx="145" ry="26" fill="#5b2a86"/>`, front:"" },
  kitchen: { back: wall("#f3e4ff", "#6d4a7e") +
      `<path d="M-200 250 h800 M-200 300 h800" stroke="#d9c2ef" stroke-width="3"/>
       <rect x="20" y="170" width="140" height="75" rx="8" fill="#7b3fbf" ${O}/><path d="M90 170 v75" ${O}/>
       <rect x="20" y="310" width="170" height="80" fill="#7b3fbf" ${O}/><rect x="12" y="298" width="186" height="16" rx="5" fill="#1d1424"/>
       <rect x="290" y="180" width="90" height="210" rx="12" fill="#e0314b" ${O}/><path d="M290 260 h90 M303 220 v25 M303 275 v40" ${O}/>`,
    front:`<g id="bowl"><path d="M300 438 h74 l-10 30 h-54 z" fill="#e0314b" ${O}/><ellipse cx="337" cy="438" rx="37" ry="8" fill="#8a5a2b" ${O}/></g>` },
  bath: { back: wall("#d6f1ff", "#4d3a63") +
      `<path d="M-200 150 h800 M-200 220 h800 M-200 290 h800 M40 -100 v480 M120 -100 v480 M200 -100 v480 M280 -100 v480 M360 -100 v480" stroke="#aedcf2" stroke-width="3"/>
       <rect x="275" y="190" width="80" height="105" rx="40" fill="#eefaff" ${O}/>
       <path d="M60 380 V210 q0 -20 40 -20" fill="none" stroke="#8d93a5" stroke-width="9"/><ellipse cx="108" cy="195" rx="22" ry="10" fill="#8d93a5" ${O}/>`,
    front:`<path d="M50 405 H350 L325 470 H75 Z" fill="#fff" ${O}/><rect x="40" y="392" width="320" height="18" rx="9" fill="#9b5de5" ${O}/>` },
  bed: { back: wall("#9d86c9", "#4a3566") + windowAt(270, 140) +
      `<text x="320" y="180" font-size="26" text-anchor="middle">🌙</text>
       <rect x="35" y="260" width="330" height="170" rx="30" fill="#7b3fbf" ${O}/>
       <rect x="40" y="345" width="320" height="95" fill="#fff" ${O}/><ellipse cx="200" cy="345" rx="100" ry="30" fill="#fff" ${O}/>`,
    front:`<path id="blanket" d="M30 372 Q115 354 200 372 Q285 390 370 372 V455 H30 Z" fill="#e0314b" ${O}/>
       <rect x="30" y="448" width="340" height="22" rx="8" fill="#1d1424"/>
       ${dots("#fff", [[70,405],[135,425],[200,408],[265,425],[330,405]])}` },
  styling: { back: wall("#ffd6ec", "#6d4a7e") +
      `<rect x="95" y="160" width="210" height="220" rx="105" fill="#e8f7ff" stroke="#7b3fbf" stroke-width="14"/>
       ${dots("#fff3a8", [[100,250],[108,215],[135,178],[170,162],[230,162],[265,178],[292,215],[300,250],[300,300],[100,300]])}
       <text x="45" y="368" font-size="34">💄</text><text x="320" y="368" font-size="34">💅</text>
       <rect x="20" y="372" width="360" height="16" rx="6" fill="#e0314b" ${O}/>`, front:"" },
  closet: { back: wall("#ffd9e4", "#6d4a7e") +
      `<rect x="20" y="160" width="120" height="230" rx="10" fill="#7b3fbf" ${O}/><path d="M80 160 v230 M68 265 v30 M92 265 v30" ${O}/>
       <rect x="285" y="170" width="95" height="210" rx="47" fill="#dff3ff" stroke="#e0314b" stroke-width="10"/>
       <ellipse cx="200" cy="448" rx="130" ry="24" fill="#e0314b"/>`, front:"" },
  park: { back:`<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fc4ff"/><stop offset="1" stop-color="#dff4ff"/></linearGradient>
       <linearGradient id="lawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd473"/><stop offset="1" stop-color="#52a047"/></linearGradient></defs>
       <rect x="-200" y="-300" width="800" height="680" fill="url(#sky)"/><circle cx="330" cy="185" r="30" fill="#ffd34d"/><circle cx="330" cy="185" r="42" fill="#ffd34d" opacity=".3"/>
       <g id="clouds" fill="#fff"><ellipse cx="170" cy="170" rx="45" ry="17"/><ellipse cx="200" cy="160" rx="30" ry="18"/><ellipse cx="-30" cy="215" rx="40" ry="15"/><ellipse cx="410" cy="250" rx="40" ry="15"/></g>
       <path d="M-200 350 Q0 270 120 330 Q260 260 600 340 V380 H-200 Z" fill="#a9d99a"/>
       ${fence}<rect x="-200" y="355" width="800" height="220" fill="url(#lawn)"/>
       ${tree(55, 280, 55)}${tree(360, 300, 38)}
       <path d="M-200 430 Q100 405 220 440 T600 430 V470 Q420 450 220 478 T-200 468 Z" fill="#d9bd8c"/>
       <path d="${grass}" fill="none" stroke="#2f7d35" stroke-width="2.5" stroke-linecap="round"/>
       <text x="285" y="392" font-size="20">🌷🌼</text>`, front:"" }
};
