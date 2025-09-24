import React from 'react';

export default function PolitiqueConfidentialite() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 py-10">
      <div className="bg-white p-8 rounded shadow-lg text-center max-w-2xl">
        <h1 className="text-3xl font-bold text-blue-700 mb-4">Politique de Confidentialité</h1>
        <p className="text-lg text-gray-700 mb-6">Notre politique de confidentialité explique comment nous collectons, utilisons et protégeons vos données personnelles.</p>
  <p className="text-lg text-gray-700 mb-6">Nous collectons vos données personnelles uniquement pour la gestion des réservations et l’amélioration de nos services.<br/><br/>
Les informations recueillies (nom, email, téléphone) sont confidentielles et ne sont jamais partagées avec des tiers.<br/><br/>
Vous pouvez demander la suppression de vos données à tout moment en nous contactant à l’adresse : contact@rapvol.com</p>
      </div>
    </div>
  );
}
