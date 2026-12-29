# NEXUS v5.7.28 — Enregistrement direct de la photo repas

## Modification
La fiche d’analyse photo dans l’onglet Repas reste directement modifiable (nom, quantité, moment, calories, protéines, glucides, lipides). Le bouton enregistre maintenant cette fiche immédiatement dans le journal via la fonction native `addFood()`. Il n’y a plus de transfert vers un second formulaire ni de deuxième validation.

Le chat Gemma conserve son fonctionnement indépendant, y compris l’envoi libre de photos. Le Worker Cloudflare n’est pas modifié.

## Données
La clé `nexus_data_v5` et le schéma des entrées alimentaires existants sont conservés. Aucune migration ni suppression de données n’est effectuée.

## Publication
Décompresse l’archive et remplace les fichiers du site GitHub Pages par ceux de cette version. Ne vide pas le stockage du navigateur et ne désinstalle pas la PWA. Recharge ensuite NEXUS.

## Vérifications
La syntaxe JavaScript et l’intégrité de l’archive ZIP sont vérifiées. Le parcours doit encore être testé sur l’installation réelle.
