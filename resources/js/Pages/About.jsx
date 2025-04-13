import Authenticated from '@/Layouts/AuthenticatedLayout';
import React from 'react';
import img from "../Assest/img/Black Pink Bold Elegant Monogram Personal Brand Logo (1).png";

const About = ({ user, auth }) => {
  return (
    <Authenticated user={auth.user}>
      <div className="container py-5 mt-28">

        {/* Titre principal */}
        <div className="text-center mb-5">
        <nav aria-label="breadcrumb">
                <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="/">Home</a></li>
                <li class="breadcrumb-item active" aria-current="page">About</li>
                </ol>
            </nav>
          <h1 className="fw-bold display-5"> À PROPOS DE NOUS</h1>
          <p className="text-muted fs-5">L'innovation au cœur de l'industrie</p>
        </div>

        {/* Introduction */}
        <div className="row align-items-center mb-5">
          <div className="col-md-6 mb-3 mb-md-0">
            <img src={img} alt="About Us" className="img-fluid p-4  rounded-end-circle shadow " />
          </div>
          <div className="col-md-6">
            <p className="text-muted fs-3">
              Chez <strong> F5C INDUSTRIE </strong>, nous ne nous contentons pas de vendre des matériaux industriels.
              Nous bâtissons des ponts entre technologie, qualité et performance. Avec une plateforme e-commerce intuitive,
              nous simplifions l'approvisionnement pour les professionnels exigeants.
            </p>
          </div>
        </div>

        <div className="mb-5">
          <h2 className="fw-bold mb-4 text-center"> Pourquoi nous choisir ?</h2>
          <div className="row">
            <div className="col-md-6">
              <ul className="list-unstyled fs-5">
                <li className="mb-3">✅ <strong>Fiabilité</strong> – Produits testés et approuvés</li>
                <li className="mb-3">✅ <strong>Livraison rapide</strong> – Gestion efficace des commandes</li>
                <li className="mb-3">✅ <strong>Technologies modernes</strong> – Toujours à la pointe</li>
                <li className="mb-3">✅ <strong>Service client</strong> – Accompagnement sur mesure</li>
              </ul>
            </div>
            <div className="col-md-6">
              <ul className="list-unstyled fs-5">
                <li className="mb-3">✅ <strong>Partenaires de confiance</strong> – BOSCH, INGCO, HUSQVARNA</li>
                <li className="mb-3">✅ <strong>Catalogue varié</strong> – Outils, machines, pièces & plus</li>
                <li className="mb-3">✅ <strong>Expérience utilisateur</strong> – Navigation fluide & responsive</li>
                <li className="mb-3">✅ <strong>Transparence</strong> – Prix clairs & informations détaillées</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Offres */}
        <div className="mb-5">
          <h2 className="fw-bold text-center">🛠️ Ce que nous vous offrons</h2>
          <div className="row text-center mt-4">
            {[
              { title: "Large gamme", icon: "📦", desc: "Matériel industriel adapté aux besoins des pros" },
              { title: "Fournisseurs fiables", icon: "🤝", desc: "Partenaires certifiés et reconnus" },
              { title: "Support client", icon: "☎️", desc: "Équipe dédiée à votre écoute 6j/7" },
              { title: "Conseils experts", icon: "🧠", desc: "Optimisez vos projets avec des pros" },
            ].map((item, i) => (
              <div key={i} className="col-md-3 mb-3">
                <div className="card border-0 shadow-sm h-100 p-3">
                  <h4>{item.icon} {item.title}</h4>
                  <p className="text-muted">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Conclusion */}
        <div className="text-center mt-5">
          <h3 className="fw-bold">🌟 Rejoignez-nous aujourd’hui et faites le choix de l’excellence industrielle !</h3>
          <p className="text-muted fs-5">Avec nous, vos projets prennent vie avec puissance, précision et professionnalisme.</p>
        </div>
      </div>
    </Authenticated>
  );
};

export default About;
