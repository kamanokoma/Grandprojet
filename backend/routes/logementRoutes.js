const express = require('express');
const router = express.Router();
const Logement = require('../models/Logement');

/**
 * @route   GET /api/logements/:id
 * @desc    Récupérer les détails d'un logement spécifique
 * @access  Public
 */
router.get('/:id', async (req, res) => {
  try {
    const logement = await Logement.findById(req.params.id);
    // Si vous avez des avis : .populate('reviews');

    if (!logement) {
      return res.status(404).json({ message: 'Logement non trouvé.' });
    }

    res.json(logement);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur du serveur.' });
  }
});

// Ajoutez ici d'autres routes pour les logements (créer, lister, etc.)

module.exports = router;