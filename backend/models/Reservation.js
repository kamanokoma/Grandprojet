const mongoose = require('mongoose');

const ReservationSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  email: { type: String, required: true },
  // Le sujet de la réservation (ex: "Maison vue sur mer", "Voyage à Fouta-Djalon")
  subject: { type: String, required: true },
  // Le type de réservation pour savoir quelle collection lier
  type: {
    type: String,
    enum: ['logement', 'destination'],
    required: true
  },
  // Lien vers l'entité spécifique, l'un des deux est requis en fonction du type
  logement: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Logement',
    required: function() { return this.type === 'logement'; } // Requis seulement si le type est 'logement'
  },
  destination: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Destination',
    required: function() { return this.type === 'destination'; } // Requis seulement si le type est 'destination'
  },
  dateDebut: { type: Date, required: true },
  dateFin: { type: Date, required: true },
  personnes: { type: Number, required: true },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Reservation', ReservationSchema);
