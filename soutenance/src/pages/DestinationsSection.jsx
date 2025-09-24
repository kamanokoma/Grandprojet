import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DestinationCard from '../components/DestinationCard'; // Utilise le composant réutilisable
import { useTranslation } from 'react-i18next';
import axiosInstance from '../api/axiosInstance';

const DestinationsSection = () => {
  const { t } = useTranslation();
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPopularDestinations = async () => {
      try {
        // On appelle l'API en demandant une limite de 4 destinations.
        const res = await axiosInstance.get('/destinations?limit=4');
        const data = res.data;
        setDestinations(data);
      } catch (err) {
        setError(t('destinations.error', 'Erreur lors du chargement des destinations'));
      } finally {
        setLoading(false);
      }
    };
    fetchPopularDestinations();
  }, [t]);

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">{t('Destinations touristique', 'Destinations Touristique')}</h2>
        {loading && <div className="text-center">{t('destinations.loading', 'Chargement...')}</div>}
        {error && <div className="text-center text-red-500">{error}</div>}
        {!loading && !error && <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">{destinations.map((destination) => (<DestinationCard key={destination._id} destination={destination} />))}</div>}
        <div className="text-center mt-12">
          <Link to="/destinations" className="bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-300">{t('destinations.seeAll', 'Voir toutes les destinations')}</Link>
        </div>
      </div>
    </section>
  );
};

export default DestinationsSection;