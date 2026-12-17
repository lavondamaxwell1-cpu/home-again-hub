// Home Again Hub AI Helper — step 2: server route.
// Goes in: server/routes/helperRoutes.js
// Also copy helperLogic.js to: server/utils/helperLogic.js
// Then in server/server.js add:
//   const helperRoutes = require("./routes/helperRoutes");
//   app.use("/api/helper", helperRoutes);
//
// No AI service and no key yet. Answers come only from verified
// Resource documents already in the Hub database.

const express = require("express");
const Resource = require("../models/Resource");
const {
  detectLanguage,
  isCrisis,
  findResources,
  REPLIES,
} = require("../utils/helperLogic");

const router = express.Router();

// Simple in-memory rate limit: 30 requests per IP per 10 minutes.
// Enough for a public helper; resets when the server restarts.
const hits = new Map();
function rateLimit(req, res, next) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const list = (hits.get(req.ip) || []).filter((t) => now - t < windowMs);
  if (list.length >= 30) {
    return res.status(429).json({
      reply: "Please wait a few minutes and try again, or call SC 211 at 2-1-1.",
      resources: [],
      crisis: false,
    });
  }
  list.push(now);
  hits.set(req.ip, list);
  next();
}

// POST /api/helper  { message, city, language }
router.post("/", rateLimit, async (req, res) => {
  try {
    const message = String(req.body?.message || "").slice(0, 500).trim();
    const city = req.body?.city ? String(req.body.city).slice(0, 60) : null;
    const language = detectLanguage(message, req.body?.language);
    const words = REPLIES[language];

    if (!message) {
      return res.json({ reply: words.askCity, resources: [], language, crisis: false });
    }

    // Crisis wording stops everything and shows real help first.
    if (isCrisis(message)) {
      return res.json({ reply: words.crisis, resources: [], language, crisis: true });
    }

    const all = await Resource.find({}).lean();
    const { categories, city: foundCity, results } = findResources(all, {
      text: message,
      city,
    });

    // No category matched: ask what they need instead of guessing.
    if (categories.length === 0) {
      return res.json({
        reply:
          language === "es"
            ? "Puedo ayudarle a buscar vivienda, trabajo, documentos, comida, transporte, salud o ayuda legal. ¿Qué necesita primero, y en qué ciudad?"
            : "I can help you look for housing, a job, documents, food, transportation, health care, or legal help. What do you need first, and what city are you in?",
        resources: [],
        language,
        crisis: false,
      });
    }

    if (results.length === 0) {
      return res.json({ reply: words.none, resources: [], language, crisis: false });
    }

    // If they never named a city, still show statewide help and ask.
    const reply = foundCity ? words.found : `${words.askCity} ${words.found}`;
    return res.json({ reply, resources: results, language, crisis: false });
  } catch (err) {
    console.error("helper route error:", err.message);
    return res.status(500).json({
      reply: "Something went wrong on our side. Please call SC 211 at 2-1-1.",
      resources: [],
      crisis: false,
    });
  }
});

module.exports = router;
