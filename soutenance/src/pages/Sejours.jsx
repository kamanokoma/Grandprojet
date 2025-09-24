import React from 'react';

export default function Sejours() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded shadow-lg text-center max-w-2xl">
        <h1 className="text-3xl font-bold text-teal-700 mb-4">Séjours</h1>
        <p className="text-lg text-gray-700 mb-6">
          Découvrez nos séjours sur mesure pour tous les goûts : vacances en famille, escapades romantiques, séjours d’affaires ou aventures entre amis.
        </p>
        <ul className="list-disc list-inside text-left text-gray-600 mx-auto max-w-md">
          <li>Hébergements confortables et variés</li>
          <li>Activités et excursions organisées</li>
          <li>Assistance et conseils personnalisés</li>
        </ul>
      </div>
    </div>
  );
}

