// backend/services/notificationService.js
const Notification = require('../models/notificationModel'); // Import Notification model

// Function to create an in-app notification
exports.createNotification = async (user, type, message) => {
  try {
    const newNotification = new Notification({
      user,  // The user who will receive the notification
      type,  // Type of notification (e.g., 'rate_alert', 'transaction', 'offer_status')
      message,  // The message content of the notification
    });

    await newNotification.save();  // Save the notification to the database
    console.log(`Notification created for user: ${user}`);
  } catch (error) {
    console.error('Error creating notification:', error);
  }
};
