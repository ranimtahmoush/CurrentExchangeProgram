// backend/models/userPreferencesModel.js
const mongoose = require('mongoose');

const userPreferencesSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // Reference to the user
  defaultCurrency: { type: String, default: 'USD' }, // Default currency for the user
  preferredTimeRange: { type: String, default: '24h' }, // Preferred time range for exchange rate analysis
  preferredGraphInterval: { type: String, default: 'daily' }, // Graph interval (e.g., hourly, daily)
});

const UserPreferences = mongoose.model('UserPreferences', userPreferencesSchema);

module.exports = UserPreferences;