const express = require("express");
const Suggestion = require("../models/Suggestion");
const auth = require("../middleware/auth");

const router = express.Router();

// POST /api/suggestions — visitors suggest a resource (no login needed)
router.post("/", async (req, res) => {
  try {
    const { resourceName, category, details, submittedBy } = req.body;
    if (!resourceName || !details) {
      return res
        .status(400)
        .json({ message: "Resource name and details are required" });
    }
    const suggestion = await Suggestion.create({
      resourceName,
      category,
      details,
      submittedBy,
    });
    res.status(201).json(suggestion);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/suggestions — admin reviews suggestions (login required)
router.get("/", auth, async (req, res) => {
  try {
    const suggestions = await Suggestion.find().sort({ createdAt: -1 });
    res.json(suggestions);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE /api/suggestions/:id — admin removes a reviewed suggestion
router.delete("/:id", auth, async (req, res) => {
  try {
    await Suggestion.findByIdAndDelete(req.params.id);
    res.json({ message: "Suggestion deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
