// backend/controllers/watchlistController.js
const Watchlist = require('../models/watchlistModel');

// Add a new item to the watchlist
exports.addToWatchlist = async (req, res) => {
  const { user, fromCurrency, toCurrency } = req.body;

  try {
    const newWatchlistItem = new Watchlist({ user, fromCurrency, toCurrency });
    await newWatchlistItem.save();
    res.status(201).json({ message: 'Watchlist item added', watchlistItem: newWatchlistItem });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all watchlist items for a specific user
exports.getWatchlist = async (req, res) => {
  const { user } = req.params;

  try {
    const watchlist = await Watchlist.find({ user });
    res.json(watchlist);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Remove an item from the watchlist
exports.removeFromWatchlist = async (req, res) => {
  const { user, watchlistItemId } = req.body;

  try {
    const watchlistItem = await Watchlist.findOneAndDelete({ _id: watchlistItemId, user });
    if (!watchlistItem) {
      return res.status(404).json({ message: 'Watchlist item not found' });
    }
    res.json({ message: 'Watchlist item removed', watchlistItem });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
