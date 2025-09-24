const express = require('express');
const router = express.Router();
const Destination = require('../models/Destination');
const auth = require('../middleware/auth');
const isAdmin = require('../middleware/isAdmin');
const upload = require('../middleware/upload');

// GET: Récupérer toutes les destinations
router.get('/', async (req, res) => {
  const limit = req.query.limit ? parseInt(req.query.limit) : 0;
  try {
    let query = Destination.find();
    if (limit > 0) {
      query = query.limit(limit);
    }
    const destinations = await query;
    res.json(destinations);
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la récupération des destinations.", error: err.message });
  }
});

// GET: Récupérer une destination par son ID
router.get('/:id', async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id);
    if (!destination) {
      return res.status(404).json({ message: 'Destination non trouvée' });
    }
    res.json(destination);
  } catch (err) {
    res.status(500).json({ message: 'Erreur du serveur ou ID invalide' });
  }
});

// POST: Ajouter une nouvelle destination (Admin seulement)
router.post('/', auth, isAdmin, upload.array('images', 10), async (req, res) => {
  try {
    // On lit les champs du formulaire depuis req.body
    const { title, region, description } = req.body;

    // On vérifie que les champs requis sont bien présents
    if (!title || !region || !description) {
      return res.status(400).json({ message: 'Veuillez fournir un titre, une région et une description.' });
    }

    // On traite les images envoyées par le middleware 'upload'
    const images = req.files ? req.files.map(file => `${req.protocol}://${req.get('host')}/uploads/${file.filename}`) : [];

    const newDestination = new Destination({
      title,
      region,
      description,
      images
    });

    const savedDestination = await newDestination.save();
    res.status(201).json(savedDestination);
  } catch (err) {
    // On ajoute un log côté serveur pour un meilleur débogage
    console.error("Erreur lors de la création de la destination:", err);
    res.status(400).json({ message: "Une erreur est survenue lors de la création de la destination.", error: err.message });
  }
});

// DELETE: Supprimer une destination (Admin seulement)
router.delete('/:id', auth, isAdmin, async (req, res) => {
  try {
    const destination = await Destination.findByIdAndDelete(req.params.id);
    if (!destination) {
      return res.status(404).json({ message: 'Destination non trouvée' });
    }
    res.json({ message: 'Destination supprimée avec succès' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur lors de la suppression de la destination.', error: err.message });
  }
});

module.exports = router;