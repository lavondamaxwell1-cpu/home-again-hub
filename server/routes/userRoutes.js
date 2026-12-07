const express = require("express");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();

// GET /api/users/me — my account, favorites filled in, checklist progress
router.get("/me", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate("favorites");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      favorites: user.favorites,
      checklistDone: user.checklistDone,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/users/favorites/:id — save a resource, or remove it if already saved
router.post("/favorites/:id", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const id = req.params.id;
    const already = user.favorites.some((f) => f.toString() === id);
    user.favorites = already
      ? user.favorites.filter((f) => f.toString() !== id)
      : [...user.favorites, id];
    await user.save();
    const updated = await User.findById(req.user.id).populate("favorites");
    res.json(updated.favorites);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/users/checklist/:stepId — check a step off, or uncheck it
router.post("/checklist/:stepId", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const step = req.params.stepId;
    user.checklistDone = user.checklistDone.includes(step)
      ? user.checklistDone.filter((s) => s !== step)
      : [...user.checklistDone, step];
    await user.save();
    res.json(user.checklistDone);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
