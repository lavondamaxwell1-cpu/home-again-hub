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
