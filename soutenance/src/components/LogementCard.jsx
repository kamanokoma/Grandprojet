import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const LogementCard = ({ logement }) => {
  const { t } = useTranslation();
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
      {/* Utilise la première image du tableau, avec une image par défaut si le tableau est vide ou n'existe pas */}
      <img 
        src={(logement.images && logement.images[0]) || logement.image || 'https://via.placeholder.com/400x224.png?text=Image+non+disponible'} 
        alt={logement.title || logement.nom} 
        className="w-full h-56 object-cover" 
      />
      <div className="p-6">
        {/* Utilise 'title' qui vient de l'API, avec 'nom' comme solution de secours */}
        <h3 className="text-xl font-bold text-gray-800 mb-2">{logement.title || logement.nom}</h3>
        <p className="text-gray-600 mb-4 line-clamp-2">{logement.description}</p>
        <div className="flex justify-between items-center">
          {/* Utilise 'price' et formate le nombre en GNF */}
          <span className="text-lg font-semibold text-blue-600">{(logement.price || logement.prix || 0).toLocaleString('fr-FR')} GNF / nuit</span>
          <Link 
            to={`/logement/${logement._id}`} // Correction du chemin vers la page de détail
            className="bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-300"
          >
            {t('Voir détail')}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LogementCard;