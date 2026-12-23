# NEXUS — Biohacking OS (GitHub Pages)

Version 5.2 · PWA locale-first · sans abonnement

## Déploiement
Téléverser à la racine du dépôt GitHub Pages : `index.html`, `manifest.webmanifest`, `sw.js`, `icon.svg`, `icon-192.png`, `icon-512.png`.

## Données alimentaires
- Petit catalogue local intégré : disponible hors connexion, valeurs indicatives par 100 g.
- Open Food Facts : recherche de produits de marque et lecture de codes-barres en ligne. Les données sont collaboratives et doivent être vérifiées sur l'emballage. Attribution Open Food Facts ; données sous licences ODbL/DbCL.
- USDA FoodData Central : données CC0, mais le jeu complet n'est pas embarqué dans cette version. Une intégration hors ligne nécessite de préparer et d'ajouter un jeu de données adapté.
- NUBEL : réutilisation dans une application soumise à licence ; aucune donnée NUBEL n'est embarquée.

## Confidentialité et stockage
Les profils, journaux, favoris et historiques sont stockés dans le navigateur/appareil via localStorage. Il n'y a pas de compte ni de synchronisation entre appareils. Exporter régulièrement une sauvegarde JSON.

## Sources
- Open Food Facts API v3 : https://openfoodfacts.github.io/openfoodfacts-server/api/
- USDA FoodData Central : https://fdc.nal.usda.gov/download-datasets/ (CC0)
- NUBEL : https://www.nubel.be/foodtable/?lang=fr
