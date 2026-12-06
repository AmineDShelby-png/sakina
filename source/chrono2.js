// ======== CHRONOLOGIE : 50 frises, histoire de l'islam ========
(() => {
  const RM = ["L'Europe moderne", "Le XXe siècle"];
  const keep = CHRONO.filter(c => !RM.includes(c.t));
  CHRONO.length = 0; CHRONO.push(...keep);
  const ind = CHRONO.find(c => c.t === "Indépendances et libertés");
  if(ind){
    ind.t = "Indépendances de pays musulmans";
    ind.items = [["Indonésie","1945"],["Pakistan","1947"],["Maroc et Tunisie","1956"],["Algérie","1962"]];
    ind.e = "En moins de vingt ans, une grande partie du monde musulman a retrouvé son indépendance.";
  }
  const lv = {"La vie du Prophète ﷺ":1, "Les grandes batailles":2, "Les califes bien guidés":1, "La naissance des quatre imams":2, "La mort des grands savants du hadith":3, "Les prophètes":1, "Le Maghreb et l'Andalousie":2, "Grandeur et épreuves":2, "Le XIVe siècle":3, "Indépendances de pays musulmans":2, "Les épouses du Prophète ﷺ":3};
  CHRONO.forEach(c => { c.d = lv[c.t] || 2; });
})();
CHRONO.push(
 // ---------- FACILE ----------
 {d:1,t:"L'ordre des sourates dans le mushaf",items:[["Al-Fâtiha","1re sourate"],["Al-Baqara","2e"],["Yâ-Sîn","36e"],["An-Nâs","114e"]],e:"Le mushaf commence par Al-Fâtiha et se termine par An-Nâs."},
 {d:1,t:"Les prières de la journée",items:[["Le fajr","à l'aube"],["Le dhuhr","après le zénith"],["Le 'asr","l'après-midi"],["Le maghrib","au coucher du soleil"]],e:"Le 'ishâ' vient ensuite, à la tombée de la nuit."},
 {d:1,t:"Les mois du calendrier hégirien",items:[["Muharram","1er mois"],["Rajab","7e mois"],["Ramadan","9e mois"],["Dhû al-Hijja","12e mois"]],e:"Muharram, Rajab, Dhû al-Qi'da et Dhû al-Hijja sont les quatre mois sacrés."},
 {d:1,t:"Les étapes d'une rak'a",items:[["Le takbîr","« Allâhu akbar »"],["La récitation de la Fâtiha","debout"],["L'inclinaison (rukû')","« Subhâna Rabbiya al-'Azîm »"],["La prosternation (sujûd)","« Subhâna Rabbiya al-A'lâ »"]],e:"Une rak'a compte une station debout, une inclinaison et deux prosternations."},
 {d:1,t:"Les ablutions dans l'ordre de la Sunna",items:[["Laver les mains","jusqu'aux poignets"],["Se rincer la bouche et le nez","trois fois"],["Laver le visage","puis les bras"],["Laver les pieds","jusqu'aux chevilles"]],e:"Chez les malikites, l'ordre est une sunna ; il est obligatoire chez les shafi'ites et les hanbalites."},
 {d:1,t:"Les prophètes, d'Ibrâhîm à Mûsâ",items:[["Ibrâhîm","l'ami intime d'Allah"],["Ya'qûb","son petit-fils"],["Yûsuf","fils de Ya'qûb"],["Mûsâ","bien plus tard, en Égypte"]],e:"Les descendants de Ya'qûb se sont installés en Égypte avec Yûsuf, où naquit plus tard Mûsâ."},
 // ---------- MOYEN ----------
 {d:2,t:"Avant la prophétie",items:[["Naissance du Prophète ﷺ","vers 570"],["Mort de sa mère Âmina","vers 576, à 6 ans"],["Mariage avec Khadîja","vers 595, à 25 ans"],["L'arbitrage de la Pierre noire","vers 605, à 35 ans"]],e:"Quarante ans d'une vie droite, qui lui valut le surnom d'Al-Amîn avant la révélation."},
 {d:2,t:"Les débuts de l'islam à La Mecque",items:[["Première révélation à Hirâ'","610"],["Début de la prédication publique","vers 613"],["Première émigration en Abyssinie","vers 615"],["Boycott des Banû Hâshim","vers 616 à 619"]],e:"Les premières années furent celles de la patience face à la persécution."},
 {d:2,t:"Les premières années à Médine",items:[["Construction de la mosquée du Prophète ﷺ","an 1"],["Changement de qibla vers La Mecque","an 2, avant Badr"],["Bataille de Badr","Ramadan de l'an 2"],["Expulsion des Banû Qaynuqâ'","Shawwâl de l'an 2"]],e:"L'an 2 fut aussi celui de l'obligation du jeûne de Ramadan et de la zakat al-fitr."},
 {d:2,t:"Les expéditions de l'an 7 et 8",items:[["Khaybar","an 7"],["Mu'ta","an 8, Jumâdâ"],["Ouverture de La Mecque","an 8, Ramadan"],["Hunayn","an 8, Shawwâl"]],e:"En un peu plus d'un an, l'islam s'imposa dans tout le Hedjaz."},
 {d:2,t:"La fin de la mission",items:[["Expédition de Tabûk","an 9, Rajab"],["Pèlerinage dirigé par Abû Bakr","an 9, Dhû al-Hijja"],["Pèlerinage d'Adieu","an 10"],["Décès du Prophète ﷺ","an 11"]],e:"« Aujourd'hui, J'ai parachevé pour vous votre religion » fut révélé lors du Pèlerinage d'Adieu."},
 {d:2,t:"La préservation du Coran",items:[["Compilation sous Abû Bakr","vers 633"],["Copies officielles de 'Uthmân","vers 650"],["Points de voyelles d'Abû al-Aswad ad-Du'alî","vers 670"],["Signes de voyelles actuels d'Al-Khalîl","vers 770"]],e:"Le texte n'a pas changé : seule l'écriture a été rendue plus facile à lire."},
 {d:2,t:"Les Abbassides",items:[["Arrivée des Abbassides au pouvoir","750"],["Fondation de Bagdad","762"],["Califat de Hârûn ar-Rashîd","786"],["Destruction de Bagdad par les Mongols","1258"]],e:"Cinq siècles de califat abbasside, avec Bagdad pour cœur intellectuel."},
 {d:2,t:"La mort des quatre imams",items:[["Abû Hanîfa","150 H"],["Mâlik","179 H"],["Ash-Shâfi'î","204 H"],["Ahmad ibn Hanbal","241 H"]],e:"En moins d'un siècle, les quatre écoles étaient fondées."},
 {d:2,t:"Al-Andalus",items:[["Arrivée de Târiq ibn Ziyâd","711"],["Émirat omeyyade de Cordoue","756"],["Califat de Cordoue","929"],["Chute de Grenade","1492"]],e:"Près de huit siècles de présence musulmane dans la péninsule Ibérique."},
 {d:2,t:"Les dynasties du Maroc",items:[["Les Idrissides","fin du VIIIe siècle"],["Les Almoravides","XIe siècle"],["Les Almohades","XIIe siècle"],["Les Mérinides","XIIIe siècle"]],e:"Chaque dynastie a laissé ses monuments : Fès, Marrakech, la Koutoubia, les médersas."},
 {d:2,t:"Les mosquées célèbres",items:[["Mosquée de Qubâ'","622"],["Mosquée des Omeyyades à Damas","vers 715"],["Grande mosquée de Cordoue","785"],["Mosquée Hassan II à Casablanca","1993"]],e:"Treize siècles d'architecture islamique, de Médine à l'Atlantique."},
 {d:2,t:"Les grands lieux de savoir",items:[["Al-Qarawiyyîn à Fès","859"],["Al-Azhar au Caire","970"],["La Nizâmiyya de Bagdad","1067"],["Sankoré à Tombouctou","XIVe-XVe siècle"]],e:"Des lieux d'enseignement qui ont attiré des étudiants de tout le monde musulman."},
 {d:2,t:"Croisades et Mongols",items:[["Prise de Jérusalem par les croisés","1099"],["Victoire de Hattîn et reprise de Jérusalem","1187"],["Victoire de 'Ayn Jâlût sur les Mongols","1260"],["Chute d'Acre, dernière place croisée","1291"]],e:"Deux siècles de croisades, conclus par les Mamelouks."},
 {d:2,t:"Les Ottomans",items:[["Fondation par Osman Ier","vers 1299"],["Ouverture de Constantinople","1453"],["Début du règne de Soliman","1520"],["Abolition du califat","1924"]],e:"Plus de six siècles d'histoire ottomane."},
 {d:2,t:"Les savants de l'âge d'or",items:[["Al-Khwârizmî","né vers 780"],["Ar-Râzî","né vers 865"],["Ibn Sînâ","né en 980"],["Ibn Rushd","né en 1126"]],e:"De Bagdad à Cordoue, quatre siècles de sciences."},
 {d:2,t:"Les prophètes, de Mûsâ à Zakariyyâ",items:[["Mûsâ","la sortie d'Égypte"],["Dâwûd","vainqueur de Jâlût"],["Sulaymân","son fils"],["Zakariyyâ","tuteur de Maryam"]],e:"Zakariyyâ vécut juste avant 'Îsâ, qui était le cousin de son fils Yahyâ."},
 {d:2,t:"L'ordre des sourates (2)",items:[["Âl 'Imrân","3e"],["Al-Kahf","18e"],["Al-Mulk","67e"],["Al-Ikhlâs","112e"]],e:"Al-Kahf est au milieu du Coran ; Al-Mulk ouvre le 29e juz'."},
 {d:2,t:"Les rites du Hajj",items:[["Entrée en état d'ihrâm","au mîqât"],["Station à 'Arafa","le 9 Dhû al-Hijja"],["Nuit à Muzdalifa","la nuit suivante"],["Lapidation et sacrifice","le 10, jour de l'Aïd"]],e:"« Le Hajj, c'est 'Arafa. »"},
 {d:2,t:"L'expansion de l'islam",items:[["Victoire du Yarmouk en Syrie","636"],["Ouverture de l'Égypte","641"],["Fondation de Kairouan","670"],["Arrivée en Andalousie","711"]],e:"En moins d'un siècle, l'islam s'étendit de l'Arabie à l'Atlantique."},
 // ---------- DIFFICILE ----------
 {d:3,t:"Les dernières années à La Mecque",items:[["Fin du boycott","vers 619"],["Mort d'Abû Tâlib et de Khadîja","l'Année de la Tristesse"],["Voyage à Tâ'if","peu après"],["Second pacte d'Al-'Aqaba","622"]],e:"Après les épreuves, l'ouverture vint de Médine."},
 {d:3,t:"Les enfants et petits-enfants du Prophète ﷺ",items:[["Naissance de Fâtima","avant la prophétie"],["Naissance d'al-Hasan","an 3"],["Naissance d'al-Husayn","an 4"],["Naissance d'Ibrâhîm","an 8"]],e:"Ibrâhîm, fils de Mâriya, mourut en bas âge en l'an 10."},
 {d:3,t:"Sous le califat de 'Umar",items:[["Bataille du Yarmouk","636"],["Bataille d'Al-Qâdisiyya","636 ou 637"],["Entrée à Jérusalem","637 ou 638"],["Bataille de Nahâwand","642"]],e:"En dix ans, l'empire perse tomba et la Syrie fut ouverte."},
 {d:3,t:"Les années de fitna",items:[["Assassinat de 'Uthmân","656"],["Bataille du Chameau","656"],["Bataille de Siffîn","657"],["L'année de l'unité","661"]],e:"Al-Hasan céda le pouvoir pour réunir la communauté, comme l'avait annoncé le Prophète ﷺ."},
 {d:3,t:"Les Omeyyades",items:[["Califat de Mu'âwiya","661"],["Drame de Kerbala","680"],["Achèvement du Dôme du Rocher","691"],["Chute des Omeyyades en Orient","750"]],e:"La dynastie omeyyade se poursuivit ensuite en Andalousie."},
 {d:3,t:"La naissance des savants du hadith",items:[["L'imam Mâlik","93 H"],["L'imam Ahmad","164 H"],["L'imam Al-Bukhârî","194 H"],["L'imam Muslim","vers 204 H"]],e:"Muslim fut l'élève d'Al-Bukhârî."},
 {d:3,t:"Les grands savants malikites",items:[["Sahnûn","mort en 240 H"],["Ibn Abî Zayd al-Qayrawânî","mort en 386 H"],["Al-Qâdî 'Iyâd","mort en 544 H"],["Khalîl ibn Ishâq","mort en 776 H"]],e:"De Kairouan au Caire, en passant par Ceuta et Grenade : la chaîne de l'école malikite."},
 {d:3,t:"La fin d'Al-Andalus",items:[["Chute de Tolède","1085"],["Victoire almoravide de Zallâqa","1086"],["Défaite d'Al-'Iqâb (Las Navas de Tolosa)","1212"],["Chute de Cordoue","1236"]],e:"Après 1236, seul le royaume de Grenade resta musulman, jusqu'en 1492."},
 {d:3,t:"Le Maroc jusqu'à l'indépendance",items:[["Les Mérinides","XIIIe au XVe siècle"],["Les Saadiens","XVIe siècle"],["Les Alaouites","depuis le XVIIe siècle"],["Indépendance du Maroc","1956"]],e:"Les Alaouites règnent toujours au Maroc."},
 {d:3,t:"Les villes du Maghreb",items:[["Kairouan","vers 670"],["Fès","789"],["Marrakech","vers 1070"],["Rabat (Ribât al-Fath)","fin du XIIe siècle"]],e:"Chaque ville est née d'une dynastie ou d'une conquête."},
 {d:3,t:"Les Ottomans à leur apogée",items:[["Fin des Mamelouks et prise du Caire","1517"],["Premier siège de Vienne","1529"],["Bataille de Lépante","1571"],["Second siège de Vienne","1683"]],e:"1683 marque le début du recul ottoman en Europe."},
 {d:3,t:"Les voyageurs et historiens",items:[["Al-Mas'ûdî, les Prairies d'or","Xe siècle"],["Voyage d'Ibn Jubayr","1183"],["Départ d'Ibn Battûta","1325"],["La Muqaddima d'Ibn Khaldûn","1377"]],e:"Quatre siècles de récits et d'observations du monde."},
 {d:3,t:"L'islam en Afrique",items:[["Émigration en Abyssinie","vers 615"],["Expansion almoravide au Sahel","XIe siècle"],["Pèlerinage de Mansa Musa","1324"],["Règne d'Askia Mohammed","à partir de 1493"]],e:"Le commerce transsaharien a porté l'islam jusqu'au Niger."},
 {d:3,t:"Les prophètes, d'Âdam à Sâlih",items:[["Âdam","le premier homme"],["Nûh","le déluge"],["Hûd","envoyé à 'Âd"],["Sâlih","envoyé à Thamûd"]],e:"Le Coran cite souvent Hûd puis Sâlih, après Nûh (Al-A'râf, Hûd, Ash-Shu'arâ')."},
 {d:3,t:"L'ordre de révélation",items:[["Al-'Alaq","la toute première"],["Al-Muddaththir","peu après"],["Al-Isrâ'","fin de la période mecquoise"],["Al-Mâ'ida","parmi les dernières"]],e:"L'ordre de révélation est différent de l'ordre du mushaf."},
 {d:3,t:"Résistances et indépendance",items:[["Reddition de l'émir Abd el-Kader","1847"],["Victoire d'Abdelkrim à Anoual","1921"],["Exécution d'Omar al-Mukhtar","1931"],["Indépendance du Maroc","1956"]],e:"Un siècle de résistance face à la colonisation."}
);
