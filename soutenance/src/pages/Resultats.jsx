// src/pages/Results.jsx
import React from 'react';
import PopularDestinationCard from '../components/PopularDestinationCard';
import AccommodationTypeCard from '../components/AccommodationTypeCard';

const popularDestinations = [
  {
    title: "Campagne guillerette",
    description: "Ambiance tranquille, parfait pour les jeunes couples.",
  },
  {
    title: "Beach",
    description: "Destination ensoleillée, idéale pour les familles nombreuses.",
  },
  {
    title: "Mountain",
    description: "Lieu calme et reposant, parfait pour se ressourcer.",
  },
  {
    title: "City",
    description: "Ville animée et pleine de vie, idéale pour les amateurs de culture.",
  },
];

const accommodationTypes = [
  {
    title: "Appartement luxueux",
    description: "Un appartement moderne avec toutes les commodités nécessaires.",
  },
  {
    title: "Maison",
    description: "Une maison spacieuse avec jardin, idéale pour les familles.",
  },
  {
    title: "Chambres",
    description: "Des chambres confortables à prix abordable.",
  },
];

const Resultats = () => {
  return (
    // Le Header et le Footer sont déjà dans App.js, il ne faut pas les remettre ici.
    // La balise <main> est parfaite pour contenir le contenu de la page.
      <main className="bg-gray-50 py-12 px-4">
        {/* Bannière */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-[#280C75] mb-2">Trouver un logement pour vos vacances</h1>
          <p className="text-lg text-gray-700">Profitez de 15 % de réduction sur votre réservation</p>
        </div>

        {/* Destinations populaires */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-6">Destinations populaires</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {popularDestinations.map((dest) => (
              <PopularDestinationCard key={dest.title} {...dest} />
            ))}
          </div>
        </section>

        {/* Types de logement */}
        <section>
          <h2 className="text-2xl font-bold text-center mb-6">Type de logement</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {accommodationTypes.map((type) => (
              <AccommodationTypeCard key={type.title} {...type} />
            ))}
          </div>
        </section>
      </main>
  );
};

export default Resultats;
