// backend/routes/notificationRoutes.js
const express = require('express');
const router = express.Router();
const notificationController = require('../controllers/notificationController');

// Route to get all notifications for a user
router.get('/:user', notificationController.getNotifications);

// Route to mark a notification as read
router.post('/mark-as-read', notificationController.markAsRead);

// Route to delete a notification
router.post('/delete', notificationController.deleteNotification);

module.exports = router;
