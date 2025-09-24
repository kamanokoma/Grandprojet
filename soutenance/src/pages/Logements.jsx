import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import LogementCard from '../components/LogementCard';
import axiosInstance from '../api/axiosInstance';

const Logements = () => {
  const { t } = useTranslation();
  const [logements, setLogements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLogements = async () => {
      try {
        const response = await axiosInstance.get('/logements');
        const data = response.data;
        setLogements(data);
      } catch (err) {
        setError('Erreur lors de la récupération des logements.');
      } finally {
        setLoading(false);
      }
    };

    fetchLogements();
  }, []);

  return (
    <div className="p-8 min-h-screen page-background">
      <h1 className="text-3xl font-bold text-gray-800 text-center mb-8">
        {t('logements.title')}
      </h1>
      {loading && <p className="text-center">{t('logements.loading')}</p>}
      {error && <p className="text-center text-red-500">{error}</p>}
      {!loading && !error && (
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {logements.map((logement) => (
            <LogementCard key={logement._id} logement={logement} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Logements;