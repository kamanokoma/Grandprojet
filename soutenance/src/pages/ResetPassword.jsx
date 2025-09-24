import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import inscriptionBg from '../assets/inscription.jpg';
import axiosInstance from '../api/axiosInstance';

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }
    setLoading(true);
    setMessage('');
    setError('');

    try {
      const res = await axiosInstance.post(`/password/reset/${token}`, { password });
      const data = res.data;

      if (res.status === 200) {
        setMessage(data.message + ' Vous allez être redirigé...');
        setTimeout(() => navigate('/auth'), 3000);
      } else {
        throw new Error(data.message || 'Le lien est invalide ou a expiré.');
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Le lien est invalide ou a expiré.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-10" style={{ backgroundImage: `url(${inscriptionBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="bg-white bg-opacity-90 p-8 rounded-lg shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Réinitialiser le mot de passe</h2>
        {message && <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-4" role="alert">{message}</div>}
        {error && <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4" role="alert">{error}</div>}
        
        {!message && (
          <form onSubmit={handleSubmit}>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Nouveau mot de passe" className="w-full p-3 mb-4 border border-gray-300 rounded-md shadow-sm" required />
            <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirmer le mot de passe" className="w-full p-3 mb-4 border border-gray-300 rounded-md shadow-sm" required />
            <button type="submit" disabled={loading} className="w-full mt-4 bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 disabled:bg-blue-400 transition-colors duration-300 font-semibold">
              {loading ? 'Mise à jour...' : 'Réinitialiser le mot de passe'}
            </button>
          </form>
        )}
         {message && <div className="mt-6 text-center"><Link to="/auth" className="text-sm text-blue-600 hover:underline">Retour à la connexion</Link></div>}
      </div>
    </div>
  );
}

export default ResetPassword;
