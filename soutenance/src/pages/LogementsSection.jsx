import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import LogementCard from '../components/LogementCard';
import { useTranslation } from 'react-i18next';
import axiosInstance from '../api/axiosInstance';

const LogementsSection = () => {
  const { t } = useTranslation();
  const [logements, setLogements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPopularLogements = async () => {
      try {
        // On appelle l'API en demandant une limite de 3 logements.
        // Assurez-vous que votre API supporte ce paramètre `?limit=3`.
        const res = await axiosInstance.get('/logements?limit=3');
        const data = res.data;
        setLogements(data);
      } catch (err) {
        setError('Erreur lors du chargement des logements');
      } finally {
        setLoading(false);
      }
    };
    fetchPopularLogements();
  }, []);

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
          {t('Nos logements')}
        </h2>
        {loading && <div className="text-center">{t('logements.loading')}</div>}
        {error && <div className="text-center text-red-500">{error}</div>}
        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {logements.map((logement) => (
              <LogementCard key={logement._id} logement={logement} />
            ))}
          </div>
        )}
        <div className="text-center mt-12">
          <Link to="/logements" className="bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-300">
            {t('Voir plus de logements')}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LogementsSection;
