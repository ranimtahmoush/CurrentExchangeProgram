// backend/services/restoreService.js
const { exec } = require('child_process');
const path = require('path');

// Function to restore data from backup
exports.restoreData = () => {
  return new Promise((resolve, reject) => {
    const backupFolder = path.join(__dirname, 'backups', 'latest'); // Path to the latest backup folder

    exec(`mongorestore --uri="mongodb://localhost:27017/currency_exchange" --dir=${backupFolder}`, (err, stdout, stderr) => {
      if (err) {
        reject(`Error during restore: ${err.message}`);
        return;
      }
      if (stderr) {
        reject(`Mongorestore stderr: ${stderr}`);
        return;
      }
      resolve(stdout); // Return success message
    });
  });
};