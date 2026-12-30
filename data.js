// Contenu du jeu : classes, monstres, lieux, evenements. Tout le texte se modifie ici.
const STAT={for:'Force',agi:'Agilité',esp:'Esprit',cha:'Charme'};
const CL={
chevalier:{nom:'Chevalier',dev:'Encaisse tout, même les remarques.',s:{for:3,agi:1,esp:0,cha:1},pv:32,def:14,de:8,att:'for',arme:'Épée',
 t:[{n:'Coup de bouclier',c:2,d:'Dégâts et ennemi étourdi',k:'stun'},{n:'Charge héroïque',c:3,d:'Dégâts triplés',k:'x3'}]},
rodeur:{nom:'Rôdeur',dev:'Vise juste, dort dehors, sent la mousse.',s:{for:1,agi:3,esp:1,cha:0},pv:26,def:13,de:8,att:'agi',arme:'Arc',
 t:[{n:'Tir double',c:2,d:'Deux flèches sur la cible',k:'x2'},{n:'Pluie de flèches',c:3,d:'Touche tous les ennemis',k:'all'}]},
mage:{nom:'Mage',dev:'Ancien informaticien. A redémarré autrement.',s:{for:0,agi:1,esp:3,cha:1},pv:22,def:12,de:6,att:'esp',arme:'Bâton',
 t:[{n:'Boule de feu',c:2,d:'Brûle tous les ennemis',k:'all'},{n:'Foudre du pylône',c:3,d:'Dégâts quadruplés',k:'x4'}]},
druide:{nom:'Druide',dev:'Soigne aux plantes et au cidre.',s:{for:1,agi:0,esp:2,cha:2},pv:26,def:12,de:6,att:'esp',arme:'Serpe',
 t:[{n:'Tisane de vie',c:2,d:'Soigne le plus blessé',k:'soin'},{n:'Grande tisane',c:4,d:'Soigne toute l’équipe',k:'soins'}]}
};
const OR={humain:['Humain de la plaine','cha'],elfe:['Elfe de Bretagne','agi'],nain:['Nain d’Auvergne','for'],lutin:['Lutin des Vosges','esp']};
const PRET=[['chevalier','Gontran','humain','m'],['rodeur','Maëlys','elfe','f'],['mage','Balthazar','lutin','m'],['druide','Ursule','nain','f']];

// pv, bonus d'attaque, defense, de de degats, xp, or
const MO={
ombre:{nom:'Soldat de l’ombre',pv:13,att:3,def:11,de:6,xp:12,or:6,txt:'Le gros des troupes de Corvolan. Marche au pas, pense au pas.'},
archer:{nom:'Archer de l’ombre',pv:10,att:4,def:12,de:6,xp:12,or:7,txt:'Tire juste, surtout quand on ne regarde pas.'},
loup:{nom:'Loup des autoroutes',pv:11,att:4,def:12,de:6,xp:10,or:2,txt:'A repris les voies rapides depuis qu’il n’y a plus de voitures.'},
revenant:{nom:'Revenant',pv:15,att:2,def:9,de:6,xp:11,or:4,txt:'Mort, mais toujours en règle.'},
gargouille:{nom:'Gargouille',pv:17,att:4,def:13,de:6,xp:16,or:8,txt:'Ancienne sculpture de cathédrale, passée à l’ennemi pour voir du pays.'},
korrigan:{nom:'Korrigan voleur',pv:9,att:4,def:13,de:4,xp:10,or:12,txt:'Petit, vif, déjà parti avec votre bourse.'},
sanglier:{nom:'Le Sanglier-Forêt',pv:52,att:5,def:12,de:8,xp:70,or:40,boss:1,sp:'charge dans le tas comme un camion sans permis',txt:'Si vieux que des arbres ont poussé sur son dos. Garde l’Épée-Disjoncteur.'},
dahu:{nom:'Le Dahu Colossal',pv:56,att:5,def:13,de:8,xp:80,or:45,boss:1,sp:'dévale la pente et emporte tout le monde',txt:'Deux pattes plus courtes que les autres, zéro sens de l’humour à ce sujet. Garde la Cloche des Cimes.'},
bete:{nom:'La Bête du Gévaudan',pv:60,att:6,def:13,de:8,xp:90,or:50,boss:1,sp:'pousse un hurlement qui décoiffe l’équipe',txt:'Elle était à la retraite depuis 1767. On l’a dérangée. Garde le Bouclier-Compteur.'},
paperasse:{nom:'Dame Paperasse',pv:58,att:5,def:13,de:8,xp:90,or:70,boss:1,sp:'fait pleuvoir des formulaires en trois exemplaires',txt:'Bras droit du Monarque. Terrasse ses ennemis à coups de tampon et de pièces manquantes.'},
corvolan:{nom:'Corvolan le Barde Noir',pv:74,att:6,def:14,de:8,xp:110,or:60,boss:1,sp:'entame une ballade de quarante-sept couplets',txt:'Commande l’armée de l’ombre. Son luth est taillé dans un crâne, et il ne connaît pas le mot « rappel ».'},
cathedrale:{nom:'L’Archi-Gargouille',pv:54,att:5,def:14,de:8,xp:70,or:40,boss:1,sp:'crache toute l’eau de pluie depuis 1439',txt:'Doyenne des gargouilles de Strasbourg. A demandé sa mutation, a obtenu une armée.'},
sire:{nom:'Le Sire de Carcassonne',pv:56,att:5,def:13,de:8,xp:75,or:45,boss:1,sp:'lève toute la garnison d’un claquement de mâchoire',txt:'Mort il y a huit siècles, toujours propriétaire. Et il a les papiers.'},
esprit:{nom:'L’Esprit du Professeur',pv:50,att:5,def:13,de:8,xp:75,or:20,boss:1,sp:'souffle un nuage d’herbes qui pique les yeux et l’amour-propre',txt:'Grand mage herboriste, mort sans l’avoir vraiment remarqué. Il met à l’épreuve quiconque veut son masque, puis note la copie.'},
drac:{nom:'Le Drac de bronze',pv:54,att:5,def:14,de:8,xp:72,or:40,boss:1,sp:'fait sonner ses ailes comme une cloche fêlée',txt:'Le cinquième dragon de Niort, celui qu’on n’avait jamais installé. Il dort au Donjon et le vit très mal.'},
vouivre:{nom:'Cendremort',pv:92,att:7,def:15,de:10,xp:220,or:160,boss:1,sp:'embrase tout le paysage',txt:'Un vrai dragon, réveillé par le portail. Il rôde au-dessus de la France et change de territoire tous les deux jours. Sa position se voit sur la carte.'},
monarque:{nom:'Le Grand Monarque',pv:108,att:7,def:15,de:10,xp:300,or:0,boss:1,sp:'fait rayonner sa couronne cosmique',txt:'Élu en 2027 avec 103 % des voix. Depuis qu’il a ouvert le portail, on ne voit plus de lui qu’une ombre couronnée et deux yeux rouges. Il cherchait le Wi-Fi de l’au-delà.'}
};
const ART={
epee:{nom:'L’Épée-Disjoncteur',d:'+2 aux dégâts de toute l’équipe'},
cloche:{nom:'La Cloche des Cimes',d:'+2 en défense pour toute l’équipe'},
bouclier:{nom:'Le Bouclier-Compteur',d:'+8 points de vie maximum pour chacun'},
masque:{nom:'Le Masque à gaz du Professeur',d:'Protège des vapeurs maudites, et les grandes attaques des boss font un tiers de dégâts en moins',sup:1}
};
const SEC={
ecaille:{nom:'L’Écaille de {dragon}',d:'Les grandes attaques des boss font moitié moins mal'},
president:{nom:'Le passage sous la Seine',d:'Le Grand Monarque commence le combat affaibli'},
ministre:{nom:'Il tourne toujours à gauche',d:'Défense du Grand Monarque réduite'},
tribun:{nom:'Il déteste être coupé',d:'Attaque cosmique deux fois plus rare'}
};

// lon/lat reels ; t = modele 3D
const LIEU={
camp:{forge:1,nom:'Camp du Dernier Rond-Point',lon:2.4,lat:47.08,t:'camp',de:'camp',d:'Le quartier général des rebelles, bâti autour d’un rond-point que personne n’a jamais réussi à quitter.',ville:1},
msm:{maitre:1,nom:'Mont-Saint-Michel',lon:-1.35,lat:48.55,t:'chateau',de:'mer',d:'L’abbaye tient bon. Les moines troquent potions et armures contre des écus. L’omelette reste hors de prix.',ville:1},
broceliande:{ville:1,nom:'Brocéliande',lon:-2.35,lat:48.0,t:'menhir',de:'foret',d:'Une forêt où même les panneaux se perdent. L’Épée-Disjoncteur y dort sous la garde d’un sanglier très ancien.',dj:{n:4,boss:['sanglier'],mon:['loup','korrigan','revenant'],art:'epee'}},
quimper:{ville:1,nom:'Ruines du Professeur',lon:-4.1,lat:48.0,t:'ruines',de:'ruines',d:'Ici vivait le Professeur, grand mage herboriste et vieille légende. Sa serre s’est écroulée, ses plantes non. Son esprit vert rôde encore dans les environs, et son masque à gaz dort quelque part sous les ronces.',dj:{n:3,boss:['esprit'],mon:['korrigan','revenant','loup'],art:'masque'}},
rouen:{vap:1,nom:'Préfecture Maudite',lon:1.05,lat:49.4,t:'tour',de:'ville',d:'Le guichet de Dame Paperasse. Attente estimée : l’éternité. Son trésor de guerre est au sous-sol.',dj:{n:3,boss:['paperasse'],mon:['ombre','archer','revenant'],or:120,tt:'Le trésor de la Préfecture',tx:'Derrière le guichet 7, un coffre. À l’intérieur, tous les timbres fiscaux du royaume, et surtout de l’or.'}},
cata:{vap:1,nom:'Catacombes',lon:1.75,lat:48.3,t:'grotte',de:'crypte',d:'Le Président Déchu s’y cache avec une lampe à huile et beaucoup de regrets.',ev:'president'},
paris:{ville:1,forge:3,maitre:1,vap:1,nom:'Paris, le Portail',lon:2.35,lat:48.86,t:'paris',de:'paris',d:'Le palais du Grand Monarque, juste sous le portail démoniaque. Les trois artefacts sont nécessaires pour entrer.',dj:{n:2,boss:['corvolan'],mon:['ombre','archer','gargouille'],fin:1}},
lyon:{maitre:1,nom:'Lyon-les-Giratoires',lon:4.85,lat:45.75,t:'village',de:'ville',d:'La Ministre des Ronds-Points y règne sur 412 carrefours et sait des choses.',ville:1,ev:'ministre'},
alpes:{ville:1,nom:'Pic du Dahu',lon:6.55,lat:45.6,t:'grotte',de:'montagne',d:'Il ne faut surtout pas le contourner dans le mauvais sens. La Cloche des Cimes pend à son cou.',dj:{n:4,boss:['dahu'],mon:['gargouille','loup','ombre'],art:'cloche'}},
gevaudan:{ville:1,nom:'Tanière du Gévaudan',lon:3.4,lat:44.7,t:'grotte',de:'foret',d:'Les moutons de la région ont posé leur préavis. La Bête garde le Bouclier-Compteur.',dj:{n:4,boss:['bete'],mon:['loup','revenant','loup'],art:'bouclier'}},
lascaux:{ville:1,nom:'Grotte des Anciens',lon:0.9,lat:45.0,t:'menhir',de:'crypte',d:'Des ermites y peignent à nouveau des aurochs, faute de télévision.',ev:'ermites'},
marseille:{forge:2,nom:'Barricades de Marseille',lon:5.3,lat:43.5,t:'chateau',de:'mer',d:'Le Tribun des Barricades y harangue les mouettes depuis huit mois. Elles commencent à être convaincues.',ville:1,ev:'tribun'}
,niort:{forge:2,maitre:1,nom:'Niort',lon:-.46,lat:46.32,t:'village',de:'crypte',d:'La capitale des assurances n’était pas assurée contre ça. Le Donjon tient toujours debout, et quelque chose y a emménagé.',ville:1,dj:{n:3,boss:['drac'],mon:['ombre','revenant','loup'],or:90,tt:'Le coffre des sinistres',tx:'Quarante ans de cotisations, soigneusement empilées. Vous êtes officiellement remboursés.'}},
lille:{forge:2,nom:'Beffroi de Lille',lon:3.06,lat:50.62,t:'beffroi',de:'ville',d:'La braderie dure depuis onze mois. Plus personne ne sait qui vend et qui achète.',ville:1,ev:'braderie'},
strasbourg:{forge:2,ville:1,nom:'Strasbourg',lon:7.6,lat:48.55,t:'cathedrale',de:'crypte',d:'Les gargouilles de la cathédrale ont pris leur indépendance. Leur doyenne a gardé la caisse.',dj:{n:3,boss:['cathedrale'],mon:['gargouille','ombre','archer'],or:90,tt:'Le tronc de la cathédrale',tx:'Six siècles de quête dominicale. Les pièces sont froides et légèrement culpabilisantes.'}},
reims:{ville:1,vap:1,nom:'Caves de Reims',lon:4.03,lat:49.25,t:'village',de:'crypte',d:'Deux cents kilomètres de galeries, et des bouteilles qui montent la garde.',ev:'caves'},
dijon:{forge:3,nom:'Dijon la Moutardière',lon:5.04,lat:47.32,t:'village',de:'ville',d:'La dernière ville qui repousse les assauts à la moutarde forte.',ville:1},
nantes:{ville:1,forge:1,nom:'Chantiers de Nantes',lon:-1.45,lat:47.25,t:'port',de:'mer',d:'Des ingénieurs sans électricité y construisent des bêtes de bois à manivelle.',ev:'machine'},
rochelle:{maitre:1,nom:'Port de La Rochelle',lon:-.95,lat:46.2,t:'port',de:'mer',d:'Les deux tours ferment le port chaque soir avec une chaîne et beaucoup de grognements.',ville:1},
bordeaux:{maitre:1,nom:'Chais de Bordeaux',lon:-.55,lat:44.85,t:'village',de:'ville',d:'On n’y manque de rien, tant qu’on a soif.',ville:1,ev:'chais'},
toulouse:{forge:3,nom:'Toulouse la Rousse',lon:1.44,lat:43.62,t:'chateau',de:'ville',d:'Un avion y sert de poulailler. Les poules s’estiment en première classe.',ville:1},
carcassonne:{forge:2,ville:1,nom:'Cité de Carcassonne',lon:2.5,lat:43.25,t:'chateau',de:'crypte',d:'Cinquante-deux tours et un propriétaire mort qui refuse de quitter les lieux.',dj:{n:3,boss:['sire'],mon:['revenant','archer','revenant'],or:90,tt:'Le coffre du Sire',tx:'Sous le lit, comme tout le monde. Même après huit siècles.'}},
puy:{nom:'Puy des Cendres',lon:2.96,lat:45.77,t:'volcan',de:'montagne',d:'Le volcan s’est rallumé. {dragon} vient y dormir, et laisse traîner ses affaires.',ev:'nid'},
nice:{maitre:1,nom:'Baie de Nice',lon:7.1,lat:43.85,t:'port',de:'mer',d:'Des transats, des mouettes et un vieux loup de mer qui propose des traversées.',ville:1},
corse:{forge:3,nom:'Bastion de Corse',lon:9.2,lat:42.35,t:'chateau',de:'montagne',d:'L’armée de l’ombre a essayé de débarquer. Une seule fois.',ville:1,ev:'corse'}
};
const BOURG=[['Caen',-.36,49.18],['Amiens',2.3,49.9],['Metz',6.17,49.12],['Nancy',6.18,48.69],['Besançon',6.02,47.24],['Tours',.69,47.39],['Angers',-.55,47.47],['Le Mans',.2,48.0],['Rennes',-1.68,48.11],['Poitiers',.34,46.58],['Limoges',1.26,45.83],['Perpignan',2.8,42.75],['Montpellier',3.87,43.68],['Avignon',4.8,43.95],['Grenoble',5.72,45.18],['Annecy',6.13,45.95],['Pau',-.37,43.3],['Bayonne',-1.4,43.5],['Agen',.62,44.2],['Brive',1.53,45.16],['Rodez',2.57,44.35],['Troyes',4.07,48.3],['Mulhouse',7.25,47.75],['Ajaccio',8.85,41.95],['Le Havre',.25,49.56],['Cherbourg',-1.62,49.55],['Vannes',-2.76,47.72],['Auxerre',3.57,47.8],['Moulins',3.33,46.57],['Valence',4.9,44.93],['Gap',6.08,44.56],['Calais',1.95,50.85],['Mont-de-Marsan',-.5,43.89]];
const ROUTE=[['lille','rouen'],['lille','reims'],['reims','cata'],['reims','strasbourg'],['strasbourg','dijon'],['dijon','camp'],['dijon','lyon'],['nantes','msm'],['nantes','rochelle'],['niort','rochelle'],['niort','nantes'],['niort','bordeaux'],['niort','camp'],['rochelle','bordeaux'],['bordeaux','lascaux'],['bordeaux','toulouse'],['toulouse','carcassonne'],['toulouse','lascaux'],['carcassonne','marseille'],['nice','marseille'],['nice','alpes'],['nice','corse'],['puy','lyon'],['puy','gevaudan'],['puy','camp'],['camp','cata'],['camp','lascaux'],['camp','lyon'],['camp','msm'],['msm','broceliande'],['broceliande','quimper'],['msm','rouen'],['rouen','cata'],['cata','paris'],['lyon','alpes'],['lyon','gevaudan'],['gevaudan','lascaux'],['gevaudan','marseille'],['marseille','alpes']];

/* Evenements. c = choix : l libelle, s stat, dd difficulte, prix ; ok/ko : t texte + effets
   effets : or, pv (soigne ou blesse chacun), xp, pot, pain, fus, sec, jour, cb (combat) */
const EV={
// ---- lieux
// ---- dans les villes
v_camp:{t:'Le grand conseil',a:null,de:'camp',x:'Les rebelles votent depuis ce matin pour savoir dans quel sens tourner autour du feu. Neuf voix à gauche, neuf voix à droite. Tout le monde vous regarde.',u:1,c:[
 {l:'Trancher avec un discours',s:'cha',dd:11,ok:{t:'Vous proposez de s’asseoir. Un silence, puis une ovation. On vous donne la caisse commune.',or:30,xp:15},ko:{t:'Vous avez ouvert un troisième camp. Il y a maintenant une commission.',xp:8}},
 {l:'Déplacer le feu',s:'for',dd:12,ok:{t:'Le problème disparaît avec le feu. On vous remet deux potions et un surnom.',pot:2,xp:15},ko:{t:'C’était chaud. Vous le saviez.',pv:-3,xp:8}}]},
v_fontaine:{t:'La pierre à pluie',a:null,de:'foret',x:'Près de la fontaine, un écriteau : « Ne pas verser d’eau sur la pierre ». Une louche est attachée juste à côté, avec une jolie chaîne.',u:1,c:[
 {l:'Verser l’eau en récitant la formule',s:'esp',dd:13,ok:{t:'L’averse tombe, douce et tiède. Vos plaies se ferment. Même les chênes ont l’air reposés.',pv:22,xp:25},ko:{t:'La foudre d’abord, la pluie ensuite. L’ordre était important.',pv:-7,xp:10}},
 {l:'Goûter l’eau, simplement',s:'agi',dd:11,ok:{t:'Elle pétille. Vous remplissez vos gourdes avant qu’on ne vous facture.',pot:2,xp:16},ko:{t:'Un korrigan surgit et réclame la consigne.',or:-10,xp:8}}]},
v_val:{t:'La fée des ruptures',a:null,de:'foret',x:'La fée du Val tient un registre. « Des centaines d’amants infidèles, et pas un qui range la vaisselle. Libérez-moi d’eux, je vous en prie. »',u:1,c:[
 {l:'Leur parler franchement',s:'cha',dd:13,ok:{t:'Vous leur expliquez qu’elle ne reviendra pas. Ils pleurent, plient bagage, et laissent leurs bourses.',or:55,xp:24},ko:{t:'Ils vous racontent leur histoire. Toutes leurs histoires.',jour:1,xp:10}},
 {l:'Trouver la sortie du Val',s:'esp',dd:13,ok:{t:'Il suffisait de demander pardon au dernier arbre. La fée vous offre un philtre, puis un autre.',pot:3,xp:22},ko:{t:'Vous tournez trois heures autour du même houx.',pv:-3,xp:8}}]},
v_horloge:{t:'L’aiguille coincée',a:null,de:'ville',x:'L’aiguille unique du Gros-Horloge est bloquée sur midi. Depuis, la Préfecture ferme pour déjeuner en permanence.',u:1,c:[
 {l:'Grimper débloquer l’aiguille',s:'agi',dd:13,ok:{t:'Elle repart d’un coup sec. Trois guichets ouvrent, et l’un d’eux vous rembourse sans savoir pourquoi.',or:55,xp:24},ko:{t:'Vous restez accroché à deux heures moins le quart.',pv:-5,xp:10}},
 {l:'Régler le mécanisme',s:'esp',dd:13,ok:{t:'Une épingle à cheveux de 1389. L’horloger pleure et vous donne ses remontants.',pot:2,xp:22},ko:{t:'Elle tourne à l’envers. Vous vous sentez plus jeune, et plus bête.',xp:8}}]},
v_ossuaire:{t:'Le crâne bavard',a:null,de:'crypte',x:'Au milieu du mur, un crâne tousse. « Pardon. On m’a rangé à côté de mon beau-frère. Deux siècles que ça dure. Changez-moi de place. »',u:1,c:[
 {l:'Le déplacer sans rien faire tomber',s:'agi',dd:13,ok:{t:'Il soupire d’aise. Derrière lui, une cachette de contrebandier. « Servez-vous, je n’ai plus de poches. »',or:60,xp:24},ko:{t:'Le mur entier se pousse d’un cran. Des revenants en sortent, très mécontents.',cb:['revenant','revenant']}},
 {l:'Réconcilier la famille',s:'cha',dd:12,ok:{t:'C’était une histoire de casserole. Ils rient, ils claquent des dents, et le mur vous bénit.',pv:15,xp:22},ko:{t:'Le beau-frère a mordu.',pv:-4,xp:8}}]},
v_geants:{t:'Le géant enrhumé',a:null,de:'ville',x:'Le plus grand des géants d’osier éternue, et une rue entière s’envole. « Le défilé est ce soir. Je ne peux pas danser comme ça. »',u:1,c:[
 {l:'Lui tendre un très grand mouchoir',s:'for',dd:12,ok:{t:'C’est une bâche de camion. Il se mouche, la ville entière applaudit, et la quête vous revient.',or:50,xp:22},ko:{t:'Vous étiez du mauvais côté du mouchoir.',pv:-5,xp:8}},
 {l:'Danser à sa place',s:'agi',dd:13,ok:{t:'Sur des échasses, dans son manteau. Personne ne remarque rien. Les potions, elles, sont vraies.',pot:3,xp:22},ko:{t:'On a remarqué.',xp:10}}]},
v_chouette:{t:'La chouette de la chance',a:null,de:'ville',x:'On caresse la petite chouette de la main gauche, et on fait un vœu. Une dame vous prévient : « Pas de la droite. Jamais de la droite. »',u:1,c:[
 {l:'Main gauche, vœu simple',s:'esp',dd:11,ok:{t:'Une chaleur douce vous traverse. La chouette cligne de l’œil. Un seul, le bon.',pv:20,xp:18},ko:{t:'Vous étiez gaucher de l’autre côté.',pv:-3,xp:8}},
 {l:'Lui raconter une blague',s:'cha',dd:13,ok:{t:'Elle ulule. En pierre, c’est assez impressionnant. Une bourse tombe du contrefort.',or:50,xp:22},ko:{t:'Elle la connaissait. Elle est là depuis cinq cents ans.',xp:8}}]},
v_poussin:{t:'Le poussin géant',a:null,de:'ville',x:'Le poussin jaune du jardin s’est réveillé. Il fait quatre mètres, il a faim, et il vous a pris pour sa mère.',u:1,c:[
 {l:'Assumer',s:'cha',dd:13,ok:{t:'Vous lui apprenez à marcher. Il vous suit deux rues, puis trouve une mare. Les jardiniers se cotisent.',or:50,xp:24},ko:{t:'Il vous a couvé.',jour:1,pv:5,xp:12}},
 {l:'Lui trouver des graines',s:'agi',dd:12,ok:{t:'La réserve est derrière la serre. Il reste même de quoi manger pour vous.',pain:4,xp:18},ko:{t:'Il préférait votre chapeau.',pv:-3,xp:8}}]},
v_chaine:{t:'La chaîne du port',a:null,de:'mer',x:'La chaîne qui ferme le port s’est coincée. Au large, des voiles noires attendent justement la nuit.',u:1,c:[
 {l:'Tirer la chaîne',s:'for',dd:13,ok:{t:'Elle remonte dans un vacarme superbe. Les voiles font demi-tour. Les marins paient leur dette.',or:60,xp:25},ko:{t:'Vous tirez. Elle tire aussi. Elle est plus lourde.',pv:-6,xp:10}},
 {l:'Allumer de faux feux',s:'esp',dd:13,ok:{t:'Les navires noirs s’échouent en ordre parfait. On trouve à bord un fusil et des biscuits.',fus:1,pain:2,xp:24},ko:{t:'Un pêcheur a suivi vos feux. Il est très poli, compte tenu de la situation.',or:-15,xp:8}}]},
v_cloche:{t:'La dixième fois',a:null,de:'ville',x:'Le sonneur de la Grosse Cloche est à bout. « Elle sonne toute seule. Quelqu’un tire la corde, là-haut, et il n’a pas le certificat. »',u:1,c:[
 {l:'Monter sans bruit',s:'agi',dd:13,ok:{t:'C’était un korrigan mélomane. Il vous donne sa recette de la journée pour que vous ne disiez rien.',or:55,xp:22},ko:{t:'Elle sonne quand vous êtes dessous.',pv:-5,xp:8}},
 {l:'Chanter plus juste qu’elle',s:'cha',dd:14,ok:{t:'La cloche s’accorde sur vous. La ville se tait. On vous offre une caisse de la meilleure année.',pot:3,xp:26},ko:{t:'Un volet se ferme. Puis tous les volets.',xp:8}}]},
v_violette:{t:'La dernière violette',a:null,de:'ville',x:'La marchande tient la toute dernière violette de la ville. « Elle a une exigence. Elle veut un poème. Un bon. »',u:1,c:[
 {l:'Improviser un quatrain',s:'cha',dd:13,ok:{t:'La fleur rougit, ce qui est rare pour une violette. Il en repousse un champ entier, et la marchande partage.',or:50,xp:24},ko:{t:'Vous avez fait rimer « violette » avec « bicyclette ». Elle a fané d’un pétale.',xp:8}},
 {l:'L’arroser avec soin',s:'esp',dd:11,ok:{t:'Trois gouttes, pas une de plus. Son parfum referme les plaies.',pv:18,xp:18},ko:{t:'Elle préférait l’eau plate.',pv:-2,xp:8}}]},
v_sardine:{t:'La sardine',a:null,de:'mer',x:'Du haut de la colline, vous la voyez enfin : une sardine énorme, coincée dans l’entrée du port. Un pêcheur ôte sa casquette. « On nous croyait menteurs. »',u:1,c:[
 {l:'La pousser au large',s:'for',dd:14,ok:{t:'Toute la ville pousse avec vous. Elle file dans un éclat d’argent. On ne vous laissera plus jamais payer un verre.',or:70,xp:30},ko:{t:'Elle n’a pas bougé. Vous, vous sentez très fort.',pv:-5,xp:12}},
 {l:'Négocier avec elle',s:'cha',dd:12,ok:{t:'Elle voulait juste être vue. Elle repart, et la mer vous rend un tonneau de potions.',pot:3,xp:24},ko:{t:'Elle a l’accent. Vous n’avez rien compris.',xp:8}}]},
v_transat:{t:'Le transat réservé',a:null,de:'mer',x:'Une seule chaise bleue porte une serviette. Dessus, un mot : « Je reviens ». Il est daté de 2027. Votre dos vous supplie.',u:1,c:[
 {l:'S’asseoir quand même',s:'agi',dd:11,ok:{t:'Une heure de soleil, la mer, le silence. Vous repartez comme neufs.',pv:22,xp:16},ko:{t:'Le propriétaire revient. C’est un revenant, avec des tongs.',cb:['revenant']}},
 {l:'Attendre son retour',s:'esp',dd:12,ok:{t:'Il arrive, touché que quelqu’un ait respecté la serviette. Il vous lègue sa cagnotte du casino.',or:55,xp:20},ko:{t:'La nuit tombe. Personne.',jour:1,xp:10}}]},
v_vendetta:{t:'L’affaire du figuier',a:null,de:'mer',x:'Deux familles se font face devant la tour. Un figuier a poussé pile sur la limite, en 1743. « Dites-nous à qui il est. Et choisissez bien. »',u:1,c:[
 {l:'Rendre un jugement',s:'esp',dd:14,ok:{t:'« Il est au vent. » Un long silence. Puis deux vieux se serrent la main, et le figuier vous nourrit.',or:60,pain:3,xp:28},ko:{t:'Vous avez hésité. Les deux familles sont enfin d’accord : contre vous.',pv:-7,xp:12}},
 {l:'Goûter une figue',s:'cha',dd:12,ok:{t:'Vous fermez les yeux et vous dites la vérité : c’est la meilleure du monde. On vous adopte, deux fois.',pot:2,pv:8,xp:22},ko:{t:'Elle n’était pas mûre. Votre visage l’a dit.',xp:8}}]},
v_bouchon:{t:'La querelle de la quenelle',a:null,de:'ville',x:'Deux cuisinières s’affrontent sur la place, louche en main. « Sauce écrevisse ou sauce tomate ? » La foule s’écarte. Elles vous ont vus.',u:1,c:[
 {l:'Goûter les deux, et parler',s:'cha',dd:13,ok:{t:'« Je refuse de choisir entre deux chefs-d’œuvre. » Elles se regardent, elles rient, vous êtes nourris pour une semaine.',pain:4,pv:10,xp:24},ko:{t:'Vous avez dit « gratin ». Mauvaise réponse.',pv:-6,xp:10}},
 {l:'Emprunter la recette pendant qu’elles crient',s:'agi',dd:14,ok:{t:'Un restaurateur rival vous l’achète un prix indécent. Vous n’êtes pas très fiers.',or:65,xp:22},ko:{t:'Une louche vole bas.',pv:-5,xp:8}}]},
v_lac:{t:'L’homme sous la glace',a:null,de:'montagne',x:'Sous la glace bleue, un homme en costume fait la planche. Il vous fait signe, très calme, et montre sa montre.',u:1,c:[
 {l:'Casser la glace',s:'for',dd:13,ok:{t:'Il sort, sec. « Bain froid, trois ans. Excellent pour le teint. » Il vous paie le dérangement.',or:55,xp:24},ko:{t:'La glace gagne, puis elle cède, sous vous.',pv:-7,xp:10}},
 {l:'Glisser un mot sous la glace',s:'esp',dd:12,ok:{t:'Il lit, sourit, et pousse vers vous une caisse gardée au frais. Des potions, parfaites.',pot:3,xp:22},ko:{t:'L’encre gèle. Il reste un « B ».',xp:8}}]},
v_statue:{t:'La statue qui bouge',a:null,de:'foret',x:'Chaque matin, la Bête de bronze a changé de place. Le maire a peur. « Hier, elle regardait l’église. Ce soir, elle regarde l’auberge. »',u:1,c:[
 {l:'Monter la garde toute la nuit',s:'esp',dd:13,ok:{t:'Ce n’est pas elle : c’est le bedeau, avec un treuil, qui attire les visiteurs. Il partage la recette.',or:50,xp:24},ko:{t:'Vous clignez des yeux. Elle est plus près.',pv:-4,xp:10}},
 {l:'Lui parler à l’oreille',s:'cha',dd:12,ok:{t:'Sous le bronze, quelque chose ronronne. Au matin, un fusil est posé à vos pieds.',fus:1,xp:22},ko:{t:'Le bronze est froid. Et il a des dents.',pv:-5,xp:8}}]},
v_mammouth:{t:'Le mammouth de pierre',a:null,de:'foret',x:'La statue du mammouth a cligné. Le gardien jure que non. Le mammouth jure aussi, mais plus grave.',u:1,c:[
 {l:'Lui offrir des noix',s:'cha',dd:12,ok:{t:'Il tend la trompe, délicatement. En échange, il soulève un rocher. Dessous, une bourse oubliée.',or:55,xp:22},ko:{t:'Il est allergique.',pv:-6,xp:8}},
 {l:'Monter sur son dos',s:'agi',dd:13,ok:{t:'Dix pas. Il en a fait dix, vous étiez dessus, et la vallée entière vous a vus.',xp:45,pot:1},ko:{t:'Neuf pas.',pv:-5,xp:12}}]},
v_mercure:{t:'Le courrier en retard',a:null,de:'montagne',x:'Mercure, dieu des messagers, est assis sur une colonne avec un sac plein. « Deux mille ans de courrier. Mes sandales ont lâché. »',u:1,c:[
 {l:'Réparer ses sandales',s:'agi',dd:13,ok:{t:'Un lacet, une plume, un nœud. Il s’envole, revient, et vous rend une journée que vous n’aviez pas encore perdue.',jour:-1,xp:32},ko:{t:'Vous avez mis la gauche à droite. Il a décollé de travers.',pv:-5,xp:10}},
 {l:'Trier le courrier',s:'esp',dd:12,ok:{t:'Au fond du sac, une lettre à votre nom, avec un mandat. Elle date de l’an 212.',or:60,xp:22},ko:{t:'Tout est en latin. Même les catalogues.',xp:8}}]},
v_eiffel:{t:'Le feu vert',a:null,de:'paris',x:'Tout en haut, un feu vert appelle les créatures du portail. L’ascenseur est en panne, évidemment. Il reste mille six cent soixante-cinq marches.',u:1,c:[
 {l:'Monter à pied, en courant',s:'agi',dd:14,ok:{t:'Vous soufflez le feu avec un reste de courage. Pendant une minute, on revoit les étoiles. Paris murmure votre nom.',xp:60,or:40},ko:{t:'Au premier étage, vous rencontrez les locataires. Ils ont des ailes.',cb:['gargouille','gargouille']}},
 {l:'Couper les chaînes',s:'for',dd:14,ok:{t:'Le métal chante, la tour se redresse d’un centimètre et soupire. Un coffre de gardien tombe, presque sur vous.',or:80,xp:35},ko:{t:'Une chaîne se venge.',pv:-9,xp:12}}]},
v_louvre:{t:'Le sourire en trop',a:null,de:'paris',x:'Dans la grande galerie, une dame peinte ne sourit plus. « Le Monarque m’a commandé un portrait officiel. Aidez-moi à disparaître. »',u:1,c:[
 {l:'La cacher derrière une nature morte',s:'agi',dd:13,ok:{t:'Personne ne regarde jamais les natures mortes. Elle vous glisse le mot de passe des réserves, et ce qu’il y a dedans.',or:75,xp:30},ko:{t:'L’alarme fonctionne encore. C’est même la seule.',cb:['ombre','archer']}},
 {l:'La faire rire',s:'cha',dd:14,ok:{t:'Un vrai rire, le premier depuis cinq siècles. La galerie s’illumine, et vos blessures se ferment.',pv:30,xp:35},ko:{t:'Elle a souri. Par politesse.',xp:12}}]},
v_fantome:{t:'Le violon sans violoniste',a:null,de:'paris',x:'Le lustre s’abaisse jusqu’à vous. Une voix : « Mon ténor est mort de peur. La représentation est dans une minute. Chantez, ou écoutez-moi jouer. Longtemps. »',u:1,c:[
 {l:'Chanter',s:'cha',dd:14,ok:{t:'Vous tenez la note. Le rideau tombe, un masque s’incline, et une loge entière vous est offerte, coffre compris.',or:80,xp:35},ko:{t:'Le lustre redescend. Plus vite.',pv:-9,xp:12}},
 {l:'Réparer le violon',s:'esp',dd:13,ok:{t:'Une corde, un soupir. La musique soigne ce que les potions ne savent pas soigner.',pv:25,pot:1,xp:28},ko:{t:'Il en joue. Vous comprenez pourquoi le ténor est mort.',pv:-5,xp:10}}]},
v_lachaise:{t:'La visite guidée',a:null,de:'paris',x:'Un guide transparent brandit un parapluie. « Par ici, les poètes, par là, les maréchaux. Évitez l’allée 13, ils se sont réveillés sans café. »',u:1,c:[
 {l:'Suivre l’allée 13',s:'for',dd:14,ok:{t:'Les maréchaux s’inclinent devant plus têtus qu’eux. L’un d’eux vous lègue son fusil et sa bourse.',fus:1,or:40,xp:32},ko:{t:'Sans café, en effet.',cb:['revenant','revenant']}},
 {l:'Réciter un vers aux poètes',s:'esp',dd:13,ok:{t:'Un silence ému, sous la terre. Des fleurs poussent d’un coup, et elles soignent.',pot:3,xp:28},ko:{t:'Vous vous êtes trompé d’auteur. Il est vexé. Il est surtout à côté.',pv:-5,xp:10}}]},
n_dragons:{t:'Les quatre dragons',a:null,de:'ville',x:'Trois dragons de bronze dorment dans la rue Ricard. Le quatrième a la patte prise dans une vieille trottinette, et il commence à grogner.',u:1,c:[
 {l:'Arracher la trottinette',s:'for',dd:12,ok:{t:'Un grand crac. Le dragon s’étire, vous renifle, et crache quelques pièces avalées depuis 1990.',or:40,xp:20},ko:{t:'La trottinette cède d’un coup. Vous aussi.',pv:-5,xp:8}},
 {l:'Lui parler doucement',s:'cha',dd:12,ok:{t:'Il ferme les yeux et vous laisse faire. Une gourde roule de sous son aile.',pot:2,xp:20},ko:{t:'Il éternue. C’est du bronze, mais c’est chaud.',pv:-4,xp:8}},
 {l:'Changer de trottoir',ok:{t:'Une sage habitude niortaise.'}}]},
n_pilori:{t:'Le dossier sinistre',a:null,de:'ville',x:'L’expert en assurances lève un sourcil. « Attaque de dragon, portail démoniaque… Je vois surtout un défaut d’entretien. Vous aviez pris l’option apocalypse ? »',u:1,c:[
 {l:'Plaider votre cause',s:'cha',dd:13,ok:{t:'Il tamponne trois fois, soupire, et ouvre la caisse. « Franchise déduite, évidemment. »',or:55,xp:22},ko:{t:'Il vous réclame des frais de dossier. Et vous payez, sans comprendre pourquoi.',or:-15,xp:8}},
 {l:'Lire les petites lignes',s:'esp',dd:13,ok:{t:'Article 47, alinéa 6 : les créatures volantes sont couvertes. Il pâlit, puis règle en potions.',pot:3,xp:24},ko:{t:'Vous vous réveillez à l’alinéa 2, une marque de papier sur la joue.',xp:10}}]},
n_jardin:{t:'L’angélique géante',a:null,de:'foret',x:'Au bord de la Sèvre, une tige d’angélique haute comme une maison. Quelque chose de brillant est accroché tout en haut.',u:1,c:[
 {l:'Grimper',s:'agi',dd:13,ok:{t:'Un vieux fusil de garde-pêche, bien huilé. La vue est superbe aussi.',fus:1,xp:22},ko:{t:'La tige plie lentement, et vous dépose dans la rivière.',pv:-4,xp:8}},
 {l:'La confire sur place',s:'esp',dd:12,ok:{t:'Le sucre, le feu, la patience. Vous repartez avec de quoi tenir un siège.',pain:4,xp:18},ko:{t:'C’est vert, c’est collant, et c’est maintenant dans vos cheveux.',xp:8}}]},
m_moines:{t:'Le secret de l’omelette',a:null,de:'mer',x:'Les moines ont perdu la recette. Frère Anselme pleure devant quarante œufs. « Sans elle, le Mont n’est plus qu’un rocher cher. »',u:1,c:[
 {l:'Battre les œufs jusqu’au bout',s:'for',dd:12,ok:{t:'Elle monte, elle monte, elle touche la voûte. Les moines entonnent un chant. Vous êtes nourris, et guéris.',pv:25,xp:25},ko:{t:'Votre poignet renonce avant les œufs.',pv:-3,xp:8}},
 {l:'Retrouver la recette dans la bibliothèque',s:'esp',dd:13,ok:{t:'Page 812, sous une tache de beurre. Le frère vous bénit, et vous remplit les poches.',or:40,pot:1,xp:25},ko:{t:'Vous trouvez une recette de lutrin. Personne n’ose la tester.',xp:10}}]},
m_guet:{t:'Les feux sur la grève',a:null,de:'mer',x:'Le guetteur vous tend sa longue-vue. « Là-bas, des torches. Soit c’est l’armée de l’ombre, soit c’est un car de touristes qui n’a jamais été prévenu. »',u:1,c:[
 {l:'Regarder mieux',s:'esp',dd:12,ok:{t:'Des soldats, et un chariot mal gardé. Le guetteur envoie ses hommes, et vous réserve votre part.',or:45,xp:20},ko:{t:'Vous regardiez du mauvais côté de la longue-vue. Tout avait l’air très loin.',xp:8}},
 {l:'Allumer le grand feu',s:'agi',dd:12,ok:{t:'La flamme monte d’un coup. En bas, les torches font demi-tour. On vous offre à boire.',pot:2,xp:20},ko:{t:'Le feu prend très bien. Votre manche aussi.',pv:-5,xp:8}}]},
m_sables:{t:'Le pèlerin enlisé',a:null,de:'mer',x:'Un pèlerin est planté dans le sable jusqu’à la ceinture. Il lit. « Prenez votre temps, j’en suis au chapitre six. » La marée, elle, n’a pas de marque-page.',u:1,c:[
 {l:'Le tirer de là',s:'for',dd:13,ok:{t:'Un grand bruit de succion, et le voilà libre, sans bottes. Il vous donne sa bourse de voyage.',or:50,xp:24},ko:{t:'Vous êtes maintenant deux à lire le chapitre six. La mer finit par vous pousser dehors.',pv:-6,xp:10}},
 {l:'Danser autour pour ramollir le sable',s:'agi',dd:12,ok:{t:'C’est la vraie technique. C’est aussi ridicule. Il remonte tout seul, en applaudissant.',pain:2,pot:1,xp:22},ko:{t:'Le sable ne bouge pas. Votre réputation, si.',xp:8}}]},
c_puits:{t:'La voix du puits',a:null,de:'ville',x:'Une voix monte du Grand Puits. « Je suis le trésor des Wisigoths. Descendez. » Elle a un léger accent de korrigan.',u:1,c:[
 {l:'Descendre quand même',s:'agi',dd:14,ok:{t:'Le korrigan n’avait pas prévu que quelqu’un viendrait vraiment. Derrière lui, il y avait vraiment un trésor.',or:75,xp:28},ko:{t:'Il y avait vraiment des korrigans.',cb:['korrigan','korrigan']}},
 {l:'Répondre d’une voix plus grave',s:'cha',dd:12,ok:{t:'« Je suis le fond du puits. Payez votre loyer. » Une bourse remonte dans le seau.',or:35,xp:18},ko:{t:'Votre voix part dans les aigus. On rit, en bas.',xp:8}}]},
c_tournoi:{t:'Le tournoi des lices',a:null,de:'ville',x:'Un chevalier rouillé tient le terrain depuis trois semaines, faute d’adversaire. « Trois passes ! Au premier qui tombe ! Ou qui a mal au dos ! »',u:1,c:[
 {l:'Relever le défi',s:'for',dd:13,ok:{t:'Il s’envole, décrit une jolie courbe, et vous remercie. Il voulait rentrer chez lui.',or:45,xp:28},ko:{t:'Il ne tombe pas. Vous, si, et devant tout le monde.',pv:-6,xp:12}},
 {l:'Attendre qu’il ait mal au dos',s:'esp',dd:11,ok:{t:'Onze minutes. Il demande une chaise, vous gagnez le tournoi.',pain:2,or:20,xp:18},ko:{t:'Il a fait du yoga.',xp:8}}]},
s_horloge:{t:'L’horloge en retard',a:null,de:'ville',x:'L’horloger du palais désigne ses rouages. « Elle a pris onze heures de retard. Si personne ne la remonte, demain n’arrivera pas, et je le facturerai quand même. »',u:1,c:[
 {l:'Remettre les rouages en ordre',s:'esp',dd:14,ok:{t:'Tout repart d’un coup. Vous avez même récupéré une journée.',jour:-1,xp:35},ko:{t:'Il reste une pièce dans votre main. L’horloger ne la quitte pas des yeux.',jour:1,xp:12}},
 {l:'Tourner la grande manivelle',s:'for',dd:12,ok:{t:'Un coq de fer chante, un petit automate vous salue, et un tiroir s’ouvre.',or:40,xp:20},ko:{t:'La manivelle avait un cran d’arrêt. Votre coude l’a trouvé.',pv:-4,xp:8}}]},
s_marche:{t:'Le marché sans fin',a:null,de:'ville',x:'Au treizième mois du marché de Noël, une vendeuse au regard vide vous tend un gobelet. « C’est chaud. C’est toujours chaud. Aidez-moi à fermer le stand. »',u:1,c:[
 {l:'Baisser le rideau de force',s:'for',dd:13,ok:{t:'Le rideau tombe. Un silence. Puis elle rit, pleure, et vous donne toute la caisse.',or:50,xp:22},ko:{t:'Le rideau remonte tout seul. Il a l’habitude.',pv:-3,xp:8}},
 {l:'Boire le gobelet',ok:{t:'Cannelle, orange, et quelque chose qui répare les os.',pv:18,xp:10}}]},
s_cigognes:{t:'La dernière cigogne',a:null,de:'ville',x:'La cigogne vous fixe, un paquet dans le bec. L’étiquette dit : « À livrer à des personnes responsables ». Elle hésite visiblement.',u:1,c:[
 {l:'Avoir l’air responsable',s:'cha',dd:13,ok:{t:'Elle dépose le paquet. Des potions, bien emmaillotées. Vous êtes parents.',pot:3,xp:22},ko:{t:'Elle garde le paquet, et ajoute une croix sur sa liste.',xp:8}},
 {l:'Réparer son nid',s:'agi',dd:12,ok:{t:'Trois branches et un vieux drapeau. Elle claque du bec et vous laisse ses économies.',or:35,xp:20},ko:{t:'Elle attend que vous redescendiez pour tout refaire.',pv:-3,xp:8}}]},
p_serre:{t:'La plante qui parle',a:'esprit',de:'ruines',x:'Dans la grande serre, une fleur haute de trois mètres incline la tête. L’Esprit du Professeur flotte à côté. « Elle a faim. Dites-lui quelque chose d’intelligent, ou reculez. »',u:1,c:[
 {l:'Réciter son nom latin',s:'esp',dd:14,ok:{t:'La fleur rougit. Le Professeur aussi, en vert. Elle pleure un nectar qui soigne tout.',pot:3,pv:10,xp:30},ko:{t:'Ce n’était pas son nom. C’était celui de son ex.',pv:-7,xp:12}},
 {l:'Lui offrir un casse-croûte à 5 écus',prix:5,ok:{t:'Elle mâche, réfléchit, et recrache une bourse. Quelqu’un était passé avant vous.',or:35,xp:15}},
 {l:'Reculer',ok:{t:'« Sage. Décevant, mais sage. »',reste:1}}]},
p_simples:{t:'Le devoir de botanique',a:'esprit',de:'ruines',x:'Une ardoise est plantée entre les carrés : « Cueillez la bonne. » Trois plantes identiques. L’une soigne, l’une endort, la dernière est du persil.',u:1,c:[
 {l:'Sentir, goûter, noter',s:'esp',dd:12,ok:{t:'Un « Bien » s’écrit tout seul sur l’ardoise. Vous remplissez vos gourdes.',pot:2,xp:20},ko:{t:'Vous dormez six heures, d’un sommeil excellent. C’était l’autre.',jour:1,pv:6,xp:10}},
 {l:'Prendre celle que les limaces évitent',s:'agi',dd:12,ok:{t:'Raisonnement douteux, résultat correct.',pot:1,pv:8,xp:16},ko:{t:'Les limaces avaient leurs raisons.',pv:-5,xp:8}}]},
korrigans:{t:'La partie de palets',a:'korrigan',x:'Un korrigan pose trois écus sur un tonneau. « Vous gagnez, je vous donne mon fusil d’avant. Vous perdez, je garde vos chaussettes. »',r:1,c:[
 {l:'Lancer le palet',s:'agi',dd:13,ok:{t:'Le palet se pose en silence. Le korrigan aussi. Il vous tend un vieux fusil chargé d’une seule cartouche.',fus:1,xp:20},ko:{t:'Le palet part dans le fossé. Vos chaussettes aussi.',or:-10,xp:8}},
 {l:'Le prendre à son propre jeu',s:'cha',dd:12,ok:{t:'Vous pariez qu’il n’osera pas doubler. Il double. Vous repartez avec sa bourse.',or:45,xp:20},ko:{t:'Il double, triple, et vous explique les intérêts composés.',or:-15,xp:8}},
 {l:'Refuser poliment',ok:{t:'« Lâches, mais chaussés », conclut le korrigan.'}}]},
apparition:{r:1,zone:'quimper',t:'Une lueur verte',a:'esprit',de:'ruines',x:'Entre deux arbres flotte un vieil homme transparent, masque à gaz sur le nez, panier d’herbes au bras. « Vous marchez sur mon thym. »',c:[
 {l:'Lui demander un remède',s:'esp',dd:12,ok:{t:'Il vous dicte une recette. Trois plantes, un juron, et laisser infuser. Ça marche.',pot:2,xp:18},ko:{t:'Vous avez confondu l’ortie et la menthe. Lui a trouvé ça très pédagogique.',pv:-4,xp:8}},
 {l:'S’excuser auprès du thym',s:'cha',dd:12,ok:{t:'Le thym ne répond pas, mais le Professeur est ému. Ses mains vertes referment vos plaies.',pv:14,xp:15},ko:{t:'« C’était du romarin. » Il disparaît, déçu.',xp:6}},
 {l:'Reculer sans un mot',ok:{t:'La lueur s’éteint. Vos bottes sentent la garrigue pour une semaine.',xp:4}}]},
ermites:{t:'La fresque inachevée',a:null,x:'Les ermites hésitent : sur la paroi, faut-il dessiner le Grand Monarque plus petit que l’auroch, ou beaucoup plus petit ?',u:1,c:[
 {l:'Peindre avec eux',s:'esp',dd:12,ok:{t:'La fresque s’illumine. Une chaleur ancienne referme vos plaies et vous apprend deux ou trois choses sur les aurochs.',pv:20,xp:35},ko:{t:'Votre auroch ressemble à un canapé. Les ermites sont trop polis pour le dire.',xp:12}},
 {l:'Déplacer le rocher du fond',s:'for',dd:13,ok:{t:'Derrière, une réserve de cidre enchanté parfaitement conservée.',pot:3,xp:20},ko:{t:'Le rocher bouge. Sur votre pied.',pv:-5,xp:8}}]},
president:{t:'Le Président Déchu',a:'president',x:'« Je n’ai pas perdu, j’ai été transitionné. » Il connaît un passage sous la Seine, mais veut d’abord récupérer son écharpe, coincée sous une dalle surveillée par des revenants.',u:1,m:1,c:[
 {l:'Soulever la dalle en silence',s:'agi',dd:13,ok:{t:'Écharpe récupérée. Ému, il dessine le passage au dos d’un vieux programme électoral. « Au moins, il aura servi. »',sec:'president',xp:40},ko:{t:'La dalle grince. Les revenants se réveillent, et ils ont voté blanc.',cb:['revenant','revenant'],apres:{sec:'president',xp:20}}},
 {l:'Écouter son discours en entier',s:'esp',dd:14,ok:{t:'Quatre heures plus tard, vous n’avez pas cligné des yeux. Bouleversé, il vous donne le plan sans condition.',sec:'president',xp:40,jour:1},ko:{t:'Vous vous endormez à « premièrement ». Il se vexe. Revenez quand vous serez reposés.',jour:1,reste:1}},
 {l:'Revenir plus tard',ok:{t:'« C’est ce qu’ils disent tous. »',reste:1}}]},
ministre:{t:'La Ministre des Ronds-Points',a:'ministre',x:'« Le Monarque ? J’ai étudié ses déplacements. Je vous dirai tout, si vous faites sortir la caravane qui tourne sur mon giratoire depuis la Toussaint. »',u:1,m:1,c:[
 {l:'Arrêter la caravane à mains nues',s:'for',dd:13,ok:{t:'La caravane s’arrête, la famille applaudit, le grand-père vomit. La Ministre vous confie le secret : il tourne toujours à gauche.',sec:'ministre',xp:40},ko:{t:'La caravane gagne ce tour. Et le suivant.',pv:-6,reste:1}},
 {l:'Hurler les bonnes indications',s:'cha',dd:13,ok:{t:'« Troisième sortie ! » La famille pleure de joie. La Ministre vous confie le secret : il tourne toujours à gauche.',sec:'ministre',xp:40},ko:{t:'Vous avez dit « tout droit ». Sur un rond-point. Ils repartent pour un tour.',jour:1,reste:1}},
 {l:'Revenir plus tard',ok:{t:'« Prenez la sortie qui vous plaira. »',reste:1}}]},
tribun:{t:'Le Tribun des Barricades',a:'tribun',x:'« LE MONARQUE A UNE FAIBLESSE ! JE LA DIRAI À QUI TIENDRA MA BARRICADE ! » Vous êtes à un mètre de lui.',u:1,m:1,c:[
 {l:'Tenir la barricade',ok:{t:'L’armée de l’ombre arrive justement. Le Tribun vous encourage, très fort.',cb:['ombre','archer'],apres:{sec:'tribun',xp:25}}},
 {l:'Parler encore plus fort que lui',s:'cha',dd:15,ok:{t:'Silence total. Même les mouettes. « ENFIN QUELQU’UN », murmure-t-il, avant de livrer le secret : le Monarque perd ses moyens quand on lui coupe la parole.',sec:'tribun',xp:45},ko:{t:'Vous perdez votre voix. Lui, non.',pv:-3,reste:1}},
 {l:'Revenir plus tard',ok:{t:'« LA LUTTE N’ATTEND PAS ! » Elle attendra un peu.',reste:1}}]},
braderie:{t:'La braderie éternelle',a:null,x:'Un marchand vous jure que cette armoire normande est une armure. « Regardez, elle a des portes. »',u:1,c:[
 {l:'Marchander sans pitié',s:'cha',dd:13,ok:{t:'Vous repartez avec trois potions, et il vous remercie. Il ne sait plus pourquoi.',pot:3,xp:20},ko:{t:'Vous possédez désormais une demi-armoire.',or:-15,xp:8}},
 {l:'Soulever l’armoire',s:'for',dd:13,ok:{t:'Dessous, une bourse perdue depuis l’ouverture de la braderie.',or:45,xp:20},ko:{t:'C’était bien une armoire.',pv:-6}}]},
caves:{t:'Le bouchon récalcitrant',a:null,x:'Un magnum de deux mètres bloque la galerie. Il est sous pression. Vous aussi.',u:1,c:[
 {l:'Le sabrer d’un coup net',s:'agi',dd:14,ok:{t:'Le bouchon traverse trois murs et un soldat de l’ombre. Les bulles referment vos plaies.',pv:25,xp:30},ko:{t:'Vous êtes propulsés jusqu’à l’entrée, dans une odeur de fête.',pv:-7,xp:8}},
 {l:'Calculer la pression',s:'esp',dd:12,ok:{t:'Un filet s’échappe, juste ce qu’il faut pour remplir vos gourdes.',pot:2,xp:20},ko:{t:'Vous aviez oublié une retenue.',pv:-5}}]},
machine:{t:'La bête à manivelle',a:null,x:'Les ingénieurs ont fini leur grand héron de bois. Il ne leur manque qu’un pilote assez courageux, ou assez distrait.',u:1,c:[
 {l:'Monter dessus',s:'agi',dd:13,ok:{t:'Il vole ! Mal, mais il vole. On vous offre un fusil de la réserve et une ovation.',fus:1,xp:30},ko:{t:'Il vole. Sans vous, à partir du milieu.',pv:-8,xp:10}},
 {l:'Tourner la manivelle',s:'for',dd:12,ok:{t:'Le héron s’ébroue, les ingénieurs pleurent, la caisse s’ouvre.',or:40,xp:20},ko:{t:'La manivelle gagne.',pv:-4}}]},
chais:{t:'La dégustation officielle',a:null,x:'« Pour entrer, il faut décrire ce vin sans dire qu’il est bon. » Les cavistes ont des arbalètes.',u:1,c:[
 {l:'Improviser une description',s:'cha',dd:13,ok:{t:'« Un orage timide sur un tapis de velours. » Un caviste s’évanouit. On vous couvre de cadeaux.',or:35,pot:1,xp:22},ko:{t:'« Rouge. » Ils vous raccompagnent.',xp:8}},
 {l:'Reconnaître le millésime',s:'esp',dd:14,ok:{t:'2027. « L’année du portail », murmurent-ils, avant de vous remettre leur réserve secrète.',pot:3,xp:26},ko:{t:'C’était du jus de raisin.',pv:-2,xp:6}}]},
nid:{t:'Le nid de {dragon}',a:null,x:'Des os, des casques fondus, un panneau « Aire de repos », et au milieu, un tas d’or encore tiède. Le propriétaire est sorti. Peut-être.',u:1,c:[
 {l:'Se servir en silence',s:'agi',dd:15,ok:{t:'Quatre-vingts écus et pas un bruit. Vous redescendez en marchant sur vos chaussettes.',or:80,xp:35},ko:{t:'Une pièce roule. Longtemps. Des gargouilles qui dormaient là lèvent la tête.',cb:['gargouille','gargouille']}},
 {l:'Étudier ses écailles',s:'esp',dd:13,ok:{t:'Vous comprenez comment il se bat, et surtout où il ne faut pas se tenir.',xp:55},ko:{t:'Vous notez : « gros, chaud, rouge ».',xp:15}}]},
corse:{t:'L’accueil corse',a:null,x:'Un vieil homme taille un bâton depuis votre arrivée. Il ne lève pas les yeux. « Vous venez pour quoi ? »',u:1,c:[
 {l:'Répondre franchement',s:'cha',dd:14,ok:{t:'Un silence. Un hochement de tête. En une minute, vous avez vingt cousins, du fromage et de l’or.',or:50,pain:3,xp:35},ko:{t:'« Hm. » Vous passez la nuit dehors, mais avec une couverture.',jour:1,xp:12}},
 {l:'Se taire aussi',s:'esp',dd:12,ok:{t:'Trois heures sans un mot. Il vous serre la main : « Enfin des gens bien. » Et il soigne vos blessures.',pv:30,xp:30},ko:{t:'Vous avez éternué.',xp:8}}]},
dragon:{t:'{dragon}',a:'vouivre',x:'Le ciel s’assombrit d’un coup. Ce n’est pas un nuage : un nuage n’a pas de dents. {dragon} se pose entre vous et la suite de votre vie.',c:[
 {l:'Le combattre (très dangereux)',ok:{t:'« Personne n’a dit que ce serait raisonnable. »',cb:['vouivre'],apres:{sec:'ecaille',xp:60}}},
 {l:'Se cacher sous les capes',s:'agi',dd:13,ok:{t:'Il renifle, hésite, et repart. Vous attendez encore une heure, par principe.',xp:25},ko:{t:'Une cape brûle très bien. Vous courez très bien aussi.',pv:-12}},
 {l:'Le flatter',s:'cha',dd:15,ok:{t:'« Quelle envergure ! » Il se rengorge, laisse tomber une bourse coincée entre ses griffes et décolle.',or:50,xp:40},ko:{t:'Il préférait les autres.',pv:-14}},
 {l:'Lui jeter 40 écus',prix:40,ok:{t:'Un dragon reste un dragon. Il ramasse tout, pièce par pièce, pendant que vous filez.',xp:10}}]},
// ---- route
peage:{r:1,t:'Le péage maudit',a:'revenant',x:'Un squelette en gilet lève la main. « C’est 12 écus. On ne prend plus la carte depuis la fin du monde. »',c:[
 {l:'Payer 12 écus',prix:12,ok:{t:'La barrière se lève. « Bonne route, gardez vos distances. »',xp:5}},
 {l:'Soulever la barrière',s:'for',dd:12,ok:{t:'La barrière cède. Une bourse oubliée tombe de la guérite.',or:14,xp:12},ko:{t:'La barrière retombe sur le groupe.',pv:-4}},
 {l:'Demander l’abonnement',s:'cha',dd:13,ok:{t:'« Personne ne le demande jamais… » Ému, il vous offre un casse-croûte.',pain:2,xp:12},ko:{t:'Le formulaire fait quarante pages. Vous perdez la journée.',jour:1}}]},
rondpoint:{r:1,t:'Le rond-point infini',a:null,x:'Vous avez déjà croisé cette vache. Trois fois. Elle vous regarde avec pitié.',c:[
 {l:'Trouver la logique du lieu',s:'esp',dd:12,ok:{t:'Il fallait céder à droite. La magie se brise et révèle un coffre sur le terre-plein.',or:25,xp:14},ko:{t:'Vous tournez jusqu’au lendemain.',jour:1}},
 {l:'Suivre la vache',s:'cha',dd:10,ok:{t:'Elle connaît la sortie, et une source de cidre.',pot:1,xp:10},ko:{t:'Elle ne fait que brouter. Vous la suivez quand même deux heures.',xp:3}}]},
moines:{r:1,t:'Les moines du Réseau',a:null,x:'Des moines prient devant un téléphone éteint. « Une barre ! J’ai vu une barre ! » Personne ne l’a vue.',c:[
 {l:'Réciter le code PIN sacré',s:'esp',dd:13,ok:{t:'0000. L’écran s’allume une seconde. Les moines vous couvrent d’or et de larmes.',or:35,xp:16},ko:{t:'Trois essais ratés. Les moines vous chassent à coups d’encensoir.',pv:-5}},
 {l:'Prier avec eux',ok:{t:'C’est étonnamment reposant de ne rien recevoir.',pv:8,xp:5}}]},
super:{r:1,t:'Les ruines du supermarché',a:null,x:'Les rayons sont vides, sauf un caddie plein, au milieu, éclairé par un rayon de lune. C’est louche.',c:[
 {l:'Désamorcer le piège',s:'agi',dd:13,ok:{t:'C’était bien un piège. Et c’était bien plein.',pot:1,pain:1,or:15,xp:14},ko:{t:'La pyramide de conserves s’effondre. Cassoulet, 1 – Héros, 0.',pv:-6}},
 {l:'Fouiller la réserve',s:'for',dd:12,ok:{t:'Derrière une palette, un vieux fusil de chasse et une cartouche.',fus:1,xp:14},ko:{t:'Des loups avaient eu la même idée.',cb:['loup','loup']}},
 {l:'Partir',ok:{t:'La sagesse n’a pas de points de fidélité.'}}]},
galette:{r:1,t:'Le concours de galette',a:null,x:'Un village bloque la route : « Un juré ! Il nous faut un juré impartial ! » Deux camps armés de rouleaux à pâtisserie vous observent.',c:[
 {l:'Rendre un verdict diplomatique',s:'cha',dd:13,ok:{t:'« Les deux gagnent, mais pas de la même façon. » Triomphe. On remplit vos sacs.',pain:3,or:10,xp:16},ko:{t:'Vous avez dit « ça dépend ». Les rouleaux volent.',pv:-6}},
 {l:'Manger toute la preuve',s:'for',dd:11,ok:{t:'Sans galette, plus de conflit. Vous êtes calés.',pv:12,xp:10},ko:{t:'Vous avez avalé la fève.',pv:-3,xp:4}}]},
tgv:{r:1,t:'Le train fantôme',a:null,x:'Un train spectral ralentit à votre hauteur. Il a 14 mois de retard et s’en excuse.',c:[
 {l:'Sauter à bord',s:'agi',dd:12,ok:{t:'Vous arrivez en avance. Le contrôleur fantôme en pleure de fierté.',jour:-1,xp:16,or:10},ko:{t:'Le marchepied était spectral aussi.',pv:-5}},
 {l:'Le laisser passer',ok:{t:'« Nous vous remercions de votre compréhension. »',xp:3}}]},
vache:{r:1,t:'La vache embourbée',a:null,x:'Un paysan tire sur une corde. Au bout, une vache qui a manifestement renoncé.',c:[
 {l:'Tirer avec lui',s:'for',dd:12,ok:{t:'Plop. Le paysan vous offre son meilleur cidre et refuse qu’on parle de miracle.',pot:2,xp:14},ko:{t:'La vache est toujours là. Vous aussi, maintenant.',jour:1}},
 {l:'Convaincre la vache',s:'cha',dd:14,ok:{t:'Elle sort d’elle-même, avec dignité. Le paysan vous croit sorciers et vous paie pour partir.',or:30,xp:18},ko:{t:'Elle vous a écouté. Elle n’est pas d’accord.',xp:4}}]},
patrouille:{r:1,t:'La patrouille de l’ombre',a:'ombre',x:'Une colonne de l’armée de l’ombre barre le chemin. Leur sergent vérifie des laissez-passer que personne ne possède.',c:[
 {l:'Se faufiler par le fossé',s:'agi',dd:13,ok:{t:'Vous passez à un mètre d’eux et ramassez leur solde au passage.',or:20,xp:18},ko:{t:'Votre gourde fait « pouët ».',cb:['ombre','archer']}},
 {l:'Montrer une vieille carte de cantine',s:'cha',dd:14,ok:{t:'« Demi-pensionnaire… Tout est en ordre. »',xp:22},ko:{t:'Le sergent sait lire. Pas de chance.',cb:['ombre','ombre']}},
 {l:'Attaquer',ok:{t:'« Pour le Dernier Rond-Point ! »',cb:['ombre','archer']}}]},
// ---- salles de donjon
pont:{s:1,t:'Le pont douteux',a:null,x:'Trois planches, deux cordes, et une pancarte : « Dernière inspection : 1987 ».',c:[
 {l:'Traverser en souplesse',s:'agi',dd:12,ok:{t:'Tout le monde passe. Le pont s’effondre par politesse, après.',xp:12},ko:{t:'Le pont anticipe.',pv:-5}},
 {l:'Porter tout le monde',s:'for',dd:13,ok:{t:'En un seul voyage. Personne ne parlera de votre dos.',xp:16},ko:{t:'En un seul voyage, vers le bas.',pv:-6}}]},
statue:{s:1,t:'La statue bavarde',a:'gargouille',x:'« Qu’est-ce qui a des villes sans maisons, des forêts sans arbres et des rivières sans eau ? Et vite, je ferme à midi. »',c:[
 {l:'« Une carte ! »',ok:{t:'« Oui, bon, tout le monde la connaît. » Elle s’écarte en boudant et laisse tomber quelques écus.',or:20,xp:14}},
 {l:'« Mon village en hiver ! »',ok:{t:'Un long silence. « …J’accepte, mais ça fait mal. » À vous aussi, un peu.',pv:-3,xp:8}},
 {l:'Lui clouer le bec',s:'for',dd:13,ok:{t:'Elle ne ferme plus à midi. Elle ne ferme plus du tout.',xp:14,or:10},ko:{t:'Elle prend ça très mal.',cb:['gargouille']}}]},
fontaine:{s:1,t:'La fontaine claire',a:null,x:'Une source chante au milieu des pierres. Une plaque précise : « Eau non contrôlée, mais bienveillante ».',c:[
 {l:'Boire',ok:{t:'Fraîche, magique, légèrement pétillante.',pv:16,xp:5}},
 {l:'Remplir les gourdes',s:'esp',dd:11,ok:{t:'Vous captez l’enchantement avec l’eau.',pot:2,xp:10},ko:{t:'Ce sera juste de l’eau. C’est bien aussi, l’eau.',pv:6}}]},
coffre:{s:1,t:'Le coffre qui respire',a:null,x:'Un coffre magnifique, au centre de la pièce. Il ronfle.',c:[
 {l:'L’ouvrir sans le réveiller',s:'agi',dd:14,ok:{t:'Il rêve, bouche ouverte. Vous vous servez.',or:40,xp:16},ko:{t:'Il mord, puis se rendort. Le pire, c’est l’indifférence.',pv:-7}},
 {l:'Lui chanter une berceuse',s:'cha',dd:13,ok:{t:'Il sourit et vous donne tout ce qu’il a sur le cœur : deux potions.',pot:2,xp:16},ko:{t:'Il n’aime pas votre timbre. Un soldat, attiré par le bruit, non plus.',cb:['ombre']}},
 {l:'Le laisser dormir',ok:{t:'Il le mérite.',xp:4}}]},
biblio:{s:1,t:'La bibliothèque engloutie',a:null,x:'Des grimoires, des annuaires, et un manuel de magnétoscope que nul n’a jamais compris.',c:[
 {l:'Étudier le manuel interdit',s:'esp',dd:14,ok:{t:'Vous savez enfin régler l’heure. Votre esprit s’élève.',xp:35},ko:{t:'La page 12 renvoie à la page 40, qui renvoie à la page 12.',pv:-4,xp:5}},
 {l:'Fouiller derrière les livres',s:'agi',dd:12,ok:{t:'Une cachette, une bourse, et un sandwich encore correct.',or:20,pain:1,xp:10},ko:{t:'L’annuaire du Rhône vous tombe dessus.',pv:-4}}]},
prisonnier:{s:1,t:'Le prisonnier',a:null,x:'Un homme en cage vous fait signe. « Je suis comptable. Ils m’ont enfermé parce que je trouvais 103 %. »',c:[
 {l:'Tordre les barreaux',s:'for',dd:13,ok:{t:'Libre ! Il vous reverse exactement 32 écus et tient à vous faire un reçu.',or:32,xp:16},ko:{t:'Les barreaux tiennent. Vos bras moins.',pv:-4}},
 {l:'Crocheter la serrure',s:'agi',dd:12,ok:{t:'Clic. Il connaît la planque des gardes : deux potions.',pot:2,xp:16},ko:{t:'Clic, fait l’alarme.',cb:['ombre']}}]}
};
// ---- competences : k = effet (voir EFFETS), c = energie, prix = cout chez un maitre d'armes (0 : seulement avec une arme)
const EFFETS={stun:'Dégâts et étourdit',x2:'Dégâts doublés',x3:'Dégâts triplés',x4:'Dégâts quadruplés',all:'Touche tous les ennemis',racines:'Touche tous les ennemis, peut les étourdir',poison:'Dégâts, puis poison pendant 3 tours',vol:'Dégâts, et se soigne de la moitié',brise:'Dégâts, et affaiblit l’ennemi pour le combat',execute:'Dégâts triplés si l’ennemi est presque à terre',soin:'Soigne le plus blessé',soins:'Soigne toute l’équipe',rempart:'Toute l’équipe se défend',chant:'Rend 2 énergie aux autres'};
const COMP={
percep:{n:'Coup de fisc',c:2,d:'Dégâts, armure ennemie brisée',k:'brise',prix:0},
moulin:{n:'Grand moulinet',c:3,d:'Touche tous les ennemis',k:'all',prix:0},
justice:{n:'Justice de Saint-Denis',c:3,d:'Triplés sur un ennemi affaibli',k:'execute',prix:0},
ortie:{n:'Flèche d’ortie',c:2,d:'Dégâts puis poison',k:'poison',prix:0},
rafale:{n:'Rafale',c:3,d:'Trois carreaux d’affilée',k:'x3',prix:0},
ourse:{n:'Constellation',c:4,d:'Quatre flèches sur la cible',k:'x4',prix:0},
brouille:{n:'Brouillage',c:2,d:'Dégâts et ennemi étourdi',k:'stun',prix:0},
sangsue:{n:'Page sangsue',c:3,d:'Vole la vie de la cible',k:'vol',prix:0},
modem:{n:'Hurlement du modem',c:4,d:'Tous touchés, certains étourdis',k:'racines',prix:0},
gui:{n:'Gui frelaté',c:2,d:'Dégâts puis poison',k:'poison',prix:0},
marmite:{n:'Tournée générale',c:3,d:'Soigne toute l’équipe',k:'soins',prix:0},
chene:{n:'Colère du chêne',c:3,d:'Tous touchés, certains étourdis',k:'racines',prix:0},
cri:{n:'Cri de ralliement',c:1,d:'2 énergie aux autres',k:'chant',prix:60},
mur:{n:'Mur de boucliers',c:2,d:'Toute l’équipe se défend',k:'rempart',prix:70},
secours:{n:'Premiers secours',c:2,d:'Soigne le plus blessé',k:'soin',prix:80},
botte:{n:'Botte secrète',c:2,d:'Dégâts, armure ennemie brisée',k:'brise',prix:90},
grace:{n:'Coup de grâce',c:3,d:'Triplés sur un ennemi affaibli',k:'execute',prix:110}
};
// ---- armes : cl = classe, niv = niveau de forge necessaire, b = bonus de degats, k = competence apportee
const ARME={
masse:{cl:'chevalier',nom:'Masse du Percepteur',niv:1,prix:70,b:1,k:'percep'},
hallebarde:{cl:'chevalier',nom:'Hallebarde de Chartres',niv:2,prix:140,b:2,k:'moulin'},
flamberge:{cl:'chevalier',nom:'Flamberge de Saint-Denis',niv:3,prix:240,b:4,k:'justice'},
if:{cl:'rodeur',nom:'Arc d’if tordu',niv:1,prix:70,b:1,k:'ortie'},
arbalete:{cl:'rodeur',nom:'Arbalète à répétition',niv:2,prix:140,b:2,k:'rafale'},
grandourse:{cl:'rodeur',nom:'Arc de la Grande Ourse',niv:3,prix:240,b:4,k:'ourse'},
antenne:{cl:'mage',nom:'Bâton-antenne',niv:1,prix:70,b:1,k:'brouille'},
grimoire:{cl:'mage',nom:'Grimoire affamé',niv:2,prix:140,b:2,k:'sangsue'},
sceptre:{cl:'mage',nom:'Sceptre du Dernier Modem',niv:3,prix:240,b:4,k:'modem'},
serpe:{cl:'druide',nom:'Serpe d’argent',niv:1,prix:70,b:1,k:'gui'},
chaudron:{cl:'druide',nom:'Chaudron de poche',niv:2,prix:140,b:2,k:'marmite'},
bourdon:{cl:'druide',nom:'Bourdon du Grand Chêne',niv:3,prix:240,b:4,k:'chene'}
};
// ---- regles generales
const RG={titre:'Le Grand Monarque',sous:'France, an 2028. Plus de réseau, que des ennuis.',diff:100,or:40,pot:2,pain:2,fus:0,max:6,ppot:14,ppain:8,paff:45,rencontre:60};
const INDICE={cb:['Des pas et un cliquetis d’armure','Une odeur de fauve','Des voix basses, un rire'],ev:['Une lueur étrange','Un courant d’air frais','Un silence un peu trop poli']};
const RECIT=[
['vote','En l’an 2027, le Grand Monarque remporta l’élection présidentielle avec 103 % des voix. Personne n’osa recompter.'],
['vote','Il avait promis la paix cosmique, le retour des vraies saisons et le Wi-Fi jusque dans l’au-delà.'],
['portail','C’est en cherchant ce Wi-Fi qu’il ouvrit, au-dessus de Paris, un portail démoniaque. Il n’y avait pas de réseau. Il y avait autre chose.'],
['portail','Du portail jaillit aussi un grand pouvoir, qui traversa le monde et entra dans tout ce qui vit : les hommes, les bêtes, et même quelques pigeons.'],
['cour','Alors les hommes se divisèrent en deux. Le Grand Monarque et les siens furent pervertis par ce pouvoir. Depuis, leurs yeux brûlent d’un rouge de braise.'],
['rebelles','Les autres le reçurent et restèrent eux-mêmes. On les appelle les indemnes. Leurs yeux luisent d’un blanc pur, ce qui est très noble, et très gênant pour dormir.'],
['artefacts','Quant aux bêtes et aux créatures sauvages, elles gardèrent des yeux d’ambre. Elles ne servent personne et mordent tout le monde.'],
['armee','Les forces maléfiques prirent Paris en une nuit, puis la France, puis ses provinces, puis les parkings.'],
['noir','Nous sommes en 2028. Plus d’électricité, plus de réseau, plus d’écrans. Les armes à feu ne sont plus que des reliques. On se bat à l’épée et à l’arc, comme au temps des chevaliers.'],
['cour','Sur le trône, le Grand Monarque. À sa droite, Dame Paperasse et ses formulaires maudits. Dans l’ombre, Corvolan le Barde Noir, qui commande l’armée des ténèbres et chante, hélas.'],
['rebelles','Pourtant, tout n’est pas perdu. Aux quatre coins du pays, des groupes rebelles se forment autour des derniers feux de camp.'],
['artefacts','Trois artefacts peuvent abattre le tyran. Ils sont cachés, et gardés par des bêtes féroces qui n’ont pas été prévenues qu’on viendrait.'],
['puissants','D’anciens puissants, déchus et un peu vexés, connaissent les secrets du Monarque. Ils parleront, contre un petit service.'],
['rebelles','Rebelles, la France compte sur vous. Elle n’avait personne d’autre.']
];
const CONSEIL=['{dragon} change de territoire tous les deux jours. Pas par politesse.','Une porte qui sent le fauve sent rarement autre chose.','Les anciens puissants échangent leurs secrets contre un service. Prévoyez des gants.','Dormir ne coûte qu’un jour. Mourir en coûte deux, plus la brouette.','Le Grand Monarque tourne toujours dans le même sens. Quelqu’un sait lequel.'];
const RATE=['L’arme part. Sans vous.','Un moustique passe au mauvais moment.','Beau geste, mauvaise direction.','Vous touchez surtout le décor.','L’ennemi applaudit poliment.'];

/* ---------- edition : les donnees d'origine, plus les changements du joueur (EDIT) ---------- */
const COLL={RG,RECIT,CONSEIL,RATE,CL,MO,LIEU,ROUTE,EV,ARME,COMP,ART,SEC},copie=o=>JSON.parse(JSON.stringify(o)),ORIGINE=copie(COLL);let EDIT={};
const IMG_OK=/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/,CLE=/^[a-z0-9]{1,24}$/i;
const propre=(o,p=0)=>typeof o=='string'?o.startsWith('data:')?IMG_OK.test(o)?o:'':o.replace(/[<>]/g,'').slice(0,4000):p>12?null:Array.isArray(o)?o.slice(0,400).map(x=>propre(x,p+1)):o&&typeof o=='object'?Object.fromEntries(Object.entries(o).filter(([k])=>CLE.test(k)).map(([k,v])=>[k,propre(v,p+1)])):o;
function melange(k,e){let b=copie(ORIGINE[k]);const p=e?.[k];if(!p)return b;if(Array.isArray(b))return Array.isArray(p)&&(p.length||k=='CONSEIL')?copie(p):b;for(const i in p)if(p[i]===null)delete b[i];else b[i]=copie(p[i]);return b}
function appliquerEdit(e){EDIT=propre(e||{});const N={};for(const k in COLL)N[k]=melange(k,EDIT);if(!N.CONSEIL.length)N.CONSEIL=['Marchez tout droit.'];
 // references cassees : on repare au lieu de planter
 const mo=l=>{const r=(l||[]).filter(k=>N.MO[k]);return r.length?r:['ombre']};for(const k of['ombre','archer','loup','korrigan','revenant','corvolan','monarque','vouivre'])N.MO[k]??=copie(ORIGINE.MO[k]);for(const k of['camp','paris','puy'])N.LIEU[k]??=copie(ORIGINE.LIEU[k]);for(const k of Object.keys(ORIGINE.CL))N.CL[k]??=copie(ORIGINE.CL[k]);N.EV.dragon??=copie(ORIGINE.EV.dragon);
 for(const l of Object.values(N.LIEU)){if(l.ev&&!N.EV[l.ev])delete l.ev;if(l.dj){l.dj.boss=mo(l.dj.boss);l.dj.mon=mo(l.dj.mon);l.dj.n=Math.max(1,+l.dj.n||3);if(l.dj.art&&!N.ART[l.dj.art])delete l.dj.art}}
 N.ROUTE=N.ROUTE.filter(r=>N.LIEU[r[0]]&&N.LIEU[r[1]]);for(const k in ORIGINE.LIEU)if(N.LIEU[k]&&!N.ROUTE.some(r=>r.includes(k)))N.ROUTE.push(...copie(ORIGINE.ROUTE.filter(r=>r.includes(k)&&N.LIEU[r[0]]&&N.LIEU[r[1]])));for(const v of Object.values(N.EV))for(const c of v.c)for(const r of[c.ok,c.ko])if(r?.cb)r.cb=mo(r.cb);for(const[k,a]of Object.entries(N.ARME))if(!N.CL[a.cl]||!N.COMP[a.k])delete N.ARME[k];
 for(const t of['r','s'])if(!Object.values(N.EV).some(v=>v[t]))for(const k in ORIGINE.EV)if(ORIGINE.EV[k][t])N.EV[k]??=copie(ORIGINE.EV[k]);
 const nom=N.MO.vouivre.nom,mots=o=>typeof o=='string'?o.replaceAll('{dragon}',nom):Array.isArray(o)?o.map(mots):o&&typeof o=='object'?Object.fromEntries(Object.entries(o).map(([k,v])=>[k,mots(v)])):o;
 for(const k in COLL){const v=mots(N[k]),c=COLL[k];if(Array.isArray(c))c.splice(0,c.length,...v);else{for(const i in c)delete c[i];Object.assign(c,v)}}}
appliquerEdit((()=>{try{return JSON.parse(localStorage.getItem('gm.edit'))}catch{return null}})());
