// backend/utils/logger.js
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info', // Log level, can be adjusted based on the severity
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: 'logs/app.log' }), // Log to file
    new winston.transports.Console() // Log to console (useful during development)
  ],
});

module.exports = logger;
