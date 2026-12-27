NEXUS v5.7.16 — paramètres de confidentialité déplacés

Basée sur NEXUS v5.7.15 (partage de contexte facultatif avec Gemma 4).

Évolutions :
- Paramètres de confidentialité déplacés dans « Plus » > « Mon profil », au-dessus de la sauvegarde locale.
- L’écran Coach IA est allégé : le panneau de confidentialité n’y encombre plus la conversation.
- Version affichée corrigée en v5.7.16 dans l’en-tête et le pied de page.
- Cache Service Worker renouvelé.

Le partage reste désactivé par défaut. Les catégories autorisées restent sélectionnables individuellement.
La clé de stockage principale reste strictement `nexus_data_v5` : aucune donnée locale n’est supprimée ni migrée.

Avant publication : exporter une sauvegarde JSON, puis remplacer les fichiers du dépôt GitHub Pages par ceux de cette archive.
