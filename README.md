NEXUS v5.7.1 — Chat IA Cloudflare

Cette version ajoute un chat conversationnel connecté au Worker Cloudflare Workers AI `https://nexus-ai.lady-jeanne-grey.workers.dev/`. Le chat envoie `{ messages: [...] }` en POST JSON et attend `{ reply: "..." }`, conformément au Worker configuré.

Le chat conserve le fil uniquement en mémoire pendant la session. Les données nutritionnelles et la clé `nexus_data_v5` ne sont pas modifiées. Le résumé quotidien est envoyé uniquement si l’utilisatrice coche explicitement l’option correspondante.

Déploiement : remplacer les fichiers à la racine du dépôt GitHub Pages par ceux de cette archive. Ne pas effacer les données du navigateur.
