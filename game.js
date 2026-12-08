"use strict";
/* Spielregeln. Zeichnungen stehen in dog.js. */

const KEY = "pfoetchen-zeit-v1";
const $ = id => document.getElementById(id);
const wait = ms => new Promise(r => setTimeout(r, ms));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c]));

const NEEDS = {                       // perHour = wie schnell der Wert sinkt
  food:  { icon:"🍗", label:"Futter",  perHour:8 },
  water: { icon:"💧", label:"Wasser",  perHour:10 },
  clean: { icon:"🛁", label:"Fell",    perHour:4 },
  teeth: { icon:"🦷", label:"Zähne",   perHour:5 },
  potty: { icon:"🚽", label:"Pipi",    perHour:12 },
  fun:   { icon:"🎾", label:"Spaß",    perHour:7 },
  energy:{ icon:"⚡", label:"Energie", perHour:5 }
};
const TASKS = {
  food: { text:"🍗 Etwas Gesundes füttern", goal:1 },
  water:{ text:"💧 Frisches Wasser geben",  goal:1 },
  teeth:{ text:"🦷 Zähne putzen",           goal:1 },
  wash: { text:"🛁 Duschen oder bürsten",   goal:1 },
  walk: { text:"🌳 Draußen Gassi gehen",    goal:1 },
  focus:{ text:"🧠 Fokus-Runden schaffen",  goal:2 }
};
const SLEEP_NEEDED = 45;              // Sekunden Schlaf bis zum neuen Tag

const fresh = () => ({
  name:"", coins:20, stars:0, mute:false, last:Date.now(),
  needs:{ food:55, water:55, clean:50, teeth:45, potty:60, fun:60, energy:80 },
  dayNo:1, done:{}, bonus:false, party:false, sleeping:false, sleepSec:0,
  mess:false, poop:false, owned:[], worn:[], makeup:{}, giftDay:0, xmas:false
});

function load() {
  const base = fresh();
  try {
    const old = JSON.parse(localStorage.getItem(KEY));
    if (old) return { ...base, ...old, needs:{ ...base.needs, ...old.needs }, done:old.done || {} };
  } catch (e) {}
  return base;
}
let S = load();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const clamp = v => Math.max(10, Math.min(100, v));        // nie unter 10: kein Drama
const add = (need, v) => { S.needs[need] = clamp(S.needs[need] + v); };

let room = "living", busy = false, pottyWait = 0;

/* ---------- Ton ---------- */
let audio;
const ctx = () => (audio = audio || new AudioContext());
function beep(...freqs) {
  if (S.mute) return;
  try {
    freqs.forEach((f, i) => {
      const a = ctx(), o = a.createOscillator(), g = a.createGain(), t = a.currentTime + i * .11;
      o.type = "triangle"; o.frequency.value = f;
      g.gain.setValueAtTime(.18, t); g.gain.exponentialRampToValueAtTime(.001, t + .16);
      o.connect(g).connect(a.destination); o.start(t); o.stop(t + .17);
    });
  } catch (e) {}
}

/* ---------- Anzeige ---------- */
let sayUntil = 0;
function say(text, ms = 3000) { $("bubble").textContent = text; sayUntil = Date.now() + ms; }

function anim(cls, ms = 650) {
  const d = $("dog"); d.classList.remove(cls); void d.getBoundingClientRect(); d.classList.add(cls);
  return wait(ms).then(() => d.classList.remove(cls));
}
function float(emoji, x, y) {
  const box = $("room"), r = box.getBoundingClientRect(), e = document.createElement("div");
  e.className = "float"; e.textContent = emoji;
  e.style.left = (x != null ? x - r.left - 14 : r.width * (.3 + Math.random() * .4)) + "px";
  e.style.top = (y != null ? y - r.top - 14 : r.height * .55) + "px";
  box.appendChild(e); setTimeout(() => e.remove(), 1000);
}
let dogX = 88;
function moveDog(x = 88, y = 240, scale = .75, ms = 800) {
  dogX = x;
  $("dogPos").style.transitionDuration = ms + "ms";
  $("dogPos").style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
}
const homeSpot = () => room === "bed" && S.sleeping ? moveDog(103, 235, .65)
                     : room === "bath" ? moveDog(88, 215)
                     : room === "pool" ? moveDog(88, 195)
                     : room === "park" ? moveDog(102, 275, .65) : moveDog();

/* Draußen: mit bewegten Beinen irgendwohin laufen */
const face = left => $("side-flip").setAttribute("transform", left ? "translate(300 0) scale(-1 1)" : "");
async function walkTo(x, ms = 1200) {
  face(x < dogX);
  $("dog").classList.add("walk");
  moveDog(x, 275, .65, ms);
  await wait(ms);
  $("dog").classList.remove("walk");
}

$("needs").innerHTML = Object.entries(NEEDS).map(([k, n]) =>
  `<div class="need" id="n-${k}"><span class="i">${n.icon}</span><div class="bar"><i></i></div>${n.label}</div>`).join("");
$("dog").innerHTML = `${DOG_DEFS}<g id="front-dog">${DOG_FRONT}</g><g id="side-dog">${DOG_SIDE}</g>`;

function wear() {
  for (const slot of ["body", "neck", "eyes", "head", "feet"]) {
    const items = S.worn.filter(k => SHOP[k] && SHOP[k].slot === slot).map(k => SHOP[k]);
    $("wear-" + slot).innerHTML = items.map(i => i.svg).join("");
    if (slot === "feet") $("side-dog").style.setProperty("--boot", items.length ? "#c9182f" : "none");
    else $("side-" + slot).innerHTML = items.map(i => i.side).join("");
  }
  for (const [k, m] of Object.entries(MAKEUP)) {
    const choice = S.makeup[k], color = COLORS[choice];
    $("mk-" + k).innerHTML = choice ? m.svg(color) : "";
  }
  $("side-hair").innerHTML = S.makeup.hair ? MAKEUP.hair.side(COLORS[S.makeup.hair]) : "";
  $("side-dog").style.setProperty("--nail", COLORS[S.makeup.nails] || "none");
}

/* ---------- Schminken ---------- */
function paint(key) {
  const m = MAKEUP[key], next = m.choices[m.choices.indexOf(S.makeup[key]) + 1];   // reihum, danach wieder ab
  if (next) S.makeup[key] = next; else delete S.makeup[key];
  wear(); actions(); save();
  if (!next) return say(`${m.name} ist wieder ab.`);
  float("✨"); float("💖"); anim("jump"); beep(784, 988);
  say(`${m.name}: Wie hübsch! (Nur im Spiel, echte Hunde dürfen kein Make-up.)`, 4000);
}
function cleanFace() {
  S.makeup = {}; wear(); actions(); save(); float("🧽"); say("Alles abgeschminkt. Wieder ganz natürlich! 🐶"); beep(600, 500);
}

const allDone = () => Object.entries(TASKS).every(([k, t]) => (S.done[k] || 0) >= t.goal);

function idleText() {
  const n = S.needs;
  if (S.sleeping) return S.sleepSec >= SLEEP_NEEDED ? "☀️ Ich bin ausgeschlafen! Weck mich."
                       : `Zzz … Zzz … (${Math.floor(S.sleepSec / SLEEP_NEEDED * 100)} %)`;
  if (S.mess && room !== "park") return "Ups, mir ist ein Malheur passiert. Wischst du es weg?";
  if (S.poop && room === "park") return "Räum bitte mein Häufchen mit der Tüte weg.";
  if (n.potty < 30) return room === "park" ? "Ich muss mal! Tipp auf Pipi & Kaka." : "Ich muss mal! Schnell raus!";
  if (n.food < 35) return "Mein Bauch knurrt …";
  if (n.water < 35) return "Ich habe Durst!";
  if (n.energy < 30) return "Ich bin so müde … 🥱";
  if (n.teeth < 35) return "Zähne putzen nicht vergessen!";
  if (n.clean < 35) return "Mein Fell ist ganz schmutzig.";
  if (n.fun < 35) return "Mir ist langweilig. Spielst du mit mir?";
  return "Mir geht es gut. Schön, dass du da bist! 💜";
}

function render() {
  for (const k in NEEDS) {
    const el = $("n-" + k);
    el.querySelector("i").style.width = S.needs[k] + "%";
    el.classList.toggle("low", S.needs[k] < 35);
  }
  $("coins").textContent = S.coins;
  $("stars").textContent = S.stars;
  $("mute").textContent = S.mute ? "🔇" : "🔊";
  $("title").textContent = "🐾 " + (S.name || "Pfötchen-Zeit");
  $("day").textContent = `Tag ${S.dayNo} · ${TIMES[dayTime()]}`;
  $("room").dataset.time = dayTime();
  $("room").classList.toggle("night", S.sleeping);
  $("dog").classList.toggle("sleep", S.sleeping);
  $("dog").classList.toggle("sad", !S.sleeping && Object.values(S.needs).some(v => v < 30));
  const parkBtn = $("go-park");
  if (parkBtn) parkBtn.classList.toggle("alert", S.needs.potty < 30);
  if (Date.now() > sayUntil) $("bubble").textContent = idleText();
}

/* Häufchen draußen und Pfütze drinnen */
function things() {
  let html = "";
  if (S.poop && room === "park") html += '<text id="poop" x="275" y="462" font-size="44" text-anchor="middle">💩</text>';
  if (S.mess && room !== "park") html += '<g id="puddle"><ellipse cx="70" cy="455" rx="55" ry="15" fill="#ffe14d" stroke="#1d1424" stroke-width="3"/><ellipse cx="58" cy="450" rx="15" ry="4" fill="#fff" opacity=".7"/></g>';
  $("things").innerHTML = html;
  if ($("poop")) $("poop").onclick = pickUp;
  if ($("puddle")) $("puddle").onclick = wipe;
}

/* ---------- Räume ---------- */
const ROOMS = {
  living:  { icon:"🏠", label:"Wohnen" },
  kitchen: { icon:"🍽️", label:"Küche" },
  bath:    { icon:"🛁", label:"Bad" },
  pool:    { icon:"♨️", label:"Pool" },
  bed:     { icon:"🛏️", label:"Bett" },
  closet:  { icon:"👗", label:"Mode" },
  styling: { icon:"💄", label:"Beauty" },
  park:    { icon:"🌲", label:"Raus" }
};

function actions() {
  const list = {
    living: [
      ["🎤", "Sprich mit mir", talk, "bTalk"],
      ["🎁", "Geschenk", openGift, "bGift"],
      ["🎵", "Tanzen", dance, "bDance"],
      ["🦴", "Knochen-Versteck", () => canPlay() && boneGame(1)],
      ["🐕", "Tricks merken", () => canPlay() && trickGame()]
    ],
    kitchen: Object.entries(FOODS).map(([k, f]) => [f.icon, f.name, () => eat(k), "food-" + k]),
    bath: [
      ["🧼", "Duschen", shower, "bShower"],
      ["🦷", "Zähne putzen", brushTeeth, "bTeeth"],
      ["✨", "Bürsten", brushFur, "bFur"]
    ],
    bed: [S.sleeping ? ["☀️", "Aufwecken", wakeUp, "bSleep"] : ["🌙", "Licht aus, ins Bett", goSleep, "bSleep"]],
    closet: Object.entries(SHOP).map(([k, s]) =>
      [s.icon, (S.worn.includes(k) ? "✔ " : "") + s.name + (S.owned.includes(k) ? "" : `<br>${s.price} 💰`), () => dress(k), "item-" + k]),
    styling: [
      ...Object.entries(MAKEUP).map(([k, m]) => [m.icon, (S.makeup[k] ? "✔ " : "") + m.name, () => paint(k), "mk-btn-" + k]),
      ["🧽", "Abschminken", cleanFace, "bClean"]
    ],
    pool: [
      ["💦", (pool.bubbles ? "✔ " : "") + "Blubbern", () => poolToggle("bubbles"), "bBubbles"],
      ["🌈", "Lichtfarbe", () => poolToggle("light"), "bLight"],
      ["🦆", (pool.duck ? "✔ " : "") + "Ente", () => poolToggle("duck"), "bDuck"],
      ["🎶", "Entspannen", relax, "bRelax"],
      ["🔵", "Blasen-Spiel", popGame, "bPop"]
    ],
    park: leash ? [["✋", "Leine abmachen", stopLeash, "bLeashStop"]] : [
      ["🦮", "An die Leine", startLeash, "bLeash"],
      ["🐾", "Pipi & Kaka", business, "bBusiness"],
      ["🎾", "Ball werfen", ball, "bBall"],
      ["⛄", "Schneemann", buildSnowman, "bSnow"],
      ...(S.poop ? [["🛍️", "Häufchen wegräumen", pickUp, "bBag"]] : [])
    ]
  }[room];
  if (S.mess && room !== "park") list.push(["🧽", "Aufwischen", wipe, "bWipe"]);

  const box = $("actions");
  box.style.setProperty("--cols", room === "kitchen" || room === "closet" ? 5 : room === "styling" ? 4 : Math.max(1, list.length));
  box.innerHTML = "";
  for (const [icon, label, fn, id] of list) {
    const b = document.createElement("button");
    if (id) b.id = id;
    b.innerHTML = `<span>${icon}</span>${label}`;
    b.onclick = () => { if (!busy) fn(); };
    box.appendChild(b);
  }
}

function goto(next, force) {
  if (!force) {
    if (busy) return;
    if (S.sleeping) return say("Pssst … ich schlafe gerade.");
    if (popping && next !== room) return say("Erst das Blasen-Spiel fertig spielen!");
    if (room === "park" && S.poop && next !== "park") return say("Erst das Häufchen wegräumen! 🛍️");
  }
  stopRub();
  stopLeash();
  room = next;
  snowParts = 0;
  $("room").dataset.room = room;
  $("back").innerHTML = SCENES[room].back;
  $("front").innerHTML = SCENES[room].front;
  if ($("blanket")) $("blanket").style.display = S.sleeping ? "" : "none";
  $("foam").innerHTML = "";
  $("dog").classList.remove("walk", "squat");
  $("dog").classList.toggle("outside", room === "park");
  face(false);
  $("dogPos").style.transition = "none";
  homeSpot();
  void $("dogPos").getBoundingClientRect();
  $("dogPos").style.transition = "";
  for (const k in ROOMS) $("go-" + k).classList.toggle("on", k === room);
  sayUntil = 0;
  actions(); things(); render();
  if (room === "pool") poolScene();
}

for (const [k, r] of Object.entries(ROOMS)) {
  const b = document.createElement("button");
  b.id = "go-" + k; b.innerHTML = `<span>${r.icon}</span>${r.label}`;
  b.onclick = () => goto(k);
  $("rooms").appendChild(b);
}

/* ---------- Fenster ---------- */
let session = 0;     // bricht laufende Spiele ab, wenn das Fenster wechselt
function open(html, closeText = "Zurück") {
  session++;
  $("panel").innerHTML = html + (closeText ? `<button class="btn" id="close">${closeText}</button>` : "");
  $("overlay").classList.add("show");
  if (closeText) $("close").onclick = close;
}
function close() { session++; $("overlay").classList.remove("show"); render(); }

/* ---------- Aufgaben, Stern und Party ---------- */
function task(id) {
  S.done[id] = (S.done[id] || 0) + 1;
  if (!S.bonus && allDone()) {
    S.bonus = true; S.stars++; S.coins += 20;
    beep(523, 659, 784, 1047);
    open(`<div class="big">⭐</div><h2>Tagesstern!</h2><p>Du hast dich heute super um <b>${esc(S.name)}</b> gekümmert.</p><p>+1 Stern und +20 💰</p><p>Jetzt darf sie ins Bett.</p>`);
  }
  save(); render();
}

function checkParty() {
  const n = S.needs;
  const full = Object.keys(NEEDS).every(k => n[k] >= (k === "energy" ? 60 : 80));
  if (S.party || !full || S.sleeping || busy || $("overlay").classList.contains("show")) return;
  S.party = true; S.coins += 25;
  say("🎉 SUPERGLÜCKLICH! Alles ist voll! +25 💰", 6000);
  beep(523, 659, 784, 659, 784, 1047, 784, 1047);
  anim("dance", 5000);
  const bits = ["🎉", "💜", "⭐", "❤️", "🎀", "✨"];
  for (let i = 0; i < 45; i++) {
    const e = document.createElement("div");
    e.className = "confetti"; e.textContent = bits[i % bits.length];
    e.style.left = Math.random() * 92 + "%"; e.style.animationDelay = Math.random() * 2 + "s";
    $("room").appendChild(e); setTimeout(() => e.remove(), 5000);
  }
  save();
}

$("tasks").onclick = () => {
  open(`<h2>📋 Tag ${S.dayNo}</h2>` + Object.entries(TASKS).map(([k, t]) => {
    const n = Math.min(S.done[k] || 0, t.goal);
    return `<div class="row"><span>${n >= t.goal ? "✅" : "⬜"}</span><span class="t">${t.text}</span><span>${n}/${t.goal}</span></div>`;
  }).join("") + `<p>${S.bonus ? "⭐ Alles geschafft!" : "Alle schaffen = 1 Stern + 20 💰"}</p><p>Alle Balken voll = Superglücklich-Party 🎉</p>`);
};

/* ---------- Küche ---------- */
const FOODS = {
  dry:     { icon:"🥣", name:"Trockenfutter", gain:{ food:30 } },
  wet:     { icon:"🥫", name:"Nassfutter",    gain:{ food:35 } },
  chicken: { icon:"🍗", name:"Hühnchen",      gain:{ food:28, fun:5 } },
  carrot:  { icon:"🥕", name:"Karotte",       gain:{ food:12, teeth:8 } },
  apple:   { icon:"🍎", name:"Apfelstück",    gain:{ food:10, water:5 } },
  biscuit: { icon:"🍪", name:"Hundekeks",     gain:{ food:8, fun:12 } },
  fish:    { icon:"🐟", name:"Lachs",         gain:{ food:25, clean:3 } },
  pumpkin: { icon:"🎃", name:"Kürbis",        gain:{ food:14, water:4 } },
  banana:  { icon:"🍌", name:"Banane",        gain:{ food:12, fun:6 } },
  rice:    { icon:"🍚", name:"Reis",          gain:{ food:22 } },
  water:   { icon:"💧", name:"Wasser",        gain:{ water:35 } },
  choco:   { icon:"🍫", name:"Schokolade",    bad:"Nein danke! Schokolade ist für Hunde giftig. 🚫" },
  grapes:  { icon:"🍇", name:"Trauben",       bad:"Lieber nicht! Trauben machen Hunde sehr krank. 🚫" },
  onion:   { icon:"🧅", name:"Zwiebel",       bad:"Bloß nicht! Zwiebeln sind für Hunde giftig. 🚫" }
};

async function eat(key) {
  const f = FOODS[key];
  if (f.bad) { say(f.bad, 5000); beep(250, 200); anim("spin"); return; }
  const main = key === "water" ? "water" : "food";
  if (S.needs[main] > 85) { say(main === "water" ? "Ich habe gerade keinen Durst." : "Ich bin satt. Zu viel Futter macht Bauchweh!"); beep(300, 250); return; }
  busy = true;
  // Futter in den Napf, hinlaufen, Kopf runter und fressen
  const water = key === "water";
  $("things").insertAdjacentHTML("beforeend", water
    ? '<ellipse id="bite" cx="337" cy="438" rx="31" ry="6" fill="#5ec3f2"/>'
    : `<g id="bite">${[[322,442,22],[352,442,22],[337,438,26]].map(([x, y, s]) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${f.icon}</text>`).join("")}</g>`);
  say(`${water ? "Wasser" : f.name} ist im Napf …`);
  $("dog").classList.add("outside"); face(false);
  $("dog").classList.add("walk"); moveDog(145, 240, .75, 700); await wait(700);
  $("dog").classList.remove("walk"); $("dog").classList.add("eating");
  say(water ? "Schlabber, schlabber …" : "Mampf, mampf …", 4000);
  for (let i = 0; i < 6; i++) {
    beep(220 + i % 2 * 60); await wait(380);
    const bite = $("bite"); if (bite) bite.style.opacity = 1 - (i + 1) / 6;
  }
  $("dog").classList.remove("eating"); await wait(350);
  $("bite")?.remove();
  $("dog").classList.add("walk"); face(true); moveDog(88, 240, .75, 600); await wait(600);
  $("dog").classList.remove("walk", "outside"); face(false);
  homeSpot();
  for (const [need, v] of Object.entries(f.gain)) add(need, v);
  add("potty", key === "water" ? -18 : -f.gain.food * .7);      // was rein geht, muss raus
  S.coins += 2;
  busy = false;
  say(key === "water" ? "Ah, frisch! Danke!" : "Lecker! Danke!"); float("💜"); anim("jump");
  task(main);
}

/* ---------- Reiben mit dem Finger (Bad) ---------- */
let rub = null, lastPt = null;
function startRub(opts) {
  stopRub();
  rub = { ...opts, n:0 };
  $(opts.button).classList.add("on");
  $("tool").textContent = opts.tool;
  say(opts.text, 600000);
}
function stopRub() {
  if (rub && $(rub.button)) $(rub.button).classList.remove("on");
  rub = null; lastPt = null;
  $("tool").style.display = "none";
  $("dog").classList.remove("talk");
}
function rubAt(e) {
  if (!rub) return;
  const r = $("room").getBoundingClientRect();
  Object.assign($("tool").style, { display:"block", left:(e.clientX - r.left) + "px", top:(e.clientY - r.top) + "px" });
  const t = $(rub.zone).getBoundingClientRect(), pad = rub.zone === "mouthZone" ? 30 : 0;
  if (e.clientX < t.left - pad || e.clientX > t.right + pad || e.clientY < t.top - pad || e.clientY > t.bottom + pad) return;
  if (lastPt && Math.hypot(e.clientX - lastPt.x, e.clientY - lastPt.y) < rub.step) return;
  lastPt = { x:e.clientX, y:e.clientY };
  rub.n++;
  rub.each(e);
  if (rub.n >= rub.count) { const done = rub.done; stopRub(); done(); }
  else say(`${rub.text} (${rub.n}/${rub.count})`, 600000);
}
$("room").addEventListener("pointerdown", rubAt);
$("room").addEventListener("pointermove", rubAt);

function foamAt(e) {
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform($("dog").getScreenCTM().inverse());
  for (let i = 0; i < 3; i++)
    $("foam").insertAdjacentHTML("beforeend",
      `<circle cx="${p.x + Math.random() * 40 - 20}" cy="${p.y + Math.random() * 40 - 20}" r="${8 + Math.random() * 12}" fill="#fff" stroke="#9fd8f5" stroke-width="2"/>`);
}

function shower() {
  if (S.needs.clean > 85) return say("Ich bin schon blitzsauber!");
  $("foam").innerHTML = "";
  startRub({ button:"bShower", zone:"dog", step:35, count:12, tool:"🧼", text:"1. Seif mich ein!",
    each:e => { foamAt(e); beep(500 + Math.random() * 300); },
    done:() => startRub({ button:"bShower", zone:"dog", step:35, count:12, tool:"🚿", text:"2. Spül den Schaum ab!",
      each:e => { float("💧", e.clientX, e.clientY); for (let i = 0; i < 3; i++) $("foam").firstElementChild?.remove(); },
      done:() => { $("foam").innerHTML = ""; startRub({ button:"bShower", zone:"dog", step:35, count:10, tool:"🧺", text:"3. Rubbel mich trocken!",
        each:e => { float("✨", e.clientX, e.clientY); beep(700); },
        done:() => { S.needs.clean = 100; S.coins += 6; S.makeup = {}; wear(); say("Wie frisch ich dufte! 🌸"); anim("spin"); task("wash"); } }); } }) });
}

function brushTeeth() {
  if (S.needs.teeth > 85) return say("Meine Zähne sind schon sauber! 😁");
  startRub({ button:"bTeeth", zone:"mouthZone", step:18, count:20, tool:"🖌️", text:"Putz hin und her über meinen Mund!",
    each:e => { $("dog").classList.add("talk"); float("✨", e.clientX, e.clientY); beep(900 + rub.n % 2 * 100); },
    done:() => { $("dog").classList.remove("talk"); S.needs.teeth = 100; S.coins += 5; say("Glänzende Zähne! 😁"); anim("jump"); task("teeth"); } });
}

function brushFur() {
  if (S.needs.clean > 85) return say("Mein Fell glänzt schon!");
  startRub({ button:"bFur", zone:"dog", step:45, count:20, tool:"🖌️", text:"Streich über mein Fell!",
    each:e => { float("✨", e.clientX, e.clientY); beep(600 + rub.n * 15); },
    done:() => { add("clean", 35); S.coins += 5; say("So weich! Danke für deine Geduld."); anim("spin"); task("wash"); } });
}

/* ---------- Schlafen und neuer Tag ---------- */
function goSleep() {
  if (S.needs.energy > 70 && !allDone()) return say("Ich bin noch nicht müde. Spiel mit mir oder erledige die Aufgaben (📋).", 4000);
  S.sleeping = true; S.sleepSec = 0; sayUntil = 0;
  beep(523, 440, 349, 262);
  goto("bed", true); save();
}

function wakeUp() {
  S.sleeping = false;
  if (S.sleepSec < SLEEP_NEEDED) {
    goto("bed", true); say("Gähn … ich war noch gar nicht ausgeschlafen."); save(); return;
  }
  S.dayNo++; S.done = {}; S.bonus = false; S.party = false;
  const n = S.needs;                              // Morgens: hungrig, durstig, muss raus
  Object.assign(n, { food:40, water:45, potty:25, teeth:45, clean:Math.min(n.clean, 60), fun:Math.min(n.fun, 60), energy:100 });
  goto("bed", true);
  anim("jump"); beep(392, 523, 659, 784);
  open(`<div class="big">☀️</div><h2>Guten Morgen! Tag ${S.dayNo}</h2><p><b>${esc(S.name)}</b> ist ausgeschlafen. Sie muss raus und hat Hunger.</p>`, "Los geht's!");
  save();
}

/* ---------- Kleiderschrank ---------- */
function dress(key) {
  const item = SHOP[key];
  if (!S.owned.includes(key)) {
    if (S.coins < item.price) return say(`${item.name} kostet ${item.price} 💰. Du hast ${S.coins}. Spar noch ein bisschen!`);
    S.coins -= item.price; S.owned.push(key); beep(659, 784, 988);
  } else if (S.worn.includes(key)) {
    S.worn = S.worn.filter(k => k !== key);
    wear(); actions(); say("Ausgezogen."); save(); return;
  }
  S.worn = [...S.worn.filter(k => SHOP[k] && SHOP[k].slot !== item.slot), key];
  wear(); actions(); anim("spin"); say(`${item.name}: Steht mir gut, oder? 💜`); save(); render();
}

/* ---------- Draußen ---------- */
async function business() {
  if (S.poop) return say("Erst das Häufchen wegräumen! 🛍️");
  if (S.needs.potty > 80) return say("Ich muss gerade nicht.");
  busy = true;
  $("scroll").removeAttribute("transform");
  say("Zum Baum … Pipi! 💦", 6000);
  await walkTo(30, 1300);
  $("dog").classList.add("squat");
  $("things").insertAdjacentHTML("beforeend", '<ellipse cx="95" cy="458" rx="30" ry="7" fill="#ffe14d" opacity=".9"/>');
  beep(900, 850, 800, 750); await wait(1500);
  $("dog").classList.remove("squat");
  say("… und jetzt Kaka. Nicht gucken! 🙈", 6000);
  await walkTo(185, 1400);
  $("dog").classList.add("squat"); await wait(1500);
  $("dog").classList.remove("squat");
  S.poop = true; beep(150, 120); things();
  await walkTo(80, 1000);
  face(false);
  S.needs.potty = 100; pottyWait = 0;
  busy = false; sayUntil = 0;
  actions(); render(); save();
}

function pickUp() {
  if (!S.poop || busy) return;
  S.poop = false; S.coins += 6;
  actions(); things();
  float("🛍️"); say("Super! Du hältst den Park sauber. 👏"); beep(523, 784);
  task("walk");
}

async function ball() {
  if (leash) return;
  if (S.needs.energy < 20) return say("Zu müde zum Rennen.");
  if (S.poop) return say("Erst das Häufchen wegräumen! 🛍️");
  busy = true;
  $("things").insertAdjacentHTML("beforeend", '<text id="ball" x="200" y="430" font-size="34" text-anchor="middle" style="transition:transform .7s">🎾</text>');
  void $("ball").getBoundingClientRect();
  $("ball").style.transform = "translate(80px,-150px)";
  beep(500, 700); await wait(600);
  $("ball").style.transform = "translate(150px,10px)";
  await walkTo(190, 800);
  if ($("ball")) $("ball").remove();
  float("🎾"); await walkTo(102, 800); face(false);
  await anim("jump");
  add("fun", 14); add("energy", -6); S.coins += 1;
  busy = false;
  say("Gefangen! Nochmal! 🎾"); beep(659, 880); render(); save();
}

function wipe() {
  if (!S.mess || busy) return;
  S.mess = false; actions(); things(); float("🧽"); say("Danke fürs Saubermachen. 💜"); beep(600, 800); save();
}

/* ---------- Sprechen: nachplappern ---------- */
let recorder = null;
async function talk() {
  if (recorder) return recorder.state === "recording" && recorder.stop();
  if (!navigator.mediaDevices || !window.MediaRecorder) return say("Dieses Gerät kann leider nicht aufnehmen.");
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio:true }); }
  catch (e) { return say("Ich brauche die Erlaubnis für das Mikrofon, um dich zu hören.", 5000); }
  const chunks = [];
  recorder = new MediaRecorder(stream);
  recorder.ondataavailable = e => chunks.push(e.data);
  recorder.onstop = async () => {
    stream.getTracks().forEach(t => t.stop());               // Mikrofon sofort aus
    $("bTalk")?.classList.remove("on");
    try {
      const a = ctx(); await a.resume();
      const sound = await a.decodeAudioData(await new Blob(chunks).arrayBuffer());
      const src = a.createBufferSource();
      src.buffer = sound; src.playbackRate.value = 1.55;      // hohe Hundestimme
      src.connect(a.destination);
      say("🐶 …", sound.duration * 650 + 500);
      $("dog").classList.add("talk");
      src.onended = () => { $("dog").classList.remove("talk"); recorder = null; add("fun", 4); sayUntil = 0; render(); };
      src.start();
    } catch (e) { recorder = null; say("Das habe ich nicht verstanden."); }
  };
  recorder.start();
  $("bTalk")?.classList.add("on");
  say("🎤 Ich höre zu … (tipp nochmal zum Stoppen)", 5000);
  const mine = recorder;
  setTimeout(() => mine.state === "recording" && mine.stop(), 5000);
}

/* ---------- Streicheln ---------- */
$("dog").onclick = () => {
  if (rub || busy) return;
  if (S.sleeping) return say("Pssst … ich schlafe gerade.");
  add("fun", 1); float("💜"); beep(880); say("Wuff! Ich hab dich lieb."); render();
};

/* ---------- Fokus-Spiele ---------- */
function canPlay() {
  if (S.needs.energy < 20) { say("Zu müde zum Spielen. Bring mich ins Bett!"); return false; }
  return true;
}
function reward(coins) {
  S.coins += coins;
  add("fun", 15); add("energy", -6);
  beep(659, 880, 1047);
  task("focus");
}

async function boneGame(level) {
  open(`<h2>🦴 Runde ${level}</h2><p id="info">Merk dir, wo der Knochen ist!</p><div id="cups"></div>`, "Aufhören");
  const my = session, pos = [0, 1, 2], hidden = Math.floor(Math.random() * 3);
  const cups = pos.map(i => {
    const c = document.createElement("button");
    c.className = "cup"; c.setAttribute("aria-label", "Topf");
    c.innerHTML = `<span class="bone">${i === hidden ? "🦴" : ""}</span><span class="pot"></span>`;
    $("cups").appendChild(c); return c;
  });
  const place = () => cups.forEach((c, i) => c.style.left = (pos[i] * 35) + "%");
  place();
  await wait(300); cups[hidden].classList.add("up");
  await wait(1200); cups[hidden].classList.remove("up");
  await wait(500);
  const speed = Math.max(220, 520 - level * 50);
  for (let n = 0; n < 2 + level * 2; n++) {
    if (my !== session) return;
    const a = Math.floor(Math.random() * 3), b = (a + 1 + Math.floor(Math.random() * 2)) % 3;
    [pos[a], pos[b]] = [pos[b], pos[a]];
    cups.forEach(c => c.style.transitionDuration = speed + "ms");
    place(); beep(400); await wait(speed + 60);
  }
  if (my !== session) return;
  $("info").textContent = "Wo ist der Knochen?";
  cups.forEach((c, i) => c.onclick = async () => {
    cups.forEach(x => x.onclick = null);
    c.classList.add("up"); cups[hidden].classList.add("up");
    const won = i === hidden;
    $("info").textContent = won ? "Gefunden! 🎉" : "Fast! Schau genau hin.";
    won ? reward(3 + level) : beep(250, 200);
    await wait(1300);
    if (my !== session) return;       // z. B. Tagesstern-Fenster ist offen
    boneGame(won ? level + 1 : Math.max(1, level - 1));
  });
}

function trickGame() {
  const TRICKS = [["🐶 Sitz", 392], ["🐾 Pfote", 494], ["🌀 Dreh", 587], ["📣 Wuff", 698]];
  open(`<h2>🐕 Tricks merken</h2><p id="info">Schau zu und mach die Reihenfolge nach.</p>
    <div class="tricks">${TRICKS.map((t, i) => `<button data-t="${i}">${t[0]}</button>`).join("")}</div>
    <button class="btn red" id="start-trick">Los!</button>`, "Aufhören");
  const my = session, buttons = [...$("panel").querySelectorAll("[data-t]")];
  let seq = [], step = 0, listening = false;
  const light = async i => {
    buttons[i].classList.add("lit"); beep(TRICKS[i][1]);
    await wait(420); buttons[i].classList.remove("lit");
  };
  const next = async () => {
    listening = false; step = 0;
    seq.push(Math.floor(Math.random() * 4));
    $("info").textContent = "Schau gut zu …";
    await wait(700);
    for (const i of seq) {
      if (my !== session) return;
      await light(i); await wait(180);
    }
    if (my !== session) return;
    listening = true; $("info").textContent = `Du bist dran! (${seq.length} Tricks)`;
  };
  $("start-trick").onclick = () => { $("start-trick").remove(); next(); };
  buttons.forEach((b, i) => b.onclick = async () => {
    if (!listening) return;
    light(i);
    if (i !== seq[step]) {
      listening = false;
      $("info").textContent = `Ups! Du hast ${seq.length - 1} Tricks geschafft. Neuer Versuch?`;
      await wait(1800);
      if (my === session) trickGame();
      return;
    }
    if (++step < seq.length) return;
    listening = false;
    $("info").textContent = "Richtig! 🎉";
    if (seq.length >= 3) reward(seq.length);
    if (my === session) next();
  });
}

/* ---------- Zeit vergeht ---------- */
function tick() {
  const now = Date.now(), sec = Math.max(0, (now - S.last) / 1000);
  S.last = now;
  for (const k in NEEDS) {
    let rate = -NEEDS[k].perHour / 3600;
    if (S.sleeping) rate = k === "energy" ? 1.5 : k === "potty" ? 0 : rate / 2;
    S.needs[k] = clamp(S.needs[k] + rate * sec);
  }
  if (S.sleeping) S.sleepSec += sec;

  // Wer zu lange wartet, dem passiert ein Malheur (nur während man spielt).
  if (!S.sleeping && !S.mess && !busy && room !== "park" && S.needs.potty <= 15 && !document.hidden) {
    if (++pottyWait >= 45) {
      S.mess = true; S.needs.potty = 80; pottyWait = 0;
      actions(); things(); beep(300, 220);
    }
  } else if (S.needs.potty > 15) pottyWait = 0;

  // Draußen läuft sie auch von allein ein bisschen herum.
  if (room === "park" && !busy && !leash && !S.poop && !document.hidden && Math.random() < .12) stroll();

  render(); checkParty(); save();
}

async function stroll() {
  busy = true;
  await walkTo(10 + Math.random() * 190, 1100);
  busy = false;
}
