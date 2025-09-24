
import React, { useState, useEffect, useCallback } from 'react';
import axiosInstance from '../api/axiosInstance';

const initialAnnonceState = { titre: '', contenu: '' };

const AnnonceForm = () => {
  const [formData, setFormData] = useState(initialAnnonceState);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddAnnonce = async (e) => {
    e.preventDefault();
    setSuccess(false);
    setError('');
    setLoading(true);
    try {
      const res = await axiosInstance.post('/annonces', formData);
      if (res.status === 201) {
        setSuccess(true);
        setFormData(initialAnnonceState);
        setTimeout(() => setSuccess(false), 3000); // Masque le message après 3s
      } else {
        throw new Error(res.data.message || `Erreur lors de l'ajout de l'annonce. (code: ${res.status})`);
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Erreur serveur. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow mb-8">
      <h2 className="text-xl font-semibold mb-4">Ajouter une annonce</h2>
      {success && <div className="text-green-600 mb-2">Annonce ajoutée avec succès !</div>}
      {error && <div className="text-red-600 mb-2">{error}</div>}
      <form onSubmit={handleAddAnnonce}>
        <input name="titre" type="text" placeholder="Titre de l'annonce" className="border p-2 rounded w-full mb-3" value={formData.titre} onChange={handleChange} required />
        <textarea name="contenu" placeholder="Contenu de l'annonce" className="border p-2 rounded w-full mb-3 h-32" value={formData.contenu} onChange={handleChange} required />
        <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:bg-blue-400">
          {loading ? 'Publication...' : 'Publier l\'annonce'}
        </button>
      </form>
    </div>
  );
};

const initialDestinationState = { title: '', region: '', description: '' };

const DestinationForm = () => {
  const [formData, setFormData] = useState(initialDestinationState);
  const [success, setSuccess] = useState(false);
  const [imageFiles, setImageFiles] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const fileInputRef = React.useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      setImageFiles(files);
      const newPreviews = files.map(file => URL.createObjectURL(file));
      setImagePreviews(newPreviews);
    }
  };

  const handleRemoveAllImages = (e) => {
    if (e) e.stopPropagation();
    setImageFiles([]);
    setImagePreviews([]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleAddDestination = async (e) => {
    e.preventDefault();
    setSuccess(false);
    setError('');
    setLoading(true);
    try {
      const payload = new FormData();
      payload.append('title', formData.title);
      payload.append('region', formData.region);
      payload.append('description', formData.description);

      if (imageFiles.length > 0) {
        imageFiles.forEach(file => {
          payload.append('images', file);
        });
      }

      const res = await axiosInstance.post('/destinations', payload);

      if (res.status === 201) {
        setSuccess(true);
        setFormData(initialDestinationState);
        handleRemoveAllImages();
        setTimeout(() => setSuccess(false), 3000);
      } else {
        throw new Error(res.data.message || "Erreur lors de l'ajout de la destination.");
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Erreur serveur. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow mb-8">
      <h2 className="text-xl font-semibold mb-4">Ajouter une destination</h2>
      {success && <div className="text-green-600 mb-2">Destination ajoutée avec succès !</div>}
      {error && <div className="text-red-600 mb-2">{error}</div>}
      <form onSubmit={handleAddDestination}>
        <input name="title" type="text" placeholder="Nom de la destination" className="border p-2 rounded w-full mb-3" value={formData.title} onChange={handleChange} required />
        <input name="region" type="text" placeholder="Région (ex: Fouta-Djalon)" className="border p-2 rounded w-full mb-3" value={formData.region} onChange={handleChange} required />
        <textarea name="description" placeholder="Description" className="border p-2 rounded w-full mb-3" value={formData.description} onChange={handleChange} required />
        
        {/* Card pour l'upload d'image */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Photos de la destination</label>
          <div
            className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md cursor-pointer hover:border-blue-500"
            onClick={() => fileInputRef.current && fileInputRef.current.click()}
          >
            {imagePreviews.length > 0 ? (
              <div className="relative grid grid-cols-3 gap-2">
                {imagePreviews.map((preview, index) => (
                  <img key={index} src={preview} alt={`Aperçu ${index + 1}`} className="h-24 w-full rounded-md object-cover" />
                ))}
                <button
                  type="button"
                  onClick={handleRemoveAllImages}
                  className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full p-1 leading-none hover:bg-red-700 focus:outline-none"
                  aria-label="Supprimer les images"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            ) : (
              <div className="space-y-1 text-center">
                <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <p className="text-sm text-gray-600">Cliquez pour choisir une ou plusieurs images</p>
                <p className="text-xs text-gray-500">PNG, JPG, GIF</p>
              </div>
            )}
          </div>
          <input ref={fileInputRef} type="file" accept="image/*" className="sr-only" onChange={handleImageChange} multiple />
        </div>

        <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:bg-blue-400">
          {loading ? 'Ajout en cours...' : 'Ajouter la destination'}
        </button>
      </form>
    </div>
  );
};

// Utilise les noms de champs attendus par le backend
const initialLogementState = { title: '', address: '', description: '', price: '', equipements: '' };

const LogementForm = () => {
  const [formData, setFormData] = useState(initialLogementState);
  const [success, setSuccess] = useState(false);
  // Gérer plusieurs fichiers et aperçus
  const [imageFiles, setImageFiles] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const fileInputRef = React.useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      setImageFiles(files);
      const newPreviews = files.map(file => URL.createObjectURL(file));
      setImagePreviews(newPreviews);
    }
  };

  const handleRemoveAllImages = (e) => {
    if (e) e.stopPropagation();
    setImageFiles([]);
    setImagePreviews([]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };
  const handleAddLogement = async (e) => {
    e.preventDefault();
    setSuccess(false);
    setError('');
    setLoading(true);
    try {
      // 1. Renommer en 'payload' pour éviter la confusion avec l'état 'formData'.
      const payload = new FormData();
      // 2. Utiliser les bons noms de champs attendus par le backend.
      payload.append('title', formData.title);
      payload.append('address', formData.address);
      payload.append('description', formData.description);
      payload.append('price', formData.price);

      // Gérer les équipements : les transformer en tableau JSON
      const equipementsArray = formData.equipements.split(',').map(item => item.trim()).filter(Boolean);
      payload.append('equipements', JSON.stringify(equipementsArray));

      // Gérer les images multiples
      if (imageFiles.length > 0) {
        imageFiles.forEach(file => {
          payload.append('images', file); // 'images' doit correspondre au nom attendu par Multer
        });
      }

      const res = await axiosInstance.post('/logements', payload);

      if (res.status === 201) {
        setSuccess(true);
        setFormData(initialLogementState);
        handleRemoveAllImages();
        setTimeout(() => setSuccess(false), 3000); // Masque le message après 3s
      } else {
        throw new Error(res.data.message || "Erreur lors de l'ajout. Veuillez réessayer.");
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Erreur serveur. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow mb-8">
      <h2 className="text-xl font-semibold mb-4">Ajouter un logement</h2>
      {success && <div className="text-green-600 mb-2">Logement ajouté avec succès !</div>}
      {error && <div className="text-red-600 mb-2">{error}</div>}
      <form onSubmit={handleAddLogement}>
        <input name="title" type="text" placeholder="Titre du logement" className="border p-2 rounded w-full mb-3" value={formData.title} onChange={handleChange} required />
        <input name="address" type="text" placeholder="Adresse" className="border p-2 rounded w-full mb-3" value={formData.address} onChange={handleChange} required />
        <textarea name="description" placeholder="Description" className="border p-2 rounded w-full mb-3" value={formData.description} onChange={handleChange} required />
        <input name="price" type="number" placeholder="Prix par nuit (en GNF)" className="border p-2 rounded w-full mb-3" value={formData.price} onChange={handleChange} required />
        <input name="equipements" type="text" placeholder="Équipements (séparés par une virgule)" className="border p-2 rounded w-full mb-3" value={formData.equipements} onChange={handleChange} />
        
        {/* Card pour l'upload d'image */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Photos du logement</label>
          <div
            className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md cursor-pointer hover:border-blue-500"
            onClick={() => fileInputRef.current && fileInputRef.current.click()}
          >
            {imagePreviews.length > 0 ? (
              <div className="relative grid grid-cols-3 gap-2">
                {imagePreviews.map((preview, index) => (
                  <img key={index} src={preview} alt={`Aperçu ${index + 1}`} className="h-24 w-full rounded-md object-cover" />
                ))}
                <button
                  type="button"
                  onClick={handleRemoveAllImages}
                  className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full p-1 leading-none hover:bg-red-700 focus:outline-none"
                  aria-label="Supprimer l'image"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            ) : (
              <div className="space-y-1 text-center">
                <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <p className="text-sm text-gray-600">Cliquez pour choisir une ou plusieurs images</p>
                <p className="text-xs text-gray-500">PNG, JPG, GIF</p>
              </div>
            )}
          </div>
          <input ref={fileInputRef} type="file" accept="image/*" className="sr-only" onChange={handleImageChange} multiple />
        </div>

        <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:bg-blue-400">
          {loading ? 'Ajout en cours...' : 'Ajouter'}
        </button>
      </form>
    </div>
  );
};

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchUsers = useCallback(async () => {
      setLoading(true);
      setError('');
      try {
        const res = await axiosInstance.get('/users');
        const data = res.data;
        setUsers(data);
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'Erreur lors de la récupération des utilisateurs.');
      } finally {
        setLoading(false);
      }
    },
    [] // token is handled by axiosInstance
  );

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleRoleChange = async (userId, newRole) => {
    try {
      await axiosInstance.put(`/users/${userId}/role`, { role: newRole });
      // Refresh the user list to show the change
      fetchUsers();
    } catch (err) {
      alert(`Erreur : ${err.response?.data?.message || err.message}`); // Utilisez une notification plus sophistiquée dans une vraie application
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow mb-8">
      <h2 className="text-xl font-semibold mb-4">Gestion des utilisateurs</h2>
      {loading && <p>Chargement des utilisateurs...</p>}
      {error && <div className="text-red-600 mb-2">{error}</div>}
      {!loading && !error && (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nom</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rôle</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {users.map(user => (
                <tr key={user._id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.nom}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.role === 'admin' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    {user.role === 'user' ? (
                      <button onClick={() => handleRoleChange(user._id, 'admin')} className="text-indigo-600 hover:text-indigo-900">
                        Promouvoir Admin
                      </button>
                    ) : (
                      <button onClick={() => handleRoleChange(user._id, 'user')} className="text-red-600 hover:text-red-900">
                        Rétrograder Utilisateur
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const Admin = () => {
  const [stats, setStats] = useState({
    users: '--',
    logements: '--',
    reservations: '--',
    annonces: '--',
    destinations: '--'
  });
  const [loading, setLoading] = useState(true);
  const [statsError, setStatsError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Le token est déjà géré par l'intercepteur axios
        const res = await axiosInstance.get('/dashboard/stats');
        const data = res.data;
        setStats(data);
      } catch (err) {
        // Si le token est expiré, l'intercepteur redirigera.
        // Sinon, on affiche l'erreur.
        setStatsError(err.response?.data?.message || err.message || 'Erreur de chargement des statistiques.');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="max-w-3xl mx-auto pt-24 pb-24 px-4 page-background">
      <h1 className="text-3xl font-bold mb-6 text-center">Espace Administrateur</h1>
      
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-center">Aperçu du Tableau de bord</h2>
        {statsError && <p className="text-center text-red-500 mb-4">{statsError}</p>}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
          <div className="bg-white p-6 rounded shadow text-center">
            <h2 className="text-lg font-semibold mb-2">Destinations</h2>
            <p className="text-3xl font-bold text-yellow-600">{loading ? '...' : stats.destinations}</p>
          </div>
        </div>
      </div>

      <p className="mb-4 text-center">Bienvenue sur la page d’administration. Ajoutez, modifiez ou supprimez des contenus ici.</p>
      <AnnonceForm />
      <LogementForm />
      <DestinationForm />
      <UserManagement />
      {/* D'autres sections d'administration pourront être ajoutées ici */}
    </div>
  );
}

export default Admin;
