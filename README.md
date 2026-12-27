NEXUS v5.7.17 — correctif de transmission du contexte Gemma 4

Basée sur NEXUS v5.7.16.

Correctif : le contexte personnel NEXUS explicitement autorisé est ajouté au dernier message utilisateur dans le payload envoyé au Worker Cloudflare. Il n’est plus envoyé comme message `system`, car le Worker ne conserve pas ce rôle dans son flux vers Gemma 4.

Confidentialité :
- Le partage reste désactivé par défaut.
- Seules les catégories cochées sont ajoutées.
- Aucun accès au téléphone ou aux données hors NEXUS.
- Le contexte n’est joint qu’à la requête sortante ; l’historique local des messages reste inchangé.

Données : la clé localStorage `nexus_data_v5` est conservée. Aucun effacement ni migration destructive.
