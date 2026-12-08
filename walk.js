"use strict";
/* Selber spazieren gehen: in Mimys Stadt, in Paris und in London.
   Du hältst, sie läuft. Die Straße hört nie auf, und unterwegs passieren Dinge, bei denen du entscheiden musst. */

const pick = list => list[Math.floor(Math.random() * list.length)];
const between = (a, b) => a + Math.floor(Math.random() * (b - a));

/* ---------- Bausteine: jedes Haus wird neu gewürfelt ---------- */
const building = (x, w, h, color, roof = "flat") => {
  const top = 378 - h, cols = Math.floor((w - 16) / 24), rows = Math.floor((h - 50) / 30);
  const roofs = {
    flat: `<rect x="${x - 4}" y="${top - 8}" width="${w + 8}" height="10" fill="#5d5468" ${O}/>`,
    tip:  `<path d="M${x - 8} ${top} L${x + w / 2} ${top - 38} L${x + w + 8} ${top} Z" fill="#7c4a4a" ${O}/>`,
    mans: `<path d="M${x} ${top} l14 -26 h${w - 28} l14 26 z" fill="#5d6c85" ${O}/>`
  };
  return `<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${color}" ${O}/>${roofs[roof]}${windows(x + 12, top + 14, cols, rows, 24, 30)}
    <rect x="${x + w / 2 - 12}" y="346" width="24" height="32" rx="10" fill="#4a2c26" ${O}/>`;
};
const wheel = x => `<g stroke="#e8eef6" stroke-width="4" fill="none"><circle cx="${x}" cy="235" r="105"/>
  ${[0, 30, 60, 90, 120, 150].map(a => `<path d="M${x - 105} 235 H${x + 105}" transform="rotate(${a} ${x} 235)" stroke-width="1.5"/>`).join("")}
  <path d="M${x - 45} 378 L${x} 235 L${x + 45} 378" stroke-width="6"/></g>
  ${[...Array(12)].map((_, i) => `<circle class="twinkle" style="animation-delay:${i % 4 * .3}s" cx="${x + 105 * Math.cos(i * .524)}" cy="${235 + 105 * Math.sin(i * .524)}" r="7" fill="#ffd34d"/>`).join("")}`;
const bridge = (x, color) => `<rect x="${x}" y="362" width="400" height="22" fill="#7fb4dd"/>
  <path d="M${x + 20} 340 Q${x + 200} 270 ${x + 380} 340" fill="none" stroke="${color}" stroke-width="12"/>
  ${[60, 130, 200, 270, 340].map(a => `<path d="M${x + a} ${a === 200 ? 305 : a === 130 || a === 270 ? 315 : 330} V366" stroke="${color}" stroke-width="5"/>`).join("")}
  <path d="M${x + 20} 340 H${x + 380}" stroke="${color}" stroke-width="7"/>`;

const WORLDS = {
  park: {
    name:"zu Hause", ground:"#f4f9ff", path:"#d5e2ee",
    shops:[["BÄCKEREI", "🥨🍞"], ["ZOOLADEN", "🦴🐟"], ["BÜCHER", "📚"], ["BLUMEN", "🌷🌹"], ["SPIELZEUG", "🧸🚂"], ["APOTHEKE", "💊"], ["EIS & TEE", "☕🍵"]],
    parts:[
      x => building(x + 20, 105, between(130, 210), pick(["#c86b5a", "#d9b46a", "#7aa6c2", "#a58bc4"]), "tip") + xmasTree(x + 210, 400, between(120, 200)) + lamp(x + 320),
      x => [40, 110, 170, 250, 330].map(a => xmasTree(x + a, between(375, 405), between(90, 200))).join(""),
      x => shop(x + 90, pick(["#b4483b", "#2f6fb0", "#1f6b3a", "#7b3fbf"]), ...pick(WORLDS.park.shops)) + catTree(x + 250) + snowman(x + 345, 385),
      x => stall(x + 70) + stall(x + 200) + lamp(x + 290) + xmasTree(x + 345, 385, 120),
      x => bridge(x, "#8a5a43"),
      x => building(x + 60, 90, 170, "#d8d2c4", "tip") + `<rect x="${x + 88}" y="150" width="34" height="70" fill="#d8d2c4" ${O}/><path d="M${x + 82} 150 l23 -46 23 46z" fill="#5a6a5a" ${O}/><circle cx="${x + 105}" cy="180" r="12" fill="#fff" ${O}/>` + bench(x + 270) + lamp(x + 370),
      x => house(x + 30) + bench(x + 190) + house(x + 260)
    ]
  },
  paris: {
    name:"Paris", ground:"#cdbfae", path:"#b6a794",
    parts:[
      x => eiffel(x + 200),
      x => `<path d="M${x + 90} 378 V200 H${x + 310} V378 H${x + 250} V300 Q${x + 200} 235 ${x + 150} 300 V378 Z" fill="#e8d8bb" ${O}/><rect x="${x + 82}" y="188" width="236" height="22" fill="#d6c29d" ${O}/>` + sign(x + 200, 235, 150, "Arc de Triomphe", "#5d4a2e"),
      x => `<path d="M${x + 80} 378 L${x + 200} 245 L${x + 320} 378 Z" fill="#bfe6ff" fill-opacity=".75" ${O}/><path d="M${x + 140} 378 L${x + 200} 245 L${x + 260} 378 M${x + 110} 345 H${x + 290} M${x + 140} 312 H${x + 260}" stroke="#5d6c85" stroke-width="2" fill="none"/>` + sign(x + 200, 215, 90, "Louvre", "#5d4a2e"),
      x => building(x + 15, 115, between(150, 220), pick(["#ead9c2", "#e6d2b8", "#f0e3d0"]), "mans") + shop(x + 215, pick(["#7a2438", "#1f4a6b"]), ...pick([["CAFÉ", "☕🥐"], ["BOULANGERIE", "🥖"], ["FLEURS", "🌷"], ["LIBRAIRIE", "📚"]])) + lamp(x + 330),
      x => bridge(x, "#8d93a3") + sign(x + 200, 250, 100, "La Seine", "#2f6fb0"),
      x => `<rect x="${x + 100}" y="260" width="200" height="118" fill="#f6f2ea" ${O}/>${[[140, 250, 34], [200, 215, 55], [260, 250, 34]].map(([a, y, r]) => `<path d="M${x + a - r} ${y + 12} q0 -${r * 1.7} ${r} -${r * 1.7} q${r} 0 ${r} ${r * 1.7} z" fill="#fbf8f2" ${O}/>`).join("")}` + sign(x + 200, 300, 120, "Sacré-Cœur", "#5d4a2e"),
      x => building(x + 20, 100, between(140, 200), "#e6d2b8", "mans") + building(x + 150, 100, between(160, 230), "#ead9c2", "mans") + building(x + 280, 100, between(130, 190), "#dfc9ae", "mans")
    ]
  },
  london: {
    name:"London", ground:"#a6abb3", path:"#8f949c",
    parts:[
      x => `<rect x="${x + 140}" y="150" width="70" height="228" fill="#c9a56a" ${O}/><path d="M${x + 134} 150 L${x + 175} 82 L${x + 216} 150 Z" fill="#5a6a5a" ${O}/><circle cx="${x + 175}" cy="195" r="26" fill="#fff" ${O}/><path d="M${x + 175} 195 v-19 M${x + 175} 195 l13 7" stroke="#1d1424" stroke-width="3"/>` + building(x + 215, 150, 110, "#b8955c") + sign(x + 60, 250, 90, "Big Ben", "#5d4a2e"),
      x => wheel(x + 200) + sign(x + 200, 100, 120, "London Eye", "#2f6fb0"),
      x => bridge(x, "#5d7ea3") + [90, 260].map(a => `<rect x="${x + a}" y="215" width="50" height="160" fill="#c9b48f" ${O}/><path d="M${x + a - 4} 215 l29 -40 29 40z" fill="#5d7ea3" ${O}/>`).join("") + sign(x + 200, 240, 100, "Tower Bridge", "#5d4a2e"),
      x => building(x + 20, 110, between(130, 200), pick(["#9a4a3b", "#7a5a4a", "#8a3b45"])) + `<rect x="${x + 165}" y="285" width="40" height="93" rx="7" fill="#c9182f" ${O}/><rect x="${x + 173}" y="300" width="24" height="55" fill="#bfe6ff" ${O}/>` + shop(x + 300, "#1f4a38", ...pick([["TEA ROOM", "☕"], ["BOOKS", "📚"], ["TOYS", "🧸"], ["BAKERY", "🥐"]])),
      x => bus(x + 40, 280, "#c9182f", pick(["LONDON", "PICCADILLY", "CAMDEN"])) + lamp(x + 300) + `<circle cx="${x + 355}" cy="285" r="26" fill="#fff" stroke="#c9182f" stroke-width="10"/><rect x="${x + 318}" y="278" width="74" height="14" fill="#1f3a8a"/><rect x="${x + 352}" y="310" width="6" height="68" fill="#333"/>`,
      x => building(x + 60, 280, 140, "#e2d6bf") + [80, 130, 180, 230, 280].map(a => `<rect x="${x + a}" y="250" width="14" height="128" fill="#f3eadb" ${O}/>`).join("") + sign(x + 200, 210, 170, "Buckingham Palace", "#5d4a2e"),
      x => building(x + 15, 95, between(130, 190), "#9a4a3b", "tip") + building(x + 135, 95, between(150, 210), "#b5654a", "tip") + building(x + 255, 95, between(120, 180), "#7a5a4a", "tip")
    ]
  }
};

/* ---------- Unterwegs: Entscheidungen wie im echten Leben ---------- */
const E = (icon, text, right, ...wrong) => ({ icon, text, right, wrong });
const EVENTS = [
  E("🚗", "Ihr wollt über die Straße. Ein Auto kommt.", ["Am Rand warten, Sitz, links-rechts-links schauen", "Genau. Erst wenn alles frei ist, geht ihr zusammen rüber."], ["Schnell rüberlaufen", "Zu gefährlich: Mimy ist klein, Autofahrer sehen sie schlecht."]),
  E("🍫", "Auf dem Boden liegt ein Stück Schokolade. Mimy will hin.", ["Leine kurz nehmen und weitergehen", "Richtig. Schokolade ist für Hunde giftig, besonders für kleine."], ["Nur ein kleines Stück erlauben", "Lieber nicht! Schon wenig Schokolade kann einen kleinen Hund krank machen."]),
  E("🍇", "Jemand hat Weintrauben verloren. Mimy schnuppert daran.", ["Wegziehen und „Nein“ sagen", "Sehr gut. Trauben und Rosinen können die Nieren von Hunden schädigen."], ["Obst ist gesund, sie darf", "Nicht dieses Obst: Trauben sind für Hunde gefährlich."]),
  E("🐕", "Ein großer fremder Hund kommt an der Leine näher.", ["Den Besitzer fragen, ob die Hunde sich begrüßen dürfen", "Gut gemacht. So gibt es keine bösen Überraschungen."], ["Mimy einfach hinlaufen lassen", "Nicht jeder Hund mag Besuch. Erst fragen!"]),
  E("🧒", "Ein kleines Kind will Mimy sofort anfassen.", ["Zeigen: erst die Hand schnuppern lassen", "Perfekt. So bleibt Mimy ruhig und das Kind sicher."], ["Mimy festhalten, damit das Kind drücken kann", "Festhalten macht Angst. Ein Hund muss ausweichen können."]),
  E("🔍", "Vor euch glitzern Glasscherben.", ["Mimy hochheben oder außen herum gehen", "Richtig. Ihre Pfoten sind empfindlich."], ["Vorsichtig durchgehen", "Autsch, da kann sie sich schneiden."]),
  E("🧂", "Der Weg ist dick mit Streusalz bedeckt.", ["Später die Pfoten mit lauwarmem Wasser abwaschen", "Genau. Salz brennt und sie soll es nicht ablecken."], ["Egal, sie leckt es schon ab", "Das reizt Pfoten und Bauch."]),
  E("🧊", "Der See ist zugefroren. Mimy zieht zum Eis.", ["Am Ufer bleiben", "Klug. Eis kann brechen, auch wenn es fest aussieht."], ["Kurz aufs Eis, sie ist ja leicht", "Nie! Niemand weiß, wie dick das Eis ist."]),
  E("🎆", "Plötzlich knallt ein Feuerwerkskörper. Mimy zittert.", ["Ruhig bleiben, Leine festhalten, weggehen", "Sehr gut. Deine Ruhe beruhigt sie."], ["Die Leine abmachen, damit sie weglaufen kann", "Bei Angst rennen Hunde kopflos weg. Immer angeleint lassen."]),
  E("💩", "Mimy macht ein Häufchen mitten auf den Weg.", ["Mit der Tüte aufheben und in den Mülleimer", "So machen das verantwortungsvolle Menschen."], ["Schnell weitergehen", "Das bleibt liegen und jemand tritt hinein."]),
  E("📿", "Ein Hund läuft allein herum. Er trägt eine Marke.", ["Einem Erwachsenen Bescheid sagen und die Nummer anrufen", "Toll! Jetzt findet er nach Hause."], ["Ihm nachrennen", "Dann läuft er noch weiter, vielleicht auf die Straße."]),
  E("🦴", "Eine fremde Person hält Mimy ein Leckerli hin.", ["Freundlich „Nein danke“ sagen", "Richtig. Nur du weißt, was Mimy verträgt."], ["Annehmen, ist ja nett gemeint", "Du weißt nicht, was drin ist. Besser ablehnen."]),
  E("🚲", "Von hinten klingelt ein Fahrrad.", ["Zur Seite gehen und Leine kurz halten", "Super aufgepasst."], ["Mitten auf dem Weg bleiben", "Die Leine kann sich im Rad verfangen."]),
  E("🦵", "Mimy hinkt plötzlich und hebt eine Pfote.", ["Stehen bleiben und die Pfote ansehen", "Gut. Da hing ein Schneeklumpen zwischen den Zehen. Jetzt läuft sie wieder."], ["Weitergehen, das gibt sich", "Erst nachsehen! Vielleicht steckt etwas in der Pfote."]),
  E("🥶", "Es wird eisig. Mimy zittert und bleibt stehen.", ["Warm einpacken und den Heimweg nehmen", "Richtig. Kleine Hunde frieren schnell."], ["Noch lange weiterlaufen", "Zittern heißt: Ihr ist zu kalt."]),
  E("🧪", "Unter einem Auto glänzt eine bunte Pfütze. Sie riecht süß.", ["Nicht trinken lassen und weitergehen", "Sehr wichtig! Frostschutzmittel schmeckt süß und ist sehr giftig."], ["Sie hat Durst, ein Schluck geht", "Niemals. Für Durst nimmst du ihr eigenes Wasser mit."]),
  E("🧶", "Mimy zieht wild an der Leine.", ["Stehen bleiben, bis die Leine locker ist", "Genau so lernt sie: Ziehen bringt nichts."], ["Fest zurückreißen", "Das tut ihr am Hals weh."]),
  E("💧", "Ihr seid lange unterwegs. Mimy hechelt.", ["Pause machen und Wasser geben", "Gut mitgedacht."], ["Erst zu Hause trinken", "Wenn sie hechelt, braucht sie jetzt eine Pause."])
];
const LOCAL = {
  paris: [
    E("🥐", "Vor einer Boulangerie liegt ein Croissant am Boden.", ["Daran vorbeigehen", "Bien! Fettiges Gebäck vom Boden bekommt ihr nicht."], ["Als Urlaubs-Leckerli erlauben", "Fett und Zucker machen Bauchweh."]),
    E("🎨", "Ein Maler am Montmartre möchte Mimy malen.", ["Mimy Sitz machen lassen und dabeibleiben", "Magnifique! Sie hält still und bekommt ein Bild."], ["Sie bei ihm lassen und weggehen", "Lass deinen Hund nie allein bei Fremden."])
  ],
  london: [
    E("🚌", "In London fahren die Autos links! Du willst über die Straße.", ["Zuerst nach RECHTS schauen, dann links, dann wieder rechts", "Brilliant! Hier kommen die Autos zuerst von rechts."], ["Wie zu Hause zuerst nach links", "Vorsicht, in London kommt der Verkehr zuerst von rechts."]),
    E("🐦", "Im Park sitzen viele Tauben. Mimy will losstürmen.", ["Leine festhalten und ruhig vorbeigehen", "Well done. Die Vögel bleiben ungestört, Mimy bleibt sicher."], ["Leine lang lassen zum Jagen", "Dabei kann sie auf die Straße geraten."])
  ]
};
const SKIES = [["#7fb2e6", "#e2f1ff"], ["#5d4b8b", "#ffb48a"], ["#0f1440", "#3a3f7a"], ["#8f9fd0", "#ffd9c4"]];
const PHASE = ["Heller Tag.", "Die Sonne geht unter. 🌇", "Es ist Nacht, die Lichter leuchten. ✨", "Die Sonne geht auf. 🌅"];

let deck = [], held = 0, walkFrame = 0;
const nextEvent = () => {
  if (!deck.length) deck = [...EVENTS, ...(LOCAL[room] || [])].sort(() => Math.random() - .5);
  return deck.pop();
};

function showEvent() {
  const ev = nextEvent(); held = 0; leash.paused = true;
  const card = document.createElement("div");
  card.className = "event";
  card.innerHTML = `<b>${ev.icon}</b><p>${ev.text}</p>`;
  const choices = [[...ev.right, true], ...ev.wrong.map(w => [...w, false])].sort(() => Math.random() - .5);
  for (const [label, reply, good] of choices) {
    const b = document.createElement("button");
    b.textContent = label; b.className = "choice";
    b.onclick = () => {
      card.querySelector("small")?.remove();
      card.insertAdjacentHTML("beforeend", `<small class="${good ? "good" : "bad"}">${reply}</small>`);
      if (!good) { b.disabled = true; return beep(220, 180); }
      beep(523, 659, 784); add("fun", 6); add("energy", -1); add("water", -1); render();
      card.querySelectorAll(".choice").forEach(c => c.remove());
      const go = document.createElement("button");
      go.className = "go"; go.textContent = "Weitergehen";
      go.onclick = () => { card.remove(); if (leash) leash.paused = false; };
      card.appendChild(go);
    };
    card.appendChild(b);
  }
  card.addEventListener("pointerdown", e => e.stopPropagation());
  $("room").appendChild(card); beep(660, 880);
}

/* Straße: Stücke entstehen erst, wenn man hinkommt, und werden nie zweimal gleich gewürfelt */
function buildStreet() {
  const w = WORLDS[room], first = Math.floor((leash.offset - 400) / 400), last = Math.floor((leash.offset + 800) / 400);
  const layer = $("wnear");
  for (let i = first; i <= last; i++) {
    if (layer.querySelector(`[data-i="${i}"]`)) continue;
    if (!leash.chunks.has(i)) {
      const used = [i - 2, i - 1, i + 1, i + 2].map(n => leash.kinds.get(n));
      const kind = pick(w.parts.map((_, k) => k).filter(k => !used.includes(k)));
      leash.kinds.set(i, kind);
      leash.chunks.set(i, w.parts[kind](0) + garland(0));
    }
    layer.insertAdjacentHTML("beforeend", `<g data-i="${i}" transform="translate(${i * 400} 0)">${leash.chunks.get(i)}</g>`);
  }
  for (const g of [...layer.children]) if (+g.dataset.i < first || +g.dataset.i > last) g.remove();
}

function passerBy() {
  const right = Math.random() < .5;
  const art = Math.random() < .5
    ? person(pick(["#e0314b", "#2f6fb0", "#1f6b3a", "#d98a1f", "#555a66"]), pick(["#222222", "#c9182f", "#ffd34d"]), between(80, 100) / 100)
    : `<g transform="scale(${between(9, 15) / 10})">${miniDog(pick(["#c9894a", "#f4f4f4", "#5a4636", "#333333"]), pick(["#8a5a2b", "#8d8d99", "#1d1424"]))}</g>`;
  $("wlife").insertAdjacentHTML("beforeend", `<g class="walker ${right ? "right" : "left"}" style="animation-duration:${between(8, 15)}s;animation-iteration-count:1"><g transform="translate(0 ${between(388, 412)}) scale(${right ? 1 : -1} 1)">${art}</g></g>`);
  const e = $("wlife").lastElementChild;
  setTimeout(() => e.remove(), 15000);
}

const setSky = n => { $("sky1").style.stopColor = SKIES[n][0]; $("sky2").style.stopColor = SKIES[n][1];
  $("stars-sky").style.display = n === 2 ? "" : "none"; };

startLeash = () => {
  if (busy || leash || !WORLDS[room]) return;
  if (S.poop && room === "park") return say("Erst das Häufchen wegräumen! 🛍️");
  stopRub();
  const w = WORLDS[room];
  leash = { offset:0, dir:1, dist:0, nextEvent:700, nextLife:150, phase:0, paused:false, chunks:new Map(), kinds:new Map(), last:performance.now(), center:255, hand:{} };
  held = 0;
  document.querySelectorAll(".prop, #nightlight").forEach(p => p.remove());
  $("things").innerHTML = ""; $("front").innerHTML = "";
  $("back").innerHTML = `<defs><linearGradient id="walksky" x1="0" y1="0" x2="0" y2="1"><stop id="sky1" offset="0"/><stop id="sky2" offset="1"/></linearGradient></defs>
    <rect x="-200" y="-300" width="800" height="700" fill="url(#walksky)"/>
    <g id="stars-sky">${[...Array(40)].map((_, i) => `<circle class="twinkle" style="animation-delay:${i % 5 * .3}s" cx="${between(-20, 420)}" cy="${between(60, 270)}" r="${i % 3 ? 1.4 : 2.2}" fill="#fff"/>`).join("")}</g>
    <rect x="-200" y="370" width="800" height="200" fill="${w.ground}"/>
    <g id="wnear"></g><path d="M-200 425 H600 V478 H-200 Z" fill="${w.path}"/><g id="scroll"></g><g id="wlife"></g>`;
  setSky(0);
  $("dog").classList.add("outside");
  $("dogPos").style.transition = "none";
  buildStreet(); drawWalk(false); actions();
  say("Halte rechts oder links gedrückt. Du gehst, Mimy geht mit.", 6000);
  leash.last = performance.now();
  cancelAnimationFrame(walkFrame);
  walkFrame = requestAnimationFrame(walkStep);
};

function drawWalk(moving) {
  const right = leash.dir > 0, left = leash.center - 150 * SIDE_S;
  face(!right);
  $("dogPos").style.transform = `translate(${left}px, ${SIDE_Y}px) scale(${SIDE_S})`;
  dogX = left;
  $("dog").classList.toggle("walk", moving);
  const me = leash.center - leash.dir * 160;
  if (!$("me")) $("leash").innerHTML = `<g id="me">${person("#7b3fbf", "#e0314b", 1.45)}</g><path id="rope" fill="none" stroke="#c9182f" stroke-width="3.5" stroke-linecap="round"/>`;
  $("me").setAttribute("transform", `translate(${me} 464) scale(${right ? 1 : -1} 1)`);
  $("me").classList.toggle("slide", !moving);
  const hx = me + leash.dir * 6, hy = 399, neckX = left + (right ? 225 : 75) * SIDE_S, neckY = SIDE_Y + 182 * SIDE_S;
  $("rope").setAttribute("d", `M${hx} ${hy} Q${(hx + neckX) / 2} ${Math.max(hy, neckY) + 30} ${neckX} ${neckY}`);
}

function walkStep(now) {
  if (!leash) return;
  const dt = Math.max(0, Math.min(.05, (now - leash.last) / 1000)); leash.last = now;
  const dir = leash.paused ? 0 : held;
  if (dir) {
    const step = 105 * dt;
    leash.dir = dir; leash.offset += dir * step; leash.dist += step;
    buildStreet();
    if (leash.dist > leash.nextLife) { passerBy(); leash.nextLife += between(220, 420); }
    const phase = Math.floor(leash.dist / 2600) % SKIES.length;
    if (phase !== leash.phase) { leash.phase = phase; setSky(phase); say(PHASE[phase]); }
    if (leash.dist > leash.nextEvent) { leash.nextEvent += between(750, 1200); showEvent(); }
  }
  leash.center += ((leash.dir > 0 ? 255 : 145) - leash.center) * Math.min(1, dt * 4);
  $("wnear").setAttribute("transform", `translate(${-leash.offset} 0)`);
  drawWalk(dir !== 0);
  walkFrame = requestAnimationFrame(walkStep);
}

function endWalk() {
  const walked = leash.dist > 150;
  leash = null; held = 0; cancelAnimationFrame(walkFrame);
  $("leash").innerHTML = "";
  document.querySelector(".event")?.remove();
  $("dog").classList.remove("walk");
  $("dogPos").style.transition = "";
  if (walked) task("walk");
}
stopLeash = () => {
  if (!leash) return;
  endWalk(); goto(room, true); sayUntil = 0; say("Schöner Spaziergang! 🐾"); save();
};

/* Du steuerst: gedrückt halten = gehen, loslassen = stehen bleiben */
$("room").addEventListener("pointerdown", e => {
  if (!leash || leash.paused) return;
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform($("stage").getScreenCTM().inverse());
  held = p.x < 200 ? -1 : 1;
});
addEventListener("pointerup", () => { held = 0; });
addEventListener("pointercancel", () => { held = 0; });
addEventListener("contextmenu", e => e.preventDefault());

const walkGoto = goto;
goto = (next, force) => {
  if (leash) {
    if (!force && TRIPS.includes(room) && next !== room) return say("Erst die Leine abmachen und mit dem Bus heim. 🚌");
    endWalk();
  }
  walkGoto(next, force);
};

const walkActions = actions;
actions = () => {
  if (leash) {
    fill([["◀️", "Zurück", () => {}, "bBack"], ["✋", "Leine abmachen", stopLeash, "bLeashStop"], ["▶️", "Weiter", () => {}, "bOn"]]);
    for (const [id, dir] of [["bBack", -1], ["bOn", 1]])
      $(id).onpointerdown = () => { if (leash && !leash.paused) held = dir; };
    return;
  }
  walkActions();
  if (TRIPS.includes(room)) {
    $("actions").prepend(button(["🦮", "Spazieren gehen", startLeash, "bLeash"]));
    $("actions").style.setProperty("--cols", 5);
  }
};
