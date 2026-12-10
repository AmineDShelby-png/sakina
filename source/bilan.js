// ======== BILAN DE MARIAGE ========
const DOMAINES = [
 {k:"foi", n:"Foi ensemble", q:"Notre vie spirituelle à deux : prière, Coran, rappel mutuel."},
 {k:"comm", n:"Communication", q:"Nous parler, nous écouter, régler nos désaccords."},
 {k:"tendr", n:"Tendresse", q:"Affection, attention, intimité, petits gestes."},
 {k:"conf", n:"Confiance", q:"Je peux compter sur toi, je me sens en sécurité avec toi."},
 {k:"quot", n:"Vie quotidienne", q:"Tâches, organisation, rythme de vie, charge mentale."},
 {k:"argent", n:"Argent", q:"Dépenses, épargne, décisions financières à deux."},
 {k:"fam", n:"Familles", q:"Relations avec nos familles et belles-familles."},
 {k:"proj", n:"Projets et rêves", q:"Avancer ensemble vers nos objectifs de vie."}
];
const DEFI_MAP = {foi:"f-foi", comm:"f-douceur", tendr:"f-douceur", conf:"f-douceur", quot:"f-aventure", argent:"f-aventure", fam:"f-foi", proj:"f-aventure"};
const JALONS = [
 {y:1, n:"1 an", t:"Noces de coton", q:[
  "Qu'avons-nous appris l'un de l'autre pendant cette première année ?",
  "Quelle habitude de couple voulons-nous garder pour toujours ?",
  "Quelle difficulté avons-nous surmontée ensemble ?",
  "Qu'est-ce qui nous a le plus surpris dans la vie à deux ?",
  "Notre pratique religieuse a-t-elle progressé ? Comment ?",
  "Comment se sont passées nos relations avec nos familles ?",
  "Que voulons-nous changer pour la deuxième année ?",
  "Quel est notre plus beau souvenir de l'année ?"]},
 {y:3, n:"3 ans", t:"Noces de froment", q:[
  "Comment notre couple a-t-il changé depuis le début ?",
  "Avons-nous trouvé notre équilibre dans les tâches et les dépenses ?",
  "Quels projets de départ avons-nous réalisés ? Lesquels restent à faire ?",
  "Gérons-nous nos désaccords mieux qu'au début ? Qu'est-ce qui a changé ?",
  "Avons-nous gardé des moments rien qu'à nous ?",
  "Les enfants, ou leur attente : comment cela a-t-il changé notre couple ?",
  "Quelle bonne action avons-nous accomplie ensemble ?",
  "Quel objectif nous fixons-nous pour les deux prochaines années ?"]},
 {y:5, n:"5 ans", t:"Noces de bois", q:[
  "De quoi sommes-nous fiers après cinq années ?",
  "Quelle épreuve nous a le plus rapprochés ?",
  "Où en sommes-nous de nos rêves de départ : logement, travail, enfants, Hajj ?",
  "Notre foi a-t-elle grandi ensemble ? Quel acte d'adoration faisons-nous à deux ?",
  "La routine s'est-elle installée ? Comment la briser ?",
  "Comment éduquons-nous nos enfants, ou comment voulons-nous le faire ?",
  "Qu'est-ce que l'autre fait aujourd'hui mieux qu'il y a cinq ans ?",
  "Quelle promesse renouvelons-nous pour les cinq prochaines années ?"]},
 {y:7, n:"7 ans", t:"Noces de laine", q:[
  "On parle souvent d'une crise de la septième année : la ressentons-nous ?",
  "Qu'est-ce qui nous manque de nos débuts, et comment le retrouver ?",
  "Quels besoins nouveaux sont apparus chez chacun de nous ?",
  "Avons-nous assez de temps pour nous deux, en dehors des enfants et du travail ?",
  "Notre façon de nous parler s'est-elle abîmée ou améliorée ?",
  "Quelle aventure pourrions-nous vivre cette année pour nous retrouver ?",
  "Comment prenons-nous soin de nos parents qui vieillissent ?",
  "Quel rappel religieux nous ferait du bien aujourd'hui ?"]},
 {y:10, n:"10 ans", t:"Noces d'étain", q:[
  "En dix ans, de quel moment sommes-nous le plus fiers ?",
  "Qu'avons-nous construit que nous n'imaginions pas au début ?",
  "Quelles leçons donnerions-nous à un jeune couple ?",
  "Comment notre amour a-t-il changé de forme ?",
  "Quels rêves restent à réaliser dans les dix prochaines années ?",
  "Quelle place avons-nous donnée à Allah ﷻ dans notre foyer ? Que faut-il renforcer ?",
  "Quel est notre plus grand regret, et peut-on encore le réparer ?",
  "Comment voulons-nous fêter nos dix ans ?"]},
 {y:15, n:"15 ans", t:"Noces de cristal", q:[
  "Comment nos rôles ont-ils évolué depuis le début ?",
  "Nos enfants grandissent : quelle relation avons-nous avec eux ?",
  "Que voulons-nous leur transmettre avant qu'ils quittent la maison ?",
  "Avons-nous encore des projets à deux, rien que pour nous ?",
  "Comment va notre santé, et prenons-nous soin l'un de l'autre ?",
  "Avons-nous accompli le Hajj ou la Omra ? Sinon, quand ?",
  "Quelle sadaqa jariya voulons-nous laisser ?",
  "Qu'aimerais-tu me redire comme au premier jour ?"]},
 {y:20, n:"20 ans", t:"Noces de porcelaine", q:[
  "Que retenons-nous de vingt ans de mariage ?",
  "Comment imaginons-nous la vie quand les enfants seront partis ?",
  "Quelle relation voulons-nous avec nos petits-enfants ?",
  "Qu'avons-nous appris sur la patience ?",
  "Quelle place voulons-nous donner à la communauté et au bénévolat ?",
  "Comment préparons-nous notre retraite et notre vieillesse ?",
  "Avons-nous mis nos affaires en ordre : testament, dettes, volontés ?",
  "Quelle invocation faisons-nous pour notre fin de vie ensemble ?"]},
 {y:25, n:"25 ans et plus", t:"Noces d'argent", q:[
  "Quel est le secret de notre longévité de couple ?",
  "Que dirions-nous à nos enfants sur le mariage ?",
  "Quels souvenirs voulons-nous transmettre ?",
  "Comment voulons-nous vivre les années qui viennent ?",
  "Comment prenons-nous soin de notre santé et de notre foi ?",
  "Avons-nous des pardons à demander ou à accorder ?",
  "Que voudrions-nous qu'on dise de notre couple après nous ?",
  "Quel dernier grand projet voulons-nous réaliser ensemble ?"]},
 {y:0, n:"Bilan libre", t:"À tout moment de l'année", q:[
  "Qu'est-ce qui va bien entre nous en ce moment ?",
  "Qu'est-ce qui nous pèse en ce moment ?",
  "De quoi chacun de nous a-t-il besoin ces prochains mois ?",
  "Quel moment récent nous a fait du bien ?",
  "Y a-t-il un sujet que nous évitons ?",
  "Où en est notre pratique religieuse à deux ?",
  "Quel petit changement ferait une grande différence ?",
  "Quelle invocation faisons-nous l'un pour l'autre ?"]}
];

// traductions du bilan : thèmes, étapes et questions (TR[LANG].bilan), le français sert de secours
const BT = () => (TR[LANG] && TR[LANG].bilan) || {};
const domN = d => ((BT().dom || {})[d.k] || d).n;
const domQ = d => ((BT().dom || {})[d.k] || d).q;
const jalT = j => { const t = (BT().jal || {})[j.y]; return t && t.q && t.q.length === j.q.length ? Object.assign({}, j, t) : j; };
const jalName = b => { const j = JALONS.find(x => x.y === b.y); return j ? jalT(j).n : b.n; };
const jalQ = b => { const j = JALONS.find(x => x.y === b.y); const t = j && jalT(j); return t && t !== j && b.q && b.q.length === t.q.length && b.q.every((q, i) => q === j.q[i]) ? t.q : b.q; };
const fmtD = d => { try{ return new Date(d).toLocaleDateString(LOC(), {day:"numeric", month:"long", year:"numeric"}); }catch(e){ return d; } };
const addYears = (iso, y) => { const d = new Date(iso + "T12:00:00"); d.setFullYear(d.getFullYear() + y); return d; };
const avg = a => a.reduce((s,x) => s + x, 0) / a.length;
const r1 = x => Math.round(x * 10) / 10;
function since(iso){
  const a = new Date(iso + "T12:00:00"), b = new Date();
  let m = (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth());
  if(b.getDate() < a.getDate()) m--;
  return {y: Math.floor(Math.max(m,0) / 12), m: Math.max(m,0) % 12};
}
function durTxt(s){
  if(LANG === "ar"){
    const Y = n => n === 1 ? "سنة واحدة" : n === 2 ? "سنتان" : n <= 10 ? n + " سنوات" : n + " سنة";
    const M = n => n === 1 ? "شهر واحد" : n === 2 ? "شهران" : n <= 10 ? n + " أشهر" : n + " شهرًا";
    return s.y && s.m ? Y(s.y) + " و" + M(s.m) : s.y ? Y(s.y) : s.m ? M(s.m) : "أقل من شهر";
  }
  return `${s.y} an${s.y > 1 ? "s" : ""}${s.m ? " et " + s.m + " mois" : ""}`;
}
let BL = null;

function renderBilan(){
  const w = store.get("mariage", null), ep = store.get("epoux", null);
  const el = $("#bilan");
  const title = tr("b.title", "Bilan de notre mariage");
  if(!STORAGE_OK){ el.innerHTML = `<div class="bwrap"><h2 class="sec">${title}</h2><div class="bcard" style="color:var(--ko)">${tr("noStorage", NO_STORAGE_MSG)}</div></div>`; return; }
  if(!w || !ep){
    el.innerHTML = `<div class="bwrap"><h2 class="sec">${title}</h2>
      <p class="lead">${gl(tr("b.lead", "À chaque grande étape (1 an, 3 ans, 5 ans, 10 ans…), faites le point à deux : chacun note votre couple en secret, vous comparez, vous parlez, vous prenez des engagements, et vous écrivez une lettre qui ne s'ouvrira qu'au bilan suivant, in shâ Allah."))}</p>
      <div class="bcard bform">
        <label for="bw">${tr("b.date", "Date de notre mariage")}</label><input type="date" id="bw" value="${w || ""}">
        <label for="b1">${tr("b.he", "Prénom de l'époux")}</label><input type="text" id="b1" maxlength="20" value="${esc(ep ? ep[0] : "")}">
        <label for="b2">${tr("b.she", "Prénom de l'épouse")}</label><input type="text" id="b2" maxlength="20" value="${esc(ep ? ep[1] : "")}">
        <div class="actions"><button class="btn" id="bsave">${tr("b.save", "Enregistrer")}</button></div>
        <p class="hint">${tr("b.local", "Tout reste uniquement sur cet ordinateur.")}</p>
      </div></div>`;
    $("#bsave").onclick = () => {
      const d = $("#bw").value, a = $("#b1").value.trim(), b = $("#b2").value.trim();
      if(!d || !a || !b){ toast(tr("b.fill", "Merci de remplir les trois champs")); return; }
      store.set("mariage", d); store.set("epoux", [a, b]); renderBilan();
    };
    return;
  }
  const s = since(w), bilans = store.get("bilans", []), now = new Date();
  const doneY = new Set(bilans.map(b => b.y));
  const next = JALONS.filter(j => j.y > 0).map(jalT).find(j => addYears(w, j.y) > now);
  const jalonCard = j => {
    const date = j.y ? addYears(w, j.y) : null, done = j.y && doneY.has(j.y);
    const due = !j.y || date <= now;
    const cls = done ? "done" : (due ? "now" : "later");
    const st = done ? tr("b.done", "Fait") : (!j.y ? tr("b.avail", "Disponible") : due ? tr("b.now", "C'est le moment") : trf("b.on", "Le {d}", {d:fmtD(date)}));
    return `<div class="jalon ${cls}"><b>${j.n}</b><small>${j.t}</small><span class="st">${st}</span>
      <button class="btn ${due && !done ? "" : "alt"} sm" data-y="${j.y}">${done ? tr("b.redo", "Le refaire") : due ? tr("b.start", "Commencer") : tr("b.early", "Faire en avance")}</button></div>`;
  };
  const letters = bilans.filter(b => b.letter);
  el.innerHTML = `<div class="bwrap">
    <div class="bcard bhero"><p>${trf("b.married", "{a} et {b}, mariés depuis le {d}", {a:esc(ep[0]), b:esc(ep[1]), d:fmtD(w)})}</p>
      <div class="big">${durTxt(s)}</div>
      <p>${next ? trf("b.next", "Prochaine étape : {n} ({t}), le {d}", {n:next.n, t:next.t, d:fmtD(addYears(w, next.y))}) : tr("b.allDone", "Mâ shâ' Allâh, vous avez dépassé toutes les étapes !")}</p>
      <button class="link" id="bedit">${tr("b.edit", "Modifier la date ou les prénoms")}</button></div>
    <h2 class="sec">${tr("b.steps", "Les étapes")}</h2>
    <div class="jalons">${JALONS.map(jalT).map(jalonCard).join("")}</div>
    ${letters.length ? `<h2 class="sec">${tr("b.letters", "Lettres à nous-mêmes")}</h2><div class="bcard">${letters.map(b => {
      const open = new Date(b.openAt) <= now;
      return `<div class="hist-row"><span>${trf("b.writtenAt", "Écrite au bilan « {n} » du {d}", {n:jalName(b), d:fmtD(b.date)})}</span>${open ? `<button class="btn sm" data-letter="${b.id}">${tr("b.read", "Lire la lettre")}</button>` : `<span class="lock">🔒 ${trf("b.opens", "S'ouvrira le {d}", {d:fmtD(b.openAt)})}</span>`}</div><div class="letter" id="L${b.id}" hidden>${esc(b.letter)}</div>`;
    }).join("")}</div>` : ""}
    ${bilans.length ? `<h2 class="sec">${tr("b.ours", "Nos bilans")}</h2><div class="bcard">${bilans.slice().reverse().map(b => `<div class="hist-row"><span><b>${jalName(b)}</b> · ${fmtD(b.date)}<br><small>${esc(ep[0])}${SEP()}${r1(avg(b.a.s))}/10 · ${esc(ep[1])}${SEP()}${r1(avg(b.b.s))}/10</small></span><span><button class="btn alt sm" data-see="${b.id}">${tr("b.see", "Revoir")}</button> <button class="link" data-delb="${b.id}">${tr("b.del", "Supprimer")}</button></span></div>`).join("")}</div>` : ""}
    ${bilans.length >= 2 ? `<h2 class="sec">${tr("b.evol", "Notre évolution")}</h2><div class="bcard">${evolSVG(bilans, ep)}</div>` : ""}
  </div>`;
  $("#bedit").onclick = () => { store.set("epoux", null); renderBilan(); };
  $$("#bilan [data-y]").forEach(b => b.onclick = () => startBilan(+b.dataset.y));
  $$("#bilan [data-letter]").forEach(b => b.onclick = () => { const l = $("#L" + b.dataset.letter); l.hidden = !l.hidden; });
  $$("#bilan [data-see]").forEach(b => b.onclick = () => showResult(store.get("bilans", []).find(x => String(x.id) === b.dataset.see), false));
  $$("#bilan [data-delb]").forEach(b => b.onclick = () => { if(confirm(tr("b.delQ", "Supprimer ce bilan ?"))){ store.set("bilans", store.get("bilans", []).filter(x => String(x.id) !== b.dataset.delb)); renderBilan(); } });
}

function startBilan(y){
  const j = jalT(JALONS.find(x => x.y === y));
  // on enregistre les questions dans la langue où le bilan est fait
  BL = {y, n:j.n, t:j.t, q:j.q, step:0, a:null, b:null, answers:[], eng:["","",""], letter:""};
  stepBilan();
}
function stepsBar(){ return `<div class="steps">${[0,1,2,3,4,5].map(i => `<i class="${i <= BL.step ? "on" : ""}"></i>`).join("")}</div>`; }
function scoreForm(who){
  return `<div class="bcard bform"><h3>${trf("b.yourTurn", "{w}, à toi de noter notre couple", {w:esc(who)})}</h3>
    <p class="hint">${tr("b.alone", "Réponds seul(e), honnêtement. 1 = très difficile, 10 = excellent.")}</p>
    ${DOMAINES.map((d,i) => `<div class="dom"><div class="h"><b>${domN(d)}</b><span class="val" id="v${i}">5</span></div><p>${domQ(d)}</p><input type="range" min="1" max="10" value="5" id="r${i}"></div>`).join("")}
    <label>${tr("b.best", "Ce qui va le mieux entre nous")}</label><textarea id="best"></textarea>
    <label>${tr("b.impr", "Ce que j'aimerais améliorer")}</label><textarea id="impr"></textarea>
    <div class="actions"><button class="btn" id="bnext">${tr("b.validate", "Valider mes réponses")}</button></div></div>`;
}
function readScores(){
  return {s: DOMAINES.map((d,i) => +$("#r" + i).value), best: $("#best").value.trim(), impr: $("#impr").value.trim()};
}
function stepBilan(){
  const ep = store.get("epoux", [tr("b.husband", "Époux"), tr("b.wife", "Épouse")]), el = $("#bilan");
  const head = `<div class="bwrap"><button class="link" id="bquit">${tr("b.quit", "← Quitter le bilan")}</button><h2 class="sec">${trf("b.named", "Bilan « {n} »", {n:BL.n})}</h2>${stepsBar()}`;
  let body = "";
  if(BL.step === 0){
    body = `<div class="bcard"><h3>${tr("b.how", "Comment ça marche")}</h3>
      <p>${trf("b.howTxt", "1. {a} note votre couple sur 8 thèmes, seul(e).<br>2. {b} fait de même, sans regarder.<br>3. Vous répondez ensemble à {n} questions de cette étape.<br>4. Vous choisissez trois engagements et écrivez une lettre pour le prochain bilan.<br>5. Vous découvrez votre bilan : forces, sujets à discuter, défis à relever.", {a:esc(ep[0]), b:esc(ep[1]), n:BL.q.length})}</p>
      <p class="hint">${tr("b.calm", "Prévoyez une heure au calme, un thé, et commencez par « Bismillâh ».")}</p>
      <div class="actions"><button class="btn" id="bnext">${trf("b.startWith", "Commencer avec {a}", {a:esc(ep[0])})}</button></div></div>`;
  } else if(BL.step === 1){ body = scoreForm(ep[0]); }
  else if(BL.step === 2){
    body = `<div class="bcard pass"><div class="big">🤝</div><h3>${trf("b.pass", "Passe l'appareil à {b}", {b:esc(ep[1])})}</h3><p class="hint">${tr("b.hidden", "Les réponses de chacun restent cachées jusqu'au résultat.")}</p><div class="actions"><button class="btn" id="bnext">${trf("b.iam", "Je suis {b}, c'est parti", {b:esc(ep[1])})}</button></div></div>`;
  } else if(BL.step === 3){ body = scoreForm(ep[1]); }
  else if(BL.step === 4){
    body = `<div class="bcard bform"><h3>${trf("b.together", "À deux : les questions de l'étape « {n} »", {n:BL.n})}</h3><p class="hint">${tr("b.discuss", "Discutez de chaque question. Notez ce que vous voulez garder en mémoire (facultatif).")}</p>
      ${BL.q.map((q,i) => `<label>${i+1}. ${gl(q)}</label><textarea id="q${i}"></textarea>`).join("")}
      <div class="actions"><button class="btn" id="bnext">${tr("b.continue", "Continuer")}</button></div></div>`;
  } else if(BL.step === 5){
    const w = store.get("mariage"), nx = JALONS.filter(j => j.y > BL.y && j.y > 0)[0];
    const openAt = BL.y && nx ? addYears(w, nx.y) : new Date(Date.now() + 365*86400000);
    BL.openAt = openAt.toISOString();
    body = `<div class="bcard bform"><h3>${tr("b.engT", "Nos engagements")}</h3><p class="hint">${tr("b.engHint", "Trois engagements concrets et réalistes, d'ici au prochain bilan.")}</p>
      ${[0,1,2].map(i => `<label>${trf("b.eng", "Engagement {i}", {i:i+1})}</label><input type="text" id="e${i}" maxlength="140">`).join("")}
      <h3 style="margin-top:18px">${tr("b.letterT", "Une lettre à nous-mêmes")}</h3>
      <p class="hint">${trf("b.sealed", "Elle sera scellée et ne pourra être lue qu'à partir du {d}.", {d:fmtD(openAt)})}</p>
      <textarea id="letter" style="min-height:140px" placeholder="${tr("b.dear", "Chers nous du futur…")}"></textarea>
      <div class="actions"><button class="btn gold" id="bnext">${tr("b.discover", "Découvrir notre bilan")}</button></div></div>`;
  }
  el.innerHTML = head + body + `</div>`;
  $("#bquit").onclick = () => { if(confirm(tr("b.quitQ", "Quitter ? Les réponses de ce bilan seront perdues."))) renderBilan(); };
  if(BL.step === 1 || BL.step === 3) DOMAINES.forEach((d,i) => $("#r" + i).oninput = e => $("#v" + i).textContent = e.target.value);
  $("#bnext").onclick = () => {
    if(BL.step === 1) BL.a = readScores();
    if(BL.step === 3) BL.b = readScores();
    if(BL.step === 4) BL.answers = BL.q.map((q,i) => $("#q" + i).value.trim());
    if(BL.step === 5){
      BL.eng = [0,1,2].map(i => $("#e" + i).value.trim());
      BL.letter = $("#letter").value.trim();
      const rec = {id:Date.now(), date:new Date().toISOString(), y:BL.y, n:BL.n, a:BL.a, b:BL.b, q:BL.q, answers:BL.answers, eng:BL.eng, letter:BL.letter, openAt:BL.openAt};
      const all = store.get("bilans", []); all.push(rec);
      if(!store.set("bilans", all)) alert(tr("noStorage", NO_STORAGE_MSG));
      showResult(rec, true); return;
    }
    BL.step++; stepBilan(); window.scrollTo(0, $("#bilan").offsetTop - 10);
  };
}

function radarSVG(A, B){
  const N = DOMAINES.length, cx = 170, cy = 160, R = 105;
  const pt = (i, v) => { const a = -Math.PI/2 + i * 2 * Math.PI / N, r = R * v / 10; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
  const poly = (vals, col) => `<polygon points="${vals.map((v,i) => pt(i, v).join(",")).join(" ")}" fill="${col}" fill-opacity=".22" stroke="${col}" stroke-width="2.5"/>`;
  let g = "";
  [2,4,6,8,10].forEach(l => g += `<polygon points="${DOMAINES.map((d,i) => pt(i, l).join(",")).join(" ")}" fill="none" stroke="#e4dacb"/>`);
  DOMAINES.forEach((d,i) => {
    const [x, y] = pt(i, 10), [lx, ly] = pt(i, 12.4);
    g += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#e4dacb"/>`;
    g += `<text x="${lx}" y="${ly}" font-size="11" fill="#5a524a" text-anchor="${Math.abs(lx - cx) < 8 ? "middle" : lx > cx ? "start" : "end"}" dominant-baseline="middle">${domN(d)}</text>`;
  });
  return `<svg viewBox="-50 0 440 320" direction="ltr" style="width:100%;max-width:500px;display:block;margin:0 auto">${g}${poly(A, "#1f4a3f")}${poly(B, "#b0475d")}</svg>`;
}
function evolSVG(bilans, ep){
  const W = 520, H = 200, P = 34, n = bilans.length;
  const x = i => P + (n === 1 ? 0 : i * (W - 2*P) / (n - 1)), y = v => H - P - (v - 1) * (H - 2*P) / 9;
  const line = (key, col) => `<polyline fill="none" stroke="${col}" stroke-width="2.5" points="${bilans.map((b,i) => x(i) + "," + y(avg(b[key].s))).join(" ")}"/>` + bilans.map((b,i) => `<circle cx="${x(i)}" cy="${y(avg(b[key].s))}" r="4" fill="${col}"/>`).join("");
  let g = "";
  [1,5,10].forEach(v => g += `<line x1="${P}" x2="${W-P}" y1="${y(v)}" y2="${y(v)}" stroke="#eee5d6"/><text x="${P-8}" y="${y(v)}" font-size="10" text-anchor="end" dominant-baseline="middle" fill="#7b7168">${v}</text>`);
  g += bilans.map((b,i) => `<text x="${x(i)}" y="${H - 10}" font-size="10" text-anchor="middle" fill="#7b7168">${jalName(b)}</text>`).join("");
  return `<svg viewBox="0 0 ${W} ${H}" direction="ltr" style="width:100%">${g}${line("a","#1f4a3f")}${line("b","#b0475d")}</svg>
    <div class="legend"><span style="--k:#1f4a3f">${esc(ep[0])}</span><span style="--k:#b0475d">${esc(ep[1])}</span></div>`;
}
function showResult(b, fresh){
  if(!b) return;
  const ep = store.get("epoux", [tr("b.husband", "Époux"), tr("b.wife", "Épouse")]);
  const rows = DOMAINES.map((d,i) => ({d, a:b.a.s[i], b:b.b.s[i], m:(b.a.s[i] + b.b.s[i]) / 2, gap:Math.abs(b.a.s[i] - b.b.s[i])}));
  const forts = rows.filter(r => r.m >= 8);
  const parler = rows.filter(r => r.gap >= 3 || r.m <= 5).sort((x,y) => x.m - y.m);
  const faibles = rows.slice().sort((x,y) => x.m - y.m).slice(0, 3);
  const defisDeck = DECKS.find(d => d.id === "defis");
  const defis = faibles.map(r => { const t = defisDeck.themes.find(t => t.id === DEFI_MAP[r.d.k]); const L = cardsOf(t); const raw = L[Math.floor(Math.random() * L.length)]; return {r, txt: raw.split("|")[0]}; });
  const tot = r1((avg(b.a.s) + avg(b.b.s)) / 2);
  const qs = jalQ(b);
  const duaLine = isRTL() ? `<p class="hint">(${tr("b.duaSrc", "سورة الفرقان، الآية 74")})</p>` : (() => { const u = Object.assign({}, DUA, (TR[LANG] && TR[LANG].dua && TR[LANG].dua.main) || {}); return `<p class="hint">${u.fr} (${u.src})</p>`; })();
  $("#bilan").innerHTML = `<div class="bwrap">
    <button class="link" id="bback">${tr("b.back", "← Retour aux étapes")}</button>
    <div class="bcard bhero">${fresh ? `<p>${tr("b.savedOk", "Bârak Allâhu lakumâ ! Votre bilan est enregistré.")}</p>` : ""}<p>${trf("b.of", "Bilan « {n} » du {d}", {n:jalName(b), d:fmtD(b.date)})}</p><div class="big">${tot} / 10</div><p>${esc(ep[0])}${SEP()}${r1(avg(b.a.s))} · ${esc(ep[1])}${SEP()}${r1(avg(b.b.s))}</p></div>
    <div class="bcard"><h3>${tr("b.seen", "Notre couple vu par chacun")}</h3>${radarSVG(b.a.s, b.b.s)}
      <div class="legend"><span style="--k:#1f4a3f">${esc(ep[0])}</span><span style="--k:#b0475d">${esc(ep[1])}</span></div>
      <table class="rtab"><tr><th>${tr("b.theme", "Thème")}</th><th>${esc(ep[0])}</th><th>${esc(ep[1])}</th><th>${tr("b.gap", "Écart")}</th></tr>
      ${rows.map(r => `<tr><td>${domN(r.d)}</td><td>${r.a}</td><td>${r.b}</td><td class="${r.gap >= 3 ? "gap3" : ""}">${r.gap}</td></tr>`).join("")}</table></div>
    <div class="bcard"><h3>${tr("b.forces", "Nos forces")}</h3>${forts.length ? forts.map(r => `<span class="pill">✓ ${domN(r.d)}</span>`).join("") : `<p class="hint">${tr("b.noForce", "Aucun thème n'atteint encore 8 en moyenne : ce bilan est un point de départ.")}</p>`}</div>
    <div class="bcard"><h3>${tr("b.talk", "À en parler ensemble")}</h3>${parler.length ? parler.map(r => `<p>• <b>${domN(r.d)}</b>${SEP()}${r.gap >= 3 ? trf("b.diff", "vous ne le vivez pas de la même façon (écart de {g}). Demandez à l'autre : « Qu'est-ce qui te fait mettre cette note ? »", {g:r.gap}) : trf("b.low", "moyenne de {m}. Qu'est-ce qui aiderait concrètement ?", {m:r1(r.m)})}</p>`).join("") : `<p>${tr("b.noGap", "Mâ shâ' Allâh, aucun grand écart ni point faible. Continuez ainsi !")}</p>`}</div>
    <div class="bcard"><h3>${tr("b.defis", "Trois défis pour progresser")}</h3><p class="hint">${tr("b.defisHint", "Sélectionnés selon vos thèmes les plus fragiles, dans le paquet « Défis à deux ».")}</p>${defis.map(d => `<div class="defi"><b>${domN(d.r.d)}</b><br>${gl(d.txt)}</div>`).join("")}</div>
    ${b.a.best || b.b.best || b.a.impr || b.b.impr ? `<div class="bcard"><h3>${tr("b.wrote", "Ce que vous avez écrit")}</h3>
      ${[["a",ep[0]],["b",ep[1]]].map(([k,nm]) => (b[k].best || b[k].impr) ? `<p><b>${esc(nm)}</b></p>${b[k].best ? `<p>✓ ${tr("b.bestL", "Ce qui va le mieux")}${SEP()}${esc(b[k].best)}</p>` : ""}${b[k].impr ? `<p>↗ ${tr("b.imprL", "À améliorer")}${SEP()}${esc(b[k].impr)}</p>` : ""}` : "").join("")}</div>` : ""}
    ${b.eng.some(e => e) ? `<div class="bcard"><h3>${tr("b.engT", "Nos engagements")}</h3>${b.eng.filter(e => e).map(e => `<p>🤲 ${esc(e)}</p>`).join("")}</div>` : ""}
    ${b.answers.some(a => a) ? `<div class="bcard"><h3>${tr("b.answers", "Nos réponses à deux")}</h3>${qs.map((q,i) => b.answers[i] ? `<p><b>${q}</b><br>${esc(b.answers[i])}</p>` : "").join("")}</div>` : ""}
    <div class="bcard" style="text-align:center"><div class="verse" style="font-family:Amiri,serif;font-size:1.4rem;color:#1f4a3f;direction:rtl;line-height:1.8">${DUA.ar}</div>${duaLine}</div>
  </div>`;
  $("#bback").onclick = renderBilan;
  window.scrollTo(0, $("#bilan").offsetTop - 10);
}
