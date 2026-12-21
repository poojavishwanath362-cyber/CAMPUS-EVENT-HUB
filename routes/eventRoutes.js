
const express = require("express");

const {
    getAllEvents,
    getEventById,
    createEvent
} = require("../controllers/eventController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Get all events
router.get("/", getAllEvents);

// Get one event
router.get("/:id", getEventById);

// Create an event (login required)
router.post("/", protect, createEvent);

module.exports = router;
