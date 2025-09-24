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

// Coordonnées approximatives pour les régions de la Guinée
const regionCoordinates = {
  'Basse-Côte': [9.7833, -13.7],
  'Fouta-Djalon': [11.3167, -12.2833],
  'Haute-Guinée': [10.5, -9.5],
  'Guinée forestière': [8.5, -9.0],
  'Conakry': [9.5379, -13.6772],
  'Kindia': [10.058, -12.858],
  'Boké': [11.0833, -14.3],
  'Labé': [11.3167, -12.2833],
  'Kankan': [10.3854, -9.3078],
  'N’Zérékoré': [7.75, -8.8167],
  'Faranah': [10.043, -10.745],
  'Mamou': [10.376, -12.088]
};

const DestinationDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    const fetchDestination = async () => {
      try {
        const res = await axiosInstance.get(`/destinations/${id}`);
        const data = res.data;
        setDestination(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Destination non trouvée');
      } finally {
        setLoading(false);
      }
    };

    fetchDestination();
  }, [id]);

  if (loading) {
    return <div className="text-center py-20">Chargement...</div>;
  }

  if (error || !destination) {
    return (
      <div className="max-w-5xl mx-auto p-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Destination non trouvée</h1>
        <p className="text-lg text-gray-600 mb-8">Désolé, la destination que vous cherchez n'existe pas.</p>
        <Link to="/destinations" className="bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700">
          Retour à toutes les destinations
        </Link>
      </div>
    );
  }

  const handleReserveClick = () => {
    // On navigue vers la page de réservation en passant les infos via les paramètres d'URL.
    navigate(`/reservation?type=destination&id=${destination._id}`);
  };

  const images = destination.images && destination.images.length > 0 ? destination.images : [];
  // Coordonnées par défaut si la région n'est pas trouvée (Centre de la Guinée)
  const mapPosition = regionCoordinates[destination.region.trim()] || [9.9456, -9.6966];

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{destination.title}</h1>
        <p className="text-md text-gray-600">{destination.region}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Colonne principale avec les détails */}
        <div className="md:col-span-2">
          {/* --- Galerie d'images --- */}
          <div className="mb-6">
            <img 
              src={images[selectedImageIndex] || 'https://via.placeholder.com/800x400?text=Image+non+disponible'} 
              alt={destination.title} 
              className="w-full h-96 object-cover rounded-lg shadow-lg"
            />
            {images.length > 1 && (
              <div className="grid grid-cols-5 gap-2 mt-4">
                {images.map((img, index) => (
                  <img key={index} src={img} alt={`Thumbnail ${index + 1}`} onClick={() => setSelectedImageIndex(index)} className={`w-full h-20 object-cover rounded-md cursor-pointer border-2 ${selectedImageIndex === index ? 'border-blue-500' : 'border-transparent'}`} />
                ))}
              </div>
            )}
          </div>

          <p className="text-lg text-gray-700 leading-relaxed">{destination.description}</p>

          {/* --- Section Carte --- */}
          <div className="my-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b pb-2">Localisation</h2>
            <div className="h-96 w-full rounded-lg overflow-hidden shadow-md">
              <MapContainer center={mapPosition} zoom={8} scrollWheelZoom={false} className="h-full w-full">
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                />
                <Marker position={mapPosition}>
                  <Popup>{destination.title} - {destination.region}</Popup>
                </Marker>
              </MapContainer>
            </div>
          </div>
        </div>

        {/* Colonne latérale pour la réservation */}
        <div className="md:col-span-1">
          <div className="sticky top-24 bg-white p-6 rounded-lg shadow-lg border">
            <p className="text-2xl font-bold text-gray-800 mb-4">
              Planifier un séjour
            </p>
            <p className="text-sm text-gray-600 mb-4">
              Intéressé par cette destination ? Contactez-nous pour organiser votre voyage sur mesure.
            </p>
            <button onClick={handleReserveClick} className="w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-300">
              Réserver un séjour
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetailPage;