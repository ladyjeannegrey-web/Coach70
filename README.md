# NEXUS v5.7.13 IA — version expérimentale hybride

Cette version reprend la base stable v5.7.12 et ajoute un chat conversationnel Cloudflare Workers AI. Le coach local, ses analyses et les données locales restent en place.

## Connexion IA
- Worker : `https://nexus-ai.lady-jeanne-grey.workers.dev/`
- Modèle annoncé par le Worker : Llama 3.1 8B Instruct.
- Le chat transmet les messages au Worker via POST JSON `{ messages: [{ role, content }] }`.
- Le chat vérifie le Worker avec GET à l'ouverture du coach.
- Le résumé du journal est facultatif et décoché par défaut. Les messages et l'historique de conversation ne sont pas enregistrés dans le journal NEXUS ; la conversation reste en mémoire de la page.

## Mise à jour
Remplacer les fichiers à la racine du dépôt GitHub Pages par ceux de cette archive puis valider le commit. Cette archive n'est pas déployée automatiquement.

## Données
La clé `nexus_data_v5` et les structures nutritionnelles de v5.7.12 ne sont pas modifiées. Ne pas effacer les données du navigateur. Faire une sauvegarde JSON avant toute mise à jour.

## Limites
Le navigateur doit être connecté à Internet pour le chat. Le Worker doit être actif, avec le binding Cloudflare Workers AI nommé `AI`. Le Worker autorise l'origine GitHub Pages `https://ladyjeannegrey-web.github.io`.
