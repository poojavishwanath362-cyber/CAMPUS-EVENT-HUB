
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Authentication routes
app.use("/api/auth", require("./routes/authRoutes"));

// Event routes
app.use("/api/events", require("./routes/eventRoutes"));

// Test route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to Campus Event Hub API!",
        status: "Server is running successfully"
    });
});

// Health check route
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "Campus Event Hub backend is healthy"
    });
});

// Server configuration
const PORT = process.env.PORT || 5000;

// MongoDB connection
if (process.env.MONGODB_URI) {
    mongoose.connect(process.env.MONGODB_URI)
        .then(() => {
            console.log("MongoDB connected successfully");
        })
        .catch((error) => {
            console.error("MongoDB connection failed:", error.message);
        });
} else {
    console.log("MongoDB URI not configured. Running without database.");
}

// Start server
app.listen(PORT, () => {
    console.log(`Campus Event Hub server running on port ${PORT}`);
});
