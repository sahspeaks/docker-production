const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();


const app = express();


// Middleware
app.use(express.json());
const allowedOrigins = (process.env.CORS_ORIGINS || process.env.FRONTEND_URL || "")
  .split(",")
  .map(o => o.trim())
  .filter(Boolean);

const defaultOrigins = [
  "http://localhost",
  "http://localhost:80",
  "http://localhost:3000"
];

app.use(cors({
  origin: (origin, callback) => {
    const origins = allowedOrigins.length ? allowedOrigins : defaultOrigins;
    if (!origin) return callback(null, true); // Non-browser or same-origin
    const localhostRegex = /^http:\/\/(localhost|127\.0\.0\.1)(?::\d+)?$/;
    if (origins.includes(origin) || localhostRegex.test(origin)) return callback(null, true);
    return callback(null, false);
  },
  credentials: false
}));


// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || "mongodb://mongo:27017/merndb";
mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch(err => console.error("❌ MongoDB Connection Error:", err));


// Routes
app.use("/api", require("./routes/api"));


// Health Check
app.get("/health", (req, res) => {
  res.json({ 
    status: "OK", 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || "development"
  });
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Backend server running on port ${PORT}`);
  console.log(`📍 Environment: ${process.env.NODE_ENV || "development"}`);
});