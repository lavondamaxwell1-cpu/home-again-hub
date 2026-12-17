// Home Again Hub AI Helper — step 1: grounded matching logic.
// No AI service yet. This file turns plain talk (English or Spanish)
// into a search of Daniella's verified resources, and refuses to invent.
// The AI layer later only rewords replies built from these matches.

const CATEGORIES = {
  Housing: ["housing", "shelter", "place to stay", "sleep", "homeless", "rent", "apartment", "tiny house",
    "vivienda", "refugio", "donde dormir", "dormir", "alquiler", "renta", "casa"],
  "Jobs & Training": ["job", "work", "training", "resume", "employment", "bonding", "wioa",
    "trabajo", "empleo", "capacitacion", "capacitación", "entrenamiento"],
  "ID & Documents": ["id", "identification", "social security card", "birth certificate", "license", "documents",
    "identificacion", "identificación", "documentos", "licencia", "acta de nacimiento"],
  "Legal Help": ["legal", "lawyer", "court", "expungement", "pardon", "fees", "fine",
    "abogado", "corte", "legal", "perdon", "perdón", "multa"],
  Transportation: ["bus", "ride", "transportation", "car", "gas",
    "autobus", "autobús", "transporte", "viaje"],
  Food: ["food", "hungry", "meals", "groceries", "pantry",
    "comida", "hambre", "alimentos", "despensa"],
  "Health & Recovery": ["health", "doctor", "clinic", "recovery", "sober", "addiction", "treatment", "mental health",
    "salud", "doctor", "clinica", "clínica", "recuperacion", "recuperación", "adiccion", "adicción"],
  "Money & Benefits": ["money", "benefits", "snap", "medicaid", "bill", "hospital bill", "financial assistance",
    "dinero", "beneficios", "factura", "ayuda financiera"],
  "Support & Mentoring": ["mentor", "support", "domestic violence", "abuse", "trafficking", "church",
    "mentor", "apoyo", "violencia domestica", "violencia doméstica", "abuso"],
};

const CITIES = ["Columbia", "Charleston", "Greenville", "Spartanburg", "Florence",
  "Myrtle Beach", "Rock Hill", "Anderson", "Sumter", "Aiken"];

const CRISIS = ["hurt myself", "kill myself", "suicide", "end my life", "not safe at home",
  "he hits me", "she hits me", "being abused",
  "hacerme dano", "hacerme daño", "suicidio", "quitarme la vida", "no estoy segura en casa", "me pega"];

const SPANISH_HINTS = ["necesito", "quiero", "donde", "dónde", "ayuda", "gracias", "hola",
  "vivienda", "trabajo", "comida", "refugio", "documentos", "por favor"];

function normalize(text) {
  return (text || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function detectLanguage(text, chosen) {
  if (chosen === "es" || chosen === "en") return chosen;
  const t = normalize(text);
  return SPANISH_HINTS.some((w) => t.includes(normalize(w))) ? "es" : "en";
}

function isCrisis(text) {
  const t = normalize(text);
  return CRISIS.some((w) => t.includes(normalize(w)));
}

function matchCategories(text) {
  const t = normalize(text);
  return Object.entries(CATEGORIES)
    .filter(([, words]) => words.some((w) => t.includes(normalize(w))))
    .map(([name]) => name);
}

function matchCity(text) {
  const t = normalize(text);
  return CITIES.find((c) => t.includes(normalize(c))) || null;
}

// resources: the Hub's verified Resource documents.
// Returns only real resources — never invented ones.
function findResources(resources, { text, city }) {
  const categories = matchCategories(text);
  const chosenCity = city || matchCity(text);
  let results = resources.filter((r) => {
    const cityOk = !chosenCity || r.city === chosenCity || r.city === "Statewide";
    const catOk = categories.length === 0 || categories.includes(r.category);
    return cityOk && catOk;
  });
  return { categories, city: chosenCity, results: results.slice(0, 5) };
}

const REPLIES = {
  en: {
    crisis: "Your safety comes first. If you are in danger right now, call 911. " +
      "You can also call or text 988 for the Suicide and Crisis Lifeline, " +
      "Sistercare's 24/7 crisis line at (803) 765-9428, or SC 211 at 2-1-1. " +
      "You do not have to face this alone.",
    askCity: "I can help you find that. What city are you in, or closest to?",
    found: "Here are real resources from our verified list. Call the first one, and if they can't help, call SC 211 at 2-1-1.",
    none: "I don't have a verified resource for that yet, and I won't make one up. " +
      "Call SC 211 at 2-1-1 — they can look wider across South Carolina.",
    disclaimer: "I'm a guide to the resources on this site. I'm not a caseworker, and I can't promise a program will accept you.",
  },
  es: {
    crisis: "Su seguridad es lo primero. Si está en peligro ahora, llame al 911. " +
      "También puede llamar o enviar un mensaje al 988, a la línea de crisis de Sistercare " +
      "al (803) 765-9428, o a SC 211 marcando 2-1-1. No tiene que enfrentar esto sola o solo.",
    askCity: "Puedo ayudarle a encontrar eso. ¿En qué ciudad está, o cuál le queda más cerca?",
    found: "Estos son recursos reales de nuestra lista verificada. Llame al primero, y si no pueden ayudarle, llame a SC 211 marcando 2-1-1.",
    none: "Todavía no tengo un recurso verificado para eso, y no voy a inventar uno. " +
      "Llame a SC 211 marcando 2-1-1; ellos pueden buscar en todo Carolina del Sur.",
    disclaimer: "Soy una guía de los recursos de este sitio. No soy una trabajadora social y no puedo prometer que un programa le acepte.",
  },
};

module.exports = { detectLanguage, isCrisis, matchCategories, matchCity, findResources, REPLIES, CITIES };
