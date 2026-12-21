
const Event = require("../models/Event");

// Get all events
exports.getAllEvents = async (req, res) => {
    try {
        const events = await Event.find()
            .populate("organizer", "name email")
            .sort({ date: 1 });

        res.status(200).json({
            success: true,
            count: events.length,
            events
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch events"
        });
    }
};

// Get a single event
exports.getEventById = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id)
            .populate("organizer", "name email");

        if (!event) {
            return res.status(404).json({
                success: false,
                message: "Event not found"
            });
        }

        res.status(200).json({
            success: true,
            event
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid event ID"
        });
    }
};

// Create a new event
exports.createEvent = async (req, res) => {
    try {
        const {
            title,
            description,
            category,
            date,
            venue,
            capacity,
            image
        } = req.body;

        const event = await Event.create({
            title,
            description,
            category,
            date,
            venue,
            capacity,
            image,
            organizer: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Event created successfully",
            event
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Failed to create event"
        });
    }
};
