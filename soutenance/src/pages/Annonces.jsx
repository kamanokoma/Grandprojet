import React, { useState, useEffect } from 'react';
import axiosInstance from '../api/axiosInstance';

const Annonces = () => {
  const [annonces, setAnnonces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAnnonces = async () => {
      try {
        const res = await axiosInstance.get('/annonces');
        const data = res.data;
        setAnnonces(data);
      } catch (err) {
        setError('Erreur lors de la récupération des annonces.');
      } finally {
        setLoading(false);
      }
    };

    fetchAnnonces();
  }, []);

  return (
    <div className="max-w-4xl mx-auto pt-24 pb-24 flex flex-col min-h-screen px-4">
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">Nos Annonces</h1>
      
      {loading && <p className="text-center text-gray-600">Chargement des annonces...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}
      
      {!loading && !error && (
        <div className="space-y-6">
          {annonces.length > 0 ? (
            annonces.map(annonce => (
              <div key={annonce._id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                <h2 className="text-2xl font-semibold text-blue-700 mb-2">{annonce.titre}</h2>
                <p className="text-sm text-gray-500 mb-4">Publié le {new Date(annonce.date).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                <p className="text-gray-700 whitespace-pre-wrap">{annonce.contenu}</p>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-600">Il n'y a aucune annonce pour le moment.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Annonces;