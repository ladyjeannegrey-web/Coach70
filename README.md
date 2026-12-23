NEXUS v5.7.2 — Chat IA Cloudflare — correction du déclenchement

Cette version reprend NEXUS v5.7.1 et corrige le déclenchement du chat : le bouton utilise maintenant un écouteur JavaScript explicite, le clic affiche immédiatement un état d’envoi, et Ctrl+Entrée permet également d’envoyer. En cas d’échec réseau, le texte reste dans le champ pour permettre un nouvel essai.

Le chat envoie `{ messages: [...] }` en POST JSON au Worker `https://nexus-ai.lady-jeanne-grey.workers.dev/` et attend `{ reply: "..." }`. Cette mise à jour ne modifie pas la clé de stockage nutritionnel `nexus_data_v5` et ne demande aucune suppression de données.

Déploiement : remplacer les fichiers à la racine du dépôt GitHub Pages par ceux de cette archive. Ne pas effacer les données du navigateur. Le Worker Cloudflare reste séparé et n’est pas modifié par cette archive. Si le clic affiche « envoi vers Cloudflare » mais qu’aucune réponse ne revient, il faudra alors vérifier la prise en charge CORS/OPTIONS dans le Worker.
