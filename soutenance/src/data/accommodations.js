// Exemple de logements pour développement local

// 1. Importez vos images ici. Assurez-vous que les chemins sont corrects.
import appartement2Img from '../assets/appartement2.jpg';
import appartementImg from '../assets/Appartement.jpg';
import maison1Img from '../assets/maison1.jpg';
import chambreImg from '../assets/chambre.jpg';
import chambre2Img from '../assets/chambre2.jpg';

const accommodations = [
  {
    id: 1,
    slug: "appartement-cosy-centre-ville",
    nom: "Appartement Cosy Centre-ville",
    adresse: "12 rue de la Paix, Paris",
    description: "Un appartement lumineux et moderne au cœur de Paris.",
    prix: "120€ / nuit",
    image: appartement2Img, // 2. Utilisez la variable importée
    type: "Appartement",
    gallery: [appartement2Img, appartementImg],
    location: { lat: 48.8566, lng: 2.3522 },
    equipements: ["Wi-Fi", "Cuisine", "TV"],
    notes: [{ auteur: "Jean", commentaire: "Super séjour!", stars: 5 }]
  },
  {
    id: 2,
    slug: "villa-bord-de-mer-nice",
    nom: "Villa Bord de Mer",
    adresse: "Plage des Sables, Nice",
    description: "Villa spacieuse avec vue sur la mer et piscine privée.",
    prix: "350€ / nuit",
    image: maison1Img, // 2. Utilisez la variable importée
    type: "Villa",
    // Correction: 'maison.jpg' n'a pas été trouvé. Remplacé par 'maison1.jpg' pour corriger l'erreur.
    gallery: [maison1Img, maison1Img],
    location: { lat: 43.7102, lng: 7.2620 },
    equipements: ["Piscine", "Wi-Fi", "Jardin"],
    notes: [{ auteur: "Marie", commentaire: "Magnifique!", stars: 5 }]
  },
  {
    id: 3,
    slug: "chambre-hote-marrakech",
    nom: "Chambre d'hôte Marrakech",
    adresse: "Riad El Fna, Marrakech",
    description: "Chambre traditionnelle dans un riad marocain.",
    prix: "60€ / nuit",
    image: chambreImg, // 2. Utilisez la variable importée
    type: "Chambre",
    gallery: [chambreImg, chambre2Img],
    location: { lat: 31.6295, lng: -7.9811 },
    equipements: ["Wi-Fi", "Petit-déjeuner"],
    notes: [{ auteur: "Ali", commentaire: "Très authentique.", stars: 4 }]
  }
];
export default accommodations;
