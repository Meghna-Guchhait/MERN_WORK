const express = require("express");

const router = express.Router();

const Donorcontroller = require("../controller/Donorcontroller");

router.post("/add", Donorcontroller.adddonor);

router.get("/all", Donorcontroller.getall);

router.get("/search", Donorcontroller.search);

// Get donor by ID
router.get("/:id", Donorcontroller.getdonorbyid);

// Update donor
router.put("/:id", Donorcontroller.update);

// Delete donor
router.delete("/:id", Donorcontroller.delete);


module.exports = router;