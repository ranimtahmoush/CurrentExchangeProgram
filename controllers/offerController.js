// backend/controllers/offerController.js
const Offer = require('../models/offerModel');

// Create a new exchange offer
exports.createOffer = async (req, res) => {
  const { user, fromCurrency, toCurrency, amountFrom, amountTo } = req.body;

  try {
    const newOffer = new Offer({ user, fromCurrency, toCurrency, amountFrom, amountTo });
    await newOffer.save();
    res.status(201).json({ message: 'Offer created successfully', offer: newOffer });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// View all open offers
exports.getOpenOffers = async (req, res) => {
  try {
    const openOffers = await Offer.find({ status: 'open' });
    res.json(openOffers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Accept an offer and mark it as accepted
exports.acceptOffer = async (req, res) => {
  const { offerId, user } = req.body;

  try {
    const offer = await Offer.findById(offerId);
    if (!offer || offer.status !== 'open') {
      return res.status(400).json({ message: 'Offer not found or already accepted' });
    }

    offer.status = 'accepted';
    offer.user = user; // Assign the offer to the user accepting it
    await offer.save();
    res.json({ message: 'Offer accepted', offer });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
