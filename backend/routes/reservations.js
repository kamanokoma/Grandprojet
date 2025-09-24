const express = require('express');
const router = express.Router();
const Reservation = require('../models/Reservation');

// Enregistrer une réservation
router.post('/', async (req, res) => {
  try {
    const reservation = new Reservation(req.body);
    const savedReservation = await reservation.save();
    res.status(201).json(savedReservation);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
