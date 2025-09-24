import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import inscriptionBg from '../assets/inscription.jpg';
import { useAuth } from './AuthContext';
import axiosInstance from '../api/axiosInstance'; // Importer l'instance Axios

function LoginForm() {
  const [form, setForm] = React.useState({ email: '', password: '' });
  const [error, setError] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError('Veuillez remplir tous les champs.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const res = await axiosInstance.post('/users/login', form);
      const data = res.data;
      login(data); // Met à jour le contexte d'authentification

      // Redirection basée sur le rôle de l'utilisateur
      if (data.user.role === 'admin') {
        navigate('/dashboard', { replace: true });
      } else {
        navigate(from, { replace: true }); // Redirige vers la page précédente ou l'accueil pour l'utilisateur standard
      }
    } catch (err) {
      if (err.response) {
        setError(err.response.data.message || 'Erreur lors de la connexion');
      } else if (err.request) {
        setError('Connexion au serveur impossible. Veuillez vérifier que le serveur est bien démarré.');
      } else {
        setError('Une erreur inattendue est survenue.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="text-xl font-bold mb-4 text-blue-700">Connexion</h2>
      {error && <div className="text-red-600 font-semibold mb-2">{error}</div>}
      <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" className="w-full mb-3 p-2 border rounded" />
      <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Mot de passe" className="w-full mb-3 p-2 border rounded" />
      <div className="text-right mb-4">
        <Link to="/forgot-password" className="text-sm text-blue-600 hover:underline focus:outline-none">
          Mot de passe oublié ?
        </Link>
      </div>
      <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:bg-blue-400">
        {loading ? 'Connexion...' : 'Se connecter'}
      </button>
    </form>
  );
}

function RegisterForm() {
  const [form, setForm] = React.useState({ nom: '', email: '', password: '' });
  const [error, setError] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.nom || !form.email || !form.password) {
      setError('Veuillez remplir tous les champs.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const res = await axiosInstance.post('/users/register', form);
      const data = res.data;
      login(data); // Connecte l'utilisateur directement après l'inscription

      // Redirection basée sur le rôle de l'utilisateur (un nouvel utilisateur sera toujours 'user' par défaut)
      if (data.user.role === 'admin') {
        navigate('/dashboard', { replace: true });
      } else {
        navigate(from, { replace: true }); // Redirige vers la page précédente ou l'accueil
      }
    } catch (err) {
      if (err.response) {
        setError(err.response.data.message || "Erreur lors de l'inscription");
      } else if (err.request) {
        setError('Connexion au serveur impossible. Veuillez vérifier que le serveur est bien démarré.');
      } else {
        setError('Une erreur inattendue est survenue.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="text-xl font-bold mb-4 text-green-700">Inscription</h2>
      {error && <div className="text-red-600 font-semibold mb-2">{error}</div>}
      <input name="nom" type="text" value={form.nom} onChange={handleChange} placeholder="Nom complet" className="w-full mb-3 p-2 border rounded" />
      <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" className="w-full mb-3 p-2 border rounded" />
      <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Mot de passe" className="w-full mb-3 p-2 border rounded" />
      <button type="submit" disabled={loading} className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 disabled:bg-green-400">
        {loading ? 'Inscription...' : 'S\'inscrire'}
      </button>
    </form>
  );
}

// import React, { useState } from 'react';
// import inscriptionBg from '../assets/inscription.jpg';

export default function AuthPage() {
  const [showLogin, setShowLogin] = useState(true);
  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen py-10"
      style={{
        backgroundImage: `url(${inscriptionBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="bg-white bg-opacity-90 p-8 rounded-lg shadow-xl w-full max-w-md">
        <div className="flex border-b mb-6">
          <button 
            onClick={() => setShowLogin(true)}
            className={`flex-1 py-2 text-center font-semibold transition-colors duration-300 ${showLogin ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-blue-500'}`}
          >
            Connexion
          </button>
          <button 
            onClick={() => setShowLogin(false)}
            className={`flex-1 py-2 text-center font-semibold transition-colors duration-300 ${!showLogin ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-500 hover:text-green-500'}`}
          >
            Inscription
          </button>
        </div>
        {showLogin ? <LoginForm /> : <RegisterForm />}
      </div>
    </div>
  );
}
