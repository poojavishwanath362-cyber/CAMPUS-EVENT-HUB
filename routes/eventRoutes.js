
const express = require("express");

const {
    getAllEvents,
    getEventById,
    createEvent
} = require("../controllers/eventController");

const {
    protect,
    authorize
} = require("../middleware/authMiddleware");

const router = express.Router();

// Get all events
router.get("/", getAllEvents);

// Get one event
router.get("/:id", getEventById);

// Create an event (login required)
router.post("/", protect, authorize("organizer", "admin"), createEvent);

module.exports = router;
