NEXUS v5.7.18 — rendu Markdown des réponses Gemma 4

Basée sur NEXUS v5.7.17.

Nouveautés :
- Rendu lisible des titres Markdown, paragraphes, listes numérotées et à puces, gras, italique, barré et code en ligne dans les réponses de Gemma 4.
- Les messages de l’utilisatrice restent affichés en texte brut.
- Le rendu échappe le HTML avant de générer les éléments de mise en forme afin de ne pas exécuter de balisage fourni par le modèle.

Conservé :
- Partage facultatif du contexte NEXUS et catégories autorisées.
- Envoi du contexte dans le dernier message utilisateur au Worker Cloudflare.
- Stockage local `nexus_data_v5` inchangé.
- Aucun accès aux données du téléphone hors NEXUS.
