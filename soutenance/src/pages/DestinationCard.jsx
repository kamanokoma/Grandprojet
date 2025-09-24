import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const DestinationCard = ({ destination }) => {
  // Utilise la première image du tableau, avec une image par défaut si non disponible
  const imageUrl = (destination.images && destination.images[0])
    ? destination.images[0]
    : 'https://via.placeholder.com/400x224.png?text=Destination';

  const { t } = useTranslation();
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
      <img src={imageUrl} alt={destination.title} className="w-full h-56 object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-1">{destination.title}</h3>
        <p className="text-sm font-semibold text-blue-600 mb-2">{destination.region}</p>
        <p className="text-gray-600 mb-4 line-clamp-3">{destination.description}</p>
        <div className="text-right">
          <Link
            to={`/destinations/${destination._id}`}
            className="bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-300"
          >
            {t('destinationCard.explore')}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;