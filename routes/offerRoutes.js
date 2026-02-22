// backend/routes/offerRoutes.js
const express = require('express');
const router = express.Router();
const offerController = require('../controllers/offerController');

// Route to create an offer
router.post('/create', offerController.createOffer);

// Route to view all open offers
router.get('/open', offerController.getOpenOffers);

// Route to accept an offer
router.post('/accept', offerController.acceptOffer);

module.exports = router;
