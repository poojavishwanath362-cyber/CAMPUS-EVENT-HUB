const express = require("express");
const {
    registerUser,
    loginUser
} = require("../controllers/authController");

const router = express.Router();

// Student registration
router.post("/register", registerUser);

// Student login
router.post("/login", loginUser);

module.exports = router;
