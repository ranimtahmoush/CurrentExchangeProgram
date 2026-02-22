// backend/controllers/alertController.js
const Alert = require('../models/alertModel');
const exchangeRateService = require('../services/exchangeRateService');

// Create a new exchange rate alert
exports.createAlert = async (req, res) => {
  const { user, fromCurrency, toCurrency, threshold } = req.body;

  try {
    const newAlert = new Alert({ user, fromCurrency, toCurrency, threshold });
    await newAlert.save();
    res.status(201).json({ message: 'Alert created successfully', alert: newAlert });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Check alerts against current exchange rates

const notificationService = require('../services/notificationService');

// Check alerts against current exchange rates
// backend/controllers/alertController.js
const dataQualityService = require('../services/dataQualityService');

// Check alerts against current exchange rates
exports.checkAlerts = async (req, res) => {
  const alerts = await Alert.find();
  const rates = await exchangeRateService.getExchangeRates();

  // Validate the rates before checking alerts
  dataQualityService.validateExchangeRates(); // Ensure data integrity

  alerts.forEach(alert => {
    const currentRate = rates[alert.toCurrency] / rates[alert.fromCurrency];

    // If the rate exceeds the threshold, trigger an in-app notification
    if (currentRate >= alert.threshold) {
      const message = `The exchange rate for ${alert.fromCurrency} to ${alert.toCurrency} has exceeded your alert threshold! Current rate: ${currentRate}.`;
      notificationService.createNotification(alert.user, 'rate_alert', message); // Save notification to DB
    }
  });

  res.json({ message: 'Alerts checked' });
};
