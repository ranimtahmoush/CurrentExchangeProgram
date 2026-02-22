// backend/routes/alertRoutes.js
const express = require('express');
const router = express.Router();
const alertController = require('../controllers/alertController');

// Route to create an alert
router.post('/create', alertController.createAlert);

// Route to check all alerts
router.get('/check', alertController.checkAlerts);

module.exports = router;
