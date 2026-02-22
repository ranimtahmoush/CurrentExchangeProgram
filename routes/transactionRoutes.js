const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/transactionController');
const { validateTransaction } = require('../middleware/validateTransaction');

// Apply validation middleware to the transaction creation route
router.post('/exchange', validateTransaction, transactionController.exchangeCurrency);

// Export transactions for a user
router.get('/export/:userId', transactionController.exportTransactions);

// Get transaction history for a user (sent or received)
router.get('/history/:userId', transactionController.getHistory);

module.exports = router;
