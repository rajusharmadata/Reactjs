const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String
  },
  email: {
    type: String
  },
  image: {
    type: String
  }
});

// Create the model
const User = mongoose.model('User', userSchema);

module.exports = User;
