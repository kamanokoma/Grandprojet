import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function ReservationForm() {

  const navigate = useNavigate();
  const [form, setForm] = React.useState({
    arrivee: '',
    depart: '',
    voyageurs: '',
    nom: '',
    email: '',
    telephone: '',
    paiement: '',
  });
  const [error, setError] = React.useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Vérification des champs
    for (const key in form) {
      if (!form[key]) {
        setError('Veuillez remplir tous les champs.');
        return;
      }
    }
    setError('');
    navigate('/reservation-success');
  };

  return (
    <div className="bg-white p-8 rounded shadow max-w-3xl mx-auto mt-10">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">Réservation</h2>
      <form className="space-y-6" onSubmit={handleSubmit}>
        {error && <div className="text-red-600 font-semibold mb-2">{error}</div>}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input name="arrivee" type="date" value={form.arrivee} onChange={handleChange} placeholder="Arrivée" className="w-full p-2 border rounded" />
          <input name="depart" type="date" value={form.depart} onChange={handleChange} placeholder="Départ" className="w-full p-2 border rounded" />
        </div>
        <input name="voyageurs" type="number" value={form.voyageurs} onChange={handleChange} placeholder="Nombre de voyageurs" className="w-full p-2 border rounded" />
        <h3 className="text-lg font-medium text-gray-800">Informations personnelles</h3>
        <input name="nom" type="text" value={form.nom} onChange={handleChange} placeholder="Nom complet" className="w-full p-2 border rounded" />
        <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" className="w-full p-2 border rounded" />
        <input name="telephone" type="tel" value={form.telephone} onChange={handleChange} placeholder="Téléphone" className="w-full p-2 border rounded" />
        <div>
          <label className="block text-gray-700 font-medium mb-2">Mode de paiement</label>
          <select name="paiement" value={form.paiement} onChange={handleChange} className="w-full p-2 border rounded">
            <option value="">Sélectionnez un mode de paiement</option>
            <option value="carte">Carte bancaire</option>
            <option value="mobile">Paiement mobile (Orange Money, MTN Mobile Money)</option>
            <option value="espece">Espèces à l'arrivée</option>
          </select>
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 mt-4">
          Réserver
        </button>
      </form>
    </div>
  );
}
