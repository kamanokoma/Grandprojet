import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axiosInstance from '../api/axiosInstance';

const ReservationPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // On récupère les informations directement depuis l'URL
  const subjectId = searchParams.get('id');
  const reservationType = searchParams.get('type');

  const [subjectTitle, setSubjectTitle] = useState('');
  const [form, setForm] = useState({
    nom: '',
    email: '',
    dateDebut: '',
    dateFin: '',
    personnes: 1
  });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true); // true pour le chargement initial

  useEffect(() => {
    if (!subjectId || !reservationType) {
      setError("Information de réservation invalide. Veuillez commencer depuis une page de logement ou de destination.");
      setLoading(false);
      return;
    }

    const fetchSubjectDetails = async () => {
      const apiEndpoint = reservationType === 'logement' ? 'logements' : 'destinations';
      try {
        const res = await axiosInstance.get(`/${apiEndpoint}/${subjectId}`);
        const data = res.data;
        
        setSubjectTitle(reservationType === 'destination' ? `Séjour à ${data.title}` : data.title);
        setError('');
      } catch (err) {
        setError(err.response?.data?.message || 'Le sujet de la réservation est introuvable.');
      } finally {
        setLoading(false);
      }
    };

    fetchSubjectDetails();
  }, [subjectId, reservationType]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); // Active le chargement pour la soumission
    setSuccess(false);
    setError('');

    if (!subjectId || !form.nom || !form.email || !form.dateDebut || !form.dateFin || !form.personnes) {
        setError(t('reservation.errorFillAll'));
        setLoading(false);
        return;
    }

    try {
      const payload = {
        ...form,
        subject: subjectTitle,
        type: reservationType,
      };
      if (reservationType === 'logement') {
        payload.logement = subjectId;
      } else {
        payload.destination = subjectId;
      }

      const res = await axiosInstance.post('/reservations', payload);

      if (res.status === 201) {
        setSuccess(true);
        setForm({ nom: '', email: '', dateDebut: '', dateFin: '', personnes: 1 });
        setTimeout(() => {
          navigate('/');
        }, 3000); // Redirection vers l'accueil après 3 secondes
      } else {
        throw new Error(res.data.message || 'Erreur lors de la réservation.');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Affiche un message de chargement pendant la récupération des détails
  if (loading && !form.nom) {
    return (
      <div className="max-w-2xl mx-auto pt-24 pb-24 px-4 text-center">
        <p>Chargement des informations de réservation...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto pt-24 pb-24 px-4 page-background">
      <div className="bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">{t('reservation.title')}</h1>
        {success && <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-4" role="alert"><p>{t('reservation.success')}</p></div>}
        {error && <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4" role="alert"><p>{error}</p></div>}
        {/* On désactive le formulaire si une erreur initiale s'est produite */}
        <form onSubmit={handleSubmit} className={`space-y-6 ${error && !subjectTitle ? 'opacity-50 pointer-events-none' : ''}`}>
          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-gray-700">Sujet de la réservation</label>
            <p id="subject" className="mt-1 block w-full p-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm">
              {subjectTitle || "Chargement..."}
            </p>
          </div>

          <div>
            <label htmlFor="nom" className="block text-sm font-medium text-gray-700">{t('reservation.nomLabel')}</label>
            <input type="text" id="nom" name="nom" value={form.nom} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" placeholder="Votre nom complet" required />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">{t('reservation.emailLabel')}</label>
            <input type="email" id="email" name="email" value={form.email} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" placeholder="you@example.com" required />
          </div>

          <div>
            <label htmlFor="personnes" className="block text-sm font-medium text-gray-700">{t('reservation.personnesLabel')}</label>
            <input type="number" id="personnes" name="personnes" value={form.personnes} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" placeholder="1" min="1" required />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="dateDebut" className="block text-sm font-medium text-gray-700">{t('reservation.dateDebutLabel')}</label>
              <input type="date" id="dateDebut" name="dateDebut" value={form.dateDebut} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" required />
            </div>
            <div>
              <label htmlFor="dateFin" className="block text-sm font-medium text-gray-700">{t('reservation.dateFinLabel')}</label>
              <input type="date" id="dateFin" name="dateFin" value={form.dateFin} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" required />
            </div>
          </div>

          <div>
            <button type="submit" disabled={loading || success || (error && !subjectTitle)} className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-400 disabled:cursor-not-allowed" >
              {loading ? t('reservation.loadingButton') : t('reservation.submitButton')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReservationPage;