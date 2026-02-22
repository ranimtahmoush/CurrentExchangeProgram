// backend/routes/userPreferencesRoutes.js
const express = require('express');
const router = express.Router();
const userPreferencesController = require('../controllers/userPreferencesController');

// Route to get user preferences
router.get('/:userId', userPreferencesController.getUserPreferences);

// Route to update user preferences
router.put('/:userId', userPreferencesController.updateUserPreferences);

module.exports = router;