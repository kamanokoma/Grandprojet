const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth'); // Assurez-vous que le chemin est correct
const isAdmin = require('../middleware/isAdmin'); // Middleware à créer pour vérifier le rôle admin

// Importer les modèles nécessaires.
// Note : Ces chemins supposent que les modèles User et Reservation existent.
const User = require('../models/User');
const Logement = require('../models/Logement');
const Reservation = require('../models/Reservation');
const Annonce = require('../models/Annonce');
const Destination = require('../models/Destination');

// @route   GET api/dashboard/stats
// @desc    Récupérer les statistiques pour le tableau de bord
// @access  Private (devrait être sécurisé pour les administrateurs)
router.get('/stats', auth, isAdmin, async (req, res) => {
  try {
    // Fonction utilitaire pour compter les documents de manière sécurisée
    const safeCount = async (model) => {
      // Vérifie si le modèle est valide et a la méthode countDocuments
      if (model && typeof model.countDocuments === 'function') {
        return model.countDocuments();
      }
      // Si le modèle n'est pas valide, on logue un avertissement et on retourne 0.
      // Cela évite que tout le dashboard ne plante si un modèle est manquant.
      console.warn(`Avertissement: Un modèle (${model ? model.modelName || 'Nom inconnu' : 'inconnu'}) n'a pas pu être chargé pour les statistiques. Compteur initialisé à 0.`);
      return 0;
    };

    // Utilisation de Promise.all pour exécuter les requêtes en parallèle
    const [userCount, logementCount, reservationCount, annonceCount, destinationCount] = await Promise.all([
      safeCount(User),
      safeCount(Logement),
      safeCount(Reservation),
      safeCount(Annonce),
      safeCount(Destination)
    ]);

    res.json({
      users: userCount,
      logements: logementCount,
      reservations: reservationCount,
      annonces: annonceCount,
      destinations: destinationCount
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Erreur Serveur');
  }
});

module.exports = router;