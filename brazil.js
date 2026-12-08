"use strict";
/* Belohnung, wenn alle Balken voll sind: Flug nach Brasilien. Und das Frisbee, dem man nachläuft. */

const FULL = 80;
const missing = () => Object.keys(NEEDS).filter(k => S.needs[k] < FULL).map(k => NEEDS[k].label);

/* ---------- Strand ---------- */
const palm = (x, h) => `<path d="M${x} 400 Q${x - 14} ${400 - h / 2} ${x + 6} ${400 - h}" fill="none" stroke="#8a5a2b" stroke-width="13" stroke-linecap="round"/>
  ${[[-62, 18], [-44, -26], [0, -40], [46, -24], [64, 20]].map(([dx, dy]) => `<path d="M${x + 6} ${400 - h} q${dx / 2} ${dy - 22} ${dx} ${dy}" fill="none" stroke="#1f8f4e" stroke-width="12" stroke-linecap="round"/>`).join("")}
  <circle cx="${x}" cy="${407 - h}" r="8" fill="#7a4a23"/><circle cx="${x + 14}" cy="${408 - h}" r="8" fill="#7a4a23"/>`;

SCENES.brazil = { back: sky("#2f9be8", "#bfeaff", "skyBr") +
  `<circle cx="320" cy="130" r="34" fill="#ffe14d"/><circle cx="320" cy="130" r="48" fill="#ffe14d" opacity=".3"/>
   <path d="M20 292 Q60 180 92 190 Q118 200 132 292 Z" fill="#4c8f63"/><path d="M108 292 Q140 245 190 292 Z" fill="#5da875"/>
   <rect x="-200" y="285" width="800" height="100" fill="#1fb5c9"/>
   ${[0, 1, 2].map(r => `<path class="wave" style="animation-delay:-${r * .8}s" d="M-200 ${305 + r * 24} q25 -9 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>`).join("")}
   <path d="M-200 375 Q100 358 220 376 T600 370 V560 H-200 Z" fill="#f4d79a"/>
   ${palm(38, 190)}
   <path d="M342 428 V300" stroke="#7a4a23" stroke-width="6"/><path d="M290 312 Q342 250 394 312 Z" fill="#e0314b"/><path d="M318 312 Q342 262 366 312 Z" fill="#fff"/>` +
  sign(200, 175, 110, "BRASIL", "#1f8f4e") +
  `<g transform="translate(372 432) scale(-1 1)">${person("#7b3fbf", "#ffd34d", 1.15)}</g>`, front:"" };

ROOMS.brazil = { icon:"🏝️", label:"Brasilien" };
TRIPS.push("brazil");
OUTSIDE.push("brazil");
$("rooms").insertAdjacentHTML("beforeend", '<button id="go-brazil" style="display:none"><span>🏝️</span>Brasilien</button>');
$("go-brazil").onclick = () => goto("brazil");

const sitDown = (x, y, scale) => { $("dog").classList.remove("outside", "walk"); moveDog(x, y, scale, 600); };
const standUp = () => { $("dog").classList.add("outside"); $("dog").classList.remove("relaxing", "talk"); moveDog(102, 275, .65, 600); face(false); };
const beachDone = (text, extra = {}) => {
  clearProps(); standUp(); busy = false;
  add("fun", 12); for (const k in extra) add(k, extra[k]);
  say(text, 4000); render(); save();
};

let castle = 0;
const CASTLE = [
  '<path d="M40 466 q35 -34 90 0 z" fill="#e3bd74" stroke="#b98f45" stroke-width="2"/>',
  '<rect x="55" y="420" width="60" height="42" fill="#e3bd74" stroke="#b98f45" stroke-width="2"/>',
  '<path d="M48 420 v-26 h10 v8 h8 v-8 h10 v26 z M94 420 v-26 h10 v8 h8 v-8 h10 v26 z" fill="#e3bd74" stroke="#b98f45" stroke-width="2"/>',
  '<path d="M76 462 v-16 q9 -12 18 0 v16 z" fill="#8a6428"/><path d="M85 420 v-40 l24 8 -24 8" fill="#e0314b" stroke="#1d1424" stroke-width="2"/>'
];
const drawCastle = () => { $("castle")?.remove(); if (castle) $("things").insertAdjacentHTML("afterbegin", `<g id="castle">${CASTLE.slice(0, castle).join("")}</g>`); };

const BEACH = {
  async swim() {
    busy = true; say("Ab ins Meer! 🌊", 4000);
    await walkTo(150, 700); face(false);
    moveDog(40, 190, .55, 1400); $("dog").classList.add("walk");
    prop('<path d="M-60 322 q25 -10 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V362 H-60 Z" fill="#1fb5c9" opacity=".92"/>');
    await wait(1500);
    for (const x of [190, 30, 150]) { face(x < dogX); moveDog(x, 190, .55, 1400); for (let i = 0; i < 4; i++) { float("💦"); beep(500 + i * 60); await wait(350); } }
    $("dog").classList.remove("walk");
    beachDone("Herrlich! Sie paddelt wie eine Meisterin. Danach immer mit Süßwasser abspülen.", { energy:-4, clean:-8 });
  },
  async sand() {
    busy = true; say("Buddeln und bauen! 🏖️", 3000);
    await walkTo(110, 700); face(true); $("dog").classList.add("walk");
    for (let i = 0; i < 5; i++) { float("✨"); beep(220); await wait(250); }
    $("dog").classList.remove("walk");
    castle = castle >= CASTLE.length ? 1 : castle + 1; drawCastle();
    const done = castle === CASTLE.length;
    beachDone(done ? "Die Sandburg ist fertig, mit Fahne! 🏰" : "Die Sandburg wächst. Tipp nochmal auf Sand.");
  },
  async table() {
    busy = true; clearProps(); $("castle")?.remove(); sitDown(103, 205, .65);
    prop('<path d="M62 478 V392 M62 438 H104 V478 M338 478 V392 M338 438 H296 V478" fill="none" stroke="#7a4a23" stroke-width="8"/>' +
      '<rect x="86" y="398" width="228" height="14" rx="6" fill="#c9182f"/><path d="M112 412 V478 M288 412 V478" stroke="#7a4a23" stroke-width="9"/>' +
      '<text x="130" y="397" font-size="34" text-anchor="middle">🍉</text><text x="176" y="397" font-size="30" text-anchor="middle">🥥</text><text x="228" y="397" font-size="34" text-anchor="middle">🍍</text><text x="272" y="397" font-size="30" text-anchor="middle">🥣</text>');
    say("Mittagessen am Strandtisch: du und ich. Mjam!", 5000);
    await wait(900); $("dog").classList.add("talk");
    for (let i = 0; i < 8; i++) { beep(180 + i % 2 * 40); await wait(380); }
    $("dog").classList.remove("talk");
    drawCastle();
    beachDone("Satt und zufrieden. Wassermelone ohne Kerne ist ein gutes Hunde-Eis.", { food:20, water:20 });
  },
  async chair() {
    busy = true; clearProps(); sitDown(103, 215, .65);
    $("back").insertAdjacentHTML("beforeend", '<g id="lounger"><path d="M92 306 L126 424 H318" fill="none" stroke="#8a5a2b" stroke-width="12" stroke-linecap="round"/><path d="M98 312 L128 414 H308" fill="none" stroke="#2f6fb0" stroke-width="20" stroke-linecap="round"/><path d="M140 424 l-14 46 M286 424 l14 46" stroke="#8a5a2b" stroke-width="9"/></g>');
    $("dog").classList.add("relaxing"); say("Liegestuhl, Meeresrauschen, Schatten … 😌", 5000);
    for (let i = 0; i < 5; i++) { float("💤"); beep(300 - i * 20); await wait(800); }
    $("lounger")?.remove();
    beachDone("Ausgeruht!", { energy:20 });
  },
  async ball() {
    busy = true; say("Strandball! Du wirfst, sie köpft.", 4000);
    prop('<g id="beachball"><circle r="22" fill="#fff" stroke="#1d1424" stroke-width="2"/><path d="M0 -22 Q-26 0 0 22 Q-8 0 0 -22" fill="#e0314b"/><path d="M0 -22 Q26 0 0 22 Q8 0 0 -22" fill="#2f6fb0"/></g>');
    $("beachball").animate([[330, 380], [220, 230], [200, 340], [270, 200], [330, 370], [220, 220], [200, 335], [300, 210], [335, 385]].map(([x, y]) => ({ transform:`translate(${x}px, ${y}px)` })), { duration:4200, fill:"forwards" });
    face(false); moveDog(60, 275, .65, 500);
    for (let i = 0; i < 3; i++) { await wait(900); hop(700); beep(600, 900); await wait(450); }
    beachDone("Was für ein Match!", { energy:-5 });
  },
  shells() {
    if ($("things").querySelector(".shell")) return;
    say("Such mit ihr die Muscheln. Tipp sie an!", 600000);
    for (let i = 0; i < 7; i++)
      prop(`<text class="shell" x="${40 + i * 48}" y="${430 + Math.random() * 38}" font-size="28" text-anchor="middle" style="cursor:pointer">🐚</text>`);
    $("things").querySelectorAll(".shell").forEach(s => s.onpointerdown = e => {
      e.stopPropagation(); const x = +s.getAttribute("x"); s.parentNode.remove(); float("✨", e.clientX, e.clientY); beep(1000, 1300);
      walkTo(Math.max(-20, Math.min(220, x - 150)), 500);
      if (!$("things").querySelector(".shell")) { sayUntil = 0; say("Alle Muscheln gefunden! 🐚", 4000); add("fun", 15); render(); save(); }
    });
  },
  async samba() {
    busy = true; say("Samba am Strand! 🥁", 5000);
    sitDown(88, 240, .75);
    $("dog").classList.add("dance");
    for (let i = 0; i < 12; i++) { beep(i % 3 ? 392 : 196, i % 4 ? 523 : 440); if (i % 2) float("🎵"); await wait(300); }
    $("dog").classList.remove("dance");
    beachDone("Obrigada! Was für ein Tanz.");
  }
};

/* ---------- Der Flug ---------- */
async function fly(home) {
  busy = true;
  if (leash) stopLeash();
  const v = document.createElement("div");
  v.className = "stairs ride flight";
  v.innerHTML = `<b>✈️</b>${home ? "Heimflug …" : "Flug nach Brasilien …<br><small>Über Wolken und das große Meer</small>"}`;
  $("room").appendChild(v); beep(196, 262, 330, 392, 523, 659);
  await wait(3200); v.remove(); busy = false;
  castle = 0;
  goto(home ? "living" : "brazil", true);
  say(home ? "Wieder zu Hause. Was für ein Urlaub! 🏡" : "Bem-vindos! Wir sind in Brasilien! 🌴", 5000);
  if (!home) { add("fun", 20); }
  save(); render();
}
function inviteBrazil() {
  open(`<div class="big">✈️🌴</div><h2>Alles ist voll!</h2><p>Du hast dich super um <b>${esc(S.name)}</b> gekümmert. Zur Belohnung fliegt ihr zusammen nach <b>Brasilien</b>: Meer, Sand und Strandtisch.</p><button class="btn" id="takeOff">Losfliegen</button>`, "Später");
  $("takeOff").onclick = () => { close(); fly(false); };
}
setInterval(() => {
  if (document.hidden || S.brazilDay === S.dayNo || S.sleeping || busy || rub || leash || TRIPS.includes(room)) return;
  if ($("overlay").classList.contains("show") || missing().length) return;
  S.brazilDay = S.dayNo; save(); beep(523, 659, 784, 1047, 784, 1047); inviteBrazil();
}, 2000);

/* ---------- Frisbee: sie läuft hinterher und bringt es zurück ---------- */
frisbee = async () => {
  if (busy) return;
  stopRub(); actions(); busy = true;
  const wasOut = $("dog").classList.contains("outside");
  $("dog").classList.add("outside", "run");
  moveDog(-10, 275, .65, 0); face(false);
  say("Lauf! Hol das Frisbee! 🥏", 5000);
  prop('<g id="frisbee"><text font-size="42" text-anchor="middle">🥏</text></g>');
  $("frisbee").animate([[40, 380], [180, 220], [300, 250], [345, 420]].map(([x, y]) => ({ transform:`translate(${x}px, ${y}px)` })), { duration:1900, fill:"forwards" });
  beep(300, 500, 800);
  await wait(300); await walkTo(150, 1200);
  hop(700); await walkTo(215, 600); await wait(200);
  beep(900, 1200); float("⭐");
  const disc = $("frisbee");
  disc.animate([{ transform:"translate(345px, 420px)" }, { transform:"translate(80px, 405px)" }], { duration:1500, fill:"forwards" });
  await walkTo(-10, 1500);
  disc.parentNode.remove();
  $("dog").classList.remove("run");
  if (wasOut) { face(false); moveDog(102, 275, .65, 500); } else { $("dog").classList.remove("outside"); homeSpot(); }
  busy = false; anim("jump");
  add("fun", 15); add("water", -4); add("energy", -3);
  say("Gefangen und zurückgebracht! 🎉"); render(); save();
};

/* ---------- Knöpfe ---------- */
const brazilGoto = goto;
goto = (next, force) => {
  if (!force && room === "brazil" && next !== "brazil") return say("Erst wieder heimfliegen! ✈️");
  $("lounger")?.remove(); $("castle")?.remove();
  brazilGoto(next, force);
  $("snow").style.display = room === "brazil" ? "none" : "";
};
const brazilActions = actions;
actions = () => {
  if (!leash && !rub && room === "brazil") {
    fill([["🌊", "Schwimmen", BEACH.swim, "bSwim"], ["🏰", "Sand", BEACH.sand, "bSand"], ["🍉", "Am Tisch essen", BEACH.table, "bTable"], ["⛱️", "Liegestuhl", BEACH.chair, "bChair"], ["🏐", "Strandball", BEACH.ball, "bBeachBall"],
          ["🥏", "Frisbee", frisbee, "bFrisbee"], ["🐚", "Muscheln", BEACH.shells, "bShells"], ["💃", "Samba", BEACH.samba, "bSamba"], ["📸", "Foto", photo, "bPhoto"], ["✈️", "Heimflug", () => fly(true), "bHome"]]);
    return;
  }
  brazilActions();
  if (!leash && !rub && room === "bus") {
    $("actions").appendChild(button(["✈️", "Brasilien", () => missing().length ? say("Zum Fliegen müssen alle Balken voll sein. Es fehlt noch: " + missing().join(", "), 6000) : fly(false), "bBrazil"]));
    $("actions").style.setProperty("--cols", 3);
  }
};
