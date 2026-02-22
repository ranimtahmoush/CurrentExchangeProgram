// backend/controllers/analyticsController.js
const analyticsService = require('../services/analyticsService');

exports.getAnalytics = async (req, res) => {
  try {
    const totalVolume = await analyticsService.getTotalTransactionVolume();
    const mostTradedCurrencies = await analyticsService.getMostTradedCurrencies();
    const userActivity = await analyticsService.getUserActivity();

    res.json({
      totalTransactionVolume: totalVolume,
      mostTradedCurrencies,
      userActivity,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching analytics', error: error.message });
  }
};
