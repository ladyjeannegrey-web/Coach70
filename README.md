# NEXUS v5.7.31 — Memory M1.2

## Nouveautés
- Ajout d'une autorisation séparée pour mémoriser automatiquement les objectifs corporels déclarés (par exemple objectif de poids ou prise de muscle).
- Les objectifs corporels sont enregistrés dans la catégorie `body_goal`, séparément des souvenirs ordinaires.
- Le réglage est désactivé par défaut pour les nouvelles installations : l'utilisateur doit l'activer explicitement dans Plus → Mon profil → Mémoire persistante.
- Les diagnostics, maladies, symptômes, traitements, médicaments, allergies et autres informations médicales restent exclus de l'extraction automatique.
- Les souvenirs restent locaux dans IndexedDB et ne sont transmis à Gemma que si le partage de mémoire est activé.
- Aucun changement du Worker Cloudflare et aucune modification de `nexus_data_v5`.

## Test conseillé
1. Dans Plus → Mon profil → Mémoire persistante, activer « Mémoriser automatiquement mes objectifs corporels ».
2. Dans le chat, écrire : « Mon but est d'atteindre 70 kg et de prendre du muscle. »
3. Vérifier qu'un souvenir « Objectif corporel » apparaît.
4. Fermer puis rouvrir NEXUS et vérifier que le souvenir est toujours présent.
5. Vérifier qu'une phrase décrivant un diagnostic ou un traitement n'est pas mémorisée automatiquement.

## Installation
Remplacer les fichiers de l'application par le contenu de l'archive sur GitHub Pages. Ne pas effacer le stockage du navigateur. Le Worker Cloudflare n'a pas à être modifié.
