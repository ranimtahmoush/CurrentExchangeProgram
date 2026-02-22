// backend/services/analyticsService.js
const Transaction = require('../models/transactionModel');
const User = require('../models/userModel');

// Function to get total transaction volume
exports.getTotalTransactionVolume = async () => {
  try {
    const transactions = await Transaction.find();
    const totalVolume = transactions.reduce((acc, transaction) => acc + transaction.amountFrom, 0);
    return totalVolume;
  } catch (error) {
    console.error('Error fetching transaction volume:', error);
    throw error;
  }
};

// Function to get most traded currencies
exports.getMostTradedCurrencies = async () => {
  try {
    const transactions = await Transaction.aggregate([
      { $group: { _id: { fromCurrency: '$fromCurrency', toCurrency: '$toCurrency' }, count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 } // Get top 5 most traded currency pairs
    ]);
    return transactions;
  } catch (error) {
    console.error('Error fetching most traded currencies:', error);
    throw error;
  }
};

// Function to get user activity (number of transactions per user)
exports.getUserActivity = async () => {
  try {
    const userActivity = await Transaction.aggregate([
      { $group: { _id: '$fromUser', transactions: { $sum: 1 } } },
      { $sort: { transactions: -1 } },
    ]);
    return userActivity;
  } catch (error) {
    console.error('Error fetching user activity:', error);
    throw error;
  }
};
