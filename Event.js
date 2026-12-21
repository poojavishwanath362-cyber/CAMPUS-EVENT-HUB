
const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true
    },

    category: {
        type: String,
        enum: [
            "Technical",
            "Cultural",
            "Sports",
            "Workshop",
            "Seminar",
            "Other"
        ],
        required: true
    },

    date: {
        type: Date,
        required: true
    },

    venue: {
        type: String,
        required: true
    },

    organizer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    capacity: {
        type: Number,
        default: 100,
        min: 1
    },

    registrations: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],

    image: {
        type: String,
        default: ""
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("Event", eventSchema);
