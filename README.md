# Coach 70 — prototype Android installable (PWA)

Cette première version est une application web progressive (PWA), pensée pour être installée sur Android depuis Chrome.

## Installation sur Android
1. Héberger le contenu de ce dossier sur une adresse HTTPS (par exemple GitHub Pages ou un hébergement web).
2. Ouvrir cette adresse dans Chrome sur Android.
3. Menu ⋮ → **Installer l'application** ou **Ajouter à l'écran d'accueil**.

Le service worker permet ensuite une utilisation hors ligne après le premier chargement.

## Données
- Les entrées sont stockées localement dans le navigateur de l'appareil.
- Elles ne sont pas synchronisées avec ChatGPT ou un autre appareil.
- Utiliser **Profil → Exporter mes données** pour créer une sauvegarde JSON.
- Importer cette sauvegarde depuis le même écran sur un autre appareil.

## Limites de cette version
- Prototype sans compte ni synchronisation cloud.
- Saisie alimentaire manuelle : pas encore de base de données nutritionnelle ni de scan code-barres.
- Pas de prescription de calories ni de programme sportif. Ces objectifs restent à définir avec le coaching et selon les consignes médicales.
