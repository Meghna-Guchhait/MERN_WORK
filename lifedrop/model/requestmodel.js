const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema(
    {
        patientname: {
            type: String,
            required: true
        },

        bloodgroup: {
            type: String,
            required: true
        },

        unit: {
            type: Number,
            required: true
        },

        hospitalname: {
            type: String,
            required: true
        },

        location: {
            type: String,
            required: true
        },

        contact: {
            type: String,
            required: true
        },

        requireddate: {
            type: Date,
            required: true
        },

        reason: {
            type: String
        },

        status: {
            type: String,
            enum: ["Pending", "Fulfilled", "Cancelled"],
            default: "Pending"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("request", requestSchema);