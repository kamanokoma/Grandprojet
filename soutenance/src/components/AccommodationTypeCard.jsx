// src/components/AccommodationTypeCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const slugMap = {
  'Maison': 'maison',
  'Appartement luxueux': 'appartement',
  'Chambres': 'chambres',
};

const AccommodationTypeCard = ({ title, description }) => (
  <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-4">
    <h3 className="text-lg font-semibold mb-2">{title}</h3>
    <p className="text-sm text-gray-600 mb-4">{description}</p>
    <Link
      to={`/accommodation/${slugMap[title]}`}
      className="inline-block px-4 py-2 bg-teal-500 text-white rounded hover:bg-teal-600"
    >
      Voir plus
    </Link>
  </div>
);

export default AccommodationTypeCard;
