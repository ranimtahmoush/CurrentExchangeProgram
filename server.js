// backend/server.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

// Import routes
const authRoutes = require('./routes/authRoutes');
const exchangeRoutes = require('./routes/exchangeRoutes'); // Import exchange routes
const watchlistRoutes = require('./routes/watchlistRoutes'); // Import watchlist routes
const userPreferencesRoutes = require('./routes/userPreferencesRoutes'); // Import user preferences routes
const notificationRoutes = require('./routes/notificationRoutes'); // Import notification routes
const analyticsRoutes = require('./routes/analyticsRoutes'); // Import analytics routes
const adminRoutes = require('./routes/adminRoutes'); // Import admin routes
const transactionRoutes = require('./routes/transactionRoutes'); // Import transaction routes
const offerRoutes = require('./routes/offerRoutes'); // Import offer routes
const alertRoutes = require('./routes/alertRoutes'); // Import alert routes

// Import controllers
const authController = require('./controllers/authController'); // Import auth controller
const transactionController = require('./controllers/transactionController'); // Import transaction controller

// Import services
const backupService = require('./services/backupService'); // Import the backup service
const migrationService = require('./services/migrationService'); // Import migration service

// Set up express app
const app = express();

// Apply middleware
app.use(cors());
app.use(bodyParser.json());  // Parse JSON bodies

// Initialize services
backupService.scheduleBackup();  // Initialize backup scheduling
// Trigger data migration after successful DB connection

// Apply rate limiters (Login and Transaction routes)
const { loginLimiter, transactionLimiter } = require('./middleware/rateLimiter'); // Import rate limiters
const { validateTransaction } = require('./middleware/validateTransaction');
app.post('/api/auth/login', loginLimiter, authController.login); // Apply login limiter
app.post('/api/transactions/exchange', transactionLimiter, validateTransaction, transactionController.exchangeCurrency); // Apply transaction limiter and validation

// Register routes
app.use('/api/auth', authRoutes);
app.use('/api/exchange', exchangeRoutes);  // Register exchange routes
app.use('/api/user-preferences', userPreferencesRoutes); // Register user preferences routes
app.use('/api/notifications', notificationRoutes); // Register notification routes
app.use('/api/analytics', analyticsRoutes); // Register analytics routes
app.use('/api/watchlist', watchlistRoutes); // Register watchlist routes
app.use('/api/admin', adminRoutes); // Register admin routes
app.use('/api/transactions', transactionRoutes); // Register transaction routes
app.use('/api/offers', offerRoutes); // Register offer routes
app.use('/api/alerts', alertRoutes); // Register alert routes

// Error handling middleware
const errorHandler = require('./middleware/errorHandlers');
app.use(errorHandler); // Add error handling middleware

// MongoDB connection
const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/currency_exchange')
  .then(() => {
    console.log('MongoDB connected');
    // Run migrations now that DB is connected
    migrationService.migrateData();
  })
  .catch(err => console.log('MongoDB connection error:', err));

// Set up the home route
app.get('/', (req, res) => {
  res.send('Welcome to the Currency Exchange App!');
});

// Start the server
const port = 3000;
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});