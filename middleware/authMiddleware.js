// backend/middleware/authMiddleware.js
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

// Middleware to verify token and role
exports.verifyRole = (role) => {
  return async (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1]; // Get the token from the Authorization header

    if (!token) {
      return res.status(403).json({ message: 'Access denied, no token provided' });
    }

    try {
      const decoded = jwt.verify(token, 'secret_key'); // Verify JWT token (replace 'secret_key' with your secret key)
      const user = await User.findById(decoded.userId);

      if (!user) {
        return res.status(400).json({ message: 'User not found' });
      }

      // Check if the user has the required role
      if (user.role !== role) {
        return res.status(403).json({ message: 'Access denied, insufficient role' });
      }

      req.user = user; // Attach user info to the request object
      next(); // Proceed to the next middleware/route handler
    } catch (error) {
      res.status(401).json({ message: 'Invalid or expired token' });
    }
  };
};
