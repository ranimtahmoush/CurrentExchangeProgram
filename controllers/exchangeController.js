const exchangeRateService = require('../services/exchangeRateService');

exports.getRates = async (req, res) => {
  try {
    const rates = await exchangeRateService.getExchangeRates();
    res.json(rates);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get historical exchange rates for a specific time range
exports.getHistoricalRates = async (req, res) => {
  const { startDate, endDate, baseCurrency, targetCurrency } = req.query;

  try {
    const historicalRates = await exchangeRateService.getHistoricalRates(startDate, endDate, baseCurrency, targetCurrency);
    res.json(historicalRates);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching historical rates', error: error.message });
  }
};
