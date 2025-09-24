const express = require('express');
const router = express.Router();
const Logement = require('../models/Logement');
const auth = require('../middleware/auth'); // Importez le middleware d'authentification
const isAdmin = require('../middleware/isAdmin'); // Importez le middleware administrateur
const upload = require('../middleware/upload');

// Récupérer tous les logements
router.get('/', async (req, res) => {
  const limit = req.query.limit ? parseInt(req.query.limit) : 0;
  try {
    let query = Logement.find();
    if (limit > 0) {
      query = query.limit(limit);
    }
    const logements = await query;
    res.json(logements);
  } catch (err) {
    res.status(500).json({
      message: "Erreur lors de la récupération des logements.",
      error: err.message
    });
  }
});

// Récupérer un logement par son ID
router.get('/:id', async (req, res) => {
  try {
    const logement = await Logement.findById(req.params.id);
    if (!logement) {
      return res.status(404).json({ message: 'Logement non trouvé' });
    }
    res.json(logement);
  } catch (err) {
    // Si l'ID n'est pas un format valide pour MongoDB, findById peut échouer
    res.status(500).json({ message: 'Erreur du serveur ou ID invalide' });
  }
});


// Ajouter un logement (version améliorée)
router.post('/', auth, isAdmin, upload.array('images', 10), async (req, res) => {
  try {
    const { title, description, price, address, equipements } = req.body;

    // Gérer les images uploadées
    const images = req.files ? req.files.map(file => `${req.protocol}://${req.get('host')}/uploads/${file.filename}`) : [];

    // Gérer les équipements (qui arrivent souvent comme une chaîne JSON)
    const equipementsArray = typeof equipements === 'string' ? JSON.parse(equipements) : equipements;

    const logement = new Logement({
      title,
      description,
      price,
      images,
      equipements: equipementsArray,
      location: {
        address: address
        // Vous pourriez ajouter lat/lng ici plus tard
      }
    });
    const newLogement = await logement.save();
    res.status(201).json(newLogement);
  } catch (err) {
    res.status(400).json({ message: "Erreur lors de la création du logement", error: err.message });
  }
});

// Supprimer un logement par son ID
router.delete('/:id', auth, isAdmin, async (req, res) => {
  try {
    const logement = await Logement.findByIdAndDelete(req.params.id);
    if (!logement) {
      return res.status(404).json({ message: 'Logement non trouvé' });
    }
    res.json({ message: 'Logement supprimé avec succès' });
  } catch (err) {
    // Si l'ID n'est pas un format valide pour MongoDB, findByIdAndDelete peut échouer
    res.status(500).json({
      message: 'Erreur lors de la suppression du logement.',
      error: err.message
    });
  }
});

module.exports = router;
