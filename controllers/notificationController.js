// backend/controllers/notificationController.js
const Notification = require('../models/notificationModel');

// Create a new notification (when a rate alert is triggered, for example)
exports.createNotification = async (user, type, message) => {
  try {
    const newNotification = new Notification({ user, type, message });
    await newNotification.save();
  } catch (error) {
    console.error('Error creating notification:', error);
  }
};

// Get all notifications for a user
exports.getNotifications = async (req, res) => {
  const { user } = req.params;
  try {
    const notifications = await Notification.find({ user }).sort({ createdAt: -1 });
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Mark a notification as read
exports.markAsRead = async (req, res) => {
  const { notificationId } = req.body;
  try {
    const notification = await Notification.findByIdAndUpdate(
      notificationId,
      { isRead: true },
      { new: true }
    );
    res.json({ message: 'Notification marked as read', notification });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete a notification
exports.deleteNotification = async (req, res) => {
  const { notificationId } = req.body;
  try {
    await Notification.findByIdAndDelete(notificationId);
    res.json({ message: 'Notification deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
