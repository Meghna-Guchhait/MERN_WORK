const mongoose = require("mongoose");

const bloodBankSchema = new mongoose.Schema(
    {
        name: {type: String,required: true},

        email: {type: String,required: true},

        phone: {type: String,required: true},

        address: {type: String, required: true},

        city: {type: String,required: true},

        state: {type: String,required: true},

        pincode: {type: String,required: true},

        availableblood: {
            A_positive: {
                type: Number,
                default: 0
            },

            A_negative: {
                type: Number,
                default: 0
            },

            B_positive: {
                type: Number,
                default: 0
            },

            B_negative: {
                type: Number,
                default: 0
            },

            O_positive: {
                type: Number,
                default: 0
            },

            O_negative: {
                type: Number,
                default: 0
            },

            AB_positive: {
                type: Number,
                default: 0
            },

            AB_negative: {
                type: Number,
                default: 0
            }
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("bloodbank", bloodBankSchema);