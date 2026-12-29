# NEXUS v5.7.29 — Memory M1

## Nouveautés
- Ajout d'un module NEXUS Memory local basé sur IndexedDB.
- Détection automatique limitée aux formulations explicites non sensibles : préférences, communication, projets et objectifs non sensibles.
- Exclusion stricte des messages contenant des éléments de santé, poids, données médicales, identité, coordonnées, finances, religion ou politique.
- Injection facultative des souvenirs pertinents dans le dernier message utilisateur envoyé à Gemma 4.
- Panneau de gestion : activation/désactivation, consultation, suppression individuelle, effacement et export JSON.
- Aucun changement du Worker Cloudflare.

## Sécurité et limites de M1
- Les souvenirs sont stockés sur cet appareil dans IndexedDB, séparément de `nexus_data_v5`.
- L'historique du journal alimentaire et les données de profil ne sont pas copiés dans la mémoire.
- La détection est locale et basée sur des formulations explicites ; elle ne constitue pas encore une extraction sémantique complète par IA.
- La mémoire envoyée à Gemma est transmise à Cloudflare avec le message, uniquement si « Utiliser ces souvenirs dans mes conversations » est activé.
- L'export mémoire est distinct de la sauvegarde générale actuelle.

## Installation
Remplacer les fichiers du site GitHub Pages par le contenu de cette archive. Ne pas effacer le stockage du navigateur. Le Worker Cloudflare n'a pas à être modifié.
