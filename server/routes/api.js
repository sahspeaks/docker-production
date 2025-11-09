const express = require("express");
const router = express.Router();
const User = require("../models/User");


// GET - Fetch all users
router.get("/users", async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json({ success: true, users });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});


// POST - Create a user
router.post("/users", async (req, res) => {
  try {
    const { name, email } = req.body;
    const user = new User({ name, email });
    await user.save();
    res.status(201).json({ success: true, user });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});


// GET - API info
router.get("/", (req, res) => {
  res.json({ 
    message: "🔥 MERN API is running!",
    version: "1.0.0",
    endpoints: ["/api/users", "/api/health"]
  });
});


module.exports = router;