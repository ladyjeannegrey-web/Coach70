# NEXUS v5.6.1

PWA locale de suivi nutritionnel et habitudes.

## Mise à jour
Remplacer les fichiers du dépôt GitHub Pages par les fichiers de cette archive, directement à la racine, puis effectuer un commit sur la branche publiée.

## Nouveautés v5.6.1
- Bibliothèque de recettes locale repliée par défaut pour alléger l'écran Recettes.
- Générateur NEXUS AI sans API : prépare un prompt à copier dans ChatGPT, puis permet d'importer la recette au format JSON dans la bibliothèque locale.
- Les recettes créées par IA sont conservées dans le stockage local dédié `nexus_saved_recipes_v1`.
- Cache du service worker incrémenté en `nexus-v5-6-0` pour déclencher la mise à jour.

## Données
Les clés de stockage existantes de NEXUS ne sont pas modifiées. Les recettes générées sont stockées séparément sur l'appareil. Exporter régulièrement les données depuis les paramètres.

La génération IA nécessite d'ouvrir ChatGPT et de lui envoyer le prompt préparé par NEXUS. Aucune API ni clé n'est intégrée à cette version. Les macros retournées par ChatGPT restent des estimations.
