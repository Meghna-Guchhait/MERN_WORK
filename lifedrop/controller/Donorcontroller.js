const Donor = require("../model/donormodel");

const Donorcontroller = {

    // Add donor
    adddonor: async (req, res) => {
        try {
            const donor = new Donor(req.body);

            const result = await donor.save();

            res.status(200).json({message: "Donor added successfully",data: result});

        } catch (err) {
          console.log(err)
        }
    },


    // Get all donors
    getall: async (req, res) => {
        try {
            const result = await Donor.find();

            res.status(200).json({
                message: "Donor list",
                data: result
            });

        } catch (err) {
          console.log(err)
        
        }
    },


    // Get donor by ID
    getdonorbyid: async (req, res) => {
        try {
            const result = await Donor.findById(req.params.id);

            if (!result) {
                return res.status(200).json({
                    message: "Donor not found"
                });
            }

            res.status(200).json({
                message: "Donor found",
                data: result
            });

        } catch (err) {
          console.log(err)
        }
    },


    // Update donor
    update: async (req, res) => {
        try {
            const result = await Donor.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true }
            );

            if (!result) {
                return res.status(200).json({
                    message: "Donor not found"
                });
            }

            res.status(200).json({
                message: "Donor updated successfully",
                data: result
            });

        } catch (err) {
          console.log(err)
        }
    },


    // Delete donor
    delete: async (req, res) => {
        try {
            const result = await Donor.findByIdAndDelete(req.params.id);

            if (!result) {
                return res.status(200).json({
                    message: "Donor not found"
                });
            }

            res.status(200).json({
                message: "Donor deleted successfully",
                data: result
            });

        } catch (err) {
          console.log (err) 
         }
    },

    search: async (req, res) => {
        try {

            const { bloodgroup, location } = req.query;

            const result = await Donor.find({
                bloodgroup: bloodgroup,
                location: location,
                available: true
            });

            res.status(200).json({
                message: "Available donors",
                data: result
            });

        } catch (err) {
          console.log(err)
        }
    }

};

module.exports = Donorcontroller;