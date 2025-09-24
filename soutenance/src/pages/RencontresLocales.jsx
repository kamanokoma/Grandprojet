import React from 'react';
import LocalHeroHeader from '../components/LocalHeroHeader';
import LocalProfileCard from '../components/LocalProfileCard';
import InterviewSection from '../components/InterviewSection';
import MapHighlight from '../components/MapHighlight';
import CallToActionBanner from '../components/CallToActionBanner';

const RencontresLocales = () => {
  const profiles = [
    {
      name: 'Aïssatou Diallo',
      role: 'Artisane textile',
      image: '/images/aissatou.jpg',
      description: 'Tisse des étoffes traditionnelles avec passion depuis 20 ans.',
    },
    {
      name: 'Mamadou Bah',
      role: 'Guide nature',
      image: '/images/mamadou.jpg',
      description: 'Connaît chaque sentier et chaque légende de la région.',
    },
    // Ajoute d'autres profils ici
  ];

  return (
    <div className="bg-white text-gray-800">
      <LocalHeroHeader
        title="Rencontres Locales"
        subtitle="Découvrez les visages et les histoires qui font vibrer notre région"
        image="/images/rencontres-hero.jpg"
      />

      <section className="py-12 px-4 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        {profiles.map((profile, index) => (
          <LocalProfileCard key={index} {...profile} />
        ))}
      </section>

      <InterviewSection />

      <MapHighlight />

      <CallToActionBanner
        title="Envie de rencontrer nos talents locaux ?"
        buttonText="Réserver une activité"
        link="/activites"
      />
    </div>
  );
};

export default RencontresLocales;
