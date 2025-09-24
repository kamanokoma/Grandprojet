const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

// Enregistrer un contact
router.post('/', async (req, res) => {
  try {
    const contact = new Contact(req.body);
    const savedContact = await contact.save();
    res.status(201).json(savedContact);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
