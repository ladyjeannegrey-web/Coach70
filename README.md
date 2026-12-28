NEXUS v5.7.20 — Mémoire quotidienne du chat IA

- La conversation Gemma 4 est sauvegardée localement sur l’appareil.
- Elle est restaurée à la réouverture de NEXUS le même jour.
- Elle est réinitialisée automatiquement lorsque la date locale change.
- Le bouton « Nouvelle conversation » efface l’historique quotidien sauvegardé.
- Jusqu’à 20 messages récents sont transmis au modèle, conservation locale jusqu’à 40 messages.

Confidentialité :
- Historique stocké dans localStorage sous nexus_ai_daily_chat_v1.
- Les données du coach restent sous nexus_data_v5, inchangées.
- Les messages sont envoyés à Cloudflare lors des requêtes, selon le fonctionnement du chat.
- Aucun historique n’est envoyé automatiquement en arrière-plan.
