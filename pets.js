"use strict";
/* Eigenes Haustier: Hund, Katze oder Häschen, mit Fellfarbe, Augenfarbe, Mädchen oder Bub und Namen.
   Mimy selbst bleibt die ursprüngliche Zeichnung. */

const TONES = {
  schwarz:{ base:"#2b2228", dark:"#0b0709", light:"#5b4c55" },
  weiß:   { base:"#f8f5f9", dark:"#c4bcc8", light:"#ffffff" },
  grau:   { base:"#8b8f9c", dark:"#5a5e6b", light:"#b8bccb" },
  braun:  { base:"#83502f", dark:"#52301a", light:"#b27a4e" },
  gold:   { base:"#d5a055", dark:"#a06d2a", light:"#f1cb8a" },
  creme:  { base:"#ecd8b2", dark:"#c3a674", light:"#fff1d4" },
  orange: { base:"#df8730", dark:"#a85710", light:"#ffb66c" }
};
const EYES = { braun:"#7a4a26", grün:"#3fae5a", blau:"#3d93d8", gelb:"#e0a916" };
const KINDS = {
  mimy:      { icon:"🐶", label:"Mimy",        animal:"dog" },
  shihtzu:   { icon:"🐶", label:"Shih Tzu",    animal:"dog", ears:"floppy", len:9,  coat:"weiß",    patch:"braun" },
  pudel:     { icon:"🐩", label:"Pudel",       animal:"dog", ears:"poof",   len:7,  coat:"weiß",    patch:"weiß" },
  husky:     { icon:"🐺", label:"Husky",       animal:"dog", ears:"point",  len:8,  coat:"weiß",    patch:"grau", eyes:"blau" },
  labrador:  { icon:"🐕", label:"Labrador",    animal:"dog", ears:"flap",   len:3,  coat:"gold",    patch:"gold" },
  golden:    { icon:"🦮", label:"Golden Retriever", animal:"dog", ears:"floppy", len:12, coat:"gold", patch:"gold" },
  dackel:    { icon:"🌭", label:"Dackel",      animal:"dog", ears:"long",   len:3,  coat:"braun",   patch:"braun" },
  chihuahua: { icon:"🐕", label:"Chihuahua",   animal:"dog", ears:"big",    len:3,  coat:"creme",   patch:"gold" },
  dalmatiner:{ icon:"🐕", label:"Dalmatiner",  animal:"dog", ears:"flap",   len:3,  coat:"weiß",    patch:"schwarz", dots:true },
  katze:     { icon:"🐈", label:"Hauskatze",   animal:"cat", ears:"cat",    len:5,  coat:"schwarz", patch:"schwarz", eyes:"grün" },
  perser:    { icon:"🐱", label:"Perserkatze", animal:"cat", ears:"cat",    len:13, coat:"weiß",    patch:"weiß", eyes:"blau" },
  siam:      { icon:"😺", label:"Siamkatze",   animal:"cat", ears:"cat",    len:4,  coat:"creme",   patch:"braun", eyes:"blau" },
  tiger:     { icon:"🐯", label:"Tigerkatze",  animal:"cat", ears:"cat",    len:5,  coat:"orange",  patch:"orange", eyes:"grün", stripes:true },
  hase:      { icon:"🐰", label:"Häschen",     animal:"rabbit", ears:"bunny", len:7, coat:"grau",   patch:"grau" }
};

const petEye = (x, y, r, color, slit) => `<ellipse cx="${x}" cy="${y}" rx="${r + 2.5}" ry="${r + 2.5}" fill="#0a0608"/>
  <circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>
  <ellipse cx="${x}" cy="${y}" rx="${slit ? r * .22 : r * .55}" ry="${slit ? r * .85 : r * .55}" fill="#070304"/>
  <circle cx="${x + r * .38}" cy="${y - r * .4}" r="${r * .28}" fill="#fff"/>`;

function setTones(p) {
  const fur = name => ({ ...TONES[name], edge:TONES[name].base });
  FURS.p = fur(p.coat);
  FURS.s = fur(p.patch);
}

function petFront(p) {
  const K = KINDS[p.kind], cat = K.animal === "cat", bunny = K.animal === "rabbit", L = { len:K.len }, S_ = TONES[p.patch];
  const tri = (a, b, c, fill) => `<path d="M${a} Q${b} ${b} L${c} Z" fill="${fill}" stroke="#1d1424" stroke-opacity=".35" stroke-width="2" stroke-linejoin="round"/>`;
  const pair = (svg) => svg + `<g transform="translate(300 0) scale(-1 1)">${svg}</g>`;
  const ears = {
    floppy: () => furry(79, 135, 23, 55, "s", { rot:11, len:14, dense:1.2 }) + furry(221, 135, 23, 55, "s", { rot:-11, len:14, dense:1.2 }),
    flap:   () => furry(86, 112, 21, 40, "s", { rot:20, len:4 }) + furry(214, 112, 21, 40, "s", { rot:-20, len:4 }),
    long:   () => furry(76, 150, 23, 66, "s", { rot:8, len:4 }) + furry(224, 150, 23, 66, "s", { rot:-8, len:4 }),
    poof:   () => furry(80, 130, 28, 36, "s", { len:9, dense:1.8 }) + furry(220, 130, 28, 36, "s", { len:9, dense:1.8 }) + furry(150, 50, 40, 30, "p", { len:9, dense:1.9 }),
    point:  () => pair(tri("86 92", "92 18", "140 62", S_.base) + tri("98 76", "100 40", "126 62", "#f2a7b5")),
    big:    () => pair(tri("92 100", "42 14", "134 66", S_.base) + tri("92 84", "62 36", "118 66", "#f2a7b5")),
    cat:    () => pair(tri("86 94", "88 26", "140 62", S_.base) + tri("97 80", "98 45", "124 64", "#f2a7b5")),
    bunny:  () => pair(furry(114, 30, 17, 54, "s", { rot:-9, len:5 }) + `<ellipse cx="115" cy="32" rx="8" ry="40" fill="#f2a7b5" transform="rotate(-9 115 32)"/>`)
  }[K.ears]();
  const tail = cat ? `<path d="M208 262 C280 262 280 190 252 160" fill="none" stroke="${S_.base}" stroke-width="22" stroke-linecap="round"/>`
             : bunny ? furry(235, 240, 24, 22, "p", { len:9, dense:1.6 }) : furry(240, 185, 22, 34, "p", { rot:35, len:K.len + 6, dense:1.2 });
  const patches = p.patch !== p.coat && !K.stripes && K.ears !== "poof"
    ? furry(113, 117, 32, 36, "s", { rot:20, len:Math.min(K.len, 7) }) + furry(187, 117, 32, 36, "s", { rot:-20, len:Math.min(K.len, 7) }) : "";
  const stripes = K.stripes ? '<path d="M150 58 v30 M128 62 l6 26 M172 62 l-6 26 M84 138 l30 6 M82 156 l30 0 M216 138 l-30 6 M218 156 l-30 0 M96 214 l28 8 M204 214 l-28 8 M100 236 l24 4 M200 236 l-24 4" fill="none" stroke="#8a4408" stroke-width="7" stroke-linecap="round"/>' : "";
  const spots = K.dots ? [[116,72,9],[190,84,7],[96,150,6],[208,158,8],[122,205,10],[188,222,8],[150,236,6],[100,236,7],[205,196,6],[170,62,5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${S_.base}"/>`).join("") : "";
  const muzzle = cat || bunny
    ? furry(132, 166, 22, 17, "p", { len:5 }) + furry(168, 166, 22, 17, "p", { len:5 }) +
      `<path d="M122 162 L62 150 M122 169 L60 170 M124 176 L68 190 M178 162 L238 150 M178 169 L240 170 M176 176 L232 190" fill="none" stroke="${p.coat === "weiß" || p.coat === "creme" ? "#8f8496" : "#e8e2ea"}" stroke-width="1.6" stroke-linecap="round"/>`
    : furry(150, 163, 34, 25, "p", { len:7, dense:1.2 }) + (K.len > 6 ? furry(127, 172, 21, 17, "p", { rot:25, len:12, dense:1.3 }) + furry(173, 172, 21, 17, "p", { rot:-25, len:12, dense:1.3 }) : "");
  const nose = cat || bunny
    ? '<path d="M141 150 Q150 146 159 150 Q155 161 150 162 Q145 161 141 150 Z" fill="#ee8fa0" stroke="#8a2f45" stroke-width="1.5"/>' + (bunny ? '<rect x="143" y="172" width="14" height="13" rx="2" fill="#fff" stroke="#8f8496" stroke-width="1.5"/><path d="M150 172 v13" stroke="#8f8496" stroke-width="1.5"/>' : "")
    : '<path d="M132 144 Q134 134 150 134 Q166 134 168 144 Q166 160 150 163 Q134 160 132 144 Z" fill="url(#nose)"/><ellipse cx="143" cy="141" rx="8" ry="3.5" fill="#fff" opacity=".35"/>';
  const line = p.coat === "schwarz" ? "#d9cfd5" : "#2a1d22";
  return `<ellipse cx="150" cy="280" rx="92" ry="13" fill="#000" opacity=".2"/>
  <g class="tail">${tail}</g>
  ${furry(88, 235, 28, 38, "p", { ...L, rot:15 })}${furry(214, 232, 30, 42, "s", { ...L, rot:-15 })}
  ${furry(150, 210, 58, 52, "p", L)}${furry(121, 242, 20, 36, "p", { ...L, rot:4 })}${furry(179, 242, 20, 36, "p", { ...L, rot:-4 })}
  <path d="M150 232 v40" stroke="#000" stroke-opacity=".25" stroke-width="3"/>
  <g id="wear-body"></g>
  ${furry(118, 270, 23, 13, "p", { len:4 })}${furry(182, 270, 23, 13, "p", { len:4 })}
  <path d="M108 270 q1 8 2 11 M119 271 v11 M130 270 q-1 8 -2 11 M172 270 q1 8 2 11 M181 271 v11 M192 270 q-1 8 -2 11" fill="none" stroke="#8d8294" stroke-width="2" stroke-linecap="round"/>
  <g id="mk-nails"></g><g id="wear-feet"></g>
  ${K.ears === "cat" || K.ears === "point" || K.ears === "big" || K.ears === "bunny" ? ears : ""}
  ${furry(150, 122, 70, 66, "p", L)}${patches}${stripes}${spots}
  ${K.ears === "floppy" || K.ears === "flap" || K.ears === "long" || K.ears === "poof" ? ears : ""}
  <g id="mk-hair"></g><g id="mk-shadow"></g>
  <g class="open">${petEye(119, 122, 12, EYES[p.eyes], cat)}${petEye(181, 122, 12, EYES[p.eyes], cat)}</g>
  <g class="closed" fill="none" stroke="${line}" stroke-width="3" stroke-linecap="round"><path d="M105 124 q14 10 28 0"/><path d="M167 124 q14 10 28 0"/></g>
  <g id="mk-lashes"></g>
  ${muzzle}
  <g id="mk-blush"></g>
  ${cat || bunny ? '<path class="tongue" d="M145 172 q5 8 10 0 z" fill="#f0768c"/>' : '<path class="tongue" d="M140 178 q10 24 20 0 z" fill="#f0768c" stroke="#8a2f45" stroke-width="1.5"/>'}
  <g class="chew"><ellipse cx="150" cy="182" rx="14" ry="11" fill="#4a1623" stroke="#150f12" stroke-width="2.5"/><path d="M141 176 h18 v4 h-18 z" fill="#fff"/></g>
  ${nose}
  <g id="mk-lips"></g>
  <path class="smile" d="M150 163 v7 q-8 9 -17 3 M150 170 q8 9 17 3" fill="none" stroke="${line}" stroke-width="2.5" stroke-linecap="round"/>
  <path class="frown" d="M150 163 v7 M139 181 q11 -9 22 0" fill="none" stroke="${line}" stroke-width="2.5" stroke-linecap="round"/>
  <ellipse id="mouthZone" cx="150" cy="175" rx="35" ry="22" fill="none"/>
  <g id="wear-neck"></g><g id="wear-eyes"></g><g id="wear-head"></g><g id="foam"></g>`;
}

function petSide(p) {
  const K = KINDS[p.kind], cat = K.animal === "cat", bunny = K.animal === "rabbit", S_ = TONES[p.patch], len = K.len;
  const leg = (cls, x, kind) => `<g class="leg ${cls}" style="transform-origin:${x}px 205px">${furry(x, 222, 14, 26, kind, { len })}
    <g class="shin" style="transform-origin:${x}px 238px">${furry(x + 1, 254, 9, 22, "p", { len:4 })}${furry(x + 6, 274, 16, 9, "p", { len:4 })}
    <g class="nail" fill="none"><circle cx="${x + 10}" cy="279" r="3"/><circle cx="${x + 19}" cy="276" r="3"/></g>
    <path class="boot" d="M${x - 11} 258 h22 v10 q14 2 13 15 h-35 z" stroke-width="2.5"/></g></g>`;
  const tri = d => `<path d="${d}" fill="${S_.base}" stroke="#1d1424" stroke-opacity=".35" stroke-width="2" stroke-linejoin="round"/>`;
  const ears = {
    floppy: () => furry(202, 134, 21, 47, "s", { rot:12, len:13, dense:1.2 }),
    flap:   () => furry(205, 122, 18, 36, "s", { rot:18, len:4 }),
    long:   () => furry(204, 146, 20, 56, "s", { rot:8, len:4 }),
    poof:   () => furry(204, 132, 24, 34, "s", { len:9, dense:1.8 }) + furry(224, 76, 30, 24, "p", { len:9, dense:1.9 }),
    point:  () => tri("M192 108 L204 52 L232 90 Z") + tri("M232 88 L256 50 L262 100 Z"),
    big:    () => tri("M190 112 L178 40 L232 90 Z") + tri("M232 88 L270 34 L266 104 Z"),
    cat:    () => tri("M192 108 L202 58 L232 90 Z") + tri("M232 88 L256 56 L264 102 Z"),
    bunny:  () => furry(198, 62, 13, 48, "s", { rot:-24, len:5 }) + furry(228, 54, 13, 50, "s", { rot:-4, len:5 })
  }[K.ears]();
  const tail = cat ? `<path d="M80 178 C30 170 30 110 60 88" fill="none" stroke="${S_.base}" stroke-width="18" stroke-linecap="round"/>`
             : bunny ? furry(72, 178, 22, 20, "p", { len:9, dense:1.6 }) : furry(68, 142, K.len > 6 ? 21 : 10, 38, "p", { rot:-35, len:len + 6, dense:1.2 });
  const stripes = K.stripes ? '<path d="M112 152 l8 34 M140 150 l6 36 M168 154 l4 32" fill="none" stroke="#8a4408" stroke-width="8" stroke-linecap="round"/>' : "";
  const spots = K.dots ? [[110,182,8],[140,204,6],[162,176,9],[190,198,7],[122,162,5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${S_.base}"/>`).join("") : "";
  return `<ellipse cx="155" cy="282" rx="105" ry="11" fill="#000" opacity=".2"/>
  <g id="side-flip"><g id="side-all">
    <g opacity=".82">${leg("l2", 114, "s")}${leg("l1", 204, "p")}</g>
    <g class="upper"><g class="tail">${tail}</g>
      ${furry(145, 192, 74, K.ears === "long" ? 36 : 44, "p", { len })}${furry(100, 184, 36, 34, "s", { len })}${furry(204, 187, 32, 41, "p", { rot:20, len })}${stripes}${spots}
      <g id="side-body"></g></g>
    ${leg("l1 back", 94, "s")}${leg("l2", 184, "p")}
    <g class="head">
      ${/point|big|cat|bunny/.test(K.ears) ? ears : ""}
      ${furry(224, 128, 49, 48, "p", { len })}${p.patch !== p.coat ? furry(236, 118, 26, 27, "s", { rot:15, len:5 }) : ""}
      <g class="open">${petEye(243, 117, 7, EYES[p.eyes], cat)}</g>
      ${furry(260, 150, cat || bunny ? 18 : 26, cat || bunny ? 14 : 20, "p", { len:5 })}
      <path class="tongue" d="M258 166 q5 ${cat || bunny ? 6 : 18} 15 1 z" fill="#f0768c"/>
      ${cat || bunny ? '<path d="M268 142 l12 2 -6 8z" fill="#ee8fa0"/><path d="M268 154 l30 -4 M268 158 l28 8" stroke="#cfc6d2" stroke-width="1.5"/>' : '<path d="M281 150 q-3 17 -30 17" fill="none" stroke="#2a1d22" stroke-width="2.2"/><path d="M272 135 q14 -4 17 6 q-1 12 -11 12 q-11 -3 -6 -18z" fill="url(#nose)"/>'}
      ${/floppy|flap|long|poof/.test(K.ears) ? ears : ""}
      <g id="side-hair"></g><g id="side-neck"></g><g id="side-eyes"></g><g id="side-head"></g>
    </g>
  </g></g>`;
}

/* ---------- Haustier einsetzen ---------- */
const custom = () => S.pet && S.pet.kind !== "mimy";

function applyPet() {
  const p = custom() ? S.pet : null;
  if (p) setTones(p);
  const drops = $("drops");                                   // Wassertropfen nach dem Baden behalten
  $("front-dog").innerHTML = p ? petFront(p) : DOG_FRONT;
  $("side-dog").innerHTML = p ? petSide(p) : DOG_SIDE;
  $("mk-hair").insertAdjacentHTML("beforebegin", '<g id="longfur"></g>');
  $("wear-neck").insertAdjacentHTML("beforebegin", '<g id="hairstyle"></g>');
  $("wear-feet").insertAdjacentHTML("beforebegin", '<g id="claws"></g>');
  $("foam").insertAdjacentHTML("afterend", '<g id="spots"></g>');
  $("front-dog").appendChild(drops);
  wear(); looks();
}

/* Langes Fell und Frisuren in der Farbe des eigenen Tiers */
const ownColors = draw => {
  if (!custom()) return draw();
  const { w, b } = FURS;
  FURS.w = FURS.p; FURS.b = FURS.s;
  const svg = draw(); FURS.w = w; FURS.b = b;
  return svg;
};
looks = () => {
  const grows = !custom() || KINDS[S.pet.kind].len >= 7;
  $("longfur").innerHTML = furLong() && grows ? ownColors(longFur) : "";
  $("longfur").style.opacity = 1;
  $("hairstyle").innerHTML = ownColors(HAIRSTYLES[S.style || 0].svg);
  $("claws").innerHTML = nailsLong() ? CLAWS.map(x => `<path class="claw" d="M${x-3} 279 q3 13 7 10 q-1 -5 -1 -10 z" fill="#3a2a2a" stroke="#f4eef0" stroke-width="1.5"/>`).join("") : "";
};

/* ---------- Texte anpassen: Name, Bub, Katzensprache ---------- */
function petText(text) {
  const name = S.name || "Mimy";
  let t = text;
  if (name !== "Mimy") t = t.replace(/\bMimy(s?)\b/g, (_, s) => name + s);
  if (!custom()) return t;
  const K = KINDS[S.pet.kind];
  if (K.animal === "cat") t = t.replace(/\bWuff\b/g, "Miau").replace(/\bwuff\b/g, "miau");
  if (K.animal === "rabbit") t = t.replace(/\b[Ww]uff\b/g, "Mümmel");
  if (S.pet.boy) t = t
    .replace(/\bsie\b/g, "er").replace(/\bSie\b/g, "Er")
    .replace(/\bihre(n|m|r|s)?\b/g, (_, e) => "seine" + (e || "")).replace(/\bIhre(n|m|r|s)?\b/g, (_, e) => "Seine" + (e || ""))
    .replace(/\bihr (?=[A-ZÄÖÜ]|eigenes)/g, "sein ").replace(/\bIhr (?=[A-ZÄÖÜ]|eigenes)/g, "Sein ")
    .replace(/\bihr\b(?! (wollt|seid|geht|atmet))/g, "ihm").replace(/\bIhr\b(?! (wollt|seid|geht|atmet))/g, "Ihm")
    .replace(/\bHündin\b/g, "Hund").replace(/\bKönigin\b/g, "König").replace(/\bSiegerin\b/g, "Sieger").replace(/\bDetektivin\b/g, "Detektiv").replace(/\bHeldin\b/g, "Held");
  return t;
}
const rewrite = node => {
  if (node.nodeType === 3) { const t = petText(node.nodeValue); if (t !== node.nodeValue) node.nodeValue = t; return; }
  if (node.nodeType !== 1 || !node.hasAttribute("data-keep")) node.childNodes.forEach(rewrite);
};
const watcher = new MutationObserver(list => list.forEach(m => m.type === "characterData" ? rewrite(m.target) : m.addedNodes.forEach(rewrite)));
for (const el of [$("app"), $("overlay")]) watcher.observe(el, { childList:true, characterData:true, subtree:true });

/* ---------- Auswahl ---------- */
let draft = null;
function choosePet() {
  if (!draft) draft = custom() ? { ...S.pet, name:S.name } : { kind:"mimy", coat:"weiß", patch:"schwarz", eyes:"braun", boy:false, name:S.name || "Mimy" };
  const K = KINDS[draft.kind], own = draft.kind !== "mimy";
  if (own) setTones(draft);
  const preview = (own ? petFront(draft) : DOG_FRONT).replace(/ id="[^"]*"/g, "");
  const swatches = (key, colors) => Object.entries(colors).map(([n, c]) =>
    `<button class="swatch ${draft[key] === n ? "on" : ""}" data-${key}="${n}" title="${n}" style="background:${c.base || c}"></button>`).join("");
  open(`<h2>🐾 Dein Haustier</h2>
    <svg class="preview" viewBox="0 -30 300 330">${preview}</svg>
    <div class="tabs">${Object.entries(KINDS).map(([k, v]) => `<button data-kind="${k}" ${k === "mimy" ? "data-keep" : ""} class="${k === draft.kind ? "on" : ""}">${v.icon} ${v.label}</button>`).join("")}</div>
    ${own ? `<div class="pick"><span>Fell</span>${swatches("coat", TONES)}</div>
    <div class="pick"><span>Flecken</span>${swatches("patch", TONES)}</div>
    <div class="pick"><span>Augen</span>${swatches("eyes", EYES)}</div>
    <div class="tabs"><button data-boy="0" class="${draft.boy ? "" : "on"}">♀ Mädchen</button><button data-boy="1" class="${draft.boy ? "on" : ""}">♂ Bub</button></div>` : "<p data-keep>Mimy, so wie auf dem Foto.</p>"}
    <input id="petName" maxlength="14" value="${esc(draft.name)}" aria-label="Name">
    <button class="btn" id="takePet">Das ist mein Tier</button>`, "Abbrechen");
  const keepName = () => { draft.name = $("petName").value; };
  const redraw = () => { const top = $("panel").scrollTop; choosePet(); $("panel").scrollTop = top; };
  $("panel").querySelectorAll("[data-kind]").forEach(b => b.onclick = () => {
    keepName();
    const k = b.dataset.kind, kind = KINDS[k];
    const fresh = !draft.name || Object.values(KINDS).some(v => v.label === draft.name);
    draft = { ...draft, kind:k, coat:kind.coat || "weiß", patch:kind.patch || "schwarz", eyes:kind.eyes || "braun", name:k === "mimy" ? "Mimy" : draft.name === "Mimy" || fresh ? "" : draft.name };
    redraw();
  });
  for (const key of ["coat", "patch", "eyes"])
    $("panel").querySelectorAll(`[data-${key}]`).forEach(b => b.onclick = () => { keepName(); draft[key] = b.dataset[key]; redraw(); });
  $("panel").querySelectorAll("[data-boy]").forEach(b => b.onclick = () => { keepName(); draft.boy = b.dataset.boy === "1"; redraw(); });
  $("close").onclick = () => { draft = null; if (custom()) setTones(S.pet); close(); };
  $("takePet").onclick = () => {
    keepName();
    const { name, ...pet } = draft;
    S.pet = pet; S.name = name.trim() || KINDS[pet.kind].label; S.style = 0;
    draft = null; close();
    if (leash) stopLeash();
    applyPet(); goto(room, true); save(); render();
    anim("jump"); beep(523, 659, 784, 1047); sayUntil = 0; say(`Hallo! Ich bin ${S.name}. 💜`, 4000);
  };
}
$("bDiscover").insertAdjacentHTML("beforebegin", '<button id="bPet">🐾 Tier</button>');
$("bPet").onclick = () => { if (!busy && !S.sleeping) choosePet(); };

if (custom()) { applyPet(); rewrite($("app")); }
