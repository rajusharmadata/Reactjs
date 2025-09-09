const mongoose = require('mongoose');
require('dotenv').config();

const uri = process.env.DB;

if (!uri) {
  console.error('❌ Missing DB connection string in .env');
  process.exit(1);
}

mongoose.connect(uri)
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch(err => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });
