import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import inscriptionBg from '../assets/inscription.jpg';
import axiosInstance from '../api/axiosInstance';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError('');

    if (!email) {
      setError('Veuillez entrer votre adresse email.');
      setLoading(false);
      return;
    }

    try {
      const res = await axiosInstance.post('/password/forgot', { email });
      const data = res.data;

      if (res.status === 200) {
        setMessage(data.message);
        setEmail('');
      } else {
        throw new Error(data.message || 'Une erreur est survenue.');
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Une erreur est survenue.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-10" style={{ backgroundImage: `url(${inscriptionBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="bg-white bg-opacity-90 p-8 rounded-lg shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Mot de passe oublié</h2>
        <p className="text-center text-gray-600 mb-6">Entrez votre email pour recevoir un lien de réinitialisation.</p>
        {message && <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-4" role="alert">{message}</div>}
        {error && <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4" role="alert">{error}</div>}
        <form onSubmit={handleSubmit}>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Votre adresse email" className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" required />
          <button type="submit" disabled={loading} className="w-full mt-4 bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 disabled:bg-blue-400 transition-colors duration-300 font-semibold">
            {loading ? 'Envoi en cours...' : 'Envoyer le lien'}
          </button>
        </form>
        <div className="mt-6 text-center">
          <Link to="/auth" className="text-sm text-blue-600 hover:underline">Retour à la connexion</Link>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
