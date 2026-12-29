const bloodbank = require("../model/bloodbankmodel");

const Bloodbankcontroller = {

    // Add blood bank
    add: async (req, res) => {
        try {

            const Bloodbank = new bloodbank(req.body);

            const result = await Bloodbank.save();

            res.status(200).json({
                message: "Blood bank added successfully",
                data: result
            });

        } catch (err) {
        console.log(err);
    }
    },


    // Get all blood banks
    getall: async (req, res) => {
        try {

            const result = await bloodbank.find();

            res.status(200).json({
                message: "Blood bank list",
                data: result
            });

        } catch (err) {
        console.log(err);
    }
    },


    // Get blood bank by ID
    getbyid: async (req, res) => {
        try {

            const result = await bloodbank.findById(req.params.id);

            if (!result) {
                return res.status(200).json({
                    message: "Blood bank not found"
                });
            }

            res.status(200).json({
                message: "Blood bank found",
                data: result
            });

        } catch (err) {
        console.log(err);
    }
    },


    // Update blood bank
    update: async (req, res) => {
        try {

            const result = await bloodbank.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true }
            );

            if (!result) {
                return res.status(404).json({
                    message: "Blood bank not found"
                });
            }

            res.status(200).json({
                message: "Blood bank updated successfully",
                data: result
            });

        } catch (err) {
        console.log(err);
    }
    },


    // Delete blood bank
    delete: async (req, res) => {
        try {

            const result = await bloodbank.findByIdAndDelete(
                req.params.id
            );

            if (!result) {
                return res.status(200).json({
                    message: "Blood bank not found"
                });
            }

            res.status(200).json({
                message: "Blood bank deleted successfully",
                data: result
            });

        } catch (err) {
        console.log(err);
    }
    },


    // Search blood banks
    search: async (req, res) => {
        try {

            const { city } = req.query;

            const result = await bloodbank.find({
                city: city
            });

            res.status(200).json({
                message: "Blood banks found",
                data: result
            });

        } catch (err) {
        console.log(err);
    }
    }

};

module.exports = Bloodbankcontroller;