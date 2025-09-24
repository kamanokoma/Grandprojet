const express = require('express');
const router = express.Router();
const User = require('../models/User');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const nodemailer = require('nodemailer');

// Route pour demander la réinitialisation
router.post('/forgot', async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      // Pour des raisons de sécurité, ne pas révéler si l'email existe ou non.
      return res.json({ message: "Si un compte avec cet email existe, un lien de réinitialisation a été envoyé." });
    }

    const token = crypto.randomBytes(32).toString('hex');
    user.resetPasswordToken = token;
    user.resetPasswordExpires = Date.now() + 3600000; // 1 heure
    await user.save();

    // Envoi du mail (ici console.log pour dev)
    const resetLink = `http://localhost:5173/reset-password/${token}`;
    console.log(`Lien de réinitialisation pour ${email} : ${resetLink}`);
    // TODO: En production, utiliser nodemailer pour envoyer le mail
    res.json({ message: "Si un compte avec cet email existe, un lien de réinitialisation a été envoyé." });
  } catch (error) {
    console.error("Erreur lors de la demande de réinitialisation:", error);
    res.status(500).json({ message: "Erreur serveur." });
  }
});

// Route pour réinitialiser le mot de passe
router.post('/reset/:token', async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;
  try {
    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: Date.now() }
    });

    if (!user) return res.status(400).json({ message: "Lien expiré ou invalide" });

    user.password = await bcrypt.hash(password, 10);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    res.json({ message: "Mot de passe réinitialisé avec succès" });
  } catch (error) {
    console.error("Erreur lors de la réinitialisation du mot de passe:", error);
    res.status(500).json({ message: "Erreur serveur." });
  }
});

module.exports = router;
