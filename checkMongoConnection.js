const mongoose = require('mongoose');

const uri = 'mongodb://localhost:27017/currency_exchange';

mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log('CONNECTED');
    return mongoose.connection.db.admin().ping();
  })
  .then((res) => {
    console.log('PING OK', res);
    process.exit(0);
  })
  .catch(err => {
    console.error('CONNECT ERROR', err && err.message ? err.message : err);
    process.exit(1);
  });
