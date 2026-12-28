NEXUS v5.7.22 — Limitation du contexte et correction des doublons

- Envoi des 8 derniers messages seulement à Gemma 4, tout en conservant jusqu’à 40 messages localement.
- Contexte NEXUS autorisé limité à 4 500 caractères par requête.
- Le contexte reste fourni en début de fenêtre de conversation et doit être utilisé uniquement lorsqu’il est pertinent.
- En cas d’échec, le message utilisateur est retiré du fil, replacé dans la zone de saisie et n’est pas dupliqué lors d’une nouvelle tentative.
- La clé de données du coach nexus_data_v5 est conservée.
- La mémoire quotidienne nexus_ai_daily_chat_v1 est conservée.

Faire un export JSON avant publication par précaution.
