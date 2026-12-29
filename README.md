# NEXUS v5.7.26 — Correctif du marqueur Gemma → Journal

## Nouveauté
Quand tu demandes explicitement à Gemma d’ajouter/enregistrer un aliment ou un repas dans le journal, NEXUS lui demande une fiche structurée. Si Gemma renvoie le bloc attendu, NEXUS affiche une fiche modifiable (nom, quantité, moment, calories, protéines, glucides, lipides). Le bouton « Préparer dans mon journal » préremplit le formulaire alimentaire existant ; tu dois encore vérifier puis valider l’ajout.

## Données
Aucune migration ni suppression de données. La clé locale `nexus_data_v5` et le fonctionnement existant du journal sont conservés. Le Worker Cloudflare n’a pas besoin d’être modifié pour cette fonction.

## Publication
Remplace les fichiers du site GitHub Pages par le contenu de cette archive. Ne supprime pas les données du navigateur et ne désinstalle pas la PWA. Après publication, recharge NEXUS.

## Limites
La fiche n’apparaît que si Gemma renvoie le marqueur JSON demandé. Les valeurs issues d’une photo de repas restent des estimations et doivent être vérifiées. L’ajout définitif nécessite une validation manuelle dans le journal.


## Correctif v5.7.26
Le parseur accepte maintenant le marqueur `NEXUS_FOOD_JSON` avec ou sans deux-points et avec un saut de ligne avant l’objet JSON. Cela couvre le format produit par Gemma dans la capture. Le Worker Cloudflare reste inchangé.
