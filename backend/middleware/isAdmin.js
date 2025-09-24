const User = require('../models/User');

/**
 * Middleware pour vérifier si l'utilisateur est un administrateur.
 * Doit être utilisé APRÈS le middleware d'authentification `auth`.
 */
const isAdmin = async (req, res, next) => {
  try {
    // Le middleware 'auth' devrait avoir déjà ajouté req.user
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: 'Non autorisé, token manquant ou invalide.' });
    }

    const user = await User.findById(req.user.id);

    if (user && user.role === 'admin') {
      next(); // L'utilisateur est un admin, on continue
    } else {
      res.status(403).json({ message: 'Accès refusé. Droits administrateur requis.' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur lors de la vérification des droits administrateur.' });
  }
};

module.exports = isAdmin;
