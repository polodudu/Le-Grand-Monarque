# Le Grand Monarque

Jeu de rôle dans la France de 2028 : héros créés avec sa photo, carte de France en 3D, dés, combats, forges et trois artefacts à retrouver.

**Jouer :** https://polodudu.github.io/Le-Grand-Monarque/

## À plusieurs
Menu « À plusieurs, ou sur tablette » : un appareil crée la partie, les autres entrent le code à 4 lettres. Une tablette peut rejoindre en « J’affiche la carte ». Tous les appareils ont besoin d’Internet, et celui qui a créé la partie doit rester allumé. Les messages sont chiffrés et passent par des relais MQTT publics ; quiconque connaît le code peut entrer.

## Les villes
Niort, le Mont-Saint-Michel, Carcassonne, Strasbourg et les Ruines du Professeur ont leur propre carte en 3D. Les plans, dessinés pour le jeu, sont dans `villes_data.js` ; `ville.js` les construit.

## Modifier le jeu
Menu « Édition » dans le jeu, ou directement `data.js` pour changer le jeu de tout le monde.

## Crédits
- three.js (MIT), qrcode-generator (MIT), TensorFlow.js (Apache 2.0).
- Dessin des photos : poids AnimeGANv2, **usage non commercial uniquement**.
- Voix off : synthèse Supertonic 3 (Supertone Inc.), retravaillée. Musique originale, jouée avec la banque de sons FluidR3 (Frank Wen, MIT).
