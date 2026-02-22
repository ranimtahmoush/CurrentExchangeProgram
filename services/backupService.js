// backend/services/backupService.js
const cron = require('node-cron');
const { exec } = require('child_process');
const path = require('path');



// Set the backup directory
const backupDirectory = path.join(__dirname, 'backups');

const createManualBackup = () => {
  return new Promise((resolve, reject) => {
    exec(`mongodump --uri="mongodb://localhost:27017/currency_exchange" --out=${backupDirectory}`, (err, stdout, stderr) => {
      if (err) {
        reject(`Error during backup: ${err.message}`);
        return;
      }
      if (stderr) {
        reject(`Mongodump stderr: ${stderr}`);
        return;
      }
      resolve(stdout); // Return the success message
    });
  });
};

// Function to schedule the backup task (default: daily at midnight)
function scheduleBackup(cronExpression = '0 0 * * *') {
  return cron.schedule(cronExpression, () => {
    console.log('Starting database backup...');

    // Use Mongodump to back up the database
    exec(`mongodump --uri="mongodb://localhost:27017/currency_exchange" --out=${backupDirectory}`, (err, stdout, stderr) => {
      if (err) {
        console.error(`Error during backup: ${err.message}`);
        return;
      }

      if (stderr) {
        console.error(`Mongodump stderr: ${stderr}`);
        return;
      }

      console.log(`Backup successful: ${stdout}`);
    });
  });
}

module.exports = { scheduleBackup, createManualBackup };