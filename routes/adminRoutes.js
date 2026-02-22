// backend/routes/adminRoutes.js
const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { verifyRole } = require('../middleware/authMiddleware');


const backupService = require('../services/backupService'); // Import backup service


router.get('/users', verifyRole('admin'), adminController.getAllUsers); // Admin only

// backend/routes/adminRoutes.js
const fs = require('fs');
const path = require('path');

// Route to check backup status
router.get('/backup/status', (req, res) => {
  const backupDirectory = path.join(__dirname, 'backups');
  const latestBackup = fs.readdirSync(backupDirectory).sort((a, b) => b.localeCompare(a))[0]; // Get the latest backup

  if (latestBackup) {
    res.status(200).json({
      message: 'Backup status: Success',
      backup: latestBackup,
      timestamp: new Date(),
    });
  } else {
    res.status(404).json({ message: 'No backups found' });
  }
});


// Trigger manual backup (for admin)
router.post('/backup', async (req, res) => {
  try {
    await backupService.createManualBackup(); // Trigger manual backup
    res.status(200).json({ message: 'Backup started successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Error triggering backup', error: error.message });
  }
});



module.exports = router;
