import React from 'react';
import { Link } from 'react-router-dom';
import Destinations from '../pages/Destinations';

const DestinationCard = ({ destination }) => {
  // Utilise la première image si disponible, sinon une image par défaut
  const imageUrl = destination.images && destination.images.length > 0
    ? destination.images[0]
    : 'https://via.placeholder.com/400x300?text=Image+non+disponible';

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
      <Link to={`/destinations/${destination._id}`}>
        <img src={imageUrl} alt={destination} className="w-full h-48 object-cover" />
      </Link>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">{Destinations}</h3>
        <p className="text-sm text-gray-600 mb-4">{destination.region}</p>
        <Link to={`/destinations/${destination._id}`} className="text-blue-600 hover:text-blue-800 font-semibold">
          Voir les détails
        </Link>
      </div>
    </div>
  );
};

export default DestinationCard;