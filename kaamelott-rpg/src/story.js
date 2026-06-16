export const CLASSES = [
  {
    id: "chevalier",
    nom: "Chevalier de la Table Ronde",
    description: "Vous êtes censé être l'élite de la chevalerie bretonne. En théorie.",
    stats: { courage: 3, intelligence: 2, lachete: 8, incomprehension: 5, charisme: 4, pv: 20 },
    emoji: "⚔️",
    citation: "— Sire, je suis prêt à mourir pour Camelot. Enfin... mourir c'est un grand mot."
  },
  {
    id: "mage",
    nom: "Apprenti Mage Raté",
    description: "Vous avez étudié la magie pendant 12 ans. Vous savez faire apparaître des pigeons morts.",
    stats: { courage: 2, intelligence: 7, lachete: 6, incomprehension: 8, charisme: 3, pv: 15 },
    emoji: "🔮",
    citation: "— J'ai une formation, moi. Contrairement à certains."
  },
  {
    id: "barde",
    nom: "Barde Incompris",
    description: "Votre musique est qualifiée de 'crime contre l'humanité' par la Table Ronde.",
    stats: { courage: 4, intelligence: 3, lachete: 5, incomprehension: 6, charisme: 9, pv: 18 },
    emoji: "🎵",
    citation: "— C'est de l'art, vous comprenez pas."
  },
  {
    id: "cuisinier",
    nom: "Cuisinier du Château",
    description: "Vous n'êtes pas chevalier mais vous avez crashé la réunion de la Table Ronde par erreur.",
    stats: { courage: 5, intelligence: 6, lachete: 3, incomprehension: 9, charisme: 5, pv: 22 },
    emoji: "🍖",
    citation: "— J'suis venu apporter le rôti, j'savais pas que c'était une quête."
  }
];

export const RANDOM_EVENTS = [
  {
    id: "re_paysan_perdu",
    texte: "Un paysan vous arrête. — Vous connaissez le chemin de Camelot ? Vous réalisez que vous êtes à Camelot.",
    effet: { incomprehension: +1 }
  },
  {
    id: "re_lancelot",
    texte: "Lancelot vous double sur son cheval blanc, l'air parfait et agaçant. Il vous fait un petit signe de la main sans vous regarder vraiment.",
    effet: { charisme: -1, lachete: +1 }
  },
  {
    id: "re_bohort",
    texte: "Bohort surgit d'un buisson. — Je vous cherchais ! Enfin quelqu'un de raisonnable. Il vous parle pendant 20 minutes de la vertu. Vous acquiescez.",
    effet: { intelligence: +1 }
  },
  {
    id: "re_merlin",
    texte: "Merlin passe en courant dans l'autre sens. — Pas le temps ! crie-t-il. Il disparaît derrière un arbre. L'arbre disparaît aussi.",
    effet: { incomprehension: +2 }
  },
  {
    id: "re_taverne",
    texte: "Vous passez devant une taverne. Vous entrez. Vous en ressortez deux heures plus tard. Vous vous sentez mieux mais vous avez perdu votre chapeau.",
    effet: { courage: +2, lachete: -1 }
  },
  {
    id: "re_barde_horrible",
    texte: "Un barde joue au bord de la route. C'est horrible. Vous lui donnez une pièce pour qu'il s'arrête. Il s'arrête. Bonne décision.",
    effet: { charisme: +1 }
  },
  {
    id: "re_chevre",
    texte: "Une chèvre vous regarde fixement pendant 5 minutes. Vous finissez par regarder ailleurs en premier. Vous avez perdu.",
    effet: { lachete: +1 }
  },
  {
    id: "re_sancho",
    texte: "Vous trouvez une bourse pleine de pièces sur la route. Elle appartient visiblement à quelqu'un. Vous la gardez quand même. C'est la quête qui veut ça.",
    effet: { courage: +1, charisme: -1 }, item: "💰 Bourse Mystérieuse"
  },
];

export const COMBAT_ENNEMIS = {
  bandit: {
    nom: "Bandit de Grand Chemin",
    description: "Il a l'air moins convaincu par son métier que prévu.",
    emoji: "🗡️",
    pv: 20, pvMax: 20,
    attaque: [2, 7],
    defense: 1,
    loot: "🪙 Bourse du Bandit",
    fuiteTexte: "Le bandit vous regarde fuir et hausse les épaules. C'est pas la première fois.",
    victoireTexte: "Le bandit s'effondre. — Vous auriez pu juste me donner ce que je voulais, dit-il par terre. — Vous vouliez quoi ? — Je sais plus. La quête de sens je crois.",
    defaiteTexte: "Le bandit vous fouille. Il trouve 3 sous et une croûte de pain. — C'est tout ? — C'est tout. — C'est triste. Il vous laisse partir par pitié."
  },
  chevalier_noir: {
    nom: "Chevalier Noir Mystérieux",
    description: "Son armure est noire. Son cheval est noir. Sa cape est noire. Il a fait des efforts.",
    emoji: "🖤",
    pv: 32, pvMax: 32,
    attaque: [4, 9],
    defense: 4,
    loot: "⚔️ Épée du Chevalier Noir",
    fuiteTexte: "— C'est ça la chevalerie moderne, grommelle le Chevalier Noir dans votre dos.",
    victoireTexte: "Le Chevalier Noir enlève son heaume. C'est un type d'une cinquantaine d'années avec une moustache. — J'faisais ça pour l'ambiance, dit-il. — C'est réussi. — Merci.",
    defaiteTexte: "Le Chevalier Noir vous épargne. — Vous m'avez amusé. Partez. Mais travaillez votre garde."
  },
  gobelin: {
    nom: "Gobelin Syndiqué",
    description: "Il porte un badge 'CGT des Créatures Magiques'. Il est en grève mais fait des heures sup quand même.",
    emoji: "👺",
    pv: 16, pvMax: 16,
    attaque: [1, 6],
    defense: 0,
    loot: "📋 Tract Syndical",
    fuiteTexte: "— De toute façon j'aurais dû prendre ma pause, crie le gobelin.",
    victoireTexte: "Le gobelin lève les mains. — OK OK. Prenez ça. C'est dans notre convention collective d'offrir un butin en cas de défaite.",
    defaiteTexte: "Le gobelin vous assomme puis s'excuse. — Désolé. C'est dans ma fiche de poste. Vous pouvez partir maintenant."
  }
};

export const SCENES = {
  intro: {
    id: "intro",
    lieu: "La Salle de la Table Ronde",
    texte: [
      "Arthur vous regarde avec ses yeux de quelqu'un qui a abandonné tout espoir depuis longtemps.",
      "— Bon. Le Graal. Encore. Quelqu'un a une idée ?",
      "Personne ne répond. Léodagan se cure les dents. Perceval regarde le plafond.",
      "Lancelot examine ses ongles avec une satisfaction tranquille.",
      "— Vous. Oui, vous. Levez-vous.",
      "Il vous pointe du doigt. Vous ne savez pas pourquoi. Vous étiez juste là.",
    ],
    choix: [
      { texte: "Se lever fièrement et accepter la quête", suivant: "depart", effet: { courage: +2 }, rep: "— Très bien Sire, je partirai à l'aube !" },
      { texte: "Faire semblant de dormir", suivant: "dors_pas", effet: { lachete: +2 }, rep: "Vous fermez les yeux très fort." },
      { texte: "Demander ce qu'est le Graal exactement", suivant: "graal_quoi", effet: { incomprehension: +2 }, rep: "— Euh... c'est quoi exactement le Graal ?" },
      { texte: "Proposer que ce soit Lancelot qui y aille", suivant: "lancelot_scene", effet: { lachete: +1, charisme: +1 }, rep: "— Sire, Lancelot est tellement plus qualifié que moi..." },
    ]
  },

  lancelot_scene: {
    id: "lancelot_scene",
    lieu: "La Salle de la Table Ronde",
    texte: [
      "Lancelot lève les yeux de ses ongles.",
      "— Je veux bien y aller.",
      "Il dit ça tellement naturellement que c'en est agaçant.",
      "— Non, dit Arthur.",
      "— Sire ?",
      "— Vous y êtes déjà allé. Quatre fois. Vous revenez à chaque fois sans le Graal mais avec une nouvelle histoire de femme qui vous aimait.",
      "— C'est vrai que ça arrive beaucoup.",
      "— C'est VOUS qui partez, il vous répète. Le Graal a besoin de quelqu'un de... moins distrayant.",
      "Lancelot vous regarde. Vous le regardez. Il a l'air sincèrement désolé pour vous.",
    ],
    choix: [
      { texte: "Accepter en maugréant", suivant: "depart", effet: { lachete: +1 }, rep: "— Très bien..." },
      { texte: "Demander à Lancelot des conseils", suivant: "conseils_lancelot", effet: { charisme: +1 }, rep: "— Au moins dites-moi comment vous faites." },
    ]
  },

  conseils_lancelot: {
    id: "conseils_lancelot",
    lieu: "La Salle de la Table Ronde",
    texte: [
      "Lancelot réfléchit sérieusement.",
      "— La clé c'est le port de tête. Les gens font confiance à quelqu'un qui a un bon port de tête.",
      "— Et pour le Graal ?",
      "— Le port de tête aussi. Ça marche partout.",
      "Il vous donne une tape amicale sur l'épaule et repart admirer le reflet de son armure.",
      "Vous avez appris... quelque chose. Vous savez pas quoi exactement.",
    ],
    choix: [
      { texte: "Partir à la quête avec ce précieux conseil", suivant: "depart", effet: { charisme: +2 }, rep: "Vous redressez la tête. Significativement.", item: "💡 Conseil de Lancelot (port de tête)" },
    ]
  },

  dors_pas: {
    id: "dors_pas",
    lieu: "La Salle de la Table Ronde",
    texte: [
      "— Je vous vois. Vous avez les yeux qui bougent sous les paupières.",
      "Arthur soupire profondément.",
      "— C'est ça le problème avec ce pays. Tout le monde fait semblant.",
      "Léodagan rigole dans sa barbe.",
      "— Bon. Vous partez quand même. Debout.",
    ],
    choix: [
      { texte: "Obtempérer en râlant", suivant: "depart", effet: { courage: -1, lachete: +1 }, rep: "— C'est bon c'est bon je me lève..." },
      { texte: "Ronfler encore plus fort", suivant: "vire", effet: { lachete: +4 }, rep: "Vous simulez un ronflement sonore." },
    ]
  },

  graal_quoi: {
    id: "graal_quoi",
    lieu: "La Salle de la Table Ronde",
    texte: [
      "Arthur vous regarde.",
      "Puis il regarde le plafond.",
      "Puis il se reprend.",
      "— C'est une coupe. Sacrée. On la cherche depuis des années.",
      "Perceval lève la main.",
      "— Moi non plus j'avais pas compris que c'était une coupe.",
      "— PERCEVAL.",
      "— Oui Sire.",
      "— Taisez-vous.",
      "Bohort toussote discrètement.",
      "— Si je puis me permettre Sire, la symbolique du Graal dépasse la simple notion de récipient...",
      "— Bohort.",
      "— Oui Sire.",
      "— Vous aussi.",
    ],
    choix: [
      { texte: "\"Ah une coupe ! Mais alors pourquoi on dit pas juste ça ?\"", suivant: "depart", effet: { incomprehension: +3 }, rep: "— Ah d'accord. Une coupe. C'est plus simple comme ça non ?" },
      { texte: "Hocher la tête comme si vous saviez depuis le début", suivant: "depart", effet: { charisme: +1 }, rep: "— Oui bien sûr, le Graal. Je testais." },
    ]
  },

  vire: {
    id: "vire",
    lieu: "Les Douves de Camelot",
    texte: [
      "Arthur fait signe à deux gardes.",
      "— Escortez-le dehors. Pas violemment. Juste... dehors.",
      "Vous vous retrouvez dans les douves. Il fait froid. Un canard vous regarde.",
      "Merlin passe sur le pont au-dessus. Il vous regarde. Il continue sans rien dire.",
      "C'est le moment le plus humiliant de votre vie.",
      "GAME OVER — Vous avez été viré de Camelot par un roi en PLS.",
    ],
    choix: [
      { texte: "Recommencer depuis le début", suivant: "RESTART", effet: {}, rep: "" },
    ],
    fin: true, finType: "mauvaise"
  },

  depart: {
    id: "depart",
    lieu: "La Route de Camelot",
    texte: [
      "Vous quittez Camelot à l'aube. Ou ce qui ressemble à l'aube. En fait il est 11h mais personne n'était levé.",
      "La route est boueuse. Votre cheval s'appelle Grisou et il a l'air de vous en vouloir.",
      "Au bout de 20 minutes, vous croisez un carrefour.",
      "Un panneau indique : FORÊT (à gauche), VILLAGE (tout droit), MONTAGNE (à droite).",
      "Grisou vous regarde. Vous regardez Grisou.",
    ],
    choix: [
      { texte: "Prendre à gauche vers la forêt", suivant: "foret", effet: {}, rep: "Vous prenez à gauche. Grisou soupire." },
      { texte: "Aller tout droit vers le village", suivant: "village", effet: {}, rep: "Vous continuez tout droit." },
      { texte: "Prendre à droite vers la montagne", suivant: "montagne", effet: {}, rep: "Vous prenez à droite. La montagne a l'air loin." },
    ],
    randomEvent: true
  },

  village: {
    id: "village",
    lieu: "Village de Broceli-sur-Mer",
    texte: [
      "Le village est animé. Des marchands, des paysans, des enfants qui courent.",
      "Et Bohort. Bohort est là. Il vous fait signe.",
      "— Ah ! Un chevalier ! Je distribuais des traités sur la vertu mais personne veut les prendre.",
      "Il vous tend une liasse de parchemins.",
      "— C'est 47 pages. Avec une table des matières.",
      "Derrière lui, la taverne du village a l'air accueillante.",
      "Une forge. Un marchand d'armes. Et une vieille dame qui vous fait signe depuis son jardin.",
    ],
    choix: [
      { texte: "Écouter Bohort parler de vertu", suivant: "bohort_vertu", effet: { intelligence: +2 }, rep: "— Je vous écoute Bohort." },
      { texte: "Aller à la taverne", suivant: "taverne", effet: { courage: +1 }, rep: "Vous poussez la porte de la taverne." },
      { texte: "Voir le marchand d'armes", suivant: "marchand_armes", effet: {}, rep: "Vous vous dirigez vers la forge." },
      { texte: "Voir ce que veut la vieille dame", suivant: "vieille_dame", effet: { charisme: +1 }, rep: "Vous vous approchez de la vieille dame." },
    ]
  },

  bohort_vertu: {
    id: "bohort_vertu",
    lieu: "Village de Broceli-sur-Mer",
    texte: [
      "Bohort parle. Longtemps.",
      "Il est question de tempérance, de prudence, de justice et de force.",
      "Il cite des auteurs anciens que vous n'avez jamais entendus.",
      "Il fait des diagrammes dans l'air avec ses mains.",
      "Au bout de 40 minutes, il s'arrête.",
      "— Vous avez des questions ?",
      "— Une seule. Où est le Graal ?",
      "Bohort réfléchit.",
      "— Ça j'sais pas. Mais j'ai un chapitre sur la quête spirituelle si vous voulez.",
    ],
    choix: [
      { texte: "Prendre le traité sur la quête spirituelle", suivant: "foret", effet: { intelligence: +3 }, rep: "— Je le lirai en chemin. Merci Bohort.", item: "📜 Traité de la Vertu par Bohort (47p.)" },
      { texte: "Continuer sans le traité", suivant: "foret", effet: { intelligence: +1 }, rep: "— Merci Bohort. C'était... instructif." },
    ]
  },

  taverne: {
    id: "taverne",
    lieu: "Taverne du Sanglier Triste",
    texte: [
      "La taverne s'appelle 'Le Sanglier Triste'. Le sanglier sur l'enseigne a effectivement l'air triste.",
      "Le tavernier vous regarde entrer.",
      "— On a de la cervoise, du pain, et des ennuis. Qu'est-ce que je vous sers ?",
      "À une table dans le coin, un homme en cape sombre joue aux dés tout seul.",
      "Il lève les yeux. Vous croisez son regard. Il vous fait signe de venir.",
    ],
    choix: [
      { texte: "Commander de la cervoise et vous asseoir", suivant: "taverne_cervoise", effet: { courage: +2, pv: +3 }, rep: "— De la cervoise. Et du pain.", item: "🍺 Cervoise Reconstituante" },
      { texte: "Rejoindre l'homme à la cape sombre", suivant: "homme_cape", effet: {}, rep: "Vous vous approchez de l'homme mystérieux." },
      { texte: "Demander les ennuis", suivant: "taverne_ennuis", effet: { incomprehension: +1 }, rep: "— Les ennuis s'il vous plaît." },
    ]
  },

  taverne_cervoise: {
    id: "taverne_cervoise",
    lieu: "Taverne du Sanglier Triste",
    texte: [
      "La cervoise est excellente. Le pain aussi.",
      "Vous vous sentez mieux.",
      "Le tavernier s'appuie contre le comptoir.",
      "— Vous cherchez quelque chose ? On voit ça. Les gens qui cherchent quelque chose ont une façon de manger le pain.",
      "— Le Graal.",
      "— Ah. Encore un.",
      "— Y'en a eu d'autres ?",
      "— Cette semaine ? Trois. La semaine dernière ? Six. C'est la saison.",
    ],
    choix: [
      { texte: "Lui demander si quelqu'un l'a trouvé", suivant: "tavernier_info", effet: { intelligence: +1 }, rep: "— Quelqu'un l'a trouvé ?" },
      { texte: "Repartir requinqué", suivant: "foret", effet: { pv: +2 }, rep: "Vous repartez. Vous vous sentez mieux." },
    ]
  },

  tavernier_info: {
    id: "tavernier_info",
    lieu: "Taverne du Sanglier Triste",
    texte: [
      "Le tavernier baisse la voix.",
      "— Y'a une grotte. Par la forêt. Mais les gens qui y vont reviennent rarement.",
      "— Rarement c'est combien ?",
      "— Sur dix ? Un. Peut-être deux si le temps est bon.",
      "— Et les autres ?",
      "— Ils reviennent sans le Graal et ils commandent beaucoup de cervoise.",
      "Il tapote le comptoir.",
      "— Mon fond de commerce c'est les quêtes ratées. Honnêtement.",
    ],
    choix: [
      { texte: "Aller quand même vers la forêt", suivant: "foret", effet: { courage: +2 }, rep: "— Je serai dans les deux qui réussissent." },
      { texte: "Commander une deuxième cervoise en réfléchissant", suivant: "foret", effet: { lachete: +1, pv: +2 }, rep: "— Une autre cervoise. Je réfléchis.", item: "🍺 Deuxième Cervoise (c'était pas prévu)" },
    ]
  },

  taverne_ennuis: {
    id: "taverne_ennuis",
    lieu: "Taverne du Sanglier Triste",
    texte: [
      "Le tavernier vous regarde longuement.",
      "— Personne a jamais demandé les ennuis.",
      "— Eh bien.",
      "— C'est une métaphore.",
      "— Je sais.",
      "— Ah bon vous saviez ?",
      "— Non.",
      "Silence.",
      "— Je vais vous donner de la cervoise. C'est mieux.",
    ],
    choix: [
      { texte: "Boire la cervoise sans poser d'autres questions", suivant: "foret", effet: { incomprehension: +1, pv: +2 }, rep: "Vous buvez. Sagement.", item: "🍺 Cervoise de la Sagesse" },
    ]
  },

  homme_cape: {
    id: "homme_cape",
    lieu: "Taverne du Sanglier Triste",
    texte: [
      "L'homme à la cape sombre vous regarde approcher.",
      "— Je savais que vous viendriez.",
      "— Ah bon ?",
      "— Non je dis ça à tout le monde. Ça impressionne.",
      "Il vous tend les dés.",
      "— On joue ? Si vous gagnez j'ai une information sur le Graal. Si je gagne vous me payez la cervoise.",
      "Les dés ont l'air normal. L'homme a l'air moins normal.",
    ],
    choix: [
      { texte: "Jouer aux dés", suivant: "foret", effet: {}, rep: "— Je joue.", combat: true, combatId: "bandit" },
      { texte: "Refuser et partir", suivant: "foret", effet: { lachete: +1 }, rep: "— Non merci. Je connais ce genre de proposition." },
      { texte: "Lui demander l'information d'abord", suivant: "homme_cape_info", effet: { intelligence: +1 }, rep: "— Dites-moi d'abord ce que vous savez." },
    ]
  },

  homme_cape_info: {
    id: "homme_cape_info",
    lieu: "Taverne du Sanglier Triste",
    texte: [
      "L'homme vous regarde. Vous le regardez.",
      "— Si je vous dis l'information maintenant vous jouerez plus.",
      "— Exactement.",
      "— C'est malin.",
      "— Merci.",
      "— ...Le Graal est dans une grotte gardée par un chevalier. Il attend quelqu'un de poli.",
      "— Pourquoi vous me dites ça ?",
      "— Parce que vous avez l'air poli justement. Et j'en ai marre de garder ce secret pour rien.",
      "Il reprend ses dés et continue à jouer tout seul.",
    ],
    choix: [
      { texte: "Le remercier et partir vers la forêt", suivant: "foret", effet: { intelligence: +2, charisme: +1 }, rep: "— Merci infiniment.", item: "💬 Info Confidentielle (grotte + chevalier poli)" },
    ]
  },

  marchand_armes: {
    id: "marchand_armes",
    lieu: "Forge du Village",
    texte: [
      "Le forgeron est un homme imposant avec des bras comme des jambons.",
      "— Qu'est-ce que je vous forge ?",
      "Il présente son catalogue : épées, haches, boucliers, et bizarrement, des cuillères.",
      "— Les cuillères c'est pour quoi ?",
      "— C'est ma passion. Je suis forgeron de vocation mais cuillèrier de coeur.",
      "Ses cuillères sont effectivement magnifiques.",
    ],
    choix: [
      { texte: "Acheter une épée renforcée", suivant: "village_depart", effet: { courage: +3 }, rep: "— Une épée s'il vous plaît.", item: "⚔️ Épée Renforcée du Forgeron" },
      { texte: "Acheter un bouclier", suivant: "village_depart", effet: { pv: +5 }, rep: "— Le bouclier.", item: "🛡️ Bouclier Solide" },
      { texte: "Acheter une cuillère", suivant: "village_depart", effet: { charisme: +3, incomprehension: +1 }, rep: "— Une cuillère s'il vous plaît.", item: "🥄 Cuillère Forgée à la Main (magnifique)" },
    ]
  },

  village_depart: {
    id: "village_depart",
    lieu: "Village de Broceli-sur-Mer",
    texte: [
      "Vous repartez du village. Grisou vous attendait patiemment.",
      "Il a mangé quelques fleurs du jardin de la vieille dame.",
      "La vieille dame vous regarde partir. Elle vous fait un signe de la main.",
      "C'est peut-être un signe de bénédiction. Ou elle vous dit au revoir. Difficile à dire.",
    ],
    choix: [
      { texte: "Continuer vers la forêt", suivant: "foret", effet: {}, rep: "Vous prenez la direction de la forêt." },
    ]
  },

  vieille_dame: {
    id: "vieille_dame",
    lieu: "Jardin de la Vieille Dame",
    texte: [
      "La vieille dame vous sourit. Elle a l'air d'avoir cent ans et d'être très contente de ça.",
      "— Je vous attendais, dit-elle.",
      "— Ah bon ?",
      "— Non je dis ça à tout le monde. Ça fait mystérieux.",
      "Elle vous tend un petit paquet.",
      "— Des biscuits. Pour la route. Faits maison.",
      "— Merci. Vous savez quelque chose sur le Graal ?",
      "— Non. Mais j'ai des biscuits. C'est mieux.",
      "Les biscuits sont effectivement excellents.",
    ],
    choix: [
      { texte: "La remercier et repartir", suivant: "foret", effet: { pv: +4, charisme: +1 }, rep: "— Merci Madame. Vraiment.", item: "🍪 Biscuits de la Vieille Dame (excellent)" },
    ]
  },

  montagne: {
    id: "montagne",
    lieu: "Le Pied de la Montagne",
    texte: [
      "La montagne est plus proche que prévu. Et plus haute.",
      "Au pied, un ermite est assis sur un rocher.",
      "Il a une longue barbe et l'air de quelqu'un qui a tout vu et qui n'est impressionné par rien.",
      "— Chevalier, dit-il sans vous regarder.",
      "— Oui.",
      "— Vous cherchez le Graal.",
      "— Comment vous savez ?",
      "— Tous les gens qui passent ici cherchent le Graal ou ont pris le mauvais chemin.",
      "— Et moi c'est lequel ?",
      "Il vous regarde enfin.",
      "— Les deux probablement.",
    ],
    choix: [
      { texte: "Demander son aide", suivant: "ermite_aide", effet: { intelligence: +2 }, rep: "— Pouvez-vous m'aider ?" },
      { texte: "Ignorer l'ermite et escalader", suivant: "montagne_haut", effet: { courage: +2 }, rep: "Vous commencez à escalader." },
      { texte: "S'asseoir avec l'ermite", suivant: "ermite_assis", effet: { charisme: +1 }, rep: "Vous vous asseyez sur un rocher à côté." },
    ]
  },

  ermite_aide: {
    id: "ermite_aide",
    lieu: "Le Pied de la Montagne",
    texte: [
      "L'ermite réfléchit longuement.",
      "— Le Graal n'est pas dans la montagne.",
      "— Ah.",
      "— Il est dans une grotte. Par la forêt.",
      "— Et vous étiez là pourquoi alors ?",
      "— J'aime la montagne. C'est silencieux. Sauf quand des chevaliers passent.",
      "— Je suis désolé de vous déranger.",
      "— Non vous l'êtes pas.",
      "— Non je le suis pas.",
      "Un moment de compréhension mutuelle passe entre vous.",
    ],
    choix: [
      { texte: "Remercier l'ermite et aller vers la forêt", suivant: "foret", effet: { intelligence: +1 }, rep: "— Merci pour l'information.", item: "🏔️ Sagesse de l'Ermite" },
    ]
  },

  ermite_assis: {
    id: "ermite_assis",
    lieu: "Le Pied de la Montagne",
    texte: [
      "Vous vous asseyez. L'ermite ne dit rien.",
      "Cinq minutes passent.",
      "Dix minutes.",
      "Le silence est agréable.",
      "— C'est bien le silence, dit l'ermite enfin.",
      "— Oui.",
      "Quinze minutes de plus.",
      "— Le Graal est dans une grotte par la forêt, dit-il.",
      "— Merci.",
      "— De rien.",
      "Vous repartez. C'était la meilleure pause de votre vie.",
    ],
    choix: [
      { texte: "Aller vers la forêt", suivant: "foret", effet: { pv: +3, charisme: +2 }, rep: "Vous repartez requinqué.", item: "☮️ Paix Intérieure (temporaire)" },
    ]
  },

  montagne_haut: {
    id: "montagne_haut",
    lieu: "Sommet de la Montagne",
    texte: [
      "Vous escaladez pendant deux heures.",
      "Le sommet est magnifique. Vous voyez toute la Bretagne.",
      "Vous voyez aussi que le Graal n'est clairement pas là.",
      "Il y a juste un aigle. L'aigle vous regarde.",
      "— Je cherche le Graal, vous lui dites.",
      "L'aigle s'envole sans répondre.",
      "Vous redescendez. Grisou est toujours en bas. Il a l'air de s'y être attendu.",
    ],
    choix: [
      { texte: "Aller vers la forêt", suivant: "foret", effet: { courage: +3, lachete: -1 }, rep: "— Au moins j'ai essayé." },
    ]
  },

  foret: {
    id: "foret",
    lieu: "La Forêt de Brocéliande",
    texte: [
      "La forêt est sombre, dense, et franchement oppressante.",
      "Un druide surgit de derrière un arbre. Il porte une robe verte et une expression de profonde irritation.",
      "— Halt ! Pour passer cette forêt, vous devez répondre à trois questions !",
      "— D'accord.",
      "— Première question : quel est votre nom ?",
      "Vous donnez votre nom.",
      "— Deuxième question : quelle est votre quête ?",
      "— Le Graal.",
      "— Troisième question : quelle est la vitesse de vol d'une hirondelle chargée d'une noix de coco ?",
      "Silence.",
    ],
    choix: [
      { texte: "\"Une hirondelle africaine ou européenne ?\"", suivant: "druide_impressionne", effet: { intelligence: +3 }, rep: "— Une hirondelle africaine ou européenne ?" },
      { texte: "Répondre n'importe quoi avec confiance", suivant: "druide_bluff", effet: { charisme: +2 }, rep: "— 42 kilomètres par heure. Facilement." },
      { texte: "Attaquer le gobelin qui vous guette dans les buissons", suivant: "lac", effet: { courage: +1 }, rep: "Vous avez repéré quelque chose dans les buissons.", combat: true, combatId: "gobelin" },
      { texte: "Lui demander si c'est vraiment utile comme question", suivant: "druide_wtf", effet: { incomprehension: +2 }, rep: "— C'est quoi le rapport avec la forêt ?" },
    ],
    randomEvent: true
  },

  druide_impressionne: {
    id: "druide_impressionne",
    lieu: "La Forêt de Brocéliande",
    texte: [
      "Le druide s'arrête net.",
      "— Je... quoi ?",
      "— Y'a des hirondelles africaines et des européennes. La question est ambiguë.",
      "Le druide retire ses lunettes. Les remet. Les retire à nouveau.",
      "— En 40 ans de gardiennage de cette forêt... personne n'avait jamais...",
      "Il s'assoit par terre.",
      "— Passez. Passez juste.",
      "Vous passez. Il est encore assis là quand vous regardez en arrière.",
      "Merlin passe à côté du druide, lui tapote l'épaule, et disparaît.",
    ],
    choix: [
      { texte: "Continuer vers le Lac Sacré", suivant: "lac", effet: { intelligence: +1 }, rep: "Vous continuez, assez fier de vous.", item: "📜 Bénédiction du Druide Décontenancé" },
    ]
  },

  druide_bluff: {
    id: "druide_bluff",
    lieu: "La Forêt de Brocéliande",
    texte: [
      "Le druide vous regarde.",
      "— 42 kilomètres par heure.",
      "— Oui.",
      "— Vous avez dit ça avec une confiance...",
      "— Merci.",
      "— ...qui m'a presque convaincu.",
      "Il s'écarte quand même.",
      "— Passez. Mais je note que vous avez menti.",
      "— Tout le monde ment un peu.",
      "— C'est triste comme vision du monde.",
    ],
    choix: [
      { texte: "Continuer vers le Lac Sacré", suivant: "lac", effet: { charisme: +1 }, rep: "Vous continuez, légèrement honteux." },
    ]
  },

  druide_wtf: {
    id: "druide_wtf",
    lieu: "La Forêt de Brocéliande",
    texte: [
      "Le druide baisse sa baguette.",
      "— C'est... c'est une question traditionnelle.",
      "— Mais quel rapport avec la forêt ?",
      "— Y'en a pas vraiment. C'est pour l'ambiance.",
      "— Pour l'ambiance.",
      "— Les gens s'attendent à une question bizarre. Ça crée une atmosphère.",
      "— Ah.",
      "Long silence.",
      "— Passez. Vous m'avez ruiné le moment.",
    ],
    choix: [
      { texte: "Continuer vers le Lac Sacré", suivant: "lac", effet: { incomprehension: +1 }, rep: "Vous passez. Le druide a l'air triste." },
    ]
  },

  lac: {
    id: "lac",
    lieu: "Le Lac Sacré",
    texte: [
      "Le Lac Sacré est magnifique. Des reflets dorés sur l'eau. Des brumes mystiques.",
      "Une main surgit des eaux. Elle tient une épée.",
      "Puis une tête apparaît. C'est une femme. Elle vous regarde.",
      "— Ah non, dit-elle. C'est l'épée ça, pas le Graal. Vous cherchez le Graal ?",
      "— Oui.",
      "— C'est pas ici. C'est dans la grotte là-bas.",
      "Elle montre une grotte à 50 mètres.",
      "— On aurait pu faire ça par courrier, vous dites.",
      "— C'est plus mystique en vrai.",
      "— Vous avez raison.",
    ],
    choix: [
      { texte: "Remercier la Dame du Lac et aller à la grotte", suivant: "grotte", effet: { charisme: +1 }, rep: "— Merci Madame. C'est très gentil." },
      { texte: "Lui demander si elle a vu Merlin", suivant: "dame_merlin", effet: { intelligence: +1 }, rep: "— Vous avez vu Merlin par hasard ?" },
      { texte: "Prendre l'épée aussi", suivant: "prend_epee", effet: { courage: +2 }, rep: "— Je prends l'épée tant qu'on y est.", item: "⚔️ Excalibur (prise sans autorisation)" },
    ]
  },

  dame_merlin: {
    id: "dame_merlin",
    lieu: "Le Lac Sacré",
    texte: [
      "La Dame du Lac soupire.",
      "— Il est passé ce matin. En courant. Il hurlait quelque chose sur une prophétie.",
      "— Laquelle ?",
      "— Je sais pas. Il courait trop vite.",
      "— C'est souvent comme ça ?",
      "— Toujours. J'habite ici depuis 200 ans, il court dans tous les sens depuis 200 ans.",
      "— Ça doit être épuisant à regarder.",
      "— Vous avez aucune idée.",
      "Elle a l'air d'une personne qui a eu une grande carrière dont elle commence à douter.",
    ],
    choix: [
      { texte: "La laisser à ses réflexions et aller à la grotte", suivant: "grotte", effet: { charisme: +1 }, rep: "— Bon courage Madame." },
    ]
  },

  prend_epee: {
    id: "prend_epee",
    lieu: "Le Lac Sacré",
    texte: [
      "Vous prenez Excalibur.",
      "La Dame du Lac vous regarde faire.",
      "— C'est l'épée du Roi, dit-elle.",
      "— Je sais.",
      "— Vous êtes pas le Roi.",
      "— Je sais aussi.",
      "— Donc vous comprenez le problème.",
      "— Je vais la rendre après.",
      "— Tout le monde dit ça.",
      "Vous allez à la grotte avec Excalibur. Vous vous sentez ridicule ET puissant.",
    ],
    choix: [
      { texte: "Continuer vers la grotte", suivant: "grotte", effet: { courage: +2 }, rep: "Vous brandissez Excalibur. Personne regarde." },
    ]
  },

  grotte: {
    id: "grotte",
    lieu: "La Grotte du Graal",
    texte: [
      "La grotte est sombre. Vous avancez.",
      "Au fond, sur un piédestal illuminé par un rayon de lumière divine...",
      "Il y a le Graal.",
      "À côté du Graal, il y a un chevalier en armure noire.",
      "— Je gardais ça, dit-il. Depuis 200 ans.",
      "— 200 ans ?",
      "— J'ai perdu la notion du temps. Y'a pas de fenêtres.",
      "— C'est terrible.",
      "— Ouais. Bon. Vous voulez le Graal ?",
    ],
    choix: [
      { texte: "\"Oui s'il vous plaît\"", suivant: "graal_poli", effet: { charisme: +3 }, rep: "— Oui, s'il vous plaît." },
      { texte: "Défier le gardien en combat", suivant: "graal_trouve", effet: { courage: +3 }, rep: "— Je vous défie en combat singulier !", combat: true, combatId: "chevalier_noir" },
      { texte: "Lui proposer de l'emmener prendre l'air", suivant: "gardien_promenade", effet: { intelligence: +3, charisme: +3 }, rep: "— Vous voulez pas sortir un peu d'abord ? Prendre l'air ?" },
      { texte: "Lui demander pourquoi il garde quelque chose depuis 200 ans sans savoir pour qui", suivant: "gardien_existentiel", effet: { intelligence: +2 }, rep: "— Vous le gardez pour qui exactement ?" },
    ]
  },

  graal_poli: {
    id: "graal_poli",
    lieu: "La Grotte du Graal",
    texte: [
      "Le gardien s'arrête.",
      "— Vous avez dit s'il vous plaît.",
      "— Oui.",
      "— En 200 ans... personne a dit s'il vous plaît.",
      "Il prend le Graal. Vous le tend.",
      "— Tenez. Et merci d'avoir été poli.",
      "— Merci à vous.",
      "— Non vraiment. Ça fait du bien.",
      "Il a l'air ému. Vous aussi un peu.",
    ],
    choix: [
      { texte: "Prendre le Graal et rentrer à Camelot", suivant: "graal_trouve", effet: { charisme: +2 }, rep: "Vous prenez le Graal. Il brille dans vos mains.", item: "🏆 LE SAINT GRAAL" },
    ]
  },

  gardien_promenade: {
    id: "gardien_promenade",
    lieu: "La Grotte du Graal",
    texte: [
      "Le gardien s'arrête. S'assoit.",
      "— Prendre l'air.",
      "— Ouais. La grotte c'est sympa mais...",
      "— ...depuis 200 ans j'ai pas vu le ciel.",
      "Silence.",
      "— OK. Mais je prends le Graal avec moi.",
      "Vous sortez tous les deux. Il voit le lac. La forêt. Le ciel.",
      "Il pleure. Un peu. Beaucoup.",
      "Puis il vous donne le Graal en disant que c'est pas grave.",
      "La Dame du Lac les regarde de loin. Elle fait un petit signe.",
    ],
    choix: [
      { texte: "Rentrer à Camelot", suivant: "graal_trouve", effet: { charisme: +4, intelligence: +2 }, rep: "Vous repartez avec le Graal et une bonne action.", item: "🏆 LE SAINT GRAAL" },
    ]
  },

  gardien_existentiel: {
    id: "gardien_existentiel",
    lieu: "La Grotte du Graal",
    texte: [
      "Le gardien réfléchit longuement.",
      "— Je... je sais pas.",
      "— Vous savez pas.",
      "— On m'a dit 'garde ça'. J'ai obéi.",
      "— Depuis 200 ans.",
      "— Oui.",
      "— Personne est revenu vérifier ?",
      "— Non.",
      "Long silence.",
      "— Prenez-le. Sérieusement. Je vais enfin pouvoir rentrer chez moi.",
      "— Vous habitez où ?",
      "— ...Je sais plus. Mais j'espère que c'est bien.",
    ],
    choix: [
      { texte: "Prendre le Graal, c'est mérité", suivant: "graal_trouve", effet: { intelligence: +3 }, rep: "Vous prenez le Graal. Il ferme la grotte derrière vous.", item: "🏆 LE SAINT GRAAL" },
    ]
  },

  graal_trouve: {
    id: "graal_trouve",
    lieu: "La Route du Retour",
    texte: [
      "Vous tenez le Graal.",
      "Le Graal.",
      "Vous le regardez. Il brille. Il est chaud dans vos mains.",
      "Grisou vous attend dehors. Il a l'air légèrement impressionné.",
      "Sur la route du retour, vous croisez Merlin qui court toujours.",
      "Il s'arrête. Vous regarde. Regarde le Graal.",
      "— Ah. Vous l'avez trouvé.",
      "— Oui.",
      "— Bien. Parce que j'avais une prophétie là-dessus mais je l'avais perdue.",
      "Il repart en courant.",
    ],
    choix: [
      { texte: "Rentrer à Camelot triomphalement", suivant: "retour_camelot", effet: { courage: +2 }, rep: "Vous galopez vers Camelot. Enfin." },
    ]
  },

  retour_camelot: {
    id: "retour_camelot",
    lieu: "La Salle de la Table Ronde",
    texte: [
      "Vous entrez dans la Salle de la Table Ronde.",
      "Tout le monde est là. Arthur lève les yeux.",
      "Vous posez le Graal sur la table.",
      "Silence.",
      "Lancelot le regarde. Perceval se lève pour mieux voir.",
      "Bohort chuchote quelque chose sur la symbolique.",
      "Léodagan croise les bras.",
      "Arthur prend le Graal. Le retourne dans tous les sens.",
      "— C'est le Graal, dit-il doucement.",
      "— Oui Sire.",
      "— Alors... on fait quoi maintenant avec ?",
      "Arthur repose le Graal.",
      "— ...J'avais pas pensé à ça.",
    ],
    choix: [
      { texte: "Voir la fin", suivant: "FIN", effet: {}, rep: "" },
    ],
    fin: true, finType: "bonne"
  },

  fuite: {
    id: "fuite",
    lieu: "Nulle Part",
    texte: [
      "Vous fuyez.",
      "Vous fuyez longtemps.",
      "Vous vous retrouvez dans un marché. Vous achetez une saucisse. Elle est bonne.",
      "Trois semaines plus tard, Arthur reçoit votre lettre de démission.",
      "Vous avez ouvert une boulangerie. Ça marche bien.",
      "GAME OVER — Vous avez abandonné la quête pour une saucisse. Respect.",
    ],
    choix: [
      { texte: "Recommencer depuis le début", suivant: "RESTART", effet: {}, rep: "" },
    ],
    fin: true, finType: "neutre"
  },
};
