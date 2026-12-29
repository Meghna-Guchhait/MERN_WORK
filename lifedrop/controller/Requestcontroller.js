const request = require("../model/requestmodel");

const Requestcontroller = {

    // Add blood request
    add: async (req, res) => {
        try {

            const rqst = new request(req.body);

            const result = await rqst.save();

            res.status(200).json({message: "Blood request created successfully",data: result});

        } catch (err) {
          console.log(err)
        
        }
    },

    getallreq: async (req, res) => {
        try {

            const result = await request.find();

            res.status(200).json({message: "Blood request list",data: result});

        } catch (err) {
          console.log(err)
        }
    },

    getreqbyid: async (req, res) => {
        try {

            const result = await request.findById(
                req.params.id
            );

            if (!result) {
                return res.status(404).json({message: "Blood request not found"});
            }

            res.status(200).json({message: "Blood request found",data: result});

        } catch (err) {
          console.log(err)
        
        }
    },


    update: async (req, res) => {
        try {

            const result = await request.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true }
            );

            if (!result) {
                return res.status(200).json({message: "Blood request not found"});
            }

            res.status(200).json({message: "Blood request updated successfully",data: result});

        } catch (err) {
          console.log(err)
        
        }
    },

    delete: async (req, res) => {
        try {

            const result = await BloodRequest.findByIdAndDelete(
                req.params.id
            );

            if (!result) {
                return res.status(404).json({
                    message: "Blood request not found"
                });
            }

            res.status(200).json({
                message: "Blood request deleted successfully",
                data: result
            });

        } catch (err) {
          console.log(err)
        
        }
    },

    search: async (req, res) => {
        try {

            const { bloodgroup } = req.query;

            const result = await request.find({
                bloodgroup: bloodgroup,
                status: "Pending"
            });

            res.status(200).json({message: "Pending blood requests",data: result});

        } catch (err) {
          console.log(err)
        
        }
    }

};

module.exports = Requestcontroller;