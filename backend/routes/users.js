const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const auth = require('../middleware/auth');
const isAdmin = require('../middleware/isAdmin'); // Assurez-vous que ce middleware existe

// GET /api/users - Get all users
// This route is for administrative purposes, to see all registered users.
// @access  Private (Admin only)
router.get('/', auth, isAdmin, async (req, res) => {
  try {
    // Find all documents in the User collection.
    const users = await User.find();
    // Send the list of users as a JSON response.
    res.json(users);
  } catch (err) {
    // If an error occurs, send a 500 Internal Server Error response.
    res.status(500).json({ message: err.message });
  }
});

// POST /api/users/register - Register a new user
router.post('/register', async (req, res) => {
  // Destructure name, email, and password from the request body.
  const { nom, email, password } = req.body;
  try {
    // Check if a user with the same email already exists.
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      // If the user exists, return a 400 Bad Request error.
      return res.status(400).json({ message: 'User already exists.' });
    }
    // Hash the password for security before saving it.
    const hashedPassword = await bcrypt.hash(password, 10);
    // Create a new user instance with the provided data.
    const user = new User({
      nom,
      email,
      password: hashedPassword
    });
    // Save the new user to the database.
    const newUser = await user.save();

    // Create a payload for the JSON Web Token (JWT).
    // It contains non-sensitive user information.
    const payload = { user: { id: newUser.id } };
    // Sign the token with a secret key, making it expire in 5 hours.
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '5h' });

    // Send a 201 Created response with the token and user info.
    res.status(201).json({
      token,
      user: { id: newUser.id, nom: newUser.nom, email: newUser.email, role: newUser.role }
    });
  } catch (err) {
    // If any other error occurs, send a 400 Bad Request response.
    res.status(400).json({ message: err.message });
  }
});

// POST /api/users/login - Login a user
router.post('/login', async (req, res) => {
  // Destructure email and password from the request body.
  const { email, password } = req.body;
  try {
    // Find the user by their email.
    const user = await User.findOne({ email });
    if (!user) {
      // If no user is found, return a 400 Bad Request error.
      return res.status(400).json({ message: 'User not found' });
    }

    // Compare the provided password with the hashed password in the database.
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      // If passwords don't match, return a 400 Bad Request error.
      return res.status(400).json({ message: 'Incorrect password' });
    }

    // If credentials are correct, create a JWT payload.
    const payload = { user: { id: user.id } };
    // Sign and create the token.
    const token = jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '5h' }
    );

    // Send the token and user info in the response.
    res.json({
      token,
      user: { id: user.id, nom: user.nom, email: user.email, role: user.role }
    });

  } catch (err) {
    // If a server error occurs, send a 500 Internal Server Error response.
    res.status(500).json({ message: err.message });
  }
});

// @route   PUT api/users/:id/role
// @desc    Update a user's role
// @access  Private (Admin only)
router.put('/:id/role', auth, isAdmin, async (req, res) => {
  try {
    const { role } = req.body;

    // Validate the role
    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ message: 'Rôle invalide.' });
    }

    const userToUpdate = await User.findById(req.params.id);

    if (!userToUpdate) {
      return res.status(404).json({ message: 'Utilisateur non trouvé.' });
    }

    // Prevent an admin from demoting themselves if they are the last one
    if (userToUpdate.id === req.user.id && userToUpdate.role === 'admin' && role === 'user') {
      const adminCount = await User.countDocuments({ role: 'admin' });
      if (adminCount <= 1) {
        return res.status(400).json({ message: 'Impossible de supprimer le dernier administrateur.' });
      }
    }

    userToUpdate.role = role;
    await userToUpdate.save();

    res.json({ message: `Le rôle de l'utilisateur a été mis à jour à '${role}'.` });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
