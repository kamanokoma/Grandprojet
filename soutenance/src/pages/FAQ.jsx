import React from 'react';

const FAQ = () => {
  return (
    <div className="max-w-4xl mx-auto pt-24 pb-24 px-4">
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">Foire Aux Questions (FAQ)</h1>
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-blue-700 mb-2">Comment puis-je réserver un logement ?</h2>
          <p className="text-gray-700">
            Pour réserver, allez sur la page du logement ou de la destination qui vous intéresse et cliquez sur le bouton "Réserver". Vous serez ensuite guidé à travers le processus de réservation.
          </p>
        </div>
        {/* Ajoutez d'autres questions et réponses ici */}
      </div>
    </div>
  );
};

export default FAQ;