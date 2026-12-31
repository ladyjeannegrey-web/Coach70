# NEXUS v5.7.34 — Daily Pulse Hotfix + Temporal Intelligence M1

## Nouveautés
- Ajoute automatiquement la date locale, l’heure locale et le fuseau horaire au contexte de chaque message envoyé à Gemma 4.
- Les règles temporelles évitent de juger une journée incomplète trop tôt.
- À une heure avancée, Gemma peut signaler un manque plausible et proposer des pistes, mais distingue les repas non enregistrés des repas non consommés et demande confirmation avant de l'affirmer.
- Si le journal nutritionnel n'est pas explicitement partagé, Gemma ne prétend pas connaître les apports.
- Le travail de nuit n'est pas assimilé automatiquement à une journée civile standard.

## Préservation
- Basée sur NEXUS v5.7.31 Memory M1.2 fournie par l'utilisatrice.
- Mémoire persistante M1.2 conservée.
- Clé de stockage `nexus_data_v5` conservée.
- Aucun changement du Worker Cloudflare.

## Installation
Sauvegarder les données NEXUS, remplacer les fichiers du site GitHub Pages par ceux de l'archive, puis recharger l'application. Ne pas effacer le stockage du navigateur.

## Test
Envoyer à Gemma un message à différents moments de la journée et vérifier qu'elle adapte son analyse à l'heure locale sans confondre absence de saisie et absence de repas.


v5.7.39 — Daily Pulse M1.1 : correction de l'ordre d'initialisation. Le rendu est déclenché après la déclaration de renderHomePulse, et le cache du service worker est renouvelé. Les données locales et la mémoire ne sont pas modifiées.


v5.7.39 — Daily Pulse M1.2 : remplacement du résumé redondant par une interprétation contextuelle et une prochaine action. Aucun changement de structure des données locales, mémoire ou Worker.


v5.7.39 — Daily Pulse M1.3 : tendance de poids affichée uniquement avec au moins 3 pesées sur une période d'au moins 7 jours. Hydratation déplacée sur l'accueil, ajout d'une saisie manuelle en ml. Le champ data.water reste inchangé et additionne les liquides déclarés.


v5.7.39 — Live Nutrition M2 : quotas énergétiques et macros estimés depuis le profil, personnalisables individuellement, avec suivi consommé/restant sur l'accueil. Les objectifs manuels sont conservés dans le profil. Aucune migration des données existantes.
