import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import axiosInstance from '../api/axiosInstance';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth(); // 2. Get the login function from the context
  const [announcement, setAnnouncement] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!form.email || !form.password) {
      setError('Please fill in all fields.');
      setLoading(false);
      return;
    }

    try {
      const response = await axiosInstance.post('/users/login', form);
      const data = response.data;

      login(data);
      console.log(data); // Debugging: Inspect the data received after login


      // Set announcement based on user role or other criteria
      if (data.user && data.user.role === 'admin') {
        setAnnouncement('Welcome, Admin! You have access to all features.');
      } else {
        setAnnouncement('Welcome! Explore our latest destinations.');
      }
      // Redirect based on user role
      if (data.user && data.user.role === 'admin') {
        navigate('/dashboard', { replace: true });
      } else {
        navigate('/', { replace: true });
      }

    } catch (err) {
      if (err.response) {
        setError(err.response.data.message || 'Incorrect credentials.');
      } else {
        setError('Connexion au serveur impossible ou erreur inattendue.');
      }
    } finally {
      setLoading(false);
    }
  };

  console.log(announcement); // Debugging: Check the announcement value before rendering
  return (
    <form className="bg-white p-6 rounded shadow mb-8 w-full max-w-md mx-auto" onSubmit={handleSubmit}>
      <h2 className="text-xl font-bold mb-4 text-blue-700">Login</h2>
      {error && <div className="text-red-600 font-semibold mb-2">{error}</div>}
       {announcement && <div className="text-green-600 font-semibold mb-2">{announcement}</div>}
      <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" className="w-full mb-3 p-2 border rounded" />
      <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" className="w-full mb-3 p-2 border rounded" />
      <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:bg-blue-400">
        {loading ? 'Logging in...' : 'Log In'}
      </button>
      <div className="mt-4 text-center">
        <a href="/forgot-password" className="text-blue-600 hover:underline">Mot de passe oublier?</a>
      </div>
    </form>
  );
}
