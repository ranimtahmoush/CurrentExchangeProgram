// backend/controllers/userPreferencesController.js
const UserPreferences = require('../models/userPreferencesModel');

// Get user preferences
exports.getUserPreferences = async (req, res) => {
  const { userId } = req.params;

  try {
    const preferences = await UserPreferences.findOne({ user: userId });
    if (!preferences) {
      return res.status(404).json({ message: 'Preferences not found' });
    }
    res.json(preferences);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching preferences', error: error.message });
  }
};

// Update user preferences
exports.updateUserPreferences = async (req, res) => {
  const { userId } = req.params;
  const { defaultCurrency, preferredTimeRange, preferredGraphInterval } = req.body;

  try {
    let preferences = await UserPreferences.findOne({ user: userId });
    if (!preferences) {
      preferences = new UserPreferences({ user: userId });
    }

    preferences.defaultCurrency = defaultCurrency || preferences.defaultCurrency;
    preferences.preferredTimeRange = preferredTimeRange || preferences.preferredTimeRange;
    preferences.preferredGraphInterval = preferredGraphInterval || preferences.preferredGraphInterval;

    await preferences.save();
    res.json({ message: 'Preferences updated successfully', preferences });
  } catch (error) {
    res.status(500).json({ message: 'Error updating preferences', error: error.message });
  }
};