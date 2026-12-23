# NEXUS v5.7.5 — correctif chat Cloudflare

Cette archive remplace les fichiers statiques de la PWA NEXUS.
- Le stockage local et sa clé ne sont pas modifiés.
- Le chat Cloudflare conserve le format POST JSON `{ messages: [{ role, content }] }`.
- Le bouton d'envoi est relié par un écouteur explicite, sans dépendre d'un `onclick` HTML.
- Entrée envoie le message ; Maj+Entrée insère une nouvelle ligne.
- Le cache du service worker est incrémenté en `nexus-v5-7-5`.

Déploiement : remplacer les fichiers à la racine du dépôt GitHub Pages par ceux de cette archive. Ne pas effacer les données du navigateur.
