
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


// Register a student for an event
exports.registerForEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({
                success: false,
                message: "Event not found"
            });
        }

        const userId = req.user._id;

        // Check duplicate registration
        if (event.registrations.some(
            id => id.toString() === userId.toString()
        )) {
            return res.status(409).json({
                success: false,
                message: "You are already registered"
            });
        }

        // Check event capacity
        if (event.registrations.length >= event.capacity) {
            return res.status(400).json({
                success: false,
                message: "Event is fully booked"
            });
        }

        // Add student registration
        event.registrations.push(userId);
        await event.save();

        res.status(200).json({
            success: true,
            message: "Event registration successful"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Event registration failed"
        });
    }
};

// Cancel event registration
exports.cancelRegistration = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({
                success: false,
                message: "Event not found"
            });
        }

        const userId = req.user._id;

        const isRegistered = event.registrations.some(
            id => id.toString() === userId.toString()
        );

        if (!isRegistered) {
            return res.status(400).json({
                success: false,
                message: "You are not registered for this event"
            });
        }

        event.registrations = event.registrations.filter(
            id => id.toString() !== userId.toString()
        );

        await event.save();

        res.status(200).json({
            success: true,
            message: "Registration cancelled successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to cancel registration"
        });
    }
};

// Get events registered by the logged-in student
exports.getMyEvents = async (req, res) => {
    try {
        const events = await Event.find({
            registrations: req.user._id
        })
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
            message: "Failed to fetch your registered events"
        });
    }
};
