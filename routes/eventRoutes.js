
const express = require("express");

const {
    getAllEvents,
    getEventById,
    createEvent,
    registerForEvent,
    cancelRegistration,
    getMyEvents
} = require("../controllers/eventController");

const {
    protect,
    authorize
} = require("../middleware/authMiddleware");

const router = express.Router();

// Get events registered by the logged-in student
router.get("/my-events", protect, getMyEvents);

// Get all events
router.get("/", getAllEvents);

// Get one event
router.get("/:id", getEventById);

// Create an event (organizer/admin only)
router.post(
    "/",
    protect,
    authorize("organizer", "admin"),
    createEvent
);

// Register for an event (login required)
router.post("/:id/register", protect, registerForEvent);

// Cancel event registration (login required)
router.delete("/:id/register", protect, cancelRegistration);

module.exports = router;
