const jwt = require('jsonwebtoken');

module.exports = function(req, res, next) {
  // Récupérer le token depuis l'en-tête Authorization
  const authHeader = req.header('Authorization');

  // Vérifier si le token n'est pas fourni ou n'a pas le bon format
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Accès refusé. Aucun token fourni.' });
  }

  try {
    // Vérifier le token (on s'attend au format "Bearer TOKEN")
    const token = authHeader.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'Accès refusé. Format du token invalide.' });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.user; // Ajouter l'utilisateur du payload à l'objet de la requête
    next(); // Passer au middleware ou au gestionnaire de route suivant
  } catch (err) {
    // Log de l'erreur pour le débogage côté serveur
    console.error("Erreur d'authentification:", err.message);
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token expiré. Veuillez vous reconnecter.' });
    }
    // Pour les autres erreurs, on reste générique pour des raisons de sécurité,
    // mais le log serveur aidera au débogage.
    res.status(401).json({ message: 'Token invalide.' });
  }
};
