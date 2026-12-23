# Coach 70 · Biohacking OS v4

Version locale, sans API payante. Cette version conserve le stockage v3 et ajoute un espace de graphiques calculés sur les données réellement saisies.

## Nouveautés v4
- Graphique d’évolution du poids avec ligne d’objectif.
- Histogramme des calories par jour renseigné.
- Moyennes quotidiennes des protéines, glucides et lipides.
- Histogramme d’hydratation.
- Périodes sélectionnables : 7, 30, 90 et 365 jours.
- Aucun jeu de données fictif : les graphiques affichent un message lorsqu’il n’y a pas de données.
- Conservation de la clé de stockage v3 : les données locales ne sont pas réinitialisées.

## Mise à jour GitHub Pages
1. Décompresser l’archive.
2. Dans le dépôt GitHub `Coach70`, remplacer à la racine les cinq fichiers : `index.html`, `sw.js`, `manifest.webmanifest`, `icon.svg`, `README.md`.
3. Commit sur `main` et attendre le déploiement GitHub Pages.
4. Fermer puis rouvrir Coach 70. Si l’ancienne version reste affichée, recharger le site dans Chrome.

## Limites
- Les graphiques utilisent uniquement les données déjà consignées dans Coach 70.
- Activité, sommeil et fréquence cardiaque seront ajoutés dans une évolution suivante ; la PWA ne peut pas lire directement Health Connect/Samsung Health.
- Pas de connexion API, pas de coût mensuel.
