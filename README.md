# NEXUS Biohacking OS — v5.3.1

PWA à publier à la racine du dépôt GitHub Pages.

## Nouveautés v5.3.1
- Les valeurs nutritionnelles issues d'Open Food Facts sont enregistrées comme valeurs de référence pour 100 g/ml. Modifier la quantité recalcule automatiquement calories, protéines, glucides et lipides.
- Suppression du catalogue local « Base alimentaire » : la recherche communautaire, le scanner et la saisie manuelle restent disponibles.
- La section « Aliments fréquents » apprend des aliments déjà enregistrés et permet de les réutiliser rapidement.
- Les aliments réutilisés conservent leur référence nutritionnelle lorsque celle-ci est connue. Les anciennes entrées restent compatibles.

## Mise à jour
Remplacer les 7 fichiers à la racine du dépôt GitHub Pages. Ne pas effacer les données du navigateur. Le service worker est versionné pour charger la nouvelle interface.

Les données restent stockées localement sur chaque appareil. Les fiches communautaires doivent être vérifiées avec l'étiquette du produit.


Nouveauté v5.3.1 : ajout rapide d’un aliment déjà enregistré depuis les aliments fréquents ou directement depuis le journal du jour. Chaque ajout crée une nouvelle entrée distincte en conservant la portion et les valeurs nutritionnelles précédentes.


## v5.4.0 — Recettes enrichies
- Fiches recettes illustrées avec photos locales consultables hors ligne.
- Quantités précises, assaisonnements, étapes détaillées et astuces cuisine.
- Huit recettes revues pour éviter les préparations fades.


## NEXUS v5.5.0 – Recipe Discovery
- Bibliothèque locale de recettes conservée hors ligne.
- Recherche externe TheMealDB par nom, ingrédient principal, cuisine et catégorie.
- Fiches avec photos, ingrédients, mesures et instructions.
- Traduction automatique EN→FR via MyMemory, mise en cache localement ; la traduction doit être relue.
- Les macros des recettes externes ne sont pas inventés : ils restent non renseignés.
- La recherche externe nécessite une connexion. TheMealDB fournit une clé de test gratuite pour développement et projets personnels ; vérifier ses conditions avant diffusion publique à grande échelle.
