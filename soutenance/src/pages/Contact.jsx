
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ContactBG from '../assets/contact.jpg';
import axiosInstance from '../api/axiosInstance';

export default function Contact() {
  const [form, setForm] = useState({
    nom: '',
    email: '',
    message: ''
  });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError('');

    if (!form.nom || !form.email || !form.message) {
      setError('Veuillez remplir tous les champs.');
      setLoading(false);
      return;
    }

    try {
      const res = await axiosInstance.post('/contacts', form);
      if (res.status === 201) {
        setSuccess(true);
        setForm({ nom: '', email: '', message: '' });
        setTimeout(() => {
          navigate('/');
        }, 3000); // Redirection vers l'accueil après 3 secondes
      } else {
        throw new Error(res.data.message || "Erreur lors de l'envoi. Veuillez réessayer.");
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Erreur serveur. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center py-10"
      style={{
        backgroundImage: `url(${ContactBG})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="bg-white bg-opacity-80 p-8 rounded shadow-lg text-center max-w-lg w-full">
        <h1 className="text-3xl font-bold text-blue-700 mb-4">Contactez-nous</h1>
        <p className="text-lg text-gray-700 mb-6">Une question, une suggestion ou besoin d’aide ? Remplissez le formulaire ci-dessous :</p>
        {success && <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-4 text-left" role="alert"><p>Message envoyé avec succès ! Vous allez être redirigé vers l'accueil.</p></div>}
        {error && <div className="text-red-600 mb-2">{error}</div>}
        <form className="space-y-4" onSubmit={handleSubmit}>
          <input type="text" name="nom" placeholder="Nom" className="w-full p-2 border rounded" value={form.nom} onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email" className="w-full p-2 border rounded" value={form.email} onChange={handleChange} required />
          <textarea name="message" placeholder="Votre message" className="w-full p-2 border rounded h-32" value={form.message} onChange={handleChange} required />
          <button type="submit" disabled={loading || success} className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed">
            {loading ? 'Envoi en cours...' : 'Envoyer'}
          </button>
        </form>
      </div>
    </div>
  );
}
