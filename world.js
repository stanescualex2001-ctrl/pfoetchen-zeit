"use strict";
/* Die große Welt: Etagen, Einkaufen, Salon, Tierarzt, Reisen, TV, Krallen und Waschen ohne Ende.
   Wird zuletzt geladen und ergänzt die Funktionen aus den anderen Dateien. */

/* ---------- Spielstand ergänzen ---------- */
if (!S.world) {
  S.world = 1;
  S.coins += 80;                                             // Startgeld für Laden und Salon
  S.pantry = { dry:3, wet:2, chicken:2, carrot:2, apple:2, biscuit:2, fish:1, pumpkin:1, banana:1, rice:1 };
  S.cutDay = S.dayNo - 1; S.nailDay = S.dayNo - 3; S.style = 0;
}
S.dayClock = S.dayClock || 0;
const price = () => true;                                    // alles ist gratis

/* Aufgaben gibt es nicht mehr: nur noch spielen */
task = id => {
  S.done[id] = (S.done[id] || 0) + 1;
  if (id === "wash") S.wet = false;
  if (id === "walk") add("clean", -12);
  save(); render();
};

/* ---------- Fell, Frisur, Krallen ---------- */
$("mk-hair").insertAdjacentHTML("beforebegin", '<g id="longfur"></g>');
$("wear-neck").insertAdjacentHTML("beforebegin", '<g id="hairstyle"></g>');
$("wear-feet").insertAdjacentHTML("beforebegin", '<g id="claws"></g>');
const LONG = longFur();
// Nach einem Tag (geschlafen oder 24 Stunden später) ist das Fell wieder lang
const furLong = () => S.dayNo > S.cutDay || (S.cutTime > 0 && Date.now() - S.cutTime > 864e5);
const nailsLong = () => S.dayNo - S.nailDay >= 3;
const CLAWS = [103, 118, 133, 167, 182, 197];
function looks() {
  const g = $("longfur");
  g.innerHTML = furLong() ? LONG : "";
  g.style.opacity = 1;
  $("hairstyle").innerHTML = HAIRSTYLES[S.style || 0].svg();
  $("claws").innerHTML = nailsLong() ? CLAWS.map(x => `<path class="claw" d="M${x-3} 279 q3 13 7 10 q-1 -5 -1 -10 z" fill="#3a2a2a" stroke="#f4eef0" stroke-width="1.5"/>`).join("") : "";
}

/* ---------- Räume und Etagen ---------- */
Object.assign(ROOMS, {
  meadow: { icon:"🦴", label:"Hundewiese" },
  agility:{ icon:"🏆", label:"Sport" },
  salon:  { icon:"✂️", label:"Salon" },
  vet:    { icon:"🩺", label:"Tierarzt" },
  bus:    { icon:"🚌", label:"Bus" },
  paris:  { icon:"🗼", label:"Paris" },
  london: { icon:"🎡", label:"London" }
});
const FLOORS = {
  ground: { label:"🏠 Erdgeschoss", rooms:["living", "kitchen"] },
  first:  { label:"🛁 1. Stock",    rooms:["bath", "closet", "styling"] },
  second: { label:"🛏️ 2. Stock",    rooms:["bed", "pool"] },
  out:    { label:"🌲 Raus",        rooms:["park", "meadow", "agility", "bus"] },
  town:   { label:"🏙️ Stadt",       rooms:["salon", "vet"] }
};
const TRIPS = ["paris", "london"];
const OUTSIDE = ["park", "agility", "bus", "paris", "london"];
const floorOf = r => TRIPS.includes(r) ? "out" : Object.keys(FLOORS).find(f => FLOORS[f].rooms.includes(r));
for (const [k, r] of Object.entries(ROOMS)) {
  if ($("go-" + k)) continue;
  const b = document.createElement("button");
  b.id = "go-" + k; b.innerHTML = `<span>${r.icon}</span>${r.label}`;
  b.onclick = () => goto(k);
  $("rooms").appendChild(b);
}
$("actions").insertAdjacentHTML("afterend", '<div id="floors"></div>');
for (const [f, floor] of Object.entries(FLOORS)) {
  const b = document.createElement("button");
  b.id = "floor-" + f; b.textContent = floor.label;
  b.onclick = () => goto(floor.rooms[0]);
  $("floors").appendChild(b);
}

const prevGoto = goto;
goto = (next, force) => {
  if (!force && busy) return;
  if (!force && TRIPS.includes(room) && next !== room) return say("Erst mit dem Bus nach Hause fahren! 🚌");
  const from = floorOf(room);
  if (rub) stopRub();
  if (popping && next !== room) popGame();
  couch = false;
  $("spots") && ($("spots").innerHTML = "");
  $("patch")?.remove();
  document.querySelectorAll(".prop, #nightlight").forEach(p => p.remove());
  prevGoto(next, force);
  if (room !== next) return;                                  // wurde abgelehnt
  const to = floorOf(room);
  if (from !== to && FLOORS[from] && !OUTSIDE.includes(room) && ["ground", "first", "second"].includes(from) && ["ground", "first", "second"].includes(to)) stairs(to);
  for (const k in ROOMS) $("go-" + k).style.display = FLOORS[to].rooms.includes(k) || k === room && TRIPS.includes(k) ? "" : "none";
  for (const f in FLOORS) $("floor-" + f).classList.toggle("on", f === to);
  $("dog").classList.remove("relaxing", "eating");
  $("dog").classList.toggle("outside", OUTSIDE.includes(room));
  if (OUTSIDE.includes(room)) moveDog(102, 275, .65, 0);
  if (room === "park") $("scroll").innerHTML = randomStreet();
  if (room === "living") tv(tvChannel);
  looks(); actions(); render();
};

function stairs(to) {
  const v = document.createElement("div");
  v.className = "stairs";
  v.innerHTML = `<b>🐾</b>${FLOORS[to].label}`;
  $("room").appendChild(v); beep(330, 392, 494);
  setTimeout(() => v.remove(), 900);
}

/* ---------- Knöpfe für alle neuen Sachen ---------- */
const button = ([icon, label, fn, id]) => {
  const b = document.createElement("button");
  if (id) b.id = id;
  b.innerHTML = `<span>${icon}</span>${label}`;
  b.onclick = () => { if (!busy) fn(); };
  return b;
};
const fill = list => {
  const box = $("actions");
  box.innerHTML = "";
  list.forEach(a => box.appendChild(button(a)));
  box.style.setProperty("--cols", Math.min(5, Math.max(1, list.length)));
};

const prevActions = actions;
actions = () => {
  if (rub) {                                                  // Werkzeug in der Hand: so lange du willst
    const washing = rub.wash ? [["🧼", "Seife", () => washTool("soap", rub.wash), "tool-soap"], ["🚿", "Brause", () => washTool("rinse", rub.wash), "tool-rinse"], ["🧺", "Handtuch", () => washTool("towel", rub.wash), "tool-towel"]] : [];
    fill([...washing, ["✅", "Fertig", finishRub, "bDone"]]);
    $(rub.button)?.classList.add("on");
    return;
  }
  const lists = {
    salon: [["🧼", "Waschen", salonWash, "bSalonWash"], ["💨", "Föhnen", salonBlow, "bBlow"], ["🖌️", "Bürsten", salonBrush, "bSalonBrush"],
            ["✂️", "Schneiden", salonCut, "bCut"], ["💇", "Frisur", salonStyle, "bStyle"], ["🎨", "Strähnen", () => salonColor("hair", 3), "bStrands"],
            ["💅", "Lack", () => salonColor("nails", 2), "bPolish"], ["🐾", "Krallen", salonClaws, "bClaws"], ["🧴", "Parfüm", salonScent, "bScent"], ["✋", "Massage", massage, "bMassage"]],
    vet:   [["🩺", "Abhorchen", VET.heart, "bHeart"], ["🌡️", "Fieber", VET.fever, "bFever"], ["⚖️", "Wiegen", VET.weigh, "bWeigh"], ["👁️", "Augen", VET.eyes, "bEyes"], ["👂", "Ohren", VET.ears, "bEars"],
            ["🦷", "Zähne", VET.mouth, "bMouth"], ["🐞", "Fell absuchen", VET.ticks, "bTicks"], ["🩹", "Pflaster", VET.paw, "bPaw"], ["💉", "Impfen", VET.shot, "bShot"], ["💊", "Wurmkur", VET.worm, "bWorm"]],
    meadow:[["🐕", "Sitz", TRICKS.sit, "bSit"], ["🛌", "Platz", TRICKS.down, "bDown"], ["🙋", "Männchen", TRICKS.beg, "bBeg"], ["🔄", "Rolle", TRICKS.roll, "bRoll"], ["🐾", "Pfote", TRICKS.paw, "bGivePaw"],
            ["🥏", "Frisbee", frisbee, "bFrisbee"], ["🧶", "Zerrspiel", tug, "bTug"], ["👃", "Schnüffeln", sniff, "bSniff"], ["🕳️", "Buddeln", dig, "bDig"], ["🐩", "Freunde", friends, "bFriends"]],
    agility:[["🚧", "Hürde", () => sport("hurdle"), "bHurdle"], ["🚩", "Slalom", () => sport("slalom"), "bSlalom"], ["🕳️", "Tunnel", () => sport("tunnel"), "bTunnel"], ["🏆", "Ganzer Parcours", () => sport("hurdle", "slalom", "tunnel"), "bCourse"],
            ["🛷", "Schlitten", () => sport("sled"), "bSled"], ["❄️", "Flocken fangen", catchFlakes, "bFlakes"], ["💨", "Schütteln", () => sport("shake"), "bShake"], ["💧", "Trinkpause", () => sport("drink"), "bDrink"]],
    bus:   [["🗼", "Nach Paris", () => travel("paris"), "bParis"], ["🎡", "Nach London", () => travel("london"), "bLondon"]],
    paris: [["📸", "Foto machen", photo, "bPhoto"], ["🥖", "Hunde-Crêpe", () => snack("🥞", "Oh là là, lecker!"), "bSnack"], ["🎀", "Souvenir", () => dress("beret"), "bSouvenir"], ["🚌", "Nach Hause", () => travel("bus"), "bHome"]],
    london:[["📸", "Foto machen", photo, "bPhoto"], ["🍪", "Hunde-Keks", () => snack("🍪", "Very tasty!"), "bSnack"], ["🎩", "Souvenir", () => dress("tophat"), "bSouvenir"], ["🚌", "Nach Hause", () => travel("bus"), "bHome"]]
  };
  if (lists[room]) { fill(lists[room]); if (room === "agility") $("actions").style.setProperty("--cols", 4); return; }

  prevActions();
  const box = $("actions"), more = list => list.forEach(a => box.appendChild(button(a)));
  if (room === "living") {
    more([["📺", tvChannel ? "Programm wechseln" : "Fernseher an", zap, "bTv"], ["🛋️", couch ? "Aufstehen" : "Auf dem Sofa chillen", chill, "bCouch"], ["🦴", "Kauknochen", chew, "bChew"]]);
    more([["✋", "Kraulen", scratch, "bScratch"], ["🤗", "Kuscheln", cuddle, "bCuddle"]]);
    box.style.setProperty("--cols", 5);
  }
  if (room === "bath") { more([["🐾", "Pfoten waschen", paws, "bPaws"]]); box.style.setProperty("--cols", 4); }
  if (room === "bed" && !S.sleeping) { more([["📖", "Geschichte", story, "bStory"], ["🧸", "Teddy", teddy, "bTeddy"], ["🎵", "Schlaflied", lullaby, "bLullaby"], ["🌙", "Nachtlicht", nightLight, "bNight"]]); box.style.setProperty("--cols", 5); }
  if (room === "kitchen") {
    for (const b of box.querySelectorAll('[id^="food-"]')) {
      const k = b.id.slice(5);
      if (k in PRICES) b.insertAdjacentHTML("beforeend", `<em class="stock">${S.pantry[k] || 0}</em>`);
    }
    box.prepend(button(["🛒", "Einkaufen", market, "bMarket"]), button(["🧽", "Napf putzen", cleanBowl, "bBowl"]));
  }
  if (room === "styling") { more([["🐾", "Nägel schneiden", trimNails, "bNails"], ["💇", "Frisur", homeStyle, "bHomeStyle"]]); box.style.setProperty("--cols", 5); }
};

/* ---------- Waschen, Zähne, Bürsten: ohne Zähler ---------- */
function finishRub() {
  const r = rub;
  stopRub();
  $("patch")?.remove();
  r?.done?.(r.n);
  actions(); sayUntil = Date.now() + 3000; render();
}
function begin(opts) {
  startRub({ count:Infinity, ...opts });
  rub.wash = opts.wash;
  say(opts.text + " Tipp auf ✅, wenn du fertig bist.", 600000);
  actions();
}
const WASH = {
  soap:  { tool:"🧼", text:"Seif mich ein!", each:e => { if ($("foam").childElementCount < 150) foamAt(e); beep(500 + Math.random() * 300); } },
  rinse: { tool:"🚿", text:"Spül den Schaum ab!", each:e => { float("💧", e.clientX, e.clientY); for (let i = 0; i < 4; i++) $("foam").firstElementChild?.remove(); } },
  towel: { tool:"🧺", text:"Rubbel mich trocken!", each:e => { float("✨", e.clientX, e.clientY); S.wet = false; beep(700); } }
};
function washTool(kind, place) {
  const w = WASH[kind];
  begin({ ...w, wash:place, button:"tool-" + kind, zone:"dog", step:32,
    each:e => { add("clean", 1.5); w.each(e); render(); },
    done:() => {
      $("foam").innerHTML = ""; S.wet = false; S.makeup = {}; wear();
      say("So sauber und duftig! 🌸", 4000); anim("spin"); S.coins += place === "salon" ? 0 : 5; task("wash");
    } });
}
shower = () => washTool("soap", "home");
dry = () => begin({ ...WASH.towel, button:"bDry", zone:"dog", step:32, done:() => { say("Kuschelig trocken!", 3000); anim("spin"); save(); } });
brushTeeth = () => begin({ button:"bTeeth", zone:"mouthZone", step:18, tool:"🖌️", text:"Putz meine Zähne, so lange du willst.",
  each:e => { $("dog").classList.add("talk"); float("✨", e.clientX, e.clientY); add("teeth", 3); beep(900 + rub.n % 2 * 100); render(); },
  done:n => { if (n) { S.coins += 4; say("Glänzende Zähne! 😁", 4000); task("teeth"); } } });
brushFur = () => begin({ button:"bFur", zone:"dog", step:45, tool:"🖌️", text:"Bürste mein Fell.",
  each:e => { float("✨", e.clientX, e.clientY); add("clean", 1.5); beep(600 + rub.n % 8 * 20); render(); },
  done:n => { if (n) { S.coins += 4; say("So weich!", 4000); task("wash"); } } });

/* Blasen zerplatzen: läuft, bis du aufhörst */
popGame = () => {
  if (popping) { clearInterval(popping); popping = 0; document.querySelectorAll(".pop").forEach(b => b.remove()); sayUntil = 0; return render(); }
  say("Zerplatz die blauen Blasen! Nochmal auf den Knopf = Stopp.", 6000);
  popping = setInterval(() => {
    if (room !== "pool") return popGame();
    const b = document.createElement("button"), bad = Math.random() < .25;
    b.className = "pop" + (bad ? " bad" : "");
    b.style.left = 8 + Math.random() * 74 + "%";
    b.onpointerdown = e => {
      e.stopPropagation(); b.remove();
      if (bad) { beep(200, 160); say("Ups, eine rote!", 1200); }
      else { beep(900); S.coins += 1; add("fun", 2); float("✨", e.clientX, e.clientY); render(); }
    };
    $("room").appendChild(b);
    setTimeout(() => b.remove(), 3200);
  }, 550);
};

/* ---------- Krallen schneiden ---------- */
function trimNails() {
  if (!nailsLong()) return say("Meine Krallen sind noch kurz. Sie wachsen in ein paar Tagen.", 4000);
  moveDog(5, 36, 1.3);
  say("Tipp vorsichtig jede Kralle an. Schnipp!", 600000);
  $("claws").querySelectorAll(".claw").forEach(c => {
    c.style.cursor = "pointer";
    c.insertAdjacentHTML("afterend", `<circle cx="${c.getBBox().x + c.getBBox().width / 2}" cy="${c.getBBox().y + 9}" r="9" fill="transparent"/>`);
    const hit = c.nextElementSibling;
    hit.onpointerdown = c.onpointerdown = e => {
      e.stopPropagation(); c.remove(); hit.remove(); float("✂️", e.clientX, e.clientY); beep(1200);
      if (!$("claws").querySelector(".claw")) {
        S.nailDay = S.dayNo; S.coins += 6; add("fun", 4); homeSpot();
        say("Perfekt! Das hat gar nicht wehgetan. 🐾", 4000); anim("jump"); save();
      }
    };
  });
}
function homeStyle() {
  S.style = ((S.style || 0) + 1) % HAIRSTYLES.length;
  looks(); save(); anim("jump"); beep(784, 988);
  say("Frisur: " + HAIRSTYLES[S.style].name, 3000);
}

/* ---------- Salon und Tierarzt: alles selber machen ---------- */
$("foam").insertAdjacentHTML("afterend", '<g id="spots"></g>');
for (const k in SHOP) SHOP[k].price = 0;                                   // Kleidung ist gratis

/* Werkzeug in die Hand nehmen: reiben, so lange du willst. result kommt einmal nach ein paar Strichen. */
function care({ id, tool, text, zone = "dog", step = 32, float:icon = "✨", sound = 700, each, result, done }) {
  $("spots").innerHTML = ""; homeSpot();
  begin({ button:id, zone, step, tool, text,
    each:e => {
      float(icon, e.clientX, e.clientY); beep(sound); each?.(rub.n);
      if (result && rub.n === 6) say(result, 600000);
    },
    done:n => { if (n) { add("fun", 4); anim("jump"); done?.(); save(); } } });
}

/* Stellen zum Antippen, direkt auf Mimy */
function spots(list, text, each, all) {
  stopRub(); homeSpot(); actions();
  const box = $("spots");
  box.innerHTML = list.map(([x, y, icon]) => `<g class="spot" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="15" fill="#fff" fill-opacity=".35" stroke="#ffd34d" stroke-width="3" stroke-dasharray="5 3"/><text x="${x}" y="${y + 7}" font-size="19" text-anchor="middle">${icon}</text></g>`).join("");
  say(text, 600000);
  box.querySelectorAll(".spot").forEach((s, i) => s.onpointerdown = e => {
    e.stopPropagation(); s.remove(); float("✨", e.clientX, e.clientY); each?.(list[i]);
    if (!box.querySelector(".spot")) { add("fun", 4); anim("jump"); sayUntil = 0; say(all, 4000); render(); save(); }
  });
}

/* ---------- Hundesalon ---------- */
const salonWash = () => price(4) && washTool("soap", "salon");
const salonBlow = () => price(2) && care({ id:"bBlow", tool:"💨", text:"Föhne mich trocken. Brrrumm!", float:"💨", sound:180,
  each:() => { S.wet = false; add("clean", 1); render(); }, result:"Flauschig wie eine Wolke! ☁️" });
const salonBrush = () => price(2) && care({ id:"bSalonBrush", tool:"🖌️", text:"Bürste mein Fell.",
  each:() => { add("clean", 1.5); render(); }, result:"Keine Knoten mehr. So weich!" });
const salonScent = () => price(2) && care({ id:"bScent", tool:"🧴", text:"Sprüh mir Hunde-Parfüm auf.", float:"🌸", sound:1300,
  result:"Mmmh, ich dufte nach Blumen! 🌸" });
const massage = () => care({ id:"bMassage", tool:"✋", text:"Massiere mich ganz sanft.", float:"💜", sound:330,
  each:() => { add("fun", 1); render(); }, result:"Ooooh, das tut gut … 😌" });
function salonCut() {
  if (!furLong()) return say("Mein Fell ist schon ganz frisch geschnitten.");
  if (!price(6)) return;
  $("spots").innerHTML = ""; homeSpot();
  begin({ button:"bCut", zone:"dog", step:30, tool:"✂️", text:"Schneide mein Fell. Schnipp, schnapp!",
    each:e => { float(rub.n % 2 ? "〰️" : "✂️", e.clientX, e.clientY); beep(1100, 900); if (rub.n > 5) $("longfur").style.opacity = Math.max(0, 1 - rub.n / 20); },
    done:n => {
      if (!n) { S.coins += 6; return say("Wir haben noch nichts geschnitten. Geld zurück."); }
      S.cutDay = S.dayNo; S.cutTime = Date.now(); looks(); save(); anim("spin"); say("Neuer Haarschnitt! Bis morgen wächst es wieder nach.", 5000);
    } });
}
function salonStyle() {
  open(`<h2>💇 Welche Frisur?</h2>` + HAIRSTYLES.map((h, i) =>
    `<div class="row"><span class="t">${h.name}</span><button data-style="${i}">${i === (S.style || 0) ? "✔" : "Nehmen"}</button></div>`).join(""), "Zurück");
  $("panel").querySelectorAll("[data-style]").forEach(b => b.onclick = () => {
    const i = +b.dataset.style;
    if (i === (S.style || 0)) return close();
    close();
    if (!price(3)) return;
    S.style = i; looks(); save(); anim("spin"); beep(784, 988); say("Frisur: " + HAIRSTYLES[i].name + " 💜", 4000);
  });
}
const salonColor = (key, cost) => { if (price(cost)) { paint(key); actions(); } };
const salonClaws = () => {
  if (!nailsLong()) return trimNails();
  if (price(2)) { stopRub(); actions(); trimNails(); }
};

/* ---------- Tierarzt ---------- */
const VET = {
  heart: () => care({ id:"bHeart", tool:"🩺", text:"Hör mein Herz ab.", step:40, float:"❤️", sound:120, result:"Bumm-bumm. Das Herz klingt super!" }),
  fever: () => care({ id:"bFever", tool:"🌡️", text:"Miss mein Fieber.", float:"🌡️", result:"38,5 Grad. Für Hunde ist das gesund!" }),
  weigh: () => { say(`Mimy wiegt ${(4 + S.needs.food / 100).toFixed(1).replace(".", ",")} kg. ${S.needs.food > 90 ? "Nicht überfüttern!" : "Genau richtig."}`, 5000); anim("jump"); beep(523, 659); },
  eyes:  () => spots([[119, 122, "💧"], [181, 122, "💧"]], "Gib in jedes Auge einen Tropfen.", () => beep(1500), "Klare Augen! 👀"),
  ears:  () => care({ id:"bEars", tool:"🧽", text:"Putz meine Ohren ganz vorsichtig.", sound:800, each:() => { add("clean", .5); render(); }, result:"Hihi, das kitzelt! Alles sauber." }),
  mouth: () => care({ id:"bMouth", tool:"🔍", text:"Schau dir meine Zähne an.", zone:"mouthZone", step:18, float:"🦷", result:"Alle Zähne sind gesund! 😁" }),
  shot:  () => { if (price(5)) spots([[104, 212, "💉"]], "Tipp auf die Stelle für die Impfung.", () => beep(500, 700, 900), "Schon vorbei. Ich war tapfer! 🏅"); },
  worm:  () => { if (price(3)) spots([[150, 180, "💊"]], "Gib mir die Wurmtablette ins Maul.", () => beep(300, 500), "Mit Leckerli schmeckt sie gar nicht schlimm."); },
  ticks: () => {
    const places = [[92, 100], [212, 112], [112, 205], [190, 214], [150, 238], [122, 262], [182, 258], [150, 62]];
    spots(places.sort(() => Math.random() - .5).slice(0, 4).map(p => [...p, "🐞"]), "Such die Krabbeltiere im Fell und tipp sie weg!", () => beep(900), "Alle weg! Nichts juckt mehr.");
  },
  paw:   () => spots([[118, 268, "🩹"]], "Aua, meine Pfote! Kleb ein Pflaster drauf.", () => {
    $("spots").insertAdjacentHTML("afterbegin", '<g transform="rotate(-18 118 268)"><rect x="100" y="260" width="36" height="15" rx="7" fill="#f2c79b" stroke="#8a5a2b" stroke-width="2"/><rect x="112" y="262" width="12" height="11" fill="#e8b184"/></g>');
    beep(523, 784);
  }, "Danke! Jetzt tut es nicht mehr weh. 💜")
};

/* ---------- Bus nach Paris und London ---------- */
async function travel(to) {
  if (to !== "bus" && !price(8)) return;
  busy = true;
  if (room !== "bus") { say("Der Bus bringt uns heim …", 3000); beep(300, 300); await wait(900); prevHome(); }
  const bus = $("bus");
  bus.style.transition = "transform 1.6s ease-out"; bus.style.transform = "translateX(0)";
  if (to !== "bus") {
    say("Der Bus kommt! 🚌", 3000); beep(392, 392); await wait(1800);
    await walkTo(190, 900);
    $("dogPos").style.opacity = 0; say("Einsteigen, bitte! Türen schließen.", 2500); await wait(700);
    bus.style.transition = "transform 1.4s ease-in"; bus.style.transform = "translateX(-520px)"; await wait(1400);
    const ride = document.createElement("div");
    ride.className = "stairs ride"; ride.innerHTML = `<b>🚌</b>Fahrt nach ${ROOMS[to].label} …`;
    $("room").appendChild(ride); beep(523, 659, 784, 659, 523, 659, 784, 1047); await wait(2600); ride.remove();
    $("dogPos").style.opacity = 1; busy = false;
    goto(to, true); S.coins += 3; add("fun", 20); say(`Wir sind in ${ROOMS[to].label}! ✨`, 4000);
  } else {
    await wait(1700); busy = false; say("Wieder zu Hause! 🏡");
  }
  save(); render();
}
const prevHome = () => { busy = false; goto("bus", true); busy = true; };
async function photo() {
  busy = true;
  const flash = document.createElement("div");
  flash.className = "flash"; $("room").appendChild(flash);
  beep(1500, 900); await anim("jump"); flash.remove();
  S.photos = (S.photos || 0) + 1; add("fun", 10); busy = false;
  say(`📸 Tolles Urlaubsfoto aus ${ROOMS[room].label}!`, 3000); render(); save();
}
function snack(icon, text) {
  if (S.needs.food > 90) return say("Ich bin zu satt.");
  if (!price(2)) return;
  add("food", 15); add("fun", 10); add("potty", -10); float(icon); say(text); anim("jump"); beep(523, 784); render(); save();
}

/* ---------- Supermarkt und Vorrat ---------- */
const PRICES = { dry:1, wet:2, chicken:3, carrot:1, apple:1, biscuit:1, fish:3, pumpkin:1, banana:1, rice:1 };
function market() {
  open(`<h2>🛒 Supermarkt</h2><p>Alles gratis. Tipp so oft du willst.</p>` + Object.entries(PRICES).map(([k, cost]) =>
    `<div class="row"><span style="font-size:24px">${FOODS[k].icon}</span><span class="t">${FOODS[k].name}<br><small>Zuhause: ${S.pantry[k] || 0}</small></span><button data-buy="${k}">+1</button></div>`).join(""), "Fertig");
  $("panel").querySelectorAll("[data-buy]").forEach(b => b.onclick = () => {
    const k = b.dataset.buy;
    S.pantry[k] = (S.pantry[k] || 0) + 1; beep(988, 1319);
    const scroll = $("panel").scrollTop; market(); $("panel").scrollTop = scroll; actions(); save(); render();
  });
}
const prevEat = eat;
eat = async key => {
  if (!(key in PRICES)) return prevEat(key);
  if (!S.pantry[key]) return say(`${FOODS[key].name} ist alle. Geh einkaufen! 🛒`, 4000);
  const before = S.needs.food;
  await prevEat(key);
  if (S.needs.food > before) { S.pantry[key]--; actions(); render(); save(); }
};

/* ---------- Tägliches Geschenk: Kleidung, Futter oder Münzen ---------- */
openGift = () => {
  if (S.giftDay === S.dayNo) return say("Morgen gibt es ein neues Geschenk! 🎁");
  S.giftDay = S.dayNo;
  const missing = Object.keys(SHOP).filter(k => !S.owned.includes(k));
  const kind = Math.random();
  let icon, text;
  if (missing.length && kind < .55) {
    const k = missing[Math.floor(Math.random() * missing.length)];
    S.owned.push(k); S.worn = [...S.worn.filter(w => SHOP[w] && SHOP[w].slot !== SHOP[k].slot), k]; wear();
    icon = SHOP[k].icon; text = `Neue Kleidung: <b>${SHOP[k].name}</b>! Sie hat es gleich angezogen.`;
  } else {
    const keys = Object.keys(PRICES).sort(() => Math.random() - .5).slice(0, 3);
    keys.forEach(k => S.pantry[k] = (S.pantry[k] || 0) + 2);
    icon = "🧺"; text = "Ein Futterkorb: " + keys.map(k => "2× " + FOODS[k].name).join(", ");
  }
  add("fun", 10); save(); render(); beep(523, 659, 784, 1047);
  open(`<div class="big">🎁</div><h2>Tagesgeschenk</h2><div class="big">${icon}</div><p>${text}</p>`, "Danke!");
};

/* ---------- Fernseher, Sofa, Kauknochen ---------- */
let tvChannel = 0, couch = false;
const SOFA = `<g id="sofa" stroke="#1d1424" stroke-width="4" stroke-linejoin="round"><rect x="96" y="250" width="208" height="110" rx="34" fill="#7b2fb5"/><rect x="104" y="326" width="192" height="46" rx="16" fill="#9b4fd6"/><rect x="74" y="296" width="44" height="86" rx="20" fill="#8a3cc4"/><rect x="282" y="296" width="44" height="86" rx="20" fill="#8a3cc4"/><rect x="100" y="362" width="200" height="28" rx="10" fill="#6a259f"/><path d="M112 390 v14 M288 390 v14" stroke-width="12"/><rect x="108" y="288" width="40" height="40" rx="12" fill="#e0314b" transform="rotate(-12 128 308)"/></g>`;
const SHOWS = [null,
  { bg:"#7fd0ff", art:'<text class="tvmove" x="60" y="345" font-size="30" text-anchor="middle">🐕</text><text x="30" y="320" font-size="16">☁️</text><text x="85" y="355" font-size="14">🌳</text>' },
  { bg:"#23386b", art:'<text class="tvmove" x="60" y="338" font-size="30" text-anchor="middle">🎅🦌</text><text x="25" y="318" font-size="12">⭐</text><text x="88" y="356" font-size="12">⭐</text>' },
  { bg:"#7cc66a", art:'<text class="tvmove" x="60" y="345" font-size="28" text-anchor="middle">⚽🐩</text>' },
  { bg:"#ffcf8f", art:'<text class="tvmove" x="60" y="345" font-size="30" text-anchor="middle">🐈‍⬛🧶</text>' }];
function tv(channel) {
  const show = SHOWS[channel];
  if (!$("screen")) return;
  $("screen").setAttribute("fill", show ? show.bg : "#2a2d38");
  $("tvshow").innerHTML = show ? show.art : "";
}
function zap() {
  tvChannel = (tvChannel + 1) % SHOWS.length;
  tv(tvChannel); actions(); beep(880);
  say(tvChannel ? ["", "Hundefilm!", "Weihnachtsfilm! 🎅", "Fußball mit Pudeln!", "Eine Katzensendung … Wuff!"][tvChannel] : "Fernseher aus.");
}
function chill() {
  couch = !couch;
  $("sofa")?.remove();
  if (couch) { $("back").insertAdjacentHTML("beforeend", SOFA); moveDog(103, 155, .65); $("dog").classList.add("relaxing"); say("Aaah, so gemütlich auf dem Sofa … 😌", 4000); }
  else { moveDog(); $("dog").classList.remove("relaxing"); say("Gut ausgeruht!"); }
  actions(); beep(couch ? 330 : 523);
}
async function chew() {
  busy = true; say("Knabber, knabber … gut für die Zähne!", 4000);
  $("things").insertAdjacentHTML("beforeend", '<text id="chewbone" x="200" y="420" font-size="40" text-anchor="middle">🦴</text>');
  $("dog").classList.add("talk");
  for (let i = 0; i < 6; i++) { beep(150 + i % 2 * 40); await wait(350); }
  $("dog").classList.remove("talk"); $("chewbone")?.remove();
  add("teeth", 10); add("fun", 10); busy = false; render(); save();
}

/* ---------- Pipi und Kaka, richtig mit Hinhocken ---------- */
business = async () => {
  if (leash) return;
  if (S.poop) return say("Erst das Häufchen wegräumen! 🛍️");
  if (S.needs.potty > 80) return say("Ich muss gerade nicht.");
  busy = true;
  const rear = () => ({ x:dogX + ($("side-flip").getAttribute("transform") ? 210 : 90) * .65, y:275 + 232 * .65 });
  const drop = html => $("things").insertAdjacentHTML("beforeend", html);
  say("Schnüffel, schnüffel … wo ist ein guter Platz?", 4000);
  await walkTo(40, 1200); await walkTo(120, 800); await walkTo(60, 700); face(false);
  $("dog").classList.add("squat"); say("Pssst … Pipi.", 3000); await wait(500);
  let p = rear();
  drop(`<ellipse class="puddle" cx="${p.x - 6}" cy="456" rx="30" ry="6" fill="#f2d648" opacity=".85"/><path class="stream" d="M${p.x} ${p.y} Q${p.x - 8} ${p.y + 14} ${p.x - 8} 455" fill="none" stroke="#f5dc3c" stroke-width="3.5" stroke-dasharray="7 4" stroke-linecap="round"/>`);
  for (let i = 0; i < 6; i++) { beep(1400 - i * 30); await wait(330); }
  document.querySelector(".stream")?.remove(); drop(`<text class="smoke" x="${p.x - 8}" y="448" font-size="18" text-anchor="middle">♨️</text>`);
  await wait(500); $("dog").classList.remove("squat");
  say("Noch ein paar Schritte …", 3000);
  await walkTo(160, 1000); face(false);
  $("dog").classList.add("squat", "straining"); say("Mmmpf … nicht gucken! 🙈", 4000); await wait(900);
  p = rear();
  for (let i = 0; i < 3; i++) {
    drop(`<ellipse class="drop" cx="${p.x - 4 + (i - 1) * 7}" cy="${453 - (i === 2 ? 9 : 0)}" rx="${11 - i}" ry="${7 - i * .6}" fill="#6b3f1d" stroke="#3d220d" stroke-width="2" style="--fall:${p.y - 453}px"/>`);
    beep(130 - i * 15); await wait(600);
  }
  $("dog").classList.remove("squat", "straining");
  await walkTo(30, 900); face(false);
  say("Scharr, scharr … ❄️"); $("dog").classList.add("walk"); for (let i = 0; i < 4; i++) { float("❄️"); await wait(200); } $("dog").classList.remove("walk");
  S.poop = true; S.needs.potty = 100; pottyWait = 0; busy = false; sayUntil = 0;
  things(); actions(); render(); save();
};
things = (prev => () => {
  prev();
  const old = $("poop");
  if (old) {
    old.outerHTML = '<g id="poop" style="cursor:pointer"><ellipse cx="205" cy="455" rx="24" ry="9" fill="#6b3f1d" stroke="#3d220d" stroke-width="2"/><ellipse cx="204" cy="447" rx="15" ry="8" fill="#7a4a23" stroke="#3d220d" stroke-width="2"/><ellipse cx="206" cy="440" rx="8" ry="6" fill="#6b3f1d" stroke="#3d220d" stroke-width="2"/><circle cx="205" cy="448" r="30" fill="transparent"/></g>';
    $("poop").onclick = pickUp;
  }
})(things);

/* ---------- Draußen ist immer etwas los ---------- */
const SURPRISES = [["🛷🦌🦌", 190, "Schau! Rentiere am Himmel!"], ["🎈", 250, "Ein Luftballon fliegt davon!"], ["🚗🎄", 372, "Da fährt ein Tannenbaum auf dem Auto!"],
  ["🐇", 405, "Ein Häschen! Wuff!"], ["🐿️", 400, "Ein Eichhörnchen!"], ["🦊", 392, "Ein Fuchs im Schnee!"], ["🚒", 372, "Tatü-tata!"], ["🦉", 230, "Eine Eule!"], ["🎺🥁", 395, "Die Weihnachtsmusik zieht vorbei!"], ["🚲", 395, "Ein Fahrrad!"], ["✈️", 170, "Ein Flugzeug!"]];
let surpriseIn = 4, lastSurprise = -1;
setInterval(() => {
  if (document.hidden) return;
  if (!S.sleeping) S.dayClock += 1;
  if (room !== "park" || --surpriseIn > 0) return;
  surpriseIn = 7;
  let i; do { i = Math.floor(Math.random() * SURPRISES.length); } while (i === lastSurprise);
  lastSurprise = i;
  const [icon, y, text] = SURPRISES[i];
  $("scroll").insertAdjacentHTML("afterend", `<g class="walker ${y === 372 ? "left" : "right"} surprise" data-say="${text}" style="animation-duration:8s;animation-iteration-count:1"><text y="${y}" font-size="38">${icon}</text></g>`);
  const e = $("scroll").nextElementSibling;
  setTimeout(() => e.remove(), 8000);
  if (!busy && Date.now() > sayUntil) say(text, 2500);
}, 1000);

const prevWake = wakeUp;
wakeUp = () => {
  const day = S.dayNo;
  prevWake();
  if (S.dayNo !== day) { S.dayClock = 0; looks(); save(); render(); }
};

/* ---------- Hundewiese: Training, Spielen und Hundefreunde ---------- */
SCENES.meadow = { back: sky("#8fc4f0", "#e8f5ff", "meadowsky") +
  `<path d="M-200 350 Q40 285 180 340 Q300 290 600 345 V380 H-200 Z" fill="#cfe3f3"/><rect x="-200" y="365" width="800" height="210" fill="#f4f9ff"/>
   ${xmasTree(48, 380, 150)}${xmasTree(358, 372, 120)}
   <path d="M-200 352 H600 M-200 372 H600" stroke="#9a6a43" stroke-width="7"/>
   ${[-8, 40, 88, 136, 184, 232, 280, 328, 376].map(x => `<rect x="${x}" y="338" width="10" height="48" rx="3" fill="#9a6a43"/>`).join("")}` +
  lights(130), front:"" };

/* Eine Fläche im Raum, auf der man reiben kann */
function patch(x, y, rx, ry, color) {
  $("patch")?.remove();
  $("things").insertAdjacentHTML("afterend", `<ellipse id="patch" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}" fill-opacity=".5" stroke="#ffd34d" stroke-width="3" stroke-dasharray="7 5"/>`);
}
const pose = (transform, text, ms = 2200) => {
  stopRub(); actions(); homeSpot(); say(text, ms + 800); beep(523, 784);
  $("dog").animate([{ transform:"none" }, { transform, offset:.2 }, { transform, offset:.85 }, { transform:"none" }], { duration:ms, easing:"ease-in-out" });
  add("fun", 5); float("⭐"); render(); save();
};
const TRICKS = {
  sit:  () => pose("translateY(8px) scale(1.03, .97)", "Sitz! … Brav! 🦴"),
  down: () => pose("translateY(48px) scale(1.14, .68)", "Platz! … Ich liege ganz still."),
  beg:  () => pose("translateY(-34px) scale(.93, 1.12)", "Männchen! Schau, wie groß ich bin!"),
  roll: () => pose("rotate(360deg)", "Rolle! Huiii!", 1600),
  paw:  () => spots([[182, 266, "🐾"]], "Gib Pfote! Tipp auf meine Pfote.", () => beep(659, 988), "High five! ✋🐾")
};
async function frisbee() {
  stopRub(); actions(); busy = true; say("Fang das Frisbee! 🥏", 3000);
  $("things").insertAdjacentHTML("beforeend", '<g id="frisbee"><text font-size="40" text-anchor="middle">🥏</text></g>');
  $("frisbee").animate([{ transform:"translate(-30px, 400px)" }, { transform:"translate(200px, 200px) rotate(15deg)", offset:.55 }, { transform:"translate(200px, 380px)" }], { duration:1500, fill:"forwards" });
  beep(300, 500, 800); await wait(650); await anim("jump"); await wait(500);
  $("frisbee")?.remove(); busy = false; add("fun", 15); add("water", -4); add("energy", -3);
  say("Gefangen! Nochmal! 🎉"); float("💖"); render(); save();
}
async function friends() {
  stopRub(); actions(); busy = true; say("Schau, meine Freunde Bello und Luna! 🐕", 5000);
  const dogs = [["#c9894a", "#8a5a2b", -60, 62, 1], ["#f4f4f4", "#8d8d99", 460, 338, -1]];
  dogs.forEach(([fur, spot, from, to, dir], i) => {
    $("things").insertAdjacentHTML("beforeend", `<g class="friend" id="friend${i}"><g transform="scale(${dir * 2} 2)">${miniDog(fur, spot)}</g></g>`);
    $("friend" + i).animate([{ transform:`translate(${from}px, 462px)` }, { transform:`translate(${to}px, 462px)`, offset:.25 },
      { transform:`translate(${to}px, 440px)`, offset:.4 }, { transform:`translate(${to}px, 462px)`, offset:.55 },
      { transform:`translate(${to}px, 462px)`, offset:.75 }, { transform:`translate(${from}px, 462px)` }], { duration:5000, fill:"forwards" });
  });
  await wait(1500); beep(400, 600, 400); await anim("jump"); float("💖"); float("🐾"); await wait(600); await anim("spin"); await wait(2200);
  document.querySelectorAll(".friend").forEach(f => f.remove());
  busy = false; add("fun", 30); say("Das war schön. Hunde brauchen Freunde! 💜", 4000); render(); save();
}
function sniff() {
  const winner = Math.floor(Math.random() * 3);
  const places = [[55, 262], [150, 284], [248, 262]].map(([x, y], i) => [x, y, "🌿", i]);
  spots(places, "Wo ist der Knochen? Tipp die Büsche an!", ([, , , i]) => {
    if (i === winner) { float("🦴"); beep(523, 659, 784, 1047); say("Da ist der Knochen! 🦴", 600000); } else beep(220);
  }, "Gut geschnüffelt! 👃");
}
const dig = () => {
  const find = ["🦴 einen alten Knochen", "🎾 einen Tennisball", "⭐ einen goldenen Stern", "🧦 eine verlorene Socke", "🌰 eine Nuss"][Math.floor(Math.random() * 5)];
  care({ id:"bDig", tool:"🐾", text:"Buddel im gelben Kreis!", zone:"patch", step:26, float:"❄️", sound:200, result:`Gefunden: ${find}!` });
  patch(332, 442, 46, 20, "#8a5a2b");
};
const tug = () => care({ id:"bTug", tool:"🧶", text:"Zieh am Spielzeug hin und her!", zone:"dog", step:40, float:"💨", sound:260,
  each:() => { add("fun", 1.5); render(); }, result:"Grrr … das macht Spaß!" });
const cuddle = () => care({ id:"bCuddle", tool:"🤗", text:"Kuschel mit mir.", float:"💖", sound:392,
  each:() => { add("fun", 1.5); render(); }, result:"Ich hab dich lieb! 💜" });
const scratch = () => care({ id:"bScratch", tool:"✋", text:"Kraul mir Bauch und Ohren.", float:"💜", sound:330,
  each:() => { add("fun", 1); render(); }, result:"Ooooh, genau da! 😌" });

/* ---------- Was ein Hund zu Hause noch braucht ---------- */
const paws = () => care({ id:"bPaws", tool:"🧽", text:"Wisch meine Pfoten sauber.", zone:"dog", step:30, float:"💧", sound:600,
  each:() => { add("clean", 1); render(); }, result:"Saubere Pfoten, sauberes Haus!" });
const cleanBowl = () => {
  care({ id:"bBowl", tool:"🧽", text:"Putz meinen Napf.", zone:"patch", step:20, float:"✨", sound:900,
    each:() => {}, result:"Der Napf glänzt! Frisches Wasser schmeckt besser." });
  patch(295, 448, 50, 26, "#bfe6ff");
};
const STORIES = ["Es war einmal ein kleiner Hund, der den Mond anbellte. Der Mond lächelte zurück.",
  "Mimy fand im Schnee einen Stern. Sie brachte ihn dem Weihnachtsmann und bekam einen Knochen.",
  "Eine schwarze Katze und ein Shih Tzu wurden beste Freunde. Seitdem teilen sie sich den Teppich."];
const story = () => { S.story = ((S.story || 0) + 1) % STORIES.length; say("📖 " + STORIES[S.story], 9000); beep(392, 330, 262); add("fun", 8); render(); save(); };
const teddy = () => {
  if ($("teddy")) { $("teddy").remove(); return say("Der Teddy macht auch Pause."); }
  $("things").insertAdjacentHTML("beforeend", '<text id="teddy" x="325" y="372" font-size="52" text-anchor="middle">🧸</text>');
  say("Mein Teddy! Jetzt schlafe ich besser.", 4000); anim("jump"); add("fun", 8); render(); save();
};

/* ---------- Hunde-Sport: ein Hund braucht Bewegung für Körper und Kopf ---------- */
SCENES.agility = { back: sky("#7fb2e6", "#e2f1ff", "sportsky") +
  `<path d="M-200 345 Q60 270 200 335 Q330 280 600 340 V380 H-200 Z" fill="#cfe3f3"/><rect x="-200" y="365" width="800" height="210" fill="#f4f9ff"/>
   <path d="M-200 425 H600 V478 H-200 Z" fill="#d5e2ee"/>${xmasTree(52, 372, 120)}${xmasTree(345, 368, 140)}` +
  sign(200, 215, 170, "Hunde-Sport", "#c9182f") + lights(120), front:"" };

const prop = html => $("things").insertAdjacentHTML("beforeend", `<g class="prop">${html}</g>`);
const clearProps = () => document.querySelectorAll(".prop").forEach(p => p.remove());
const hop = (ms = 900) => $("dog").animate([{ transform:"none" }, { transform:"translateY(-120px) rotate(-8deg)" }, { transform:"none" }], { duration:ms, easing:"ease-in-out" });

const COURSE = {
  async hurdle() {
    say("Spring über die Hürde!", 3000);
    prop('<path d="M178 462 v-48 M232 462 v-48" stroke="#6b3f1d" stroke-width="8"/><path d="M178 420 h54 M178 436 h54" stroke="#e0314b" stroke-width="7"/>');
    await walkTo(-20, 700); face(false); beep(400, 600, 900); hop(1300); await walkTo(210, 1300);
  },
  async slalom() {
    say("Slalom! Rechts, links, rechts …", 3000);
    prop([70, 150, 230, 310].map((x, i) => `<path d="M${x} 466 v-66" stroke="${i % 2 ? "#7b3fbf" : "#e0314b"}" stroke-width="8" stroke-linecap="round"/>`).join(""));
    await walkTo(-20, 700);
    $("dog").animate([0, -22, 14, -22, 14, -22, 0].map(y => ({ transform:`translateY(${y}px)` })), { duration:2400 });
    for (let i = 0; i < 4; i++) setTimeout(() => beep(500 + i * 120), i * 550);
    await walkTo(220, 2400);
  },
  async tunnel() {
    say("Ab durch den Tunnel!", 3000);
    await walkTo(-30, 700);
    prop('<path d="M105 468 V420 Q105 362 160 362 H250 Q305 362 305 420 V468 Z" fill="#7b3fbf" stroke="#1d1424" stroke-width="4"/>' +
      [150, 195, 240].map(x => `<path d="M${x} 364 V468" stroke="#5a2a92" stroke-width="5"/>`).join(""));
    beep(300, 250, 200); await walkTo(230, 2400);
  },
  async sled() {
    say("Schlittenfahrt! Huiiii! 🛷", 3000);
    moveDog(250, 260, .65, 0); face(true);
    prop('<g id="sled"><path d="M-70 0 H62 M-70 0 q-16 -4 -12 -22 M-52 -16 v16 M44 -16 v16" fill="none" stroke="#6b3f1d" stroke-width="7" stroke-linecap="round"/><rect x="-66" y="-24" width="128" height="10" rx="4" fill="#c9182f" stroke="#1d1424" stroke-width="3"/></g>');
    $("sled").animate([{ transform:"translate(348px, 464px)" }, { transform:"translate(52px, 464px)" }], { duration:2600, fill:"forwards", easing:"ease-in-out" });
    await wait(50); moveDog(-46, 260, .65, 2600); beep(523, 659, 784, 1047, 784, 1047); await wait(2800);
  },
  async shake() {
    say("Brrr, Schnee im Fell! Schüttel, schüttel!", 3000);
    $("dog").animate([-7, 7, -9, 9, -9, 9, -6, 6, 0].map(a => ({ transform:`rotate(${a}deg)` })), { duration:1400 });
    for (let i = 0; i < 9; i++) { float("❄️"); beep(200 + i % 2 * 60); await wait(150); }
  },
  async drink() {
    say("Trinkpause! Nach dem Sport braucht ein Hund Wasser.", 3000);
    prop('<ellipse cx="288" cy="450" rx="34" ry="9" fill="#4fb3ff" stroke="#1d1424" stroke-width="3"/><path d="M254 450 l8 18 h52 l8 -18" fill="#e0314b" stroke="#1d1424" stroke-width="3"/>');
    await walkTo(120, 900); face(false); $("dog").classList.add("eating");
    for (let i = 0; i < 6; i++) { beep(700); await wait(300); }
    $("dog").classList.remove("eating"); add("water", 25); add("potty", -8);
  }
};
async function sport(...names) {
  busy = true;
  for (const n of names) { clearProps(); await COURSE[n](); add("fun", 8); add("energy", -2); render(); }
  if (names.length > 1) { clearProps(); say("🏆 Ganzer Parcours geschafft! Mimy ist Siegerin!", 5000); float("🏆"); beep(523, 659, 784, 1047); await anim("jump"); }
  await walkTo(102, 600); face(false); clearProps(); busy = false; save(); render();
}
function catchFlakes() {
  if ($("things").querySelector(".catch")) return;
  say("Fang die Schneeflocken! Tipp sie an.", 600000);
  for (let i = 0; i < 8; i++)
    prop(`<text class="catch" x="${35 + Math.random() * 330}" y="${190 + Math.random() * 170}" font-size="38" text-anchor="middle" style="cursor:pointer">❄️</text>`);
  $("things").querySelectorAll(".catch").forEach(f => f.onpointerdown = e => {
    e.stopPropagation(); f.parentNode.remove(); float("✨", e.clientX, e.clientY); beep(1200); hop(500);
    if (!$("things").querySelector(".catch")) { sayUntil = 0; say("Alle gefangen! ❄️", 3000); add("fun", 15); render(); save(); }
  });
}

/* ---------- Gute Nacht ---------- */
async function lullaby() {
  say("🎵 La, le, lu … schlaf schön, kleine Mimy.", 5000);
  for (const f of [392, 392, 440, 392, 523, 494, 392, 330]) { beep(f); float("🎵"); await wait(420); }
  add("fun", 6); render(); save();
}
function nightLight() {
  if ($("nightlight")) { $("nightlight").remove(); return say("Nachtlicht aus."); }
  $("things").insertAdjacentHTML("beforeend", '<g id="nightlight"><circle cx="66" cy="320" r="46" fill="#ffe27a" opacity=".35"/><text x="66" y="336" font-size="44" text-anchor="middle">🌙</text></g>');
  say("Das Nachtlicht leuchtet. Keine Angst im Dunkeln!", 4000); beep(660);
}

/* ---------- Start ---------- */
$("tasks").remove();
const start = room;
for (const k in ROOMS) $("go-" + k).style.display = FLOORS[floorOf(start)].rooms.includes(k) ? "" : "none";
looks();
goto(start, true);
