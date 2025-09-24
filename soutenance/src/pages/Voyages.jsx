import React from 'react';

export default function Voyages() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded shadow-lg text-center max-w-2xl">
        <h1 className="text-3xl font-bold text-purple-700 mb-4">Voyages</h1>
        <p className="text-lg text-gray-700 mb-6">
          Partez à la découverte de la Guinée et d’ailleurs grâce à nos offres de voyages organisés : circuits touristiques, séjours culturels, aventures nature et plus encore.
        </p>
        <ul className="list-disc list-inside text-left text-gray-600 mx-auto max-w-md">
          <li>Destinations variées et authentiques</li>
          <li>Guides professionnels et passionnés</li>
          <li>Expériences inoubliables garanties</li>
        </ul>
      </div>
    </div>
  );
}
