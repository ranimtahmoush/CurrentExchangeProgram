// backend/middleware/errorHandler.js
module.exports = (err, req, res, next) => {
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: 'Invalid input data', details: err.details });
  }
  
  if (err.name === 'UnauthorizedError') {
    return res.status(401).json({ message: 'Invalid or missing token' });
  }
  
  if (err.status === 403) {
    return res.status(403).json({ message: 'Forbidden action' });
  }

  if (err.status === 404) {
    return res.status(404).json({ message: 'Resource not found' });
  }

  // Generic server error
  return res.status(500).json({ message: 'Internal server error', details: err.message });
};