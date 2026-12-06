<script>
setTimeout(() => { try {
 const r = {};
 r.decks = DECKS.map(d => d.id + ":" + d.cards.length + "/" + d.themes.map(t => t.q.length).join(",")).join(" | ");
 r.quiz = QUIZ.map(c => c.group.slice(0,8) + "/" + c.id + ":" + c.q.length + "[" + [1,2,3].map(l => c.q.filter(q => q.d === l).length).join("/") + "]").join(" ");
 r.total = QUIZ.reduce((s,c) => s + c.q.length, 0);
 r.bad = QUIZ.flatMap(c => c.q.filter(q => !q.q || !q.e || !Array.isArray(q.c) || q.c.length !== 4 || new Set(q.c).size !== 4).map(q => c.id + ":" + q.q.slice(0,40)));
 r.dupQ = QUIZ.flatMap(c => c.q.map(q => q.q)).filter((q,i,a) => a.indexOf(q) !== i).slice(0,5);
 r.hon = QUIZ.filter(c => ["junior","geo","monde"].includes(c.id)).flatMap(c => c.q).filter(q => /Sayyid|Ummun/.test(q.c.join(" "))).length;
 r.dash = JSON.stringify([T_FAMILLE, T_FDEFIS, FQ]).includes("—");
 quizHome(); r.famTile = !!document.querySelector('.qcat[data-q="fam"]'); showLevels("fam"); start("fam", 1); r.famGame = G.qs.length + " " + G.name;
 goTab("paquets"); r.fx = Object.keys(FX).join(",");
 r.dua = duaHTML(DECKS.find(d => d.id === "famille")).includes("14:40");
 r.sampleCard = DECKS.find(d => d.id === "fdefis").cards.slice(-1)[0].text;
 r.sampleE = QUIZ.find(c => c.id === "junior").q[24].e;
 document.body.setAttribute("data-test", JSON.stringify(r));
} catch(e){ document.body.setAttribute("data-test", "ERR " + e.message + " " + e.stack); } }, 800);
</script>
