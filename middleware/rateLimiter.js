// backend/middleware/rateLimiter.js
const rateLimit = require('express-rate-limit');

// Create rate limiter for login endpoint (max 5 requests per minute per IP)
const loginLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 5, // Limit each IP to 5 requests per `windowMs`
  message: 'Too many login attempts from this IP, please try again later.',
  standardHeaders: true, // Return rate limit info in response headers
  legacyHeaders: false, // Disable X-RateLimit headers
});

// Create rate limiter for transaction endpoint (max 10 requests per minute per IP)
const transactionLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10, // Limit each IP to 10 requests per `windowMs`
  message: 'Too many transaction attempts from this IP, please try again later.',
  standardHeaders: true, // Return rate limit info in response headers
  legacyHeaders: false, // Disable X-RateLimit headers
});

module.exports = { loginLimiter, transactionLimiter };
