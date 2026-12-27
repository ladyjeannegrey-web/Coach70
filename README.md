NEXUS v5.7.14 — correctif chat Cloudflare isolé

Basée sur l'archive expérimentale v5.7.13 et conserve la clé de stockage nexus_data_v5.
Le module conversationnel est isolé dans un script séparé du moteur local.
Les messages saisis sont envoyés au Worker Cloudflare ; le journal NEXUS n'est pas transmis.
Le contrôle de connexion affiche désormais les erreurs réseau/CORS/HTTP et dispose d'un délai de 10 s.
Les requêtes IA disposent d'un délai de 45 s.

Avant publication : faire une sauvegarde JSON. Remplacer les fichiers du dépôt GitHub Pages par ceux de cette archive.
