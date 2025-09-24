// src/components/PopularDestinationCard.jsx
import React from 'react';

const PopularDestinationCard = ({ title, description }) => (
  <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-4">
    <h3 className="text-lg font-semibold mb-2">{title}</h3>
    <p className="text-sm text-gray-600">{description}</p>
  </div>
);

export default PopularDestinationCard;
