NEXUS v5.7.23 — Animation de lancement et personnalité adaptative

Nouveautés :
- Animation de lancement NEXUS courte (environ 1,75 s), ADN stylisé, couleurs vert/cyan.
- Respect de prefers-reduced-motion.
- Personnalité Gemma 4 : amicale, humour fréquent selon le contexte, initiative équilibrée.
- Instructions de personnalité transmises comme message système à chaque requête.
- Adaptation progressive limitée aux retours explicites (ex. « plus court », « plus naturel », « moins d'humour »).
- Préférences apprises stockées localement sous nexus_ai_personality_v1.

Confidentialité et conservation :
- Les préférences de personnalité restent locales et sont incluses dans l'instruction envoyée à Cloudflare lors des requêtes.
- La mémoire quotidienne reste sous nexus_ai_daily_chat_v1.
- Les données du coach restent sous nexus_data_v5, clé inchangée.
- Aucun accès au reste du téléphone.

À vérifier après déploiement :
- Animation au lancement.
- Ton de Gemma sur plusieurs échanges.
- Feedback explicite comme « réponds plus court » puis vérifier l'adaptation sur les messages suivants.

Archive préparée à partir de NEXUS v5.7.22.
