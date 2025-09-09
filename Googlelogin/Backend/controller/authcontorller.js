// controllers/authController.js
const { oauth2client } = require("../utils/googleconfig");
const axios = require("axios");
const jwt = require("jsonwebtoken");
const UserModel = require("../models/UserModel");  // adjust path as needed

const googleLogin = async (req, res) => {
  try {
    const { code } = req.query;

    if (!code) {
      return res.status(400).json({ message: "Missing authorization code" });
    }

    // 1️⃣ Exchange code for tokens
    const { tokens } = await oauth2client.getToken(code);
    oauth2client.setCredentials(tokens);

    // 2️⃣ Get user profile from Google
    const userRes = await axios.get(
      `https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=${tokens.access_token}`
    );

    const { email, name, picture } = userRes.data;

    // 3️⃣ Find or create user in MongoDB
    let user = await UserModel.findOne({ email });
    if (!user) {
      user = await UserModel.create({
        name,
        email,
        image: picture
      });
    }

    // 4️⃣ Sign JWT token
    const payload = {
      _id: user._id,
      email: user.email
    };

    const token = jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_TIMEOUT || "7d" }
    );

    // 5️⃣ Respond
    return res.status(200).json({
      message: "Success",
      token,
      user
    });

  } catch (err) {
    console.error("Error in googleLogin:", err.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  googleLogin
};
