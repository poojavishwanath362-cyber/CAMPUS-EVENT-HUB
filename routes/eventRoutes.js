
const express = require("express");

const {
    getAllEvents,
    getEventById,
    createEvent
} = require("../controllers/eventController");

const router = express.Router();

// Get all events
router.get("/", getAllEvents);

// Get one event
router.get("/:id", getEventById);

// Create an event
router.post("/", createEvent);

module.exports = router;
