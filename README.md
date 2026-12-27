NEXUS v5.7.15 — partage de contexte facultatif avec Gemma 4

Basée sur la version v5.7.14-chat-cloudflare-isole.

Nouveautés :
- Contrôle de partage du contexte NEXUS désactivé par défaut.
- Autorisation séparée par catégorie : profil, alimentation du jour, deux dernières pesées, hydratation et note du jour.
- Seules les catégories cochées sont ajoutées au message envoyé à Cloudflare Workers AI.
- Aucun accès au téléphone, aux autres applications, aux fichiers, photos, contacts ou données hors NEXUS.
- Indication dans l’interface lorsque le contexte est envoyé ou non.
- Libellé du modèle mis à jour : GEMMA 4.

Compatibilité et conservation :
- La clé de stockage principale reste strictement `nexus_data_v5`.
- Les données alimentaires, pesées, recettes, notes et préférences existantes ne sont pas effacées.
- Nouveau cache Service Worker : `nexus-v5-7-15-context-sharing`.

Avant publication : effectuer un export JSON de sauvegarde. Remplacer les fichiers du dépôt GitHub Pages par ceux de cette archive.
