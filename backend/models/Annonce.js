const mongoose = require('mongoose');

const AnnonceSchema = new mongoose.Schema({
  titre: {
    type: String,
    required: [true, 'Le titre est requis'],
    trim: true
  },
  contenu: {
    type: String,
    required: [true, 'Le contenu est requis']
  },
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Annonce', AnnonceSchema);