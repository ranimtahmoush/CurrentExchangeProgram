// backend/models/watchlistModel.js
const mongoose = require('mongoose');

const watchlistSchema = new mongoose.Schema({
  user: { type: String, required: true }, // User who added the watchlist item
  fromCurrency: { type: String, required: true },
  toCurrency: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const Watchlist = mongoose.model('Watchlist', watchlistSchema);

module.exports = Watchlist;
