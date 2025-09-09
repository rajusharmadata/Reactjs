const express = require('express');
const cors = require('cors');
require('dotenv').config();
const mongoose = require('mongoose');

// Initialize app
const app = express();
const port = process.env.PORT || 8080;

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

// DB connection
mongoose.connect(process.env.DB, {
})
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch(err => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });

// Routes
const authRouter = require('./routes/authRouter');
app.use('/auth', authRouter);



// Health check
app.get('/', (req, res) => {
  res.send('✅ Hello from the Auth server!');
});

// Start server
app.listen(port, () => {
  console.log(`✅ Server is running on port ${port}`);
});
