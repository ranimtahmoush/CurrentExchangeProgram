// backend/services/migrationService.js
const mongoose = require('mongoose');
const User = require('../models/userModel'); // Example model to migrate

// Example migration: Add a new field (e.g., "status") to the User model
exports.migrateData = async () => {
  try {
    // Check if the "status" field exists for users (as an example)
    const usersWithoutStatus = await User.find({ status: { $exists: false } });

    // Update each user to add a default status
    for (const user of usersWithoutStatus) {
      user.status = 'active'; // Add a default value to the "status" field
      await user.save();
    }

    console.log(`${usersWithoutStatus.length} users updated with a default status`);
  } catch (error) {
    console.error('Error during data migration:', error);
  }
};