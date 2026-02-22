// backend/services/exchangeRateService.js
const axios = require('axios');

const API_KEY = '6339292c33dd28bef1b7a936'; // Replace with your ExchangeRate-API key
const BASE_URL = 'https://v6.exchangerate-api.com/v6/';

// Get current exchange rates
const getExchangeRates = async () => {
  try {
    const response = await axios.get(`${BASE_URL}${API_KEY}/latest/USD`);
    return response.data.rates; // Returns exchange rates for USD
  } catch (error) {
    console.error('Error fetching exchange rates:', error);
    throw new Error('Unable to fetch exchange rates');
  }
};

// Get historical exchange rates for a specific date range
const getHistoricalRates = async (startDate, endDate, baseCurrency, targetCurrency) => {
  try {
    const response = await axios.get(`${BASE_URL}${API_KEY}/timeseries`, {
      params: {
        start_date: startDate,
        end_date: endDate,
        base: baseCurrency,
        symbols: targetCurrency,
      }
    });
    return response.data.rates;
  } catch (error) {
    console.error('Error fetching historical exchange rates:', error);
    throw new Error('Unable to fetch historical exchange rates');
  }
};

module.exports = { getExchangeRates, getHistoricalRates };
