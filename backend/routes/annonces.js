const express = require('express');
const router = express.Router();
const Annonce = require('../models/Annonce');
const auth = require('../middleware/auth');
const isAdmin = require('../middleware/isAdmin'); // Assurez-vous que ce middleware existe

// @route   GET api/annonces
// @desc    Récupérer toutes les annonces
// @access  Public
router.get('/', async (req, res) => {
  try {
    // On trie par date décroissante pour avoir les plus récentes en premier
    const annonces = await Annonce.find().sort({ date: -1 });
    res.json(annonces);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Erreur Serveur');
  }
});

// @route   POST api/annonces
// @desc    Créer une annonce
// @access  Private (devrait être sécurisé pour les administrateurs)
router.post('/', auth, isAdmin, async (req, res) => {
  try {
    const { titre, contenu } = req.body;
    const nouvelleAnnonce = new Annonce({ titre, contenu });
    const annonce = await nouvelleAnnonce.save();
    res.status(201).json(annonce);
  } catch (err) {
    console.error(err.message);
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;