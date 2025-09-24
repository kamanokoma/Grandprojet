const mongoose = require('mongoose');

const logementSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  images: {
    type: [String],
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  equipements: {
    type: [String],
  },
  location: {
    address: String,
    coordinates: { // Pour la carte
      lat: Number,
      lng: Number
    }
  },
  // Vous pouvez ajouter les avis plus tard ici
  // reviews: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Review' }]
}, { timestamps: true });

module.exports = mongoose.model('Logement', logementSchema);