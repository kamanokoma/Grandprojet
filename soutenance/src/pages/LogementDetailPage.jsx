import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import axiosInstance from '../api/axiosInstance';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Correction pour l'icône du marqueur qui peut ne pas s'afficher
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const LogementDetailPage = () => {
  const { id } = useParams(); // Récupère l'ID depuis l'URL (ex: /logement/123)
  const [logement, setLogement] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchLogement = async () => {
      try {
        const res = await axiosInstance.get(`/logements/${id}`);
        const data = res.data;
        setLogement(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Logement non trouvé');
      } finally {
        setLoading(false);
      }
    };

    fetchLogement();
  }, [id]);

  if (loading) {
    return <div className="text-center py-20">Chargement...</div>;
  }

  // Si une erreur s'est produite ou si le logement n'est pas trouvé après le chargement
  if (error || !logement) {
    return (
      <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Logement non trouvé
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Désolé, le logement que vous cherchez n'existe pas ou l'URL est incorrecte.
        </p>
        <Link 
          to="/logements" 
          className="bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-300">
          Retour à tous les logements
        </Link>
      </div>
    );
  }

  // Coordonnées par défaut si non spécifiées (Centre de la Guinée)
  const mapPosition = logement.location?.coordinates?.lat
    ? [logement.location.coordinates.lat, logement.location.coordinates.lng]
    : [9.9456, -9.6966];

  const images = logement.images && logement.images.length > 0 ? logement.images : (logement.image ? [logement.image] : []);

  const handleReserveClick = () => {
    // On navigue vers la page de réservation en passant l'ID du logement
    // via les paramètres d'URL pour plus de robustesse.
    navigate(`/reservation?type=logement&id=${logement._id}`);
  };

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8">
      {/* --- Section Image et Titre --- */}
      <div className="mb-8">
        {/* On utilise 'title' en priorité, et 'nom' comme solution de secours */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{logement || logement.nom}</h1>
        <p className="text-md text-gray-600">{logement.location?.address}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Colonne principale avec les détails */}
        <div className="md:col-span-2">
          {/* --- Galerie d'images --- */}
          <div className="mb-6">
            <img 
              src={images[selectedImageIndex] || 'https://via.placeholder.com/800x400?text=Image+non+disponible'} 
              alt={logement || logement.nom} 
              className="w-full h-96 object-cover rounded-lg shadow-lg"
            />
            {images.length > 1 && (
              <div className="grid grid-cols-5 gap-2 mt-4">
                {images.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt={`Thumbnail ${index + 1}`}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`w-full h-20 object-cover rounded-md cursor-pointer border-2 ${selectedImageIndex === index ? 'border-blue-500' : 'border-transparent'}`}
                  />
                ))}
              </div>
            )}
          </div>

          <p className="text-lg text-gray-700 leading-relaxed">{logement.description}</p>

          {/* --- Section Équipements --- */}
          {logement.equipements && logement.equipements.length > 0 && (<div className="my-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b pb-2">Équipements</h2>
            <ul className="flex flex-wrap gap-3 list-none p-0">
              {logement.equipements.map((item, index) => (
                <li key={index} className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
                  {item}
                </li>
              ))}
            </ul>
          </div>)}

          {/* --- Section Avis (à implémenter) --- */}
          <div className="my-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b pb-2">Avis des voyageurs</h2>
            <p className="text-gray-600 italic">La section des avis sera bientôt disponible.</p>
          </div>

          {/* --- Section Carte --- */}
          <div className="my-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b pb-2">Localisation</h2>
            <div className="h-96 w-full rounded-lg overflow-hidden shadow-md">
              <MapContainer center={mapPosition} zoom={13} scrollWheelZoom={false} className="h-full w-full">
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                />
                {logement.location?.coordinates?.lat && (
                  <Marker position={mapPosition}>
                    <Popup>{logement.title}</Popup>
                  </Marker>
                )}
              </MapContainer>
            </div>
          </div>
        </div>

        {/* Colonne latérale pour la réservation */}
        <div className="md:col-span-1">
          <div className="sticky top-24 bg-white p-6 rounded-lg shadow-lg border">
            <p className="text-2xl font-bold text-gray-800 mb-4">
              {/* On rend le prix robuste pour gérer les anciens et nouveaux formats */}
              {(logement.price || logement.prix || 0).toLocaleString('fr-FR')} GNF <span className="text-lg font-normal text-gray-600">/ nuit</span>
            </p>
            <button onClick={handleReserveClick} className="w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-300">
              Réserver
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogementDetailPage;