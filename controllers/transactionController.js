// backend/controllers/transactionController.js
const Transaction = require('../models/transactionModel');
const exchangeRateService = require('../services/exchangeRateService');
const logger = require('../utils/logger'); // Import logger
const { parse } = require('json2csv');

exports.exchangeCurrency = async (req, res) => {
  const { fromUser, toUser, fromCurrency, toCurrency, amountFrom } = req.body;

  try {
    // Simulate transaction creation (simplified for the example)
    const amountTo = amountFrom * 0.85; // Example rate (e.g., USD to EUR)

    // Log the transaction event
    logger.info(`Transaction Created: ${fromUser} exchanged ${amountFrom} ${fromCurrency} for ${amountTo} ${toCurrency}`, {
      fromUser,
      toUser,
      fromCurrency,
      toCurrency,
      amountFrom,
      amountTo,
      action: 'transaction'
    });

    res.status(201).json({
      message: 'Transaction successful',
      transaction: { fromUser, toUser, amountFrom, amountTo }
    });
  } catch (error) {
    logger.error(`Transaction failed: ${error.message}`, { error: error.message, action: 'transaction' });
    res.status(500).json({ message: 'Transaction failed' });
  }
};

exports.exportTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({ fromUser: req.params.userId });
    const csv = parse(transactions);
    res.header('Content-Type', 'text/csv');
    res.attachment('transactions.csv');
    res.send(csv);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Return JSON history for a user (either sent or received)
exports.getHistory = async (req, res) => {
  try {
    const userId = req.params.userId;
    const transactions = await Transaction.find({
      $or: [{ fromUser: userId }, { toUser: userId }]
    }).sort({ date: -1 });

    res.status(200).json({ count: transactions.length, transactions });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
