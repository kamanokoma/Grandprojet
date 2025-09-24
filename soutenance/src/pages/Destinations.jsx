import React, { useState, useEffect } from 'react';
import DestinationCard from '../components/DestinationCard';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import axiosInstance from '../api/axiosInstance'; // Importer l'instance Axios

const Destinations = () => {
  const { t } = useTranslation();
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const response = await axiosInstance.get('/destinations');
        const data = response.data;
        setDestinations(data);
      } catch (err) {
        setError(t('destinations.error'));
      } finally {
        setLoading(false);
      }
    };

    fetchDestinations();
  }, [t]);

 return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-7xl mx-auto px-4 py-8"
    >
      <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">{t('destinations.title')}</h2>
      {loading && <p className="text-center">{t('destinations.loading')}</p>}
      {error && <p className="text-center text-red-500">{error}</p>}
      {!loading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((dest, index) => (
            <motion.div
              key={dest._id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <DestinationCard destination={dest} />
            </motion.div>
          ))}
        </div>
      )}
    </motion.section>
  );
};

export default Destinations;
