import Authenticated from '@/Layouts/AuthenticatedLayout';
import React from 'react';
import img from "../Assest/img/Black Pink Bold Elegant Monogram Personal Brand Logo (1).png";
import { Head } from '@inertiajs/react';

const About = ({ user, auth }) => {
  return (
    <Authenticated user={auth.user}>
      <Head title='About Us' />
      <div className="container max-w-6xl mx-auto px-4 py-16 mt-12">
        
        {/* Breadcrumb */}
        <nav className="flex mb-8 text-sm">
          <a href="/" className="text-gray-500 hover:text-indigo-600">Home</a>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-800 font-medium">About</span>
        </nav>

        {/* Titre principal */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">À PROPOS DE NOUS</h1>
          <p className="text-lg text-gray-600">L'innovation au cœur de l'industrie</p>
        </div>

        {/* Introduction */}
        <div className="flex flex-col md:flex-row items-center mb-20 gap-8">
          <div className="md:w-1/2">
            <div className="rounded-3xl overflow-hidden shadow-xl bg-gradient-to-br from-gray-50 to-gray-100 p-1">
              <img src={img} alt="About Us" className="w-full h-auto rounded-2xl" />
            </div>
          </div>
          <div className="md:w-1/2">
            <p className="text-xl md:text-2xl text-gray-700 leading-relaxed">
              Chez <span className="font-bold text-indigo-600">F5C INDUSTRIE</span>, nous ne nous contentons pas de vendre des matériaux industriels.
              Nous bâtissons des ponts entre technologie, qualité et performance. Avec une plateforme e-commerce intuitive,
              nous simplifions l'approvisionnement pour les professionnels exigeants.
            </p>
          </div>
        </div>

        {/* Pourquoi nous choisir */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-10 text-gray-900">Pourquoi nous choisir?</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 flex-shrink-0">✓</span>
                  <div>
                    <span className="font-semibold text-gray-900">Fiabilité</span>
                    <p className="text-gray-600">Produits testés et approuvés</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 flex-shrink-0">✓</span>
                  <div>
                    <span className="font-semibold text-gray-900">Livraison rapide</span>
                    <p className="text-gray-600">Gestion efficace des commandes</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 flex-shrink-0">✓</span>
                  <div>
                    <span className="font-semibold text-gray-900">Technologies modernes</span>
                    <p className="text-gray-600">Toujours à la pointe</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 flex-shrink-0">✓</span>
                  <div>
                    <span className="font-semibold text-gray-900">Service client</span>
                    <p className="text-gray-600">Accompagnement sur mesure</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 flex-shrink-0">✓</span>
                  <div>
                    <span className="font-semibold text-gray-900">Partenaires de confiance</span>
                    <p className="text-gray-600">BOSCH, INGCO, HUSQVARNA</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 flex-shrink-0">✓</span>
                  <div>
                    <span className="font-semibold text-gray-900">Catalogue varié</span>
                    <p className="text-gray-600">Outils, machines, pièces & plus</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 flex-shrink-0">✓</span>
                  <div>
                    <span className="font-semibold text-gray-900">Expérience utilisateur</span>
                    <p className="text-gray-600">Navigation fluide & responsive</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 flex-shrink-0">✓</span>
                  <div>
                    <span className="font-semibold text-gray-900">Transparence</span>
                    <p className="text-gray-600">Prix clairs & informations détaillées</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Ce que nous vous offrons */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-900">
            <span className="inline-block mr-2">🛠️</span>
            Ce que nous vous offrons
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
            {[
              { title: "Large gamme", icon: "📦", desc: "Matériel industriel adapté aux besoins des pros" },
              { title: "Fournisseurs fiables", icon: "🤝", desc: "Partenaires certifiés et reconnus" },
              { title: "Support client", icon: "☎️", desc: "Équipe dédiée à votre écoute 6j/7" },
              { title: "Conseils experts", icon: "🧠", desc: "Optimisez vos projets avec des pros" },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-xl shadow-md overflow-hidden transition-all hover:shadow-lg hover:translate-y-1">
                <div className="p-6">
                  <div className="text-xl mb-4 font-medium flex items-center">
                    <span className="mr-2 text-2xl">{item.icon}</span>
                    {item.title}
                  </div>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call-to-action */}
        <div className="text-center mt-16 bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-12 px-6 rounded-2xl shadow-lg">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            <span className="inline-block mr-2">🌟</span>
            Rejoignez-nous aujourd'hui et faites le choix de l'excellence industrielle!
          </h3>
          <p  className="text-lg md:text-xl opacity-90 max-w-3xl mx-auto mb-8">
            Avec nous, vos projets prennent vie avec puissance, précision et professionnalisme.
          </p>
          <a href={route('contact')} className=" no-underline bg-white text-indigo-600 font-medium py-3 px-8 rounded-full hover:bg-gray-100 transition-colors shadow-md">
            Contactez-nous
          </a>
        </div>
      </div>
    </Authenticated>
  );
};

export default About;