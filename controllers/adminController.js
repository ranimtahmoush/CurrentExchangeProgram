// backend/controllers/adminController.js
const User = require('../models/userModel');

// Get all users (only accessible by admin)
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users' });
  }
};
