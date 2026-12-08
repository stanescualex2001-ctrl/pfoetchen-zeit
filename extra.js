"use strict";
/* Whirlpool, Spaziergang an der Leine, Geschenk, Tanzen und Schneemann. Benutzt die Funktionen aus game.js. */

/* ---------- Tageszeit: je mehr erledigt ist, desto später wird es ---------- */
function dayTime() {
  if (S.sleeping) return "night";
  const done = Object.entries(TASKS).reduce((sum, [k, t]) => sum + Math.min(S.done[k] || 0, t.goal), 0);
  return done < 3 ? "morning" : done < 6 ? "noon" : "evening";
}
const TIMES = { morning:"🌅 Morgen", noon:"☀️ Mittag", evening:"🌆 Abend", night:"🌙 Nacht" };

/* ---------- Schnee ---------- */
for (let i = 0; i < 35; i++) {
  const f = document.createElement("i");
  f.textContent = "❄";
  f.style.cssText = `left:${Math.random() * 100}%;font-size:${7 + Math.random() * 11}px;animation-duration:${5 + Math.random() * 6}s;animation-delay:-${Math.random() * 10}s`;
  $("snow").appendChild(f);
}

/* ---------- Musik (eigene kleine Melodie) ---------- */
const jingle = () => beep(659, 784, 880, 784, 659, 784, 1047, 880, 784, 659, 587, 659, 784, 1047, 988, 1047);

/* ---------- Wohnzimmer ---------- */
function openGift() {
  if (S.giftDay === S.dayNo) return say("Morgen gibt es ein neues Geschenk! 🎁");
  S.giftDay = S.dayNo;
  const coins = 8 + Math.floor(Math.random() * 18);
  S.coins += coins; add("fun", 10);
  save(); render(); anim("spin"); beep(523, 659, 784, 1047);
  open(`<div class="big">🎁</div><h2>Frohe Weihnachten!</h2><p>Im Geschenk waren <b>${coins} 💰</b>.</p>`, "Danke!");
}
async function dance() {
  if (S.needs.energy < 20) return say("Zu müde zum Tanzen.");
  busy = true; say("🎵 Tanz mit mir! 🎵", 4000); jingle();
  for (let i = 0; i < 6; i++) setTimeout(() => float(["🎵", "🎶", "✨"][i % 3]), i * 500);
  await anim("dance", 3500);
  busy = false; add("fun", 12); add("energy", -5); render(); save();
}

/* ---------- Whirlpool ---------- */
const POOL_LIGHTS = ["#46c8e8", "#9b5de5", "#ff6fae", "#5fd98a", "#ff6b6b"];
const pool = { bubbles:true, duck:false, light:0 };
let popping = 0;

function poolScene() {
  const color = POOL_LIGHTS[pool.light];
  $("water").setAttribute("fill", color); $("water-front").setAttribute("fill", color);
  let html = "";
  if (pool.bubbles) for (let i = 0; i < 26; i++)
    html += `<circle class="bubble" style="animation-delay:-${(i * .37 % 1.8).toFixed(2)}s" cx="${50 + i * 71 % 300}" cy="${392 + i * 13 % 18}" r="${3 + i % 5 * 1.6}" fill="#fff" opacity=".85"/>`;
  for (let i = 0; i < 6; i++) html += `<ellipse class="steam" style="animation-delay:-${i * .8}s" cx="${60 + i * 58}" cy="350" rx="16" ry="9" fill="#fff"/>`;
  if (pool.duck) html += '<text class="duck" x="318" y="402" font-size="40" text-anchor="middle">🦆</text>';
  $("things").innerHTML = html;
}
const poolToggle = key => {
  if (key === "light") pool.light = (pool.light + 1) % POOL_LIGHTS.length;
  else pool[key] = !pool[key];
  poolScene(); actions(); beep(key === "duck" ? 900 : 600, 700);
  add("fun", 2);
  say(key === "duck" && pool.duck ? "Quak! Meine Ente! 🦆" : "Ahhh, schön warm … (Nur im Spiel: Echte Hunde dürfen nicht in den Whirlpool.)", 4000);
};
function relax() { jingle(); add("fun", 10); add("energy", 4); float("💜"); float("♨️"); say("Das ist wie Wellness! 😌", 4000); render(); }

/* Seifenblasen zerplatzen: ein Konzentrationsspiel */
function popGame() {
  if (popping) return;
  popping = 1;
  say("Tipp 10 Blasen an, aber keine roten! 🫧".replace("🫧", ""), 20000);
  let hits = 0;
  const timer = setInterval(() => {
    if (room !== "pool") return end(false);
    const b = document.createElement("button"), bad = Math.random() < .25;
    b.className = "pop" + (bad ? " bad" : "");
    b.style.left = 8 + Math.random() * 74 + "%";
    b.onpointerdown = e => {
      e.stopPropagation(); b.remove();
      if (bad) { hits = Math.max(0, hits - 2); beep(200, 160); } else { hits++; beep(700 + hits * 40); }
      say(`Blasen: ${hits} von 10`, 20000);
      if (hits >= 10) end(true);
    };
    $("room").appendChild(b);
    setTimeout(() => b.remove(), 3200);
  }, 550);
  function end(won) {
    clearInterval(timer); popping = 0;
    document.querySelectorAll(".pop").forEach(b => b.remove());
    sayUntil = 0;
    if (won) { say("Super konzentriert! 🎉"); reward(8); }
  }
}

/* ---------- Spaziergang an der Leine ---------- */
let leash = null;
const SIDE_Y = 275, SIDE_S = .65;

function startLeash() {
  if (busy) return;
  if (S.needs.energy < 20) return say("Zu müde zum Spazieren.");
  if (S.poop) return say("Erst das Häufchen wegräumen! 🛍️");
  leash = { hand:{ x:330, y:330 }, center:200, offset:0, meters:0, next:20, last:performance.now() };
  $("dogPos").style.transition = "none";
  actions();
  say("Halte die Leine mit dem Finger und zieh sie nach links oder rechts!", 6000);
  requestAnimationFrame(leashStep);
}

function leashStep(now) {
  if (!leash) return;
  const dt = Math.max(0, Math.min(.05, (now - leash.last) / 1000)); leash.last = now;
  const dx = leash.hand.x - leash.center, dir = Math.sign(dx);
  const speed = Math.max(0, Math.min(Math.abs(dx) - 55, 110)) * 1.3;
  if (speed) {
    face(dir < 0);
    leash.offset += dir * speed * dt;
    leash.meters += speed * dt / 16;
    leash.center += ((200 - dir * 45) - leash.center) * dt * 2;
    $("scroll").setAttribute("transform", `translate(${-(((leash.offset % 800) + 800) % 800)} 0)`);
  }
  $("dog").classList.toggle("walk", speed > 0);

  const left = leash.center - 150 * SIDE_S, flipped = $("side-flip").getAttribute("transform");
  $("dogPos").style.transform = `translate(${left}px, ${SIDE_Y}px) scale(${SIDE_S})`;
  dogX = left;
  const neckX = left + (flipped ? 75 : 225) * SIDE_S, neckY = SIDE_Y + 182 * SIDE_S, h = leash.hand;
  $("leash").innerHTML = `<path d="M${neckX} ${neckY} Q${(neckX + h.x) / 2} ${Math.max(neckY, h.y) + 35} ${h.x} ${h.y}" fill="none" stroke="#c9182f" stroke-width="5" stroke-linecap="round"/>
    <circle cx="${h.x}" cy="${h.y}" r="20" fill="#fff" opacity=".75"/><text x="${h.x}" y="${h.y + 11}" font-size="30" text-anchor="middle">✊</text>
    <rect x="110" y="214" width="180" height="26" rx="13" fill="#fff" stroke="#1d1424" stroke-width="2"/><rect x="112" y="216" width="${Math.min(176, leash.meters * 1.76)}" height="22" rx="11" fill="#5fd98a"/>
    <text x="200" y="232" font-size="13" font-weight="700" text-anchor="middle">${Math.floor(Math.min(100, leash.meters))} von 100 m</text>`;

  if (leash.meters >= leash.next && leash.next < 100) {
    const found = [["🎁", "Ein Geschenk!"], ["⛄", "Hallo, Schneemann!"], ["🐾", "Schnüffel … Spuren!"], ["🍪", "Mmh, es duftet nach Plätzchen!"]][leash.next / 20 - 1];
    say(found[1]); float(found[0]); beep(880, 988); S.coins += 2; leash.next += 20; render();
  }
  if (leash.meters >= 100) {
    stopLeash();
    add("fun", 30); add("energy", -12); S.coins += 8;
    say("100 Meter geschafft! Du führst mich toll. 🐾", 5000); anim("jump"); beep(523, 659, 784, 1047);
    return task("walk");
  }
  requestAnimationFrame(leashStep);
}

function stopLeash() {
  if (!leash) return;
  leash = null;
  $("leash").innerHTML = "";
  $("dog").classList.remove("walk");
  $("dogPos").style.transition = "";
  actions(); save();
}

function holdLeash(e) {
  if (!leash || (e.type === "pointermove" && e.pointerType === "mouse" && !e.buttons)) return;
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform($("stage").getScreenCTM().inverse());
  leash.hand = { x:Math.max(30, Math.min(370, p.x)), y:Math.max(260, Math.min(430, p.y)) };
}
$("room").addEventListener("pointerdown", holdLeash);
$("room").addEventListener("pointermove", holdLeash);

/* Leute und Katze antippen */
$("back").addEventListener("pointerdown", e => {
  const who = e.target.closest("[data-say]");
  if (!who || leash || busy) return;
  const cat = who.classList.contains("cat");
  say(who.dataset.say);
  cat ? beep(880, 660) : beep(660, 880);
  anim("jump");
});

/* ---------- Schneemann bauen ---------- */
let snowParts = 0;
const SNOW = [
  '<circle cx="330" cy="440" r="26" fill="#fff" stroke="#8aa3bd" stroke-width="3"/>',
  '<circle cx="330" cy="403" r="18" fill="#fff" stroke="#8aa3bd" stroke-width="3"/>',
  '<circle cx="330" cy="375" r="13" fill="#fff" stroke="#8aa3bd" stroke-width="3"/>',
  '<path d="M330 376 l16 4 -16 4z" fill="#ff8a1f"/><circle cx="325" cy="371" r="2.5"/><circle cx="335" cy="371" r="2.5"/><rect x="320" y="348" width="20" height="15" fill="#1d1424"/><rect x="314" y="361" width="32" height="4" fill="#1d1424"/>'
];
function buildSnowman() {
  if (busy) return;
  if (snowParts >= SNOW.length) return say("Unser Schneemann ist fertig! ⛄");
  $("things").insertAdjacentHTML("beforeend", SNOW[snowParts++]);
  beep(300 + snowParts * 120);
  if (snowParts < SNOW.length) return say(["Eine große Kugel!", "Noch eine!", "Jetzt fehlt das Gesicht."][snowParts - 1]);
  add("fun", 15); S.coins += 5; say("Toller Schneemann! ⛄"); anim("jump"); beep(659, 784, 1047); render(); save();
}

/* ---------- Start ---------- */
$("mute").onclick = () => { S.mute = !S.mute; render(); save(); };

function welcome() {
  open(`<h2>🐾 Willkommen!</h2>
    <p>Eine kleine Shih-Tzu-Hündin sucht ein Zuhause. Wie soll sie heißen?</p>
    <input id="name" maxlength="14" placeholder="z. B. Luna, Mila, Bella" autocomplete="off">
    <button class="btn red" id="start">Ich kümmere mich um sie!</button>`, null);
  $("start").onclick = () => {
    const name = $("name").value.trim();
    if (!name) return $("name").focus();
    S.name = name; S.last = Date.now(); close(); save();
    say(`Hallo! Ich bin ${name}. 💜`); anim("jump"); beep(523, 659, 784);
  };
}

if (!S.xmas) {                       // Geschenk zu Weihnachten, wie auf dem Foto
  S.xmas = true;
  S.owned = [...S.owned, "santa"];
  S.worn = [...S.worn.filter(k => SHOP[k] && SHOP[k].slot !== "head"), "santa"];
}
wear();
goto(S.sleeping ? "bed" : "living", true);
tick();
if (!S.name) welcome();
setInterval(tick, 1000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) tick(); });
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js");
