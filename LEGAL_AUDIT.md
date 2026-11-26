# Audit légal — 20 points (26/11/2026)

| # | Point | Statut | Ce qui a été fait / reste à faire |
|---|-------|--------|-----------------------------------|
| 1 | Politique de confidentialité | ✅ corrigé | Page `/legal/privacy` (loi 09-08). Remplir les `[À COMPLÉTER]` dans `resources/js/Pages/Legal/content.js`, puis faire la déclaration CNDP. |
| 2 | Pas de dark patterns | ⚠️ | Le formulaire de carte bancaire du checkout ne fait aucun paiement : on a ajouté une mention claire. **À faire** : soit brancher un vrai prestataire (CMI, Stripe…), soit remplacer ce formulaire par « Paiement à la livraison ». |
| 3 | Pas de frais cachés | ✅ | Le total = somme des produits, sans frais ajoutés. La mention « TTC, aucun frais supplémentaire » a été ajoutée. Si tu ajoutes des frais de livraison, il faut les afficher avant la validation. |
| 4 | Pas de faux avis | ✅ corrigé | Les 3 témoignages inventés (photos randomuser.me) ont été retirés de l'accueil et du dashboard. Les vrais avis (table `reviews`) restent. |
| 5 | Politique de cookies | ✅ corrigé | Page `/legal/cookies`. |
| 6 | Bandeau cookies | ✅ corrigé | `CookieConsent.jsx` avec les boutons Accepter / Refuser (même poids visuel) et le lien « Gérer les cookies » dans le footer. Tout futur script d'analytics doit d'abord vérifier `hasConsent()`. |
| 7 | Pas d'allégations non prouvées | ⚠️ | Le texte de la carte au checkout (« property of Our Bank… ») est faux. La section Partners affiche les logos Bosch, INGCO, etc. Ne les garder que s'il existe un vrai partenariat ou une revente autorisée. |
| 8 | CGU / CGV | ✅ corrigé | Page `/legal/terms` (loi 31-08). Acceptation obligatoire à l'inscription et au checkout (vérifiée côté serveur). |
| 9 | Politique de remboursement | ✅ corrigé | Page `/legal/refund` (rétractation de 7 jours, art. 36 de la loi 31-08). |
| 10 | Audit des SDK tiers | ⚠️ | Aucun tracker. Des images sont hotlinkées depuis bosch-professional.com, bricop.ma, freepik, mdbcdn, tecdn, logojoy et icons8 : chaque chargement envoie l'IP du visiteur à ces sites. **À faire** : héberger ces images localement. Les polices viennent de fonts.bunny.net (pas de tracking). |
| 11 | Alt text | ✅ corrigé | Logo, logos partenaires (avant, le alt contenait le base64 de l'image) et images décoratives (`alt=""`). |
| 12 | Consentements formulaires | ✅ corrigé | Cases non cochées par défaut : inscription (CGU + confidentialité + 18 ans), checkout (CGV + retours), newsletter. |
| 13 | Pas de données inutiles | ⚠️ | Le checkout demande nom, e-mail, téléphone, adresse, ville et code postal, mais **ne les enregistre pas**. **À faire** : soit les stocker sur la commande (nécessaire pour livrer), soit les retirer. ⚠️ Sécurité : le prix vient du client (`$item['price']`). Il faut le recalculer depuis `Product`. |
| 14 | Contraste | ⚠️ | Les nouveaux textes ont un contraste ≥ 4.5:1. Le gris `#9a9caa` des titres du footer est trop clair sur fond blanc (≈ 2.6:1). |
| 15 | Âge / enfants | ✅ corrigé | 18+ déclaré à l'inscription et dans les CGU / la politique de confidentialité. |
| 16 | Navigation clavier | ⚠️ | Les liens footer sont réels et le bandeau est utilisable au clavier. Les icônes sociales n'ont pas d'URL (`href="#"`) : mettre les vraies URL ou les retirer. |
| 17 | Coordonnées de l'entreprise | ✅ corrigé | Page `/legal/legal` + barre en bas du footer (RC, ICE, adresse, e-mail). Remplir les valeurs. |
| 18 | Bouton de désabonnement | ⚠️ | La newsletter n'est pas encore branchée. Le jour où elle l'est, chaque e-mail doit contenir un lien de désinscription en un clic. |
| 19 | Licences polices / images | ❌ | Il y a 6 vidéos de marques (Bosch, Husqvarna, INGCO) dans `public/videos` et `resources/js/Assest`, des images bricop.ma (un concurrent) et freepik (attribution obligatoire), ainsi qu'une illustration Freepik avec « License free.txt » (attribution requise). **À faire** : obtenir l'autorisation ou remplacer ces fichiers. |
| 20 | Suppression des données | ✅ | Déjà disponible : Profil → « Supprimer le compte » (Laravel Breeze). |
