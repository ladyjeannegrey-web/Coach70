# NEXUS v5.7.12 — Scan produit et ajout au journal

Après lecture d’un code-barres, le produit est présenté puis « Choisir ce produit » charge sa fiche dans le formulaire alimentaire. La quantité et le type de repas sont modifiables avant validation. Le bouton du formulaire devient explicitement « Ajouter au journal ». Les valeurs nutritionnelles par 100 g/ml sont recalculées automatiquement selon la quantité.

Le lecteur caméra s’ouvre désormais dans une interface plein écran, avec aperçu vidéo couvrant l’écran, cadre de visée et fermeture/annulation. La caméra est arrêtée à la fermeture ou après lecture. La fonction dépend de la prise en charge de BarcodeDetector par le navigateur et de l’autorisation caméra.

**Données personnelles :** la clé locale `nexus_data_v5` et les structures de données ne sont pas modifiées. Ne pas effacer les données du navigateur.

Mise à jour : remplacer les fichiers à la racine du dépôt GitHub Pages par ceux de cette archive puis valider le commit. Cette archive n’est pas déployée automatiquement. Cache Service Worker : `nexus-v5-7-11`.

Correctif scanner : le bouton de sélection est maintenant relié par addEventListener après rendu du résultat. Cela évite la rupture de l’attribut HTML onclick lorsque le nom du produit contient des guillemets ou apostrophes. Clé de stockage local conservée.
