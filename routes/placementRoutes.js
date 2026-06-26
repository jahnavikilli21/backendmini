const express = require("express");
const router = express.Router();
const Placement = require("../models/Placement");

// GET all placements
router.get("/", async (req, res) => {
  try {
    const placements = await Placement.find();
    res.json(placements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ADD placement
router.post("/", async (req, res) => {
  try {
    console.log("Received Data:", req.body);

    const placement = new Placement(req.body);
    const savedPlacement = await placement.save();

    res.status(201).json({
      message: "Placement Added Successfully",
      placement: savedPlacement,
    });
  } catch (error) {
    console.log("ERROR:", error);

    res.status(500).json({
      message: error.message,
    });
  }
});

// DELETE placement
router.delete("/:id", async (req, res) => {
  try {
    await Placement.findByIdAndDelete(req.params.id);

    res.json({
      message: "Placement Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;