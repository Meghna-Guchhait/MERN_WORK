const mongoose = require("mongoose");

const donorSchema = new mongoose.Schema(
    {
        name: {type: String,required: true},

        email: {type: String,required: true,unique:true},

        phone: {type: String,required: true},

        bloodgroup: {type: String,required: true},

        location: {type: String,required: true},

        available: {type: Boolean,default: true}
    },
    {
        timestamps: true
    }
);

const donormodel= mongoose.model("Donor", donorSchema);
module.exports=donormodel;
