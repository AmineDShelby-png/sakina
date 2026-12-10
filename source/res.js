// ======== DU'Â ET LIVRES ========
const DUAS = [
 {cat:"avant", t:"La prière de consultation (istikhâra)", note:"Après deux rak'as surérogatoires, avant de répondre à une demande en mariage ou de prendre une grande décision. On nomme l'affaire à la place de « cette affaire ».",
  ar:"اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ. اللَّهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي، فَاقْدُرْهُ لِي وَيَسِّرْهُ لِي، ثُمَّ بَارِكْ لِي فِيهِ، وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ شَرٌّ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي، فَاصْرِفْهُ عَنِّي وَاصْرِفْنِي عَنْهُ، وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ، ثُمَّ أَرْضِنِي بِهِ",
  tr:"", fr:"Ô Allah, je Te demande de me guider par Ta science, de m'en donner la capacité par Ta puissance, et je Te demande de Ta grâce immense. Tu es capable et je ne le suis pas, Tu sais et je ne sais pas, et Tu connais parfaitement l'invisible. Ô Allah, si Tu sais que cette affaire est un bien pour moi dans ma religion, ma vie et son issue, alors décrète-la pour moi, facilite-la-moi, puis bénis-la pour moi. Et si Tu sais qu'elle est un mal pour moi dans ma religion, ma vie et son issue, écarte-la de moi et écarte-moi d'elle, décrète pour moi le bien où qu'il soit, puis rends-moi satisfait.",
  src:"Rapporté par Al-Bukhârî"},
 {cat:"avant", t:"L'invocation de Sayyidunâ Mûsâ à Madyan", note:"Seul, sans foyer et affamé, il prononça ces mots. Peu après, Allah lui donna un travail, un toit et une épouse. Beaucoup la font pour trouver un conjoint pieux.",
  ar:"رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ", tr:"Rabbi innî limâ anzalta ilayya min khayrin faqîr",
  fr:"Seigneur, j'ai grand besoin du bien que Tu feras descendre vers moi.", src:"Al-Qasas, 28:24"},
 {cat:"avant", t:"Pour un foyer qui réjouit le cœur", note:"Une invocation à faire avant le mariage, et à garder toute la vie.",
  ar:"رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا", tr:"Rabbanâ hab lanâ min azwâjinâ wa dhurriyyâtinâ qurrata a'yunin waj'alnâ lil-muttaqîna imâmâ",
  fr:"Seigneur, fais que nos épouses et nos descendants soient la fraîcheur de nos yeux, et fais de nous un modèle pour les pieux.", src:"Al-Furqân, 25:74"},
 {cat:"jour", t:"Féliciter les mariés", note:"Al-Bukhârî rapporte la forme courte « Bârak Allâhu lak », dite par le Prophète ﷺ à 'Abd ar-Rahmân ibn 'Awf le jour de son mariage. On évite les formules de l'époque préislamique.",
  ar:"بَارَكَ اللَّهُ لَكَ، وَبَارَكَ عَلَيْكَ، وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ", tr:"Bârak Allâhu lak, wa bâraka 'alayk, wa jama'a baynakumâ fî khayr",
  fr:"Qu'Allah te bénisse, qu'Il répande sur toi Sa bénédiction, et qu'Il vous unisse dans le bien.", src:"Rapporté par Abû Dâwûd et At-Tirmidhî"},
 {cat:"jour", t:"La première rencontre des époux", note:"Selon le hadith, le mari la prononce en posant doucement la main sur le front de son épouse, au début de leur vie commune.",
  ar:"اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا وَخَيْرَ مَا جَبَلْتَهَا عَلَيْهِ، وَأَعُوذُ بِكَ مِنْ شَرِّهَا وَشَرِّ مَا جَبَلْتَهَا عَلَيْهِ", tr:"Allâhumma innî as'aluka khayrahâ wa khayra mâ jabaltahâ 'alayh, wa a'ûdhu bika min sharrihâ wa sharri mâ jabaltahâ 'alayh",
  fr:"Ô Allah, je Te demande son bien et le bien de la nature que Tu lui as donnée, et je cherche refuge auprès de Toi contre son mal et le mal de la nature que Tu lui as donnée.", src:"Rapporté par Abû Dâwûd et Ibn Mâja"},
 {cat:"jour", t:"Avant l'intimité du couple", note:"Le Prophète ﷺ a dit que si un enfant leur est destiné, Satan ne lui nuira jamais.",
  ar:"بِسْمِ اللَّهِ، اللَّهُمَّ جَنِّبْنَا الشَّيْطَانَ، وَجَنِّبِ الشَّيْطَانَ مَا رَزَقْتَنَا", tr:"Bismillâh, Allâhumma jannibnâ ash-shaytân, wa jannibi ash-shaytâna mâ razaqtanâ",
  fr:"Au nom d'Allah. Ô Allah, éloigne de nous Satan, et éloigne Satan de ce que Tu nous accorderas.", src:"Rapporté par Al-Bukhârî"},
 {cat:"couple", t:"Pour l'entente et la réconciliation", note:"À dire ensemble, ou l'un pour l'autre, surtout après une tension.",
  ar:"اللَّهُمَّ أَلِّفْ بَيْنَ قُلُوبِنَا، وَأَصْلِحْ ذَاتَ بَيْنِنَا، وَاهْدِنَا سُبُلَ السَّلَامِ", tr:"Allâhumma allif bayna qulûbinâ, wa aslih dhâta bayninâ, wahdinâ subula as-salâm",
  fr:"Ô Allah, unis nos cœurs, réconcilie-nous, et guide-nous sur les chemins de la paix.", src:"Rapporté par Abû Dâwûd"},
 {cat:"couple", t:"Quand la colère monte", note:"Deux hommes se disputaient devant le Prophète ﷺ, et l'un rougissait de colère. Il dit : « Je connais une parole qui, s'il la disait, ferait partir ce qu'il ressent. »",
  ar:"أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ", tr:"A'ûdhu billâhi mina ash-shaytâni ar-rajîm",
  fr:"Je cherche refuge auprès d'Allah contre Satan le maudit.", src:"Rapporté par Al-Bukhârî"},
 {cat:"couple", t:"L'invocation la plus fréquente du Prophète ﷺ", note:"Anas rapporte que c'est celle que le Prophète ﷺ faisait le plus souvent. Elle demande le bien des deux mondes en quelques mots.",
  ar:"رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ", tr:"Rabbanâ âtinâ fî ad-dunyâ hasanatan wa fî al-âkhirati hasanatan wa qinâ 'adhâba an-nâr",
  fr:"Seigneur, accorde-nous une belle part ici-bas, une belle part dans l'au-delà, et protège-nous du châtiment du Feu.", src:"Al-Baqara, 2:201 ; Al-Bukhârî"},
 {cat:"couple", t:"Pour rester fermes ensemble dans la foi", note:"",
  ar:"رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً ۚ إِنَّكَ أَنتَ الْوَهَّابُ", tr:"Rabbanâ lâ tuzigh qulûbanâ ba'da idh hadaytanâ wa hab lanâ min ladunka rahmah, innaka anta al-Wahhâb",
  fr:"Seigneur, ne laisse pas dévier nos cœurs après nous avoir guidés, et accorde-nous Ta miséricorde. C'est Toi le grand Donateur.", src:"Âl 'Imrân, 3:8"},
 {cat:"enfants", t:"Demander un enfant vertueux (Sayyidunâ Ibrâhîm)", note:"",
  ar:"رَبِّ هَبْ لِي مِنَ الصَّالِحِينَ", tr:"Rabbi hab lî mina as-sâlihîn",
  fr:"Seigneur, accorde-moi une descendance parmi les vertueux.", src:"As-Sâffât, 37:100"},
 {cat:"enfants", t:"Demander une descendance pure (Sayyidunâ Zakariyyâ)", note:"Il l'a faite dans sa grande vieillesse, avec une épouse stérile, et Allah lui a donné Yahyâ.",
  ar:"رَبِّ هَبْ لِي مِن لَّدُنكَ ذُرِّيَّةً طَيِّبَةً ۖ إِنَّكَ سَمِيعُ الدُّعَاءِ", tr:"Rabbi hab lî min ladunka dhurriyyatan tayyibah, innaka samî'u ad-du'â'",
  fr:"Seigneur, accorde-moi de Ta part une descendance pure. Tu entends parfaitement l'invocation.", src:"Âl 'Imrân, 3:38"},
 {cat:"enfants", t:"Pour que nos enfants prient", note:"",
  ar:"رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ", tr:"Rabbi ij'alnî muqîma as-salâti wa min dhurriyyatî, rabbanâ wa taqabbal du'â'",
  fr:"Seigneur, fais que j'accomplisse assidûment la prière, ainsi qu'une partie de ma descendance. Seigneur, exauce mon invocation.", src:"Ibrâhîm, 14:40"},
 {cat:"enfants", t:"Protéger ses enfants", note:"Le Prophète ﷺ la récitait sur al-Hasan et al-Husayn, et disait que Sayyidunâ Ibrâhîm la récitait sur Ismâ'îl et Ishâq. Pour un seul enfant : « U'îdhuka ».",
  ar:"أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ، مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ", tr:"U'îdhukumâ bi-kalimâti Allâhi at-tâmmah, min kulli shaytânin wa hâmmah, wa min kulli 'aynin lâmmah",
  fr:"Je vous place sous la protection des paroles parfaites d'Allah, contre tout démon, toute bête nuisible et tout mauvais œil.", src:"Rapporté par Al-Bukhârî"},
 {cat:"enfants", t:"Pendant la grossesse et à la naissance", note:"Les paroles de la mère de Maryam, à la naissance de sa fille.",
  ar:"وَإِنِّي أُعِيذُهَا بِكَ وَذُرِّيَّتَهَا مِنَ الشَّيْطَانِ الرَّجِيمِ", tr:"Wa innî u'îdhuhâ bika wa dhurriyyatahâ mina ash-shaytâni ar-rajîm",
  fr:"Je la place, elle et sa descendance, sous Ta protection contre Satan le maudit.", src:"Âl 'Imrân, 3:36"},
 {cat:"parents", t:"Pour nos parents", note:"Pour ses propres parents, et pour ceux de son conjoint.",
  ar:"رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا", tr:"Rabbi irhamhumâ kamâ rabbayânî saghîrâ",
  fr:"Seigneur, fais-leur miséricorde comme ils m'ont élevé quand j'étais petit.", src:"Al-Isrâ', 17:24"},
 {cat:"parents", t:"Pardon pour nous, nos parents et les croyants", note:"",
  ar:"رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ", tr:"Rabbanâ ighfir lî wa li-wâlidayya wa lil-mu'minîna yawma yaqûmu al-hisâb",
  fr:"Seigneur, pardonne-moi, ainsi qu'à mes parents et aux croyants, le jour où se dressera le Compte.", src:"Ibrâhîm, 14:41"},
 {cat:"foyer", t:"Protéger le foyer", note:"Celui qui la dit en s'installant quelque part, rien ne lui nuira jusqu'à ce qu'il en reparte.",
  ar:"أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ", tr:"A'ûdhu bi-kalimâti Allâhi at-tâmmâti min sharri mâ khalaq",
  fr:"Je cherche refuge auprès des paroles parfaites d'Allah contre le mal de ce qu'Il a créé.", src:"Rapporté par Muslim et Mâlik (Al-Muwatta')"},
 {cat:"foyer", t:"La protection du soir", note:"Chaque soir, le Prophète ﷺ récitait Al-Ikhlâs, Al-Falaq et An-Nâs dans ses mains, soufflait dessus, puis les passait sur son corps, trois fois. Âyat al-Kursî avant de dormir protège jusqu'au matin.",
  ar:"قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ قُلْ أَعُوذُ بِرَبِّ النَّاسِ", tr:"Al-Ikhlâs, Al-Falaq, An-Nâs, puis Âyat al-Kursî",
  fr:"Les trois dernières sourates du Coran et le verset du Trône, à réciter en famille avant de dormir.", src:"Rapporté par Al-Bukhârî"}
];
const DUA_CATS = [["avant","Avant le mariage"],["jour","Le jour du mariage"],["couple","La vie de couple"],["enfants","Les enfants"],["parents","Nos parents"],["foyer","Protéger le foyer"]];

const BOOKS = [
 {cat:"bases", lvl:"Débutant", t:"Le Noble Coran, traduction du sens", a:"Plusieurs traductions reconnues (par exemple celle de Muhammad Hamidullah)", why:"Le point de départ. Une traduction du sens, à lire si possible avec un tafsir pour le contexte."},
 {cat:"bases", lvl:"Débutant", t:"Les 40 hadiths", a:"L'imam An-Nawawî", why:"Quarante hadiths qui résument les fondements de l'islam : l'intention, l'islam, la foi, l'excellence, le bon comportement."},
 {cat:"bases", lvl:"Débutant", t:"Riyâd as-Sâlihîn (Les Jardins des vertueux)", a:"L'imam An-Nawawî", why:"Des hadiths classés par thème : patience, sincérité, droits des parents, du conjoint, des voisins. Idéal à lire en famille, un chapitre par soir."},
 {cat:"bases", lvl:"Intermédiaire", t:"Tafsir Ibn Kathîr (version abrégée)", a:"Ibn Kathîr", why:"L'explication du Coran par le Coran et les hadiths. Les versions abrégées existent en français."},
 {cat:"sira", lvl:"Débutant", t:"Le Nectar cacheté (Ar-Rahîq al-Makhtûm)", a:"Safî ar-Rahmân al-Mubârakfûrî", why:"Une biographie du Prophète ﷺ claire et chronologique, primée par la Ligue islamique mondiale."},
 {cat:"sira", lvl:"Débutant", t:"Le Prophète Muhammad : sa vie d'après les sources les plus anciennes", a:"Martin Lings (Abû Bakr Sirâj ad-Dîn)", why:"Un récit vivant et très bien écrit, qui se lit presque comme un roman."},
 {cat:"sira", lvl:"Intermédiaire", t:"Ash-Shamâ'il (Les qualités du Prophète ﷺ)", a:"L'imam At-Tirmidhî", why:"Sa description physique, ses habits, sa façon de manger, de rire, de prier : pour aimer le Prophète ﷺ en le connaissant."},
 {cat:"mariage", lvl:"Débutant", t:"Le livre du mariage (Kitâb an-Nikâh) du Sahîh d'Al-Bukhârî", a:"L'imam Al-Bukhârî", why:"Les hadiths authentiques sur le choix du conjoint, la dot, le repas de noces, la vie de couple et les droits de chacun."},
 {cat:"mariage", lvl:"Débutant", t:"Le livre du mariage d'Al-Muwatta'", a:"L'imam Mâlik", why:"Les hadiths et la pratique de Médine sur le mariage, base de l'école malikite."},
 {cat:"mariage", lvl:"Intermédiaire", t:"Le livre des bons usages en matière de mariage", a:"Al-Ghazâlî (extrait de l'Ihyâ' 'Ulûm ad-Dîn)", why:"Les bienfaits du mariage, le bon comportement entre époux, les droits du mari et de l'épouse, avec une grande finesse psychologique."},
 {cat:"enfants", lvl:"Intermédiaire", t:"L'éducation des enfants en islam (Tarbiyat al-Awlâd)", a:"'Abd Allâh Nâsih 'Ulwân", why:"Un classique sur l'éducation de la foi, du caractère, du corps et de l'esprit, de la naissance à l'adolescence."},
 {cat:"enfants", lvl:"Avancé", t:"Tuhfat al-Mawdûd (règles concernant le nouveau-né)", a:"Ibn Qayyim al-Jawziyya", why:"Le prénom, l'aqîqa, l'allaitement, l'éducation des premières années. Surtout disponible en arabe."},
 {cat:"maliki", lvl:"Débutant", t:"Mukhtasar al-Akhdarî", a:"Al-Akhdarî", why:"Le petit livre des débutants malikites : purification, prière, oubli dans la prière. Parfait pour apprendre les bases pratiques."},
 {cat:"maliki", lvl:"Débutant", t:"Al-Murshid al-Mu'în", a:"Ibn 'Âshir", why:"Le poème appris au Maroc : croyance, fiqh malikite et spiritualité. À étudier de préférence avec un enseignant."},
 {cat:"maliki", lvl:"Intermédiaire", t:"Ar-Risâla", a:"Ibn Abî Zayd al-Qayrawânî", why:"L'abrégé de fiqh malikite étudié depuis mille ans, de la prière au mariage et aux héritages."},
 {cat:"maliki", lvl:"Avancé", t:"Al-Muwatta'", a:"L'imam Mâlik", why:"Le grand livre de l'imam de Médine, hadiths et pratique de la ville du Prophète ﷺ."}
];
const BOOK_CATS = [["bases","Les bases"],["sira","La Sîra"],["mariage","Mariage et couple"],["enfants","Éducation des enfants"],["maliki","Fiqh malikite"]];

// traductions : TR[LANG].duas et TR[LANG].books suivent l'ordre exact des listes françaises
const RT = k => { const L = TR[LANG] && TR[LANG][k], F = k === "duas" ? DUAS : BOOKS; return L && L.length === F.length ? L : null; };
// en arabe, la translittération et la traduction disparaissent ; dans les autres langues, la traduction remplace le français
const duaT = d => { const L = RT("duas"); return L ? Object.assign({}, d, L[DUAS.indexOf(d)], isRTL() ? {tr:"", fr:""} : {}) : d; };
const bookT = b => { const L = RT("books"); return L ? Object.assign({}, b, L[BOOKS.indexOf(b)]) : b; };
const resCat = (cats, k) => ((TR[LANG] && TR[LANG].resCats) || {})[k] || cats.find(c => c[0] === k)[1];
const LVL = {"Débutant":[1,"r.l1"], "Intermédiaire":[2,"r.l2"], "Avancé":[3,"r.l3"]};

let RES_TAB = "dua", RES_CAT = "all";
function copyText(txt){
  try{ navigator.clipboard.writeText(txt).then(() => toast(tr("r.copied", "Copié ✓ Vous pouvez le coller dans un message")), () => fallbackCopy(txt)); }
  catch(e){ fallbackCopy(txt); }
}
function fallbackCopy(txt){
  const t = document.createElement("textarea"); t.value = txt; document.body.appendChild(t); t.select();
  try{ document.execCommand("copy"); toast(tr("r.copiedShort", "Copié ✓")); }catch(e){ toast(tr("r.noCopy", "Copie impossible sur ce navigateur")); }
  t.remove();
}
function renderRessources(){
  const el = $("#ressources");
  const cats = RES_TAB === "dua" ? DUA_CATS : BOOK_CATS;
  const list = (RES_TAB === "dua" ? DUAS : BOOKS).filter(x => RES_CAT === "all" || x.cat === RES_CAT);
  el.innerHTML = `<div class="rwrap">
    <h2 class="sec">${tr("r.title", "Du'â et livres")}</h2>
    <div class="mode"><button data-rt="dua" class="${RES_TAB==="dua"?"on":""}">🤲 ${tr("r.duaTab", "Invocations du mariage")}</button><button data-rt="books" class="${RES_TAB==="books"?"on":""}">📚 ${tr("r.bookTab", "Livres conseillés")}</button></div>
    <p class="lead">${RES_TAB === "dua"
      ? gl(tr("r.duaLead", "Des invocations tirées du Coran et de la Sunna, pour chaque étape : avant le mariage, le jour du mariage, la vie de couple, les enfants. Les sources sont indiquées ; Al-Bukhârî et le Muwatta' en priorité."))
      : gl(tr("r.bookLead", "Une sélection pour apprendre les bases, connaître le Prophète ﷺ et réussir son mariage. Préférez des traductions reconnues, et demandez conseil à un imam ou un enseignant de confiance."))}</p>
    <div class="chips"><button data-rc="all" class="${RES_CAT==="all"?"on":""}">${tr("all", "Tout")}</button>${cats.map(([k]) => `<button data-rc="${k}" class="${RES_CAT===k?"on":""}">${resCat(cats, k)}</button>`).join("")}</div>
    ${RES_TAB === "dua" ? list.map(d0 => { const d = duaT(d0); return `<article class="duacard">
        <div class="dhead"><span class="dcat">${resCat(DUA_CATS, d.cat)}</span><h3>${d.t}</h3></div>
        <p class="dar" lang="ar" dir="rtl">${d.ar}</p>
        ${d.tr ? `<p class="dtr">${d.tr}</p>` : ""}
        ${d.fr ? `<p class="dfr">${QT(d.fr)}</p>` : ""}
        <div class="dfoot"><span class="dsrc">${gl(d.src)}</span><button class="btn alt sm" data-copy="${DUAS.indexOf(d0)}">${tr("r.copy", "Copier")}</button></div>
        ${d.note ? `<p class="dnote">${gl(d.note)}</p>` : ""}
      </article>`; }).join("")
    : `<div class="books">${list.map(b0 => { const b = bookT(b0), L = LVL[b0.lvl] || [3, "r.l3"]; return `<article class="book">
        <span class="blvl l-${L[0]}">${tr(L[1], b0.lvl)}</span>
        <span class="dcat">${resCat(BOOK_CATS, b.cat)}</span>
        <h3>${b.t}</h3><p class="bauth">${b.a}</p><p>${gl(b.why)}</p>
        ${CONFIG.librairie ? `<a class="btn alt sm" href="${esc(CONFIG.librairie)}" target="_blank" rel="noopener">${tr("r.buy", "Où l'acheter")}</a>` : ""}
      </article>`; }).join("")}</div>
      <p class="note">${CONFIG.librairie ? "" : tr("r.noShop", "Des liens vers une librairie partenaire seront ajoutés prochainement. En attendant, ces livres se trouvent dans les librairies islamiques et en ligne. ")}${tr("r.check", "Cette sélection est indicative : faites-la valider par une personne de science.")}</p>`}
  </div>`;
  $$("#ressources [data-rt]").forEach(b => b.onclick = () => { RES_TAB = b.dataset.rt; RES_CAT = "all"; renderRessources(); });
  $$("#ressources [data-rc]").forEach(b => b.onclick = () => { RES_CAT = b.dataset.rc; renderRessources(); });
  $$("#ressources [data-copy]").forEach(b => b.onclick = () => { const d = duaT(DUAS[+b.dataset.copy]); copyText(`${d.t}\n\n${d.ar}\n\n${d.tr ? d.tr + "\n\n" : ""}${d.fr ? QT(d.fr) + "\n" : ""}(${d.src})\n\n${tr("r.sign", "Sakina")}`); });
}
