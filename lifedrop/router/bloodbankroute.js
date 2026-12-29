const express = require("express");

const router = express.Router();

const Bloodbankcontroller = require("../controller/Bloodbankcontroller");


// Add blood bank
router.post("/add", Bloodbankcontroller.add);

// Get all blood banks
router.get("/all", Bloodbankcontroller.getall);

// Search blood bank
router.get("/search", Bloodbankcontroller.search);

// Get blood bank by ID
router.get("/:id", Bloodbankcontroller.getbyid);

// Update blood bank
router.put("/:id", Bloodbankcontroller.update);

// Delete blood bank
router.delete("/:id", Bloodbankcontroller.delete);


module.exports = router;