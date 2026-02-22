const express = require('express');
const router = express.Router();
const exchangeController = require('../controllers/exchangeController');

// Route to get exchange rates
router.get('/rates', exchangeController.getRates);

// Route to get historical exchange rates
router.get('/history', exchangeController.getHistoricalRates);

module.exports = router;
