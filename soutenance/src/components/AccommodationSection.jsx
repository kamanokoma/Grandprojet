// src/components/AccommodationSection.jsx
import React from 'react';

const accommodations = [
  {
    name: "Maison entière",
    image: "/assets/maison1.jpg",
    link: "/logements/maison",
  },
  {
    name: "Appartement",
    image: "/assets/appartement.jpg",
    link: "/logements/appartement",
  },
  {
    name: "Studio",
    image: "/assets/studio.jpg",
    link: "/logements/studio",
  },
];

const AccommodationSection = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">Type de logement</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {accommodations.map((item) => (
          <div key={item.name} className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
            <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
            <div className="p-4 flex flex-col justify-between h-[150px]">
              <h3 className="text-lg font-semibold mb-2">{item.name}</h3>
              <a
                href={item.link}
                className="mt-auto inline-block bg-teal-500 text-white px-4 py-2 rounded hover:bg-teal-600 text-sm text-center"
              >
                Voir plus
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AccommodationSection;
