// Point d'entrée du serveur Express
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

// Initialisation de l'application Express
const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Servir les fichiers statiques du dossier 'uploads'
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Import des routes
const usersRoutes = require('./routes/users');
const logementsRoutes = require('./routes/logements');
const contactsRoutes = require('./routes/contacts');
const reservationsRoutes = require('./routes/reservations');
const annoncesRoutes = require('./routes/annonces');

const passwordRoutes = require('./routes/password');
const dashboardRoutes = require('./routes/dashboard');

// Utilisation des routes
app.use('/api/users', usersRoutes);
app.use('/api/logements', logementsRoutes);
app.use('/api/contacts', contactsRoutes);
app.use('/api/reservations', reservationsRoutes);
app.use('/api/annonces', annoncesRoutes);

app.use('/api/password', passwordRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/destinations', require('./routes/destinations'));

// Connexion à MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('Connecté à MongoDB'))
.catch((err) => console.error('Erreur de connexion à MongoDB :', err));

// Route de test
app.get('/', (req, res) => {
  res.send('API backend opérationnelle !');
});

app.listen(PORT, () => {
  console.log(`Serveur backend démarré sur le port ${PORT}`);
});
