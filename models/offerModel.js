// backend/models/offerModel.js
const mongoose = require('mongoose');

const offerSchema = new mongoose.Schema({
  user: { type: String, required: true }, // User who created the offer
  fromCurrency: { type: String, required: true },
  toCurrency: { type: String, required: true },
  amountFrom: { type: Number, required: true },
  amountTo: { type: Number, required: true },
  status: { type: String, default: 'open' }, // 'open', 'accepted', 'completed'
  createdAt: { type: Date, default: Date.now }
});

const Offer = mongoose.model('Offer', offerSchema);

module.exports = Offer;
