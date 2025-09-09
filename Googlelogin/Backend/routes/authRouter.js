const express = require('express');
const { OAuth2Client } = require('google-auth-library');
const jwt = require('jsonwebtoken');
const User = require('../model/User');

const router = express.Router();

const client = new OAuth2Client(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  'postmessage'
);

router.post('/google', async (req, res) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({ error: 'No authorization code provided' });
    }

    // Exchange code for tokens
    const { tokens } = await client.getToken(code);

    if (!tokens.id_token) {
      return res.status(400).json({ error: 'No ID token received from Google' });
    }

    // Verify the ID token
    const ticket = await client.verifyIdToken({
      idToken: tokens.id_token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const { email, name, picture, sub: googleId } = payload;

    if (!email || !googleId) {
      return res.status(400).json({ error: 'Invalid Google credentials' });
    }

    // Check if user exists
    let user = await User.findOne({ email });
    if (!user) {
      user = new User({
        email,
        name,
        image: picture,
        googleId,
      });
      await user.save();
    }

    // Generate JWT
    const token = jwt.sign({ userId: user._id }, process.env.SECRET, { expiresIn: '24h' });

    res.json({
      success: true,
      user: {
        email: user.email,
        name: user.name,
        image: user.image,
      },
      token,
    });
  } catch (error) {
    console.error('❌ Google Auth Error:', error);
    res.status(500).json({ error: 'Google authentication failed' });
  }
});

module.exports = router;
