import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import ileImg from '../assets/ile.jpg';
import noomImg from '../assets/hôtel noom.jpg';
import mervImg from '../assets/merv.jpg';
import DestinationCard from './DestinationCard';

// On affiche seulement quelques destinations populaires sur la page d'accueil.
const popularDestinations = [
  { id: 4, name: "Île", image: ileImg, slug: "ile" },
  { id: 5, name: "Hôtel Noom", image: noomImg, slug: "noom" },
  { id: 6, name: "Merv", image: mervImg, slug: "merv" },
];

const DestinationsSection = () => {
  const { t } = useTranslation();
  return (
  <section className="py-12 page-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-8">{t('destinations touristiques')}</h1>
        <p className="text-lg md:text-xl mb-6 font-regular text-center whitespace-pre-line">{t('destinations.text')}</p>
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
          {t('Destinations touristiques')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {popularDestinations.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/destinations" className="bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-300">
            {t('Voir toutes les destinations')}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default DestinationsSection;