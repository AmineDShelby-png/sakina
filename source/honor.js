// ======== TITRES DE RESPECT (Sayyidunâ, Sayyidatunâ, Ummunâ) ========
const HON = {m:"Sayyidunâ", f:"Sayyidatunâ", mere:"Ummunâ"};
const HON_LOG = [];
const honor = (() => {
  const L = "\\p{L}\\p{M}";
  // [motif du nom, titre, exclusions supplémentaires après le nom]
  const RULES = [
    ...["Âdam","Idrîs","Nûh","Hûd(?! et ses sœurs|, Ash-Shu'arâ')","Sâlih(?! a rapporté)","Ibrâhîm(?!, né|, fils de Mâriya|, le fils du Prophète| sont tous)","Lût","Ismâ'îl(?!, lui-même savant)","Ishâq","Ya'qûb","Yûsuf","Ayyûb","Shu'ayb","Mûsâ","Hârûn","Dhû al-Kifl","Dâwûd","Sulaymân","Ilyâs","Al-Yasa'","Yûnus","Zakariyyâ","Yahyâ","'Îsâ"].map(n => [n, HON.m]),
    ["Maryam(?! Mirzakhani| \\(Kâf)", HON.f], ["Ruqayya", HON.f],
    ["Fâtima az-Zahrâ'", HON.f], ["Fâtima(?! bint| al-| az-| et son mari Sa'îd)", HON.f],
    ...["Khadîja","'Â'isha","Sawda","Juwayriya","Maymûna","Zaynab bint Jahsh","Zaynab bint Khuzayma","Safiyya","Hafsa(?! bint Sîrîn)"].map(n => [n, HON.mere]),
    ["Abû Bakr(?! ibn| ar-| al-)", HON.m],
    ["'Umar ibn al-Khattâb", HON.m], ["'Umar(?! ibn| Khayyâm)", HON.m],
    ["'Uthmân ibn 'Affân", HON.m], ["'Uthmân(?! ibn)", HON.m],
    ["'Alî ibn Abî Tâlib", HON.m], ["'Alî(?! ibn)", HON.m]
  ];
  const before = "(?<!sourate |sourates |Sourate |Âl |Banû |Abû |Abî |ibn |Ibn |bint |Moulay |tante |sœur |Sayyidunâ |Sayyidatunâ |Ummunâ |Sayyidinâ |prophète |Prophète |prophétesse |calife |Lalla |Naissance d'|début de |Madâ'in |As-|As-Sâlih |prénom, )";
  const after = `(?![${L}])(?! ibn| ar-| al-| an-| Ier| II|,? ?\\(?\\d)`;
  const compiled = RULES.map(([n, t]) => {
    const name = n.replace(/'/g, "'");
    return {t, re: new RegExp(`(^|[^${L}'])(d'|D'|qu'|Qu'|l')?${before}(${name})${n.includes(" ibn ") || n.includes(" az-") || n.includes(" bint ") ? `(?![${L}])` : after}`, "gu")};
  });
  const SKIP = ["Luqmân est un sage"];
  const one = function(s){
    let out = s;
    compiled.forEach(({t, re}) => {
      out = out.replace(re, (m, pre, eli, nm, off, all) => {
        // ne pas toucher un nom déjà précédé d'un titre ajouté
        const head = all.slice(Math.max(0, off - 14), off + pre.length);
        if(/(Sayyidunâ|Sayyidatunâ|Ummunâ) ?$/.test(head)) return m;
        let lead = "";
        if(eli){ lead = eli[0] === "d" || eli[0] === "D" ? (eli[0] === "D" ? "De " : "de ") : eli[0] === "l" ? "" : (eli[0] === "Q" ? "Que " : "que "); }
        HON_LOG.push(all.slice(Math.max(0, off - 25), off + pre.length + (eli ? eli.length : 0)) + "[[" + nm + "]]" + all.slice(off + m.length, off + m.length + 20));
        return pre + lead + t + " " + nm;
      });
    });
    return out;
  };
  // on ne touche jamais au texte cité entre guillemets (versets, hadiths, paroles rapportées)
  return function(s){
    if(typeof s !== "string" || SKIP.some(k => s.includes(k))) return s;
    return s.split(/(«[^»]*»)/).map(part => part.startsWith("«") ? part : one(part)).join("");
  };
})();
(() => {
  const H = s => honor(s);
  const fixCard = raw => { const i = raw.indexOf("|"); return i < 0 ? H(raw) : H(raw.slice(0, i)) + raw.slice(i); };
  DECKS.forEach(d => d.themes.forEach(t => { t.q = t.q.map(fixCard); }));
  QUIZ.forEach(c => c.q.forEach(q => { q.q = H(q.q); q.e = H(q.e); if(q.m) Object.keys(q.m).forEach(k => q.m[k] = H(q.m[k])); }));
  WHO.forEach(w => { w.k = w.k.map(H); w.e = H(w.e); if(w.y) w.y = w.y.map(H); });
  CHRONO.forEach(c => { c.t = H(c.t); c.e = H(c.e); c.items = c.items.map(([a, b]) => [H(a), H(b)]); });
  GLOSS.forEach(g => { g.d = H(g.d); });
})();
