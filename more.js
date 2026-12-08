"use strict";
/* Entdecken: 30 Sachen, die Hunden guttun, und 200 weitere Erlebnisse mit Mimy.
   Jede Zeile ist "Bild|Name|was passiert". */

const GOOD = `
💧|Frisches Wasser|Sauberes Wasser muss immer bereitstehen, am besten täglich neu.|water
🥣|Feste Futterzeiten|Zur gleichen Zeit füttern beruhigt den Bauch.|food
⚖️|Richtige Portion|Zu viel Futter macht dick und schwer.|food
🚶|Täglich raus|Mehrere kurze Runden sind für kleine Hunde ideal.|fun
👃|Schnüffeln lassen|Schnüffeln ist Zeitunglesen für Hunde und macht angenehm müde.|fun
😴|Viel Schlaf|Hunde schlafen 12 bis 14 Stunden. Dann bitte nicht wecken.|energy
🛏️|Eigener Ruheplatz|Ein Platz, an dem niemand stört, gibt Sicherheit.|energy
🦷|Zähne pflegen|Tägliches Putzen mit Hundezahnpasta verhindert Zahnstein.|teeth
🖌️|Fell bürsten|Beim Shih Tzu jeden Tag, sonst verfilzt es.|clean
👀|Augen säubern|Mit einem weichen, feuchten Tuch vorsichtig abwischen.|clean
👂|Ohren kontrollieren|Rot oder riecht es? Dann zum Tierarzt.|clean
🐾|Pfoten ansehen|Steinchen, Salz oder Schnee zwischen den Zehen entfernen.|clean
✂️|Krallen kurz halten|Zu lange Krallen tun beim Laufen weh.|clean
🩺|Jährlicher Check|Der Tierarzt findet Probleme, bevor sie wehtun.|fun
💉|Impfschutz|Impfungen schützen vor gefährlichen Krankheiten.|fun
💊|Gegen Würmer|Regelmäßig prüfen oder entwurmen, so wie der Tierarzt rät.|fun
🔍|Zecken suchen|Nach dem Spaziergang das Fell durchsehen.|clean
📛|Marke und Chip|So findet Mimy nach Hause, falls sie wegläuft.|fun
🎓|Mit Lob üben|Belohnen wirkt, Schimpfen macht Angst.|fun
🕐|Kurz trainieren|Fünf Minuten am Tag sind besser als eine lange Stunde.|fun
🐕|Hundefreunde|Andere freundliche Hunde treffen ist wichtig.|fun
🤲|Sanft streicheln|Ruhiges Kraulen zeigt: Du gehörst dazu.|fun
🙅|Nein heißt Nein|Dreht sie sich weg, will sie Ruhe. Das respektieren.|energy
🧸|Kauspielzeug|Kauen beruhigt und beschäftigt.|teeth
🧠|Denkspiele|Futter suchen strengt den Kopf an und macht zufrieden.|fun
🧥|Warm im Winter|Ein kleiner Hund friert schnell, ein Mantel hilft.|energy
☀️|Schatten im Sommer|Nie im geparkten Auto lassen, auch nicht kurz.|energy
🍫|Gift fernhalten|Schokolade, Trauben, Zwiebeln und Xylit sind tabu.|food
🔇|Ruhe bei Lärm|Bei Gewitter oder Feuerwerk einen sicheren Ort anbieten.|energy
💜|Zeit schenken|Das Wichtigste: nicht lange allein lassen.|fun`;

const CATS = [
  { id:"play", icon:"🎾", name:"Spielen", move:"jump", need:"fun", list:`
🎾|Tennisball|Hol den Ball!
⚽|Fußball|Sie stupst den Ball mit der Nase.
🏀|Basketball|Der ist größer als ihr Kopf!
🥎|Softball|Weich und perfekt zum Tragen.
🏐|Volleyball|Mimy köpft ihn zurück.
🥏|Wurfscheibe|Im Sprung geschnappt!
🪀|Jo-Jo schauen|Rauf, runter, rauf … ihr Kopf geht mit.
🪁|Drachen jagen|Er fliegt, sie flitzt hinterher.
🎈|Luftballon|Vorsichtig mit der Nase hochhalten.
🧶|Wollknäuel|Alles verheddert!
🧸|Teddy tragen|Stolz marschiert sie damit herum.
🦆|Quietsche-Ente|Quiiietsch!
🐭|Spielmaus|Anschleichen und zupacken.
🚂|Spielzeugzug|Sie läuft der Eisenbahn nach.
🚗|Ferngesteuertes Auto|Erst bellen, dann jagen.
🤖|Roboter|Wer bist du denn?
🎲|Würfelspiel|Sie schubst den Würfel: eine Sechs!
📦|Karton-Höhle|Der beste Spielplatz kostet nichts.
🧦|Socken-Beute|Gib die wieder her!
👟|Schuh verstecken|Wer hat meinen Schuh?
🍂|Blätterhaufen|Mit Anlauf hinein.
⛄|Schneemann umkreisen|Zehn Runden ohne Pause.
🔴|Kugel rollen|Kleine Kugeln, große Jagd.
🌀|Kreisel|Er dreht sich, sie dreht mit.
🏓|Pingpongball|Klack, klack über den Boden.` },
  { id:"learn", icon:"🎓", name:"Tricks", move:"beg", need:"fun", list:`
🪑|Sitz|Sofort sitzt sie.
🛌|Platz|Bauch auf den Boden.
✋|Bleib|Sie wartet, ohne zu wackeln.
📣|Komm|Sie rennt direkt zu dir.
🐾|Gib Pfote|Rechte Pfote, bitte.
🙌|High Five|Klatsch!
👋|Winken|Tschüss mit der Pfote.
🔄|Dreh dich|Eine elegante Runde.
🙃|Rolle|Einmal komplett herum.
🧍|Männchen|Auf die Hinterbeine.
🤫|Leise|Psst, kein Bellen.
🗣️|Gib Laut|Wuff!
👞|Fuß|Sie läuft genau neben dir.
🚫|Pfui|Sie lässt es liegen.
🎁|Bring es|Direkt in deine Hand.
🤲|Aus|Sie gibt das Spielzeug her.
👉|Zeig mir|Sie folgt deinem Finger.
🚪|An der Tür warten|Erst du, dann sie.
🧺|Aufräumen|Spielzeug zurück in den Korb.
🔔|Glöckchen läuten|So sagt sie: Ich muss raus.
🙇|Verbeugen|Applaus!
↔️|Durch die Beine|Im Zickzack hindurch.
⏳|Leckerli-Geduld|Erst auf dein Zeichen.
🙈|Schäm dich|Pfote über die Nase.
⭐|Meisterprüfung|Alle Tricks hintereinander.` },
  { id:"food", icon:"🥕", name:"Gesunde Snacks", move:"eat", need:"food", list:`
🥕|Karottenstick|Knackig und gut für die Zähne.
🍎|Apfel ohne Kerne|Frisch und saftig.
🥒|Gurkenscheibe|Viel Wasser, wenig Kalorien.
🍌|Bananenstück|Süß, deshalb nur wenig.
🎃|Kürbis|Gut für die Verdauung.
🍉|Melone ohne Kerne|Erfrischend.
🍓|Erdbeere|Ein roter Genuss.
🥦|Brokkoli|Ein kleines Röschen gekocht.
🥔|Gekochte Kartoffel|Nie roh!
🍠|Süßkartoffel|Weich gekocht.
🍚|Reis|Schonkost bei Bauchweh.
🍗|Gekochtes Hühnchen|Ohne Knochen und Gewürze.
🦃|Putenstück|Mager und lecker.
🐟|Lachs gegart|Gut fürs glänzende Fell.
🥚|Gekochtes Ei|Ganz durchgekocht.
🥛|Naturjoghurt|Ein Löffelchen, ungesüßt.
🥬|Salatblatt|Knusprig.
🌽|Maiskörner|Ohne den Kolben!
🟢|Erbsen|Kleine grüne Kugeln.
🍐|Birne ohne Kerne|Saftig.
🍑|Pfirsich ohne Stein|Der Stein bleibt weg.
🥥|Kokosraspel|Nur eine Prise.
🧊|Eiswürfel lecken|Abkühlung.
🌿|Petersilie|Ein bisschen für frischen Atem.
🦴|Kaustange|Lange beschäftigt.` },
  { id:"trip", icon:"🗺️", name:"Ausflüge", move:"hop", need:"fun", list:`
🌲|Waldweg|Es riecht nach Harz und Abenteuer.
🏔️|Berggipfel|Oben! Was für eine Aussicht.
🏖️|Strand|Sand zwischen den Pfoten.
🌊|Meeresrauschen|Sie bellt die Wellen an.
🏞️|Bergsee|Still und klar.
🌻|Sonnenblumenfeld|Nur ihr Schwanz schaut heraus.
🌷|Tulpenwiese|Vorsichtig schnuppern.
🍁|Herbstpark|Raschel, raschel.
🏕️|Zelten|Die erste Nacht draußen.
🔥|Lagerfeuer|Mit Abstand warm.
🚣|Ruderboot|Mit Schwimmweste an Bord.
⛵|Segeltörn|Ohren im Wind.
🚂|Zugfahrt|Sie schaut aus dem Fenster.
🚠|Seilbahn|Über die Baumwipfel.
🏰|Burg besichtigen|Ein Wachhund für die Burg.
🗽|New York|Gelbe Taxis überall.
🏛️|Rom|Alte Säulen, neue Gerüche.
🗻|Japan|Kirschblüten und ein hoher Berg.
🐫|Wüste|Heiß! Schnell in den Schatten.
🐧|Südpol im Traum|Pinguine sagen Hallo.
🌋|Vulkan aus der Ferne|Beeindruckend, aber weit weg.
🏝️|Insel|Palmen und Ruhe.
🎡|Jahrmarkt|Lichter und Musik.
🐄|Bauernhof|Die Kuh ist ziemlich groß.
🌌|Sternwarte|Der Hundsstern leuchtet am hellsten.` },
  { id:"nature", icon:"🦋", name:"Begegnungen", move:"tilt", need:"fun", list:`
🦋|Schmetterling|Er landet fast auf ihrer Nase.
🐝|Biene|Abstand halten!
🐞|Marienkäfer|Ein Glücksbringer.
🐌|Schnecke|Sehr, sehr langsam.
🐸|Frosch|Quak! Sie hüpft zurück.
🐢|Schildkröte|Geduldiges Beobachten.
🦔|Igel|Nur schauen, er piekst.
🐿️|Eichhörnchen|Weg ist es, den Baum hinauf.
🐇|Hase|Zwei lange Ohren im Gras.
🦊|Fuchs|Er schaut kurz und verschwindet.
🦌|Reh|Ganz still bleiben.
🦉|Eule|Huhu in der Dämmerung.
🐦|Spatz|Er klaut einen Krümel.
🦆|Entenfamilie|Alle in einer Reihe.
🦢|Schwan|Lieber nicht zu nah.
🐟|Fisch im Teich|Blubb.
🐈|Nachbarskatze|Ein vorsichtiger Waffenstillstand.
🐎|Pferd|So ein großer Freund!
🐑|Schaf|Mäh? Wuff!
🐐|Ziege|Sie will am Halsband knabbern.
🐖|Schwein|Beide schnüffeln um die Wette.
🐓|Hahn|Kikeriki!
🦜|Papagei|Er sagt ihren Namen.
🐹|Hamster|Durch die Scheibe beobachtet.
🦥|Faultier|Das ist ja noch gemütlicher als sie.` },
  { id:"care", icon:"🛁", name:"Wellness", move:"relax", need:"clean", list:`
🛁|Schaumbad|Wolken aus Schaum.
🚿|Lauwarme Dusche|Angenehm.
🧼|Sensitiv-Shampoo|Mild für die Haut.
🧴|Pflegespülung|Kein Ziepen mehr.
💨|Leise föhnen|Auf kleiner Stufe.
🧖|Handtuch-Turban|Wie im Spa.
💆|Kopfmassage|Die Augen fallen zu.
👣|Pfotenbalsam|Weiche Ballen.
👃|Nasenbalsam|Gegen trockene Nasen.
💇|Kamm für Knoten|Von den Spitzen her.
🎀|Schleife binden|Haare aus den Augen.
💧|Augen auswischen|Wieder klarer Blick.
🌸|Blütenduft|Ganz dezent.
🕯️|Ruhiges Licht|Alles wird langsamer.
🎼|Entspannungsmusik|Tiefes Seufzen.
🧘|Hunde-Yoga|Lang strecken.
🤸|Dehnen|Vorne tief, hinten hoch.
🌡️|Wärmekissen|Wohlig warm.
❄️|Kühlmatte|Angenehm kühl.
🛋️|Kuscheldecke|Dreimal drehen, hinlegen.
📖|Vorlesestunde|Deine Stimme beruhigt.
🌧️|Regengeräusch|Draußen nass, drinnen gemütlich.
🌙|Mittagsschlaf|Nur kurz die Augen zu.
😌|Tief durchatmen|Ihr atmet zusammen.
💜|Bauch kraulen|Alle vier Pfoten in der Luft.` },
  { id:"party", icon:"🎉", name:"Feste & Kunst", move:"spin", need:"fun", list:`
🎂|Geburtstagstorte|Eine Torte aus Hundefutter.
🎉|Konfetti|Überall bunte Punkte.
🥳|Partyhut|Das Geburtstagskind.
🎁|Überraschung|Papier zerreißen ist das Beste.
🎄|Baum schmücken|Sie bewacht die Kugeln.
🎅|Nikolausbesuch|Im Stiefel steckt ein Knochen.
✨|Wunderkerze|Aus sicherer Entfernung.
🎃|Kürbisfest|Verkleidet als Kürbis.
🐣|Eiersuche|Ihre Nase findet alle.
💝|Valentinstag|Ein Herz nur für dich.
📸|Fotoshooting|Bitte lächeln!
🎨|Pfotenbild|Mit hundesicherer Farbe.
🖼️|Porträt aufhängen|Ein Kunstwerk.
🎤|Karaoke|Sie jault die hohen Töne.
🎹|Klavier|Mit der Pfote ein Akkord.
🥁|Trommeln|Bum, bum.
🎸|Gitarre|Sie legt den Kopf schief.
🎻|Geige|Ein langes Auuuu.
💃|Tanzparty|Auf den Hinterpfoten.
🎬|Filmstar|Klappe, die erste!
👑|Krönung|Königin Mimy.
🎭|Theater|Sie spielt die Heldin.
🏅|Hundeschau|Eine Medaille!
🎆|Silvester drinnen|Fenster zu, Musik an, ganz nah bei dir.
🍪|Keks-Regen|Es regnet Kekse.` },
  { id:"help", icon:"🦸", name:"Heldin", move:"hop", need:"fun", list:`
📰|Zeitung holen|Etwas angesabbert, aber da.
👡|Hausschuhe bringen|Einer reicht doch, oder?
🔑|Schlüssel finden|Ohne sie wärst du noch am Suchen.
📱|Handy suchen|Unter dem Kissen!
🧤|Handschuh retten|Aus dem Schnee gezogen.
✉️|Post bewachen|Der Briefträger ist begrüßt.
🛒|Einkauf begleiten|Sie wartet brav bei dir.
🔔|Besuch melden|Zweimal bellen, dann still.
⏰|Wecker spielen|Eine nasse Nase am Morgen.
📚|Bei Hausaufgaben|Still unter dem Tisch.
🤒|Krankenwache|Sie legt sich neben dich.
😢|Trösten|Kopf auf dein Knie.
👵|Oma besuchen|Alle strahlen.
👶|Leise beim Baby|Ganz behutsam.
🌱|Garten-Hilfe|Nicht im Beet graben!
🧹|Besen jagen|Putzen mit Begleitschutz.
🗑️|Müll liegen lassen|Starke Selbstbeherrschung.
🔦|Nachtwache|Alles sicher.
🕵️|Detektivin|Die Spur führt zur Keksdose.
🧭|Weg zeigen|Sie kennt den Heimweg.
⛑️|Rettungsübung|Gefunden!
🐕‍🦺|Assistenz üben|Ruhig an deiner Seite.
❄️|Spur im Schnee|Eine gerade Linie für dich.
🧩|Puzzle bewachen|Kein Teil geht verloren.
💌|Liebesbrief bringen|Mit Pfotenabdruck.` }
];

const parse = block => block.trim().split("\n").map(line => line.split("|"));

/* ---------- Was beim Antippen passiert ---------- */
const MOVES = {
  jump:  ["translateY(-70px)"],
  hop:   ["translateY(-45px) rotate(-7deg)", "none", "translateY(-45px) rotate(7deg)"],
  beg:   ["translateY(-34px) scale(.94, 1.1)", "translateY(-34px) scale(.94, 1.1)"],
  eat:   ["rotate(9deg) translateY(18px)", "none", "rotate(9deg) translateY(18px)", "none", "rotate(9deg) translateY(18px)"],
  tilt:  ["rotate(-13deg)", "rotate(-13deg)", "rotate(11deg)"],
  relax: ["translateY(30px) scale(1.08, .8)", "translateY(30px) scale(1.08, .8)", "translateY(30px) scale(1.08, .8)"],
  spin:  ["rotate(360deg)"]
};
const PATHS = [
  x => [[-40, 330], [x, 250], [x, 420]],
  x => [[x, -40], [x, 430], [x, 380], [x, 430]],
  x => [[440, 430], [260, 360], [x, 430]],
  x => [[x, 470], [x, 270], [x, 330]]
];
let fxRun = 0;
function experience([icon, name, text, need], cat) {
  close();
  if (S.sleeping) return say("Psst, Mimy schläft. Weck sie erst.");
  if (leash) stopLeash();
  if (rub) { stopRub(); actions(); }
  const run = ++fxRun;
  if (!$("fx")) $("leash").insertAdjacentHTML("afterend", '<g id="fx"></g>');
  const x = pick([72, 322]);
  $("fx").innerHTML = `<g style="pointer-events:none"><text font-size="66" text-anchor="middle">${icon}</text></g>`;
  $("fx").firstElementChild.animate(pick(PATHS)(x).map(([a, b]) => ({ transform:`translate(${a}px, ${b}px)` })), { duration:1500, fill:"forwards", easing:"ease-in-out" });
  $("dog").animate(["none", ...MOVES[cat.move], "none"].map(t => ({ transform:t })), { duration:cat.move === "relax" ? 3200 : 1700, delay:500, easing:"ease-in-out" });
  say(`${name}: ${text}`, 6000);
  beep(...[[523, 659, 784], [784, 659, 880], [392, 523, 659, 784], [660, 880]][name.length % 4]);
  setTimeout(() => float(pick(["💜", "✨", "⭐", "🐾"])), 900);
  add(need || cat.need, cat.id === "good" ? 12 : 8);
  S.found = S.found || [];
  if (!S.found.includes(name)) S.found.push(name);
  render(); save();
  setTimeout(() => { if (run === fxRun && $("fx")) $("fx").innerHTML = ""; }, 4500);
}

/* ---------- Das Menü ---------- */
const ALL = [{ id:"good", icon:"💜", name:"Gut für Mimy", move:"relax", need:"fun", list:GOOD }, ...CATS];
let tab = "good";
function discover() {
  const cat = ALL.find(c => c.id === tab), items = parse(cat.list), seen = S.found || [];
  open(`<h2>✨ Entdecken</h2>
    <div class="tabs">${ALL.map(c => `<button data-tab="${c.id}" class="${c.id === tab ? "on" : ""}">${c.icon} ${c.name}</button>`).join("")}</div>
    <div class="things">${items.map((it, i) => `<button data-item="${i}" class="${seen.includes(it[1]) ? "seen" : ""}"><span>${it[0]}</span>${it[1]}</button>`).join("")}</div>`, "Schließen");
  $("panel").querySelectorAll("[data-tab]").forEach(b => b.onclick = () => { tab = b.dataset.tab; discover(); });
  $("panel").querySelectorAll("[data-item]").forEach(b => b.onclick = () => { if (!busy) experience(items[+b.dataset.item], cat); });
}
$("mute").insertAdjacentHTML("beforebegin", '<button id="bDiscover">✨ Entdecken</button>');
$("bDiscover").onclick = () => { if (!busy) discover(); };

const moreGoto = goto;
goto = (next, force) => { if ($("fx")) $("fx").innerHTML = ""; moreGoto(next, force); };
