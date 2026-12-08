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
const price = cost => {
  if (S.coins < cost) { say(`Das kostet ${cost} 💰. Du hast ${S.coins}. Spielen oder Spazieren bringt Münzen!`, 4000); return false; }
  S.coins -= cost; save(); render(); return true;
};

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
const furAge = () => S.dayNo - S.cutDay;                      // 0 = frisch geschnitten, ab 3 Tagen wieder lang
const nailsLong = () => S.dayNo - S.nailDay >= 3;
const CLAWS = [103, 118, 133, 167, 182, 197];
function looks() {
  const age = furAge(), g = $("longfur");
  g.innerHTML = age >= 1 ? LONG : "";
  g.style.opacity = age >= 3 ? 1 : .45;
  $("hairstyle").innerHTML = HAIRSTYLES[S.style || 0].svg();
  $("claws").innerHTML = nailsLong() ? CLAWS.map(x => `<path class="claw" d="M${x-3} 279 q3 13 7 10 q-1 -5 -1 -10 z" fill="#3a2a2a" stroke="#f4eef0" stroke-width="1.5"/>`).join("") : "";
}

/* ---------- Räume und Etagen ---------- */
Object.assign(ROOMS, {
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
  out:    { label:"🌲 Raus",        rooms:["park", "bus"] },
  town:   { label:"🏙️ Stadt",       rooms:["salon", "vet"] }
};
const TRIPS = ["paris", "london"];
const OUTSIDE = ["park", "bus", "paris", "london"];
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
    salon: [["🧼", "Waschen 10💰", () => price(10) && washTool("soap", "salon"), "bSalonWash"], ["✂️", "Schneiden 15💰", salonCut, "bCut"],
            ["💇", "Frisieren 8💰", salonStyle, "bStyle"], ["💨", "Föhnen 5💰", salonBlow, "bBlow"]],
    vet:   [["🩺", "Abhorchen", () => vet("heart"), "bHeart"], ["⚖️", "Wiegen", () => vet("weigh"), "bWeigh"], ["💉", "Impfen 12💰", () => vet("shot"), "bShot"],
            ["👂", "Ohren putzen", () => vet("ears"), "bEars"], ["💊", "Wurmkur 8💰", () => vet("worm"), "bWorm"]],
    bus:   [["🗼", "Nach Paris 20💰", () => travel("paris"), "bParis"], ["🎡", "Nach London 20💰", () => travel("london"), "bLondon"]],
    paris: [["📸", "Foto machen", photo, "bPhoto"], ["🥖", "Hunde-Crêpe 6💰", () => snack("🥞", "Oh là là, lecker!"), "bSnack"], ["🎀", "Souvenir", () => dress("beret"), "bSouvenir"], ["🚌", "Nach Hause", () => travel("bus"), "bHome"]],
    london:[["📸", "Foto machen", photo, "bPhoto"], ["🍪", "Hunde-Keks 6💰", () => snack("🍪", "Very tasty!"), "bSnack"], ["🎩", "Souvenir", () => dress("tophat"), "bSouvenir"], ["🚌", "Nach Hause", () => travel("bus"), "bHome"]]
  };
  if (lists[room]) return fill(lists[room]);

  prevActions();
  const box = $("actions"), more = list => list.forEach(a => box.appendChild(button(a)));
  if (room === "living") {
    more([["📺", tvChannel ? "Programm wechseln" : "Fernseher an", zap, "bTv"], ["🛋️", couch ? "Aufstehen" : "Auf dem Sofa chillen", chill, "bCouch"], ["🦴", "Kauknochen", chew, "bChew"]]);
    box.style.setProperty("--cols", 4);
  }
  if (room === "kitchen") {
    for (const b of box.querySelectorAll('[id^="food-"]')) {
      const k = b.id.slice(5);
      if (k in PRICES) b.insertAdjacentHTML("beforeend", `<em class="stock">${S.pantry[k] || 0}</em>`);
    }
    box.prepend(button(["🛒", "Einkaufen", market, "bMarket"]));
  }
  if (room === "styling") { more([["🐾", "Nägel schneiden", trimNails, "bNails"], ["💇", "Frisur", homeStyle, "bHomeStyle"]]); box.style.setProperty("--cols", 5); }
};

/* ---------- Waschen, Zähne, Bürsten: ohne Zähler ---------- */
function finishRub() {
  const r = rub;
  stopRub();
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

/* ---------- Hundesalon ---------- */
function salonCut() {
  if (furAge() === 0) return say("Mein Fell ist schon ganz frisch geschnitten.");
  if (!price(15)) return;
  begin({ button:"bCut", zone:"dog", step:30, tool:"✂️", text:"Schneide mein Fell. Schnipp, schnapp!",
    each:e => { float(rub.n % 2 ? "〰️" : "✂️", e.clientX, e.clientY); beep(1100, 900); if (rub.n > 5) $("longfur").style.opacity = Math.max(0, 1 - rub.n / 20); },
    done:n => {
      if (!n) { S.coins += 15; return say("Wir haben noch nichts geschnitten. Geld zurück."); }
      S.cutDay = S.dayNo; looks(); save(); anim("spin"); say("Neuer Haarschnitt! In 3 Tagen ist es wieder lang.", 5000);
    } });
}
function salonStyle() { if (price(8)) homeStyle(); }
async function salonBlow() {
  if (!price(5)) return;
  busy = true; S.wet = false; say("Brrrumm … der Föhn! 💨", 3000);
  for (let i = 0; i < 8; i++) { float("💨"); beep(180, 190); await wait(280); }
  busy = false; add("clean", 8); say("Flauschig wie eine Wolke! ☁️"); render(); save();
}

/* ---------- Tierarzt ---------- */
async function vet(what) {
  const cost = { shot:12, worm:8 }[what];
  if ((what === "shot" || what === "worm") && S[what + "Day"] && S.dayNo - S[what + "Day"] < 7) return say("Das haben wir diese Woche schon gemacht. Du passt gut auf!", 4000);
  if (cost && !price(cost)) return;
  busy = true;
  if (what === "heart") { say("Bumm-bumm … Bumm-bumm …", 4000); for (let i = 0; i < 4; i++) { float("❤️"); beep(120, 100); await wait(600); } say("Das Herz klingt super!"); }
  if (what === "weigh") say(`Mimy wiegt ${(4 + S.needs.food / 100).toFixed(1).replace(".", ",")} kg. ${S.needs.food > 90 ? "Nicht überfüttern!" : "Genau richtig."}`, 5000);
  if (what === "shot") { S.shotDay = S.dayNo; float("💉"); say("Autsch … schon vorbei. Ich war tapfer! 🏅", 5000); beep(500, 700, 900); }
  if (what === "ears") { say("Hihi, das kitzelt am Ohr!", 3000); for (let i = 0; i < 3; i++) { float("✨"); beep(800); await wait(300); } add("clean", 5); }
  if (what === "worm") { S.wormDay = S.dayNo; float("💊"); say("Mit einem Leckerli schmeckt es gar nicht so schlimm.", 5000); }
  busy = false; anim("jump"); render(); save();
}

/* ---------- Bus nach Paris und London ---------- */
async function travel(to) {
  if (to !== "bus" && !price(20)) return;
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
  if (!price(6)) return;
  add("food", 15); add("fun", 10); add("potty", -10); float(icon); say(text); anim("jump"); beep(523, 784); render(); save();
}

/* ---------- Supermarkt und Vorrat ---------- */
const PRICES = { dry:3, wet:4, chicken:6, carrot:2, apple:2, biscuit:3, fish:7, pumpkin:3, banana:2, rice:3 };
function market() {
  open(`<h2>🛒 Supermarkt</h2><p>Du hast <b>${S.coins} 💰</b></p>` + Object.entries(PRICES).map(([k, cost]) =>
    `<div class="row"><span style="font-size:24px">${FOODS[k].icon}</span><span class="t">${FOODS[k].name}<br><small>Zuhause: ${S.pantry[k] || 0}</small></span><button data-buy="${k}">${cost} 💰</button></div>`).join(""), "Fertig");
  $("panel").querySelectorAll("[data-buy]").forEach(b => b.onclick = () => {
    const k = b.dataset.buy;
    if (S.coins < PRICES[k]) return beep(200, 150);
    S.coins -= PRICES[k]; S.pantry[k] = (S.pantry[k] || 0) + 1; beep(988, 1319);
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
  } else if (kind < .8) {
    const keys = Object.keys(PRICES).sort(() => Math.random() - .5).slice(0, 3);
    keys.forEach(k => S.pantry[k] = (S.pantry[k] || 0) + 2);
    icon = "🧺"; text = "Ein Futterkorb: " + keys.map(k => "2× " + FOODS[k].name).join(", ");
  } else {
    const coins = 20 + Math.floor(Math.random() * 30);
    S.coins += coins; icon = "💰"; text = `<b>${coins} Münzen</b>!`;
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

/* ---------- Start ---------- */
$("tasks").remove();
const start = room;
for (const k in ROOMS) $("go-" + k).style.display = FLOORS[floorOf(start)].rooms.includes(k) ? "" : "none";
looks();
goto(start, true);
