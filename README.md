# NEXUS · Biohacking OS v5

PWA installable depuis GitHub Pages. Interface française, sombre, vert néon et cyan.

## Nouveautés
- Nouveau nom et identité visuelle NEXUS.
- Profil personnalisable : prénom/pseudo, sexe utilisé pour l'équation d'estimation, âge, taille, poids de départ, objectif, activité habituelle et type d'objectif.
- Estimation indicative du métabolisme de repos et de la dépense journalière (formule Mifflin-St Jeor, sans prescription de cible calorique).
- Catalogue alimentaire local de démarrage, calcul des calories et macros selon le grammage, favoris.
- Recherche de produits de marque via Open Food Facts (connexion requise), scanner code-barres et recettes locales.
- Journal, poids, hydratation, coach à règles locales, graphiques 7/30/90/365 jours.
- Export/import JSON et stockage local sur l'appareil.

## Migration
NEXUS récupère automatiquement les données présentes sous `coach70_data_v3`, `coach70_data_v2` ou `coach70_data_v1`, puis les enregistre sous `nexus_data_v5`. Le profil et l'historique déjà présents sont conservés.

## Déploiement GitHub Pages
Remplacer à la racine du dépôt les cinq fichiers : `index.html`, `manifest.webmanifest`, `sw.js`, `icon.svg`, `README.md`, puis commit sur `main`. Attendre GitHub Pages, fermer/réouvrir l'application et actualiser. Si l'ancienne interface persiste, fermer complètement Chrome et rouvrir le site.

## Sources et limites
- Les produits de marque sont recherchés via Open Food Facts ; la connexion Internet est nécessaire. L'API n'est pas payante. Données communautaires à vérifier avec l'étiquette.
- Le catalogue alimentaire local inclus ici est un petit référentiel de démarrage à valeurs indicatives ; il **ne constitue pas l'intégralité de la table Ciqual 2025**. Les données Ciqual 2025 sont publiées par l'Anses (3 484 aliments, 74 constituants) sous Licence Ouverte ; toute intégration complète doit conserver la mention de source et de version : « Anses. 2025. Table de composition nutritionnelle des aliments Ciqual ».
- Aucun compte, serveur personnel ou synchronisation entre téléphones : chaque installation possède ses propres données. Les données restent dans le stockage local du navigateur/appareil ; exporter régulièrement une sauvegarde JSON.
- Le coach est un moteur de règles local, pas un modèle d'IA générative. Aucune API payante et aucun coût mensuel.
- Cette PWA ne lit pas Samsung Health / Health Connect directement. L'intégration automatique nécessite une application Android native séparée.
