import React, { useState, useEffect } from 'react';
import axiosInstance from '../api/axiosInstance';

const Dashboard = () => {
  const [stats, setStats] = useState({
    users: '--',
    logements: '--',
    reservations: '--',
    annonces: '--'
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axiosInstance.get('/dashboard/stats');
        const data = res.data;
        setStats(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Erreur de chargement des statistiques.');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div>
      <div className="max-w-5xl mx-auto pt-24 pb-24 flex flex-col min-h-screen" style={{ background: 'linear-gradient(135deg, #e0e7ff 0%, #e0e7ff 0%)' }}>
        <h1 className="text-3xl font-bold mb-6 text-center">Tableau de bord</h1>
        {error && <p className="text-center text-red-500 mb-4">{error}</p>}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded shadow text-center">
            <h2 className="text-lg font-semibold mb-2">Utilisateurs</h2>
            <p className="text-3xl font-bold text-blue-600">{loading ? '...' : stats.users}</p>
          </div>
          <div className="bg-white p-6 rounded shadow text-center">
            <h2 className="text-lg font-semibold mb-2">Logements</h2>
            <p className="text-3xl font-bold text-green-600">{loading ? '...' : stats.logements}</p>
          </div>
          <div className="bg-white p-6 rounded shadow text-center">
            <h2 className="text-lg font-semibold mb-2">Réservations</h2>
            <p className="text-3xl font-bold text-purple-600">{loading ? '...' : stats.reservations}</p>
          </div>
          <div className="bg-white p-6 rounded shadow text-center">
            <h2 className="text-lg font-semibold mb-2">Annonces</h2>
            <p className="text-3xl font-bold text-orange-600">{loading ? '...' : stats.annonces}</p>
          </div>
        </div>
        {/* Ajoutez ici des graphiques, des listes ou d'autres widgets */}
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold mb-4">Statistiques à venir...</h2>
          <p>Ce tableau de bord affichera prochainement des statistiques détaillées sur l’activité de la plateforme.</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
