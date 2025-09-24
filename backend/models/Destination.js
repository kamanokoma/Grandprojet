const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  region: {
    type: String,
    required: true, // ex: Fouta-Djalon, Basse-Côte
  },
  images: {
    type: [String], // Tableau d'URLs d'images
    required: true,
  },
  // Vous pourrez ajouter d'autres champs plus tard, comme 'attractions', 'meilleureSaison', etc.
}, { timestamps: true });

module.exports = mongoose.model('Destination', destinationSchema);