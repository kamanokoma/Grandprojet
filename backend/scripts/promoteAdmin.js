// Charge les variables d'environnement (comme MONGO_URI) depuis le fichier .env
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const User = require('../models/User');

// --- CONFIGURATION ---
// ▼▼▼ MODIFIEZ CETTE LIGNE ▼▼▼
// Mettez ici l'email de l'utilisateur que vous voulez rendre admin.
// Cet utilisateur doit déjà être inscrit sur votre site !
const ADMIN_EMAIL = 'kamanokoma521@gmail.com';
// ▲▲▲ MODIFIEZ CETTE LIGNE ▲▲▲
// ---------------------

const promoteUser = async () => {
  if (!process.env.MONGO_URI) {
    console.error("❌ Erreur : La variable MONGO_URI n'est pas définie dans votre fichier .env");
    return 1; // Code de sortie pour une erreur
  }

  if (ADMIN_EMAIL === 'votre.email@example.com' || !ADMIN_EMAIL) {
    console.error("❌ Erreur : Veuillez modifier le script pour y mettre votre propre email.");
    return 1;
  }

  try {
    console.log('⏳ Connexion à la base de données...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connecté à MongoDB.');

    console.log(`🔎 Mise à jour du rôle pour l'utilisateur : ${ADMIN_EMAIL}`);
    
    // On utilise findOneAndUpdate pour trouver et modifier en une seule opération.
    // `new: false` nous retourne l'état de l'utilisateur *avant* la modification.
    const userBeforeUpdate = await User.findOneAndUpdate(
      { email: ADMIN_EMAIL },
      { $set: { role: 'admin' } },
      { new: false } // Important: retourne le document AVANT la mise à jour
    );

    if (!userBeforeUpdate) {
      console.error(`❌ Erreur : Aucun utilisateur trouvé avec l'email "${ADMIN_EMAIL}".`);
      console.log('👉 Assurez-vous que vous vous êtes bien inscrit sur le site avec cet email avant de lancer le script.');
    } else if (userBeforeUpdate.role === 'admin') {
      console.log(`👍 L'utilisateur "${ADMIN_EMAIL}" est déjà un administrateur.`);
    } else {
      console.log(`🎉 Succès ! L'utilisateur "${ADMIN_EMAIL}" a maintenant le rôle d'administrateur.`);
    }

  } catch (error) {
    console.error("❌ Une erreur est survenue lors de l'exécution du script :", error.message);
    return 1;
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Déconnecté de MongoDB.');
  }
  return 0; // Code de sortie pour un succès
};

// Lancer le script
promoteUser().then(code => process.exit(code || 0));