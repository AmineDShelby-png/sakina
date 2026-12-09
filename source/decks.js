// ======== PAQUETS ========
const T_DEBATS = [
 {id:"d-femme", name:"Femme et droits", ar:"حقوق", color:"#8c2f39", q:[
  "En islam, la nafaqa revient au mari. La femme doit-elle quand même participer aux dépenses du foyer ?",
  "L'argent de la femme lui appartient entièrement. Comment le vivre concrètement dans notre couple ?",
  "Dans certains cas, la femme hérite de la moitié de la part de l'homme, car c'est lui qui porte la nafaqa. Comment l'expliquer à quelqu'un qui trouve cela injuste ?",
  "Les tâches ménagères sont-elles une obligation pour l'épouse ? Les savants divergent : qu'en penses-tu ?",
  "Le travail de la femme après la naissance des enfants : liberté, nécessité ou choix de couple ?",
  "La qiwâma du mari : autorité, service, ou les deux ?",
  "Le khul' permet à la femme de demander la séparation. Que dit-il de la place de la femme en islam ?",
  "Mahr symbolique ou mahr important : qu'est-ce qui honore vraiment la femme ?",
  "Les droits de la femme en islam sont-ils bien connus des musulmans eux-mêmes ? Lesquels sont oubliés ?",
  "Les savants reconnaissent à l'épouse le droit à un logement indépendant. Comment concilier ce droit avec le devoir envers les parents ?"
 ]},
 {id:"d-fam", name:"Belle-famille", ar:"أصهار", color:"#7a5c99", q:[
  "Ta mère ou ma mère, une fois âgée, doit-elle vivre avec nous ? Pour et contre.",
  "La maison de repos pour nos parents : jamais, ou parfois nécessaire ?",
  "Habiter près de nos familles ou garder une certaine distance ?",
  "La polygamie : comment la comprends-tu, et quelle est ta position pour notre couple ?",
  "La pression des familles pour avoir vite des enfants : comment y répondre ?",
  "Les grands-parents peuvent-ils éduquer nos enfants à leur façon quand ils les gardent ?",
  "Prêter de l'argent à la famille : faut-il exiger le remboursement ?",
  "Le Coran loue ceux dont « les affaires se décident par consultation entre eux ». Le mari doit-il consulter sa femme pour chaque grande décision ?|Ash-Shûrâ, 42:38",
  "Se marier avec une personne d'une autre culture ou d'une autre origine : richesse ou défi ?",
  "Faut-il se marier jeune, ou finir ses études d'abord ?"
 ]},
 {id:"d-enf", name:"Enfants", ar:"تربية", color:"#2b7a8c", q:[
  "École publique, école islamique ou instruction à la maison : quel choix pour nos enfants ?",
  "À quel âge un enfant devrait-il avoir son premier téléphone ?",
  "Le hijab de nos filles : obligation à enseigner, choix à respecter, ou les deux ?",
  "Éduquer nos enfants : où s'arrête la fermeté, où commence la violence ?",
  "Transmettre l'arabe à nos enfants : priorité absolue ou simple bonus ?",
  "Anniversaires, fête des mères, Noël à l'école : que fait-on avec nos enfants ?",
  "Parler de puberté et d'intimité à nos enfants : qui en parle, et à quel âge ?",
  "Nos enfants devront-ils choisir leur conjoint librement, ou avec notre accord ?",
  "Le prénom de nos enfants : qui a le dernier mot ?",
  "La tradition invite à enseigner la prière dès 7 ans. Comment la faire aimer sans la rendre pesante ?"
 ]},
 {id:"d-soc", name:"Société", ar:"مجتمع", color:"#b5832a", q:[
  "Faut-il partager les codes de nos téléphones dans le couple ?",
  "Les relations entre hommes et femmes au travail ou aux études : où mettre la limite ?",
  "Acheter une maison en Europe avec un prêt à intérêt : les avis divergent. Qu'en penses-tu ?",
  "Vivre en Europe ou faire la hijra : où élever au mieux nos enfants ?",
  "Montrer notre vie de couple sur les réseaux sociaux : jamais, un peu, ou librement ?",
  "La place des femmes à la mosquée : faut-il leur donner plus d'espace et de rôle ?",
  "Partir en vacances chacun de son côté, avec ses amis : oui ou non ?",
  "La musique : les avis des savants divergent. Quelle est ta position, et pourquoi ?",
  "Le congé parental du père : une bonne chose pour notre famille ?",
  "Suivre un seul madhab, ou prendre l'avis le plus facile selon les situations ?"
 ]}
];

const T_AVANT = [
 {id:"a-foi", name:"Foi et valeurs", ar:"إيمان", color:"#2f6b5a", q:[
  "Quelle place occupe la prière dans ta journée aujourd'hui, honnêtement ?",
  "Qu'est-ce qui te rapproche le plus d'Allah ﷻ en ce moment ?",
  "Suis-tu un madhab ou un savant en particulier ? Comment prends-tu tes avis religieux ?",
  "Comment imagines-tu la pratique religieuse dans notre futur foyer ?",
  "Pour toi, où est la frontière entre la culture et la religion dans le mariage ?",
  "Comment vis-tu le Ramadan, et comment aimerais-tu le vivre à deux ?",
  "Quelle est ta position sur le hijab, la mixité et les fréquentations ?",
  "« Une femme est épousée pour quatre choses : ses biens, sa lignée, sa beauté et sa religion. Choisis celle qui a la religion. » Qu'est-ce qui compte le plus pour toi ?|Rapporté par Al-Bukhârî",
  "As-tu fait l'istikhâra pour ce mariage ? Que ressens-tu ?",
  "Quel objectif religieux aimerais-tu atteindre dans les cinq prochaines années ?",
  "Comment réagirais-tu si je devenais plus pratiquant(e), ou moins pratiquant(e), que toi ?",
  "Quel compagnon ou quelle compagne du Prophète ﷺ t'inspire, et pourquoi ?",
  "Comment veux-tu célébrer notre mariage : simple ou grand, avec ou sans musique ?",
  "Quelle part de tes revenus aimerais-tu consacrer à la sadaqa ?",
  "Qu'attends-tu de moi pour t'aider dans ta religion ?"
 ]},
 {id:"a-car", name:"Caractère", ar:"أخلاق", color:"#3d5a80", q:[
  "Comment te décriraient tes amis les plus proches, en trois mots ?",
  "Quel est ton plus grand défaut, et comment le travailles-tu ?",
  "Comment réagis-tu quand tu es en colère ? Que faut-il faire, ou ne pas faire ?",
  "As-tu des problèmes de santé, physique ou psychologique, que je devrais connaître ?",
  "Y a-t-il quelque chose de ton passé qui pourrait peser sur notre mariage ?",
  "Comment traverses-tu le stress et les périodes difficiles ?",
  "Comment est ta relation avec tes parents, tes frères et tes sœurs ?",
  "Qu'est-ce qui te blesse le plus dans une relation ?",
  "Es-tu plutôt casanier (casanière) ou toujours dehors ?",
  "Comment présentes-tu tes excuses quand tu as tort ?",
  "Sur quoi ne transigeras-tu jamais ?",
  "Quelle expérience difficile t'a le plus fait grandir ?",
  "Comment montres-tu ton affection ?",
  "Quelles sont tes habitudes : sommeil, écrans, sport, sorties ?",
  "Pourquoi veux-tu te marier maintenant ?"
 ]},
 {id:"a-roles", name:"Vie à deux", ar:"الحياة الزوجية", color:"#b0475d", q:[
  "Comment vois-tu le partage des tâches à la maison ?",
  "Souhaites-tu que ton épouse travaille ? Souhaites-tu travailler après le mariage ?",
  "Où voudrais-tu que nous vivions : près de ta famille, de la mienne, ou ailleurs ?",
  "Est-il envisageable de vivre chez tes parents ? Pour combien de temps ?",
  "Combien d'enfants souhaites-tu, in shâ Allah, et à quel moment ?",
  "Comment vois-tu l'éducation des enfants : école, langue, religion ?",
  "Comment règles-tu un désaccord dans un couple ?",
  "Quelle place auront nos familles dans nos décisions de couple ?",
  "Comment imagines-tu une journée ordinaire de notre vie à deux ?",
  "Quelles amitiés comptes-tu garder après le mariage, et à quelle fréquence ?",
  "Que penses-tu de la polygamie ?",
  "Y a-t-il des conditions que tu aimerais inscrire dans l'acte de mariage ?",
  "Comment veux-tu que nous passions nos vacances et nos week-ends ?",
  "Qu'est-ce qui, pour toi, fait un bon mari ou une bonne épouse ?",
  "Quelle est ta plus grande crainte à propos du mariage ?"
 ]},
 {id:"a-proj", name:"Projets et argent", ar:"مال", color:"#b5832a", q:[
  "Quelle est ta situation financière : revenus, dettes, crédits ?",
  "Avec l'argent, es-tu plutôt dépensier (dépensière) ou économe ?",
  "Quel mahr te semble juste, et pourquoi ?",
  "Que penses-tu des crédits à intérêt pour une voiture ou une maison ?",
  "Aides-tu financièrement ta famille ? Cela continuera-t-il après le mariage ?",
  "Quels sont tes projets professionnels pour les cinq prochaines années ?",
  "Aimerais-tu reprendre des études ou changer de métier un jour ?",
  "Compte commun ou comptes séparés ?",
  "Quel budget imagines-tu pour le mariage et la walîma ?",
  "Rêves-tu de vivre un jour dans un autre pays ?",
  "Quel train de vie te semble raisonnable pour un jeune couple ?",
  "Quel est ton rapport aux dettes, même petites, auprès des amis ?",
  "« Ô jeunes gens, que celui d'entre vous qui en a les moyens se marie. » Te sens-tu prêt(e), matériellement et moralement ?|Rapporté par Al-Bukhârî",
  "Qui gérera les finances du foyer, et comment ?",
  "Quel est le plus grand projet de ta vie ?"
 ]}
];

const T_DEFIS = [
 {id:"f-douceur", name:"Douceur", ar:"لطف", color:"#b0475d", q:[
  "Écris trois qualités de ton conjoint (ta conjointe) sur un papier et glisse-le dans sa poche ou son sac.",
  "Prépare sa boisson préférée sans qu'on te le demande.",
  "Regardez-vous dans les yeux pendant une minute, sans parler.",
  "Dis à ton conjoint (ta conjointe) une chose qu'il (elle) a faite cette semaine et qui t'a touché(e).",
  "Offrez-vous un petit cadeau à moins de 5 euros avant la fin de la semaine.",
  "Envoie-lui demain un message d'amour au moment où il (elle) s'y attend le moins.",
  "Racontez-vous votre plus beau moment de la semaine.",
  "Prends en charge, pendant une journée, une tâche qu'il (elle) fait d'habitude.",
  "Faites-vous chacun un compliment jamais dit auparavant.",
  "Donne-lui une bouchée de ta main. « Même la bouchée que tu mets dans la bouche de ton épouse est une aumône. »|Rapporté par Al-Bukhârî"
 ]},
 {id:"f-foi", name:"Foi", ar:"إيمان", color:"#2f6b5a", q:[
  "Priez ensemble les deux prochaines prières, en commun.",
  "Lisez ensemble une page du Coran avec sa traduction, et partagez ce qui vous touche.",
  "Faites chacun une invocation à voix haute pour l'autre.",
  "Choisissez ensemble une sadaqa à donner cette semaine, même petite.",
  "Apprenez ensemble une nouvelle invocation de la Sunna.",
  "Jeûnez ensemble le prochain lundi ou le prochain jeudi.",
  "Dites ensemble cent fois « SubhânAllâh wa bi-hamdih » ce soir : ses péchés sont effacés à celui qui le dit cent fois dans la journée.|Rapporté par Al-Bukhârî et Mâlik (Al-Muwatta')",
  "Écoutez ensemble un rappel de 15 minutes, puis discutez-en.",
  "Appelez ou visitez un parent que vous n'avez pas contacté depuis longtemps.",
  "Écrivez ensemble trois bienfaits d'Allah ﷻ sur votre couple, et remerciez-Le."
 ]},
 {id:"f-aventure", name:"Aventure", ar:"مغامرة", color:"#b5832a", q:[
  "Préparez ensemble une recette que vous n'avez jamais cuisinée.",
  "Faites une promenade de 30 minutes sans téléphone.",
  "Planifiez en 10 minutes votre prochain voyage, même imaginaire.",
  "Faites une course à pied ensemble, comme le Prophète ﷺ avec ʿÂ'isha.|Rapporté par Abû Dâwûd",
  "Organisez un pique-nique dans un endroit que vous ne connaissez pas.",
  "Échangez vos rôles pour une soirée : chacun fait ce que l'autre fait d'habitude.",
  "Regardez vos photos de mariage et choisissez-en une à encadrer.",
  "Apprenez ensemble dix mots d'une langue étrangère.",
  "Faites un quiz Sakina en duo : le perdant prépare le dessert.",
  "Écrivez une lettre à ouvrir à votre prochain anniversaire de mariage."
 ]}
];

const T_AMIS = [
 {id:"m-rire", name:"Rires", ar:"ضحك", color:"#b5832a", q:[
  "Quelle est la situation la plus gênante que tu aies vécue ?",
  "Quel plat raté restera dans ta mémoire pour toujours ?",
  "Si tu étais un animal, lequel serais-tu, et pourquoi ?",
  "Quel est le pire cadeau que tu aies reçu ?",
  "Quelle mode as-tu suivie et regrettes-tu aujourd'hui ?",
  "Imite quelqu'un du groupe : les autres doivent deviner qui.",
  "Quel est ton talent caché le plus inutile ?",
  "Quelle bêtise as-tu faite enfant que tes parents ignorent encore ?",
  "Si tu ne pouvais manger qu'un seul plat toute ta vie, lequel choisirais-tu ?",
  "Quel métier aurais-tu détesté faire ?",
  "Raconte ton pire voyage.",
  "Qui, dans le groupe, survivrait le plus longtemps sur une île déserte ?",
  "Quelle est ton expression fétiche ?",
  "Si tu gagnais un voyage demain, où partirais-tu, et avec qui du groupe ?",
  "Quel est le surnom le plus drôle qu'on t'ait donné ?"
 ]},
 {id:"m-prof", name:"Profondeur", ar:"عمق", color:"#3d5a80", q:[
  "Quelle personne a changé ta vie, et comment ?",
  "Quelle est la meilleure décision que tu aies prise ?",
  "Qu'est-ce qui te rend vraiment heureux (heureuse) aujourd'hui ?",
  "Quelle leçon as-tu apprise à tes dépens ?",
  "Quel conseil donnerais-tu à la personne que tu étais il y a dix ans ?",
  "De quoi as-tu le plus peur pour l'avenir ?",
  "Quelle est ta définition de la réussite ?",
  "Quel livre ou quel film t'a fait réfléchir ?",
  "Qu'aimerais-tu apprendre avant tes 40 ans ?",
  "Quel moment de ta vie aimerais-tu revivre ?",
  "Qu'est-ce que les gens ignorent souvent de toi ?",
  "Quel rêve n'as-tu pas encore abandonné ?",
  "Qu'est-ce qui te fait perdre confiance en toi ?",
  "Quelle cause te tient à cœur ?",
  "Quel héritage voudrais-tu laisser ?"
 ]},
 {id:"m-frat", name:"Fraternité", ar:"أخوّة", color:"#2f6b5a", q:[
  "Comment as-tu rencontré la personne à ta droite ? Quel est ton premier souvenir avec elle ?",
  "Quel rappel ou quel verset t'a aidé(e) dans un moment difficile ?",
  "Quelle qualité admires-tu chez chaque personne présente ?",
  "« Aucun de vous ne croit vraiment tant qu'il n'aime pas pour son frère ce qu'il aime pour lui-même. » Comment le vivre entre nous ?|Rapporté par Al-Bukhârî",
  "Quel projet utile pourrions-nous mener ensemble, en groupe ?",
  "Qui t'a fait aimer la religion ?",
  "Quelle sourate aimes-tu réciter, et pourquoi ?",
  "Comment pouvons-nous nous aider à rester sur le droit chemin ?",
  "Quel compagnon du Prophète ﷺ aimerais-tu rencontrer, et que lui demanderais-tu ?",
  "Raconte un moment où un ami t'a vraiment aidé(e).",
  "Quelle bonne habitude aimerais-tu que le groupe t'aide à prendre ?",
  "« Le musulman est celui dont les musulmans sont à l'abri de sa langue et de sa main. » Comment éviter la médisance entre nous ?|Rapporté par Al-Bukhârî",
  "Si tu faisais une invocation pour le groupe, que demanderais-tu ?",
  "Quel souvenir de Ramadan partagé te reste en mémoire ?",
  "Comment voudrais-tu que l'on se souvienne de notre amitié dans vingt ans ?"
 ]}
];

const DECKS = [
 {id:"annee", name:"Un an après", ar:"مودّة ورحمة", color:"#1f4a3f", art:"rings",
  tagline:"Se redécouvrir après la première année de mariage",
  themes: THEMES.filter(t => t.id !== "debat"),
  verse:{ar:"وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً", fr:"« Et Il a mis entre vous de l'affection et de la miséricorde. » (Ar-Rûm, 30:21)"},
  rules:["Choisissez un thème ou mélangez le paquet.","À tour de rôle, tirez une carte et lisez-la à l'autre.","L'autre répond, puis vous répondez aussi.","On écoute sans interrompre ni juger.","Chacun peut passer 3 cartes par partie."]},
 {id:"debats", name:"Débats du foyer", ar:"نقاش", color:"#8c2f39", art:"scale", tag:"Qu'en penses-tu ?",
  tagline:"Les grandes questions du couple, abordées avec respect",
  themes: T_DEBATS,
  verse:{ar:"وَأَمْرُهُمْ شُورَىٰ بَيْنَهُمْ", fr:"« Leurs affaires se décident par consultation entre eux. » (Ash-Shûrâ, 42:38)"},
  rules:["Tirez une carte et lisez-la à voix haute.","Chacun donne son avis, sans être interrompu.","Puis chacun essaie de défendre l'avis de l'autre.","Cherchez ensuite ce que disent les savants.","Le but n'est pas de gagner, mais de se comprendre."]},
 {id:"avant", name:"Avant le oui", ar:"قبل الارتباط", color:"#3d5a80", art:"arch",
  tagline:"Les questions essentielles de la muqabala, pour les fiancés",
  themes: T_AVANT,
  verse:{ar:"وَأَخَذْنَ مِنكُم مِّيثَاقًا غَلِيظًا", fr:"« Elles ont reçu de vous un engagement solennel. » (An-Nisâ', 4:21)"},
  rules:["À utiliser pendant la muqabala, en présence d'un tiers de confiance.","Choisissez quelques cartes par thème, pas tout le paquet.","Répondez avec sincérité : mieux vaut une vérité aujourd'hui qu'une surprise demain.","Notez les points importants pour en parler aux familles.","Terminez par l'istikhâra."]},
 {id:"defis", name:"Défis à deux", ar:"تحدّيات", color:"#9a4a2c", art:"spark", kind:"defis", tag:"Défi",
  tagline:"Des actions concrètes pour raviver la tendresse et la foi",
  themes: T_DEFIS,
  rules:["Tirez une carte chaque soir, ou une par semaine.","Relevez le défi dans les 24 heures.","Pas de défi refusé : on peut seulement le reporter une fois.","Notez vos défis réussis dans le journal."]},
 {id:"amis", name:"Entre amis", ar:"أُخُوّة", color:"#2b5f7a", art:"circles",
  tagline:"Rire, réfléchir et se rapprocher en groupe",
  themes: T_AMIS,
  rules:["Asseyez-vous en cercle.","Chacun tire une carte à son tour et répond en premier.","Les autres peuvent ajouter leur réponse.","Ce qui se dit dans le cercle reste dans le cercle."]}
];
