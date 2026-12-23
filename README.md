# Coach 70 v2

PWA en français, stockage local sur l'appareil.

## Mise à jour GitHub Pages
1. Décompresser l'archive.
2. Dans le dépôt GitHub Coach70, remplacer les fichiers existants par les nouveaux fichiers à la racine.
3. Commit les changements sur `main`.
4. Attendre la publication GitHub Pages, puis recharger le site.

## Fonctionnalités v2
- Conservation et migration automatique des données `coach70_data_v1` vers `coach70_data_v2`.
- Scanner de codes-barres via BarcodeDetector si disponible, avec saisie manuelle de secours.
- Recherche produit via l'API Open Food Facts (connexion internet nécessaire).
- Bibliothèque locale de recettes et ajout au journal.
- Bilan nutritionnel local et préparation d'un prompt à copier dans ChatGPT.
- Données conservées dans le stockage local du navigateur ; exporter régulièrement une sauvegarde JSON.

## Limites importantes
- Le support de BarcodeDetector dépend du navigateur et de l'appareil. La saisie du code reste disponible.
- Les informations Open Food Facts peuvent être absentes ou erronées : vérifier l'emballage et les portions.
- Le coach intégré actuel est un bilan local et un assistant de préparation de demande, pas une connexion directe à un modèle IA. Une connexion IA réelle nécessite un serveur sécurisé pour protéger les clés API. Aucun secret API ne doit être placé dans le code public du dépôt.
- Les recettes locales et leurs valeurs nutritionnelles sont des estimations par portion.
