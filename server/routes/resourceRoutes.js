const express = require("express");
const router = express.Router();
const Resource = require("../models/Resource");
const auth = require("../middleware/auth");

router.get("/", async (req, res) => {
  try {
    const conditions = [];
    if (req.query.category) conditions.push({ category: req.query.category });
    if (req.query.city) {
      conditions.push({
        $or: [{ city: req.query.city }, { city: "Statewide" }],
      });
    }
    if (req.query.search) {
      conditions.push({
        $or: [
          { name: { $regex: req.query.search, $options: "i" } },
          { description: { $regex: req.query.search, $options: "i" } },
        ],
      });
    }
    const filter = conditions.length ? { $and: conditions } : {};
    const resources = await Resource.find(filter).sort({ name: 1 });
    res.json(resources);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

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

router.post("/", auth, async (req, res) => {
  try {
    const resource = new Resource(req.body);
    await resource.save();
    res.status(201).json(resource);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

router.delete("/:id", auth, async (req, res) => {
  try {
    await Resource.findByIdAndDelete(req.params.id);
    res.json({ message: "Resource deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
