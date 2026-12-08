"use strict";
/* Mimys Verstand: Wünsche, Lieblingsessen und logische Folgen.
   Ergänzt Funktionen aus game.js und extra.js und wird deshalb zuletzt geladen. */

const FAVORITES = ["fish", "chicken", "banana", "pumpkin", "carrot", "apple", "wet", "rice"];
const favorite = () => FAVORITES[S.dayNo % FAVORITES.length];
const wearsBody = () => S.worn.some(k => SHOP[k] && SHOP[k].slot === "body");

/* Was ist jetzt am wichtigsten? Ergibt Text, Raum und den passenden Knopf. */
function wish() {
  const n = S.needs, w = (text, to, button) => ({ text, to, button });
  const open_ = k => (S.done[k] || 0) < TASKS[k].goal;
  const here = (...rooms) => rooms.includes(room) ? room : rooms[0];

  if (S.mess && room !== "park") return w("Ups, ein Malheur! Wischst du es weg?", room, "bWipe");
  if (S.poop) return w("Bitte räum mein Häufchen weg.", "park", "bBag");
  if (n.potty < 30) return w("Ich muss ganz dringend raus!", "park", "bBusiness");
  if (S.wet) return w("Ich bin klatschnass. Trockne mich ab!", here("bath", "pool"), "bDry");
  if (room === "park" && !wearsBody()) return w("Brr, es schneit! Zieh mir etwas Warmes an.", "closet", "item-sweater");
  if (n.energy < 25) return w("Ich kann kaum noch stehen. Bett, bitte!", "bed", "bSleep");
  if (n.food < 45) return w(`Ich habe Hunger. Heute am liebsten ${FOODS[favorite()].name}!`, "kitchen", "food-" + favorite());
  if (n.water < 45) return w("Ich habe Durst.", "kitchen", "food-water");
  if (n.teeth < 45) return w("Meine Zähne müssen geputzt werden.", "bath", "bTeeth");
  if (n.clean < 45) return w("Ich bin schmutzig. Ab in die Wanne!", "bath", "bShower");

  // Alles Dringende erledigt: jetzt die Tagesaufgaben
  if (open_("food") && n.food <= 85) return w(`Frühstück? Ich träume von ${FOODS[favorite()].name}.`, "kitchen", "food-" + favorite());
  if (open_("water") && n.water <= 85) return w("Gibst du mir frisches Wasser?", "kitchen", "food-water");
  if (open_("teeth") && n.teeth <= 85) return w("Putzen wir meine Zähne?", "bath", "bTeeth");
  if (open_("wash") && n.clean <= 85) return w("Bürstest du mein Fell?", "bath", "bFur");
  if (open_("walk")) return w("Gehen wir an der Leine spazieren?", "park", "bLeash");
  if (open_("focus")) return w("Jetzt will ich mit dir knobeln!", here("living", "pool"), room === "pool" ? "bPop" : "bBone");
  if (dayTime() === "evening") return w("Es ist Abend und alles ist geschafft. Ich bin müde.", "bed", "bSleep");
  if (n.fun < 60) return w("Mir ist langweilig. Tanzen wir?", "living", "bDance");
  return w("Mir geht es richtig gut. Danke, dass du an alles denkst! 💜", room, null);
}

const baseIdle = idleText;
idleText = () => {
  if (S.sleeping) return baseIdle();
  const w = wish();
  return w.to !== room ? `${w.text} 👉 Tipp hier!` : w.text;
};

$("bubble").onclick = () => {
  if (S.sleeping || busy) return;
  const w = wish();
  sayUntil = 0;
  if (w.to !== room) goto(w.to); else render();
};

/* Der passende Knopf und Raum leuchten */
const baseRender = render;
render = () => {
  baseRender();
  const w = S.sleeping ? null : wish();
  document.querySelectorAll(".hint").forEach(e => e.classList.remove("hint"));
  for (const k in ROOMS) $("go-" + k).classList.toggle("alert", !!w && w.button && w.to === k && k !== room);
  if (w && w.button && w.to === room) $(w.button)?.classList.add("hint");
  $("drops").style.display = S.wet ? "" : "none";
  $("room").classList.toggle("sleeping", S.sleeping);
};

/* ---------- Essen mit Köpfchen ---------- */
const baseEat = eat;
eat = async key => {
  const f = FOODS[key];
  if (f.bad || key === "water") return baseEat(key);
  if (S.treatDay !== S.dayNo) { S.treatDay = S.dayNo; S.treats = 0; }
  if (key === "biscuit" && S.treats >= 2) return say("Zwei Leckerli reichen für heute. Sonst werde ich zu dick!", 4000);
  if (key === S.lastFood && key !== favorite() && S.needs.food <= 85) {
    S.lastFood = null;
    return say("Schon wieder das Gleiche? Gib mir bitte Abwechslung.", 4000);
  }
  const before = S.needs.food;
  await baseEat(key);
  if (S.needs.food <= before) return;                 // war schon satt
  S.lastFood = key;
  if (key === "biscuit") S.treats++;
  add("teeth", -8);                                   // nach dem Essen: Zähne putzen
  if (key === favorite()) { add("fun", 15); S.coins += 5; say(`Mein Lieblingsessen! Du kennst mich so gut. +5 💰`, 4000); float("💖"); float("💖"); }
  render(); save();
};

/* ---------- Nass werden und abtrocknen ---------- */
$("front-dog").insertAdjacentHTML("beforeend",
  `<g id="drops" style="display:none" font-size="22">${[[92,92],[196,80],[120,205],[188,225],[72,160],[222,170]].map(([x, y]) => `<text x="${x}" y="${y}">💧</text>`).join("")}</g>`);

function dry() {
  if (!S.wet) return say("Ich bin schon trocken.");
  startRub({ button:"bDry", zone:"dog", step:35, count:12, tool:"🧺", text:"Rubbel mich trocken!",
    each:e => { float("✨", e.clientX, e.clientY); beep(700); },
    done:() => { S.wet = false; say("Kuschelig trocken! Danke."); anim("spin"); save(); render(); } });
}

const baseActions = actions;
actions = () => {
  baseActions();
  const box = $("actions");
  if (room === "living") box.children[3]?.setAttribute("id", "bBone");
  if (room === "pool" || (room === "bath" && S.wet)) {
    const b = document.createElement("button");
    b.id = "bDry"; b.innerHTML = "<span>🧺</span>Abtrocknen";
    b.onclick = () => { if (!busy) dry(); };
    box.appendChild(b);
    box.style.setProperty("--cols", room === "pool" ? 6 : box.children.length);
  }
};

const baseShower = shower;
shower = () => baseShower();
const baseGoto = goto;
goto = (next, force) => {
  if (!force && S.wet && (next === "park" || next === "bed")) return say("Nass gehe ich nicht! Erst abtrocknen, sonst erkälte ich mich.", 4000);
  baseGoto(next, force);
  if (room === "pool") { S.wet = true; render(); }
};

/* Duschen trocknet am Ende selbst ab, Spielen draußen macht schmutzig */
const baseTask = task;
task = id => {
  if (id === "wash") S.wet = false;
  if (id === "walk") add("clean", -12);
  baseTask(id);
};

/* Am Abend darf sie immer ins Bett */
const baseSleep = goSleep;
goSleep = () => {
  if (dayTime() === "evening") S.needs.energy = Math.min(S.needs.energy, 70);
  baseSleep();
};

$("room").dataset.room = room;
actions();
render();
