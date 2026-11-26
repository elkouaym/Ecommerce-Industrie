// Contenu des pages légales F5C INDUSTRIE.
// ⚠️ Remplacer toutes les valeurs [À COMPLÉTER] avant la mise en production
// et faire relire ces textes par un juriste.

export const BUSINESS = {
    name: "F5C INDUSTRIE",
    legalForm: "[À COMPLÉTER : SARL / SA / auto-entrepreneur]",
    address: "[À COMPLÉTER : adresse du siège]",
    rc: "[À COMPLÉTER : n° RC]",
    ice: "[À COMPLÉTER : n° ICE]",
    email: "[À COMPLÉTER : contact@...]",
    phone: "[À COMPLÉTER : téléphone]",
    cndp: "[À COMPLÉTER : n° de déclaration/autorisation CNDP]",
    updated: "26/11/2026",
};

export const PAGES = {
    privacy: {
        title: "Politique de confidentialité",
        sections: [
            ["Responsable du traitement", `${BUSINESS.name}, ${BUSINESS.address}. Contact : ${BUSINESS.email}. Traitement déclaré à la CNDP (loi n° 09-08) : ${BUSINESS.cndp}.`],
            ["Données collectées", "Compte : nom, e-mail, mot de passe (chiffré). Commandes : produits, quantités, montants, coordonnées de livraison (nom, téléphone, adresse, ville, code postal). Avis produits : note et commentaire. Nous ne stockons aucune donnée de carte bancaire."],
            ["Finalités", "Créer et gérer votre compte, traiter et livrer vos commandes, gérer le service client, publier vos avis, respecter nos obligations légales et comptables. Newsletter uniquement si vous y avez consenti."],
            ["Durée de conservation", "Compte : jusqu'à sa suppression. Commandes et factures : 10 ans (obligation comptable). Données newsletter : jusqu'à votre désinscription."],
            ["Destinataires", "Notre équipe interne (ventes, stock, administration), notre hébergeur et, le cas échéant, le transporteur pour la livraison. Aucune vente de données à des tiers."],
            ["Vos droits", `Accès, rectification, opposition et suppression (loi 09-08 ; RGPD / Loi 25 si applicables). Vous pouvez supprimer votre compte depuis « Mon profil », ou nous écrire à ${BUSINESS.email}. Vous pouvez aussi saisir la CNDP (www.cndp.ma).`],
            ["Mineurs", "Le site est réservé aux personnes âgées de 18 ans et plus. Nous ne collectons pas sciemment de données concernant des mineurs."],
        ],
    },
    terms: {
        title: "Conditions générales d'utilisation et de vente",
        sections: [
            ["Objet", `Les présentes conditions régissent l'utilisation du site et les ventes conclues avec ${BUSINESS.name} (loi n° 31-08 relative à la protection du consommateur).`],
            ["Compte", "La création d'un compte est réservée aux personnes majeures (18 ans et plus). Vous êtes responsable de la confidentialité de votre mot de passe."],
            ["Prix", "Les prix sont indiqués en dirhams (DH) toutes taxes comprises. Tout frais supplémentaire (livraison, etc.) est affiché avant la validation de la commande."],
            ["Commande", "La commande est confirmée après validation du récapitulatif et acceptation des présentes conditions. Elle reste soumise à la disponibilité du stock."],
            ["Avis clients", "Les avis sont publiés par des clients ayant un compte. Nous ne publions pas d'avis rédigés ou rémunérés par nous-mêmes et nous nous réservons le droit de supprimer les contenus illicites."],
            ["Responsabilité", "Les produits doivent être utilisés conformément aux notices des fabricants et aux règles de sécurité applicables."],
            ["Droit applicable", "Droit marocain. En cas de litige, une solution amiable sera recherchée avant toute action judiciaire."],
        ],
    },
    refund: {
        title: "Politique de retour et de remboursement",
        sections: [
            ["Droit de rétractation", `Vous disposez de 7 jours à compter de la réception pour retourner un produit (art. 36 de la loi 31-08), sans justification. Contactez-nous à ${BUSINESS.email}.`],
            ["Conditions", "Le produit doit être retourné complet, non utilisé et dans son emballage d'origine."],
            ["Remboursement", "Le remboursement intervient dans un délai maximal de 15 jours après réception du retour, par le même moyen de paiement que la commande."],
            ["Produits défectueux", "Les produits défectueux ou non conformes sont repris ou échangés à nos frais, en plus des garanties légales et de la garantie fabricant."],
        ],
    },
    cookies: {
        title: "Politique de cookies",
        sections: [
            ["Cookies strictement nécessaires", "laravel_session (session de connexion), XSRF-TOKEN (sécurité des formulaires). Ils sont indispensables au fonctionnement du site et ne nécessitent pas de consentement."],
            ["Stockage local", "Votre panier, votre liste d'envies et votre choix concernant les cookies sont enregistrés dans le navigateur (localStorage)."],
            ["Cookies de mesure d'audience / publicité", "Aucun à ce jour. Si nous en ajoutons, ils ne seront activés qu'après votre accord via le bandeau cookies."],
            ["Gérer vos choix", "Vous pouvez modifier votre choix à tout moment via le lien « Gérer les cookies » en bas de page, ou supprimer les cookies depuis votre navigateur."],
        ],
    },
    legal: {
        title: "Mentions légales",
        sections: [
            ["Éditeur", `${BUSINESS.name} — ${BUSINESS.legalForm}. Siège : ${BUSINESS.address}. RC : ${BUSINESS.rc}. ICE : ${BUSINESS.ice}.`],
            ["Contact", `E-mail : ${BUSINESS.email} — Téléphone : ${BUSINESS.phone}.`],
            ["Marques", "Les marques et logos des fabricants cités appartiennent à leurs propriétaires respectifs et sont utilisés uniquement pour identifier les produits vendus."],
        ],
    },
};
