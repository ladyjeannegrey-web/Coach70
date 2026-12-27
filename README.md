NEXUS v5.7.14 — correctif connexion Cloudflare

- Corrige le code du chat qui était resté sous forme de séquence échappée et donc commenté par JavaScript.
- Réactive les événements Envoyer et Nouvelle conversation avec addEventListener.
- Ajoute un délai maximal de 10 s au test de connexion et 45 s à l’envoi, avec message d’erreur explicite.
- Conserve le coach local, les données et la clé nexus_data_v5.

Installation : sauvegarde JSON puis remplace les fichiers du dépôt GitHub Pages par ceux de cette archive.
