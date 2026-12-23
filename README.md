# Coach 70 · Biohacking OS v3

Version locale, sans API payante.

## Mise à jour
1. Décompresser l’archive.
2. Remplacer les fichiers à la racine du dépôt GitHub Coach70 (index.html, sw.js, manifest.webmanifest, icon.svg, README.md).
3. Commit sur main et attendre GitHub Pages.
4. Fermer puis rouvrir l’application ; si l’ancienne interface persiste, recharger le site dans Chrome.

## Nouveautés
- Identité visuelle Biohacking OS.
- Coach proactif local fondé sur les repas, l’hydratation et les pesées enregistrées.
- Rappels intelligents facultatifs : rappel repas si aucun repas n’est saisi après midi ; rappel hydratation si moins de 500 ml sont notés après 16 h.
- Migration automatique des données v1/v2 vers v3 ; données conservées localement.
- Aucun appel API, aucun coût IA.

## Limites
Le coach est un moteur de règles local, pas un modèle conversationnel. Les notifications nécessitent l’autorisation du navigateur et sont opportunistes : elles sont vérifiées lorsque l’application est ouverte ou active ; Android/Chrome peut suspendre l’application en arrière-plan. Pas de garantie de notification si l’application est complètement fermée.
