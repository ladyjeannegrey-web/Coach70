# NEXUS v5.7.24 — Photo & scan d'étiquette

Cette version ajoute :
- Ajout volontaire d'une photo dans la conversation Gemma 4 (JPEG, PNG, WebP).
- Compression locale avant envoi ; aperçu et retrait de la photo.
- Mode « Lire une étiquette alimentaire » avec extraction structurée des valeurs pour 100 g/ml.
- Écran de vérification avant toute sauvegarde.
- Bibliothèque alimentaire locale persistante avec actions Utiliser / Supprimer.

Les photos sont envoyées à Cloudflare uniquement après appui sur « Envoyer ». Elles ne sont pas conservées dans le stockage NEXUS ni dans l'historique local du chat. Les données existantes restent sous la clé `nexus_data_v5`; la nouvelle bibliothèque est ajoutée dans le même objet sans écraser les autres champs.

## Mise à jour
Remplacer les fichiers de la PWA par ceux de cette archive et publier sur GitHub Pages. Ne pas effacer les données du navigateur. Le nouveau nom de cache du service worker déclenche le rafraîchissement des fichiers.
