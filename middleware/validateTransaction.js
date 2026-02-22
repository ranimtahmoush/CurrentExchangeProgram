// backend/middleware/validateTransaction.js
const Joi = require('joi');

// Schema for validating transaction data
const transactionSchema = Joi.object({
  fromUser: Joi.string().required(),
  toUser: Joi.string().required(),
  fromCurrency: Joi.string().valid('USD', 'EUR', 'GBP').required(),
  toCurrency: Joi.string().valid('USD', 'EUR', 'GBP').required(),
  amountFrom: Joi.number().positive().required(),
  amountTo: Joi.number().positive().required()
});

// Middleware to validate transaction data
exports.validateTransaction = (req, res, next) => {
  const { error } = transactionSchema.validate(req.body);

  if (error) {
    return res.status(400).json({ message: 'Invalid input', details: error.details });
  }
  next();
};