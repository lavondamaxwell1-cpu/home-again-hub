const express = require("express");
const Resource = require("../models/Resource");
const auth = require("../middleware/auth");

const router = express.Router();

// GET /api/resources — list all, with optional ?category= and ?search=
router.get("/", async (req, res) => {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    if (req.query.search) {
      filter.$or = [
        { name: { $regex: req.query.search, $options: "i" } },
        { description: { $regex: req.query.search, $options: "i" } },
      ];
    }
    const resources = await Resource.find(filter).sort({ name: 1 });
    res.json(resources);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/resources/:id — one resource
router.get("/:id", async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource)
      return res.status(404).json({ message: "Resource not found" });
    res.json(resource);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/resources — add a resource (must be logged in)
router.post("/", auth, async (req, res) => {
  try {
    const resource = await Resource.create(req.body);
    res.status(201).json(resource);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE /api/resources/:id — remove a resource (must be logged in)
router.delete('/:id', auth, async (req, res) => {
  try {
    const resource = await Resource.findByIdAndDelete(req.params.id);
    if (!resource) return res.status(404).json({ message: 'Resource not found' });
    res.json({ message: 'Resource deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});
module.exports = router;
