// backend/services/dataQualityService.js
const logger = require('../utils/logger'); // Import logger to log errors or issues
const exchangeRateService = require('./exchangeRateService'); // To get exchange rates

// Define thresholds for acceptable exchange rate variance (example values)
const MAX_VARIANCE = 0.1; // Example: Allow up to 10% variation in rates

// Track the source of exchange rate data (e.g., API or computed rates)
let rateSource = 'API'; // This could dynamically change depending on the data source

// Function to check for outliers or sudden shifts in rates
exports.validateExchangeRates = async () => {
  try {
    const rates = await exchangeRateService.getExchangeRates(); // Get current exchange rates

    // Compare the current exchange rates with historical data (for simplicity, we assume historical data is available)
    // For now, we'll use an example rate threshold, but you can adjust it to compare with real historical data
    for (const currency in rates) {
      if (currency !== 'USD') { // Skip USD (as base currency)
        const currentRate = rates[currency];
        
        // Check for significant rate variance (e.g., if the current rate is 10% higher than the previous rate)
        if (Math.abs(currentRate - 1) > MAX_VARIANCE) {
          // Flag this rate as an outlier
          logger.error(`Outlier detected for ${currency}: Rate shifted by more than ${MAX_VARIANCE * 100}% from expected value`);
          
          // You could implement a more detailed error reporting system here, such as sending alerts or notifications
        }
      }
    }
  } catch (error) {
    logger.error('Error validating exchange rates:', error);
  }
};

// Function to log and track the source of exchange rate data
exports.trackRateSource = (source) => {
  rateSource = source; // Set the current data source (API, computed, etc.)
  logger.info(`Exchange rate data source changed to: ${rateSource}`);
};
