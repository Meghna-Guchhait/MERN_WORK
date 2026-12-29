const express = require("express");

const router = express.Router();

const Requestcontroller = require("../controller/Requestcontroller");


// Add blood request
router.post("/add", Requestcontroller.add);

// Get all requests
router.get("/all", Requestcontroller.getallreq);

// Search requests
router.get("/search", Requestcontroller.search);

// Get request by ID
router.get("/:id", Requestcontroller.getreqbyid);

// Update request
router.put("/:id", Requestcontroller.update);

// Delete request
router.delete("/:id", Requestcontroller.delete);


module.exports = router;