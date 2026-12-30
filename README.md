# Le Grand Monarque

Jeu de rôle dans la France de 2028 : héros créés avec sa photo, carte de France en 3D, dés, combats, forges et trois artefacts à retrouver.

**Jouer :** https://polodudu.github.io/Le-Grand-Monarque/

## À plusieurs
Menu « À plusieurs, ou sur tablette » : un appareil crée la partie, les autres entrent le code à 4 lettres. Une tablette peut rejoindre en « J’affiche la carte ». Tous les appareils ont besoin d’Internet, et celui qui a créé la partie doit rester allumé. Les messages sont chiffrés et passent par des relais MQTT publics ; quiconque connaît le code peut entrer.

## Les villes
Les 25 lieux jouables ont chacun leur carte en 3D : le Camp du Dernier Rond-Point, Niort, le Mont-Saint-Michel, Brocéliande, les Ruines du Professeur, Rouen, les Catacombes, Lille, Reims, Strasbourg, Dijon, Nantes, La Rochelle, Bordeaux, Toulouse, Carcassonne, Marseille, Nice, la Corse, Lyon, les Alpes, le Gévaudan, Lascaux, le Puy des Cendres et Paris, bien plus grande que les autres.

Les plans, dessinés pour le jeu, sont dans `villes_data.js`, `villes_data2.js`, `villes_data3.js` et `villes_paris.js` ; `ville.js` les construit. Les autres noms de la carte de France sont là pour le décor.

Pour les regarder sans jouer : menu, Édition, « Visiter les villes », ou directement l’adresse du jeu suivie de `#villes`. On peut aussi y changer le nom et le texte de chaque endroit (`visite.js`).

## Les combats en 3D
Tous les combats du jeu se jouent en 3D : 4 classes (homme et femme), 7 monstres, 11 boss, un décor selon le lieu. Avec une tablette dans la partie, le combat s’affiche dessus et les téléphones gardent les boutons. Si l’appareil ne suit pas, le jeu repasse seul aux combats dessinés ; on peut aussi couper la 3D dans les Réglages.

`combat3d.js` est le moteur (squelette, mouvements, ombres, effets), `duel.js` et `arene.js` les mouvements et la mise en scène, `cb/` les modèles. Les corps viennent de MakeHuman (CC0), le reste est fait pour le jeu. Combat d’essai : Menu, Édition, « Combat test en 3D », ou l’adresse suivie de `#combat`.

## Modifier le jeu
Menu « Édition » dans le jeu, ou directement `data.js` pour changer le jeu de tout le monde.

## Crédits
- three.js (MIT), qrcode-generator (MIT), TensorFlow.js (Apache 2.0).
- Dessin des photos : poids AnimeGANv2, **usage non commercial uniquement**.
- Voix off : synthèse Supertonic 3 (Supertone Inc.), retravaillée. Musique originale, jouée avec la banque de sons FluidR3 (Frank Wen, MIT).
