// backend/routes/analyticsRoutes.js
const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');

// Route to get aggregated analytics
router.get('/', analyticsController.getAnalytics);

module.exports = router;
