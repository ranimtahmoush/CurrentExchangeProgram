// backend/routes/watchlistRoutes.js
const express = require('express');
const router = express.Router();
const watchlistController = require('../controllers/watchlistController');

// Route to add a new watchlist item
router.post('/add', watchlistController.addToWatchlist);

// Route to get all watchlist items for a user
router.get('/:user', watchlistController.getWatchlist);

// Route to remove an item from the watchlist
router.post('/remove', watchlistController.removeFromWatchlist);

module.exports = router;
