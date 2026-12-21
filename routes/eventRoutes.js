
const express = require("express");

const {
    getAllEvents,
    getEventById,
    createEvent,
    registerForEvent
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

// Register for an event (login required)
router.post("/:id/register", protect, registerForEvent);

// Cancel event registration (login required)
router.delete("/:id/register", protect, cancelRegistration);
module.exports = router;
const {
    getAllEvents,
    getEventById,
    createEvent,
    registerForEvent,
    cancelRegistration
} = require("../controllers/eventController");
