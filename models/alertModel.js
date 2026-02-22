// backend/models/alertModel.js
const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  user: { type: String, required: true },
  fromCurrency: { type: String, required: true },
  toCurrency: { type: String, required: true },
  threshold: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

const Alert = mongoose.model('Alert', alertSchema);

module.exports = Alert;
