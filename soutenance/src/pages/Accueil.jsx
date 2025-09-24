import React from 'react';
import { useNavigate } from 'react-router-dom';
import DestinationsSection from './DestinationsSection';
import LogementsSection from './LogementsSection'; // Correction du chemin d'importation
import { useTranslation } from 'react-i18next';


import voitureImg from '../assets/voiture.jpg';
import volImg from '../assets/vol.jpg';
import voleImg from '../assets/vole.jpg';
import IleImg from '../assets/ile.jpg';
import NoomImg from '../assets/hôtel noom.jpg';
import MervImg from '../assets/merv.jpg';




const sliderImages = [
  voitureImg,
  volImg,
  voleImg,
  IleImg,
  NoomImg,
  MervImg,
];

// Un composant pour la bannière d'accueil, pour garder le code propre et lisible.
const HeroSection = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  // Ajout d'états pour gérer les champs de recherche
  const [destination, setDestination] = React.useState('');
  const [date, setDate] = React.useState('');
  const [voyageurs, setVoyageurs] = React.useState(1);

  const handleSearch = (event) => {
    event.preventDefault(); // Empêche la page de se recharger
    
    // Vous pouvez maintenant utiliser les valeurs pour filtrer les résultats
    console.log('Recherche lancée avec :', { destination, date, voyageurs });

    // Navigation vers la page de résultats avec les paramètres de recherche
    // Exemple: /resultats?destination=Conakry&date=2024-12-25&voyageurs=2
    const queryParams = new URLSearchParams({ destination, date, voyageurs }).toString();
    navigate(`/resultats?${queryParams}`);
  };

  // Slider animé en arrière-plan
  const [current, setCurrent] = React.useState(0);
  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % sliderImages.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[500px] text-white overflow-hidden">
      {/* Images en arrière-plan animées */}
      {sliderImages.map((img, idx) => (
        <img
          key={img}
          src={img}
          alt={`bg-${idx}`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${current === idx ? 'opacity-100 z-0' : 'opacity-0 z-0'}`}
          style={{ transition: 'opacity 1s' }}
        />
      ))}
      {/* Overlay et contenu */}
      <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center px-4 text-center z-10">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">{t('Trouver un logement pour vos vacances')}</h1>
        <p className="text-lg md:text-xl mb-6">{t('Profitez de 15 % de réduction sur votre réservation')}</p>
        {/* Barre de recherche */}
        <div className="bg-white rounded-lg shadow-lg p-4 w-full max-w-3xl text-gray-800">
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <select value={destination} onChange={(e) => setDestination(e.target.value)} className="border rounded px-3 py-2" required>
              <option value="">{t('Destination')}</option>
              <option>N’Zérékoré</option>
              <option>Kankan</option>
              <option>Conakry</option>
              <option>Kindia</option>
              <option>Gueckedou</option>
              <option>Faranah</option>
              <option>Boké</option>
              <option>Labé</option>
            </select>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="border rounded px-3 py-2" />
            <input type="number" min="1" value={voyageurs} onChange={(e) => setVoyageurs(e.target.value)} className="border rounded px-3 py-2" placeholder={t('Nombre de voyageurs')} />
            <button type="submit" className="bg-blue-600 text-white rounded px-4 py-2 hover:bg-blue-700">{t('Rechercher')}</button>
          </form>
        </div>
      </div>
    </section>
  );
};

const Accueil = () => {
  return (
    <div>
      <HeroSection />
      <DestinationsSection />
      <LogementsSection />
      
    </div>
  );
};

export default Accueil;
