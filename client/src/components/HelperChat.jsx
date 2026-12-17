// Home Again Hub AI Helper — step 3: chat box.
// Goes in: client/src/components/HelperChat.jsx
// Then in client/src/App.jsx add:
//   import HelperChat from "./components/HelperChat";
// and place <HelperChat /> inside the layout, under <NavBar />.
//
// English / Español, big text and buttons, tap-to-call numbers.
// It only shows resource cards the server returns — verified Hub data.

import { useState } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const TEXT = {
  en: {
    open: "Ask for help finding resources",
    title: "Ask for help",
    disclaimer:
      "I'm a guide to the resources on this site. I'm not a caseworker, and I can't promise a program will accept you. I can help you find who to call.",
    placeholder: "Example: I just got out and need a place to stay in Columbia",
    send: "Send",
    sending: "Looking…",
    call: "Call",
    error: "Something went wrong. Please call SC 211 at 2-1-1.",
    close: "Close",
  },
  es: {
    open: "Pedir ayuda para encontrar recursos",
    title: "Pedir ayuda",
    disclaimer:
      "Soy una guía de los recursos de este sitio. No soy una trabajadora social y no puedo prometer que un programa le acepte. Puedo ayudarle a encontrar a quién llamar.",
    placeholder: "Ejemplo: Necesito vivienda en Greenville",
    send: "Enviar",
    sending: "Buscando…",
    call: "Llamar",
    error: "Algo salió mal. Llame a SC 211 marcando 2-1-1.",
    close: "Cerrar",
  },
};

export default function HelperChat() {
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState("en");
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [resources, setResources] = useState([]);
  const [busy, setBusy] = useState(false);
  const t = TEXT[language];

  async function ask(e) {
    e.preventDefault();
    if (!message.trim() || busy) return;
    setBusy(true);
    setReply("");
    setResources([]);
    try {
      const res = await fetch(`${API}/helper`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, language }),
      });
      const data = await res.json();
      if (data.language === "es" || data.language === "en") {
        setLanguage(data.language);
      }
      setReply(data.reply || t.error);
      setResources(Array.isArray(data.resources) ? data.resources : []);
    } catch {
      setReply(t.error);
    } finally {
      setBusy(false);
    }
  }

  if (!open) {
    return (
      <div className="mx-auto max-w-3xl px-4 pt-4">
        <button
          onClick={() => setOpen(true)}
          className="w-full rounded-xl bg-emerald-900 px-5 py-4 text-lg font-semibold text-amber-100 shadow"
        >
          {t.open} / Pedir ayuda
        </button>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-4 pt-4">
      <div className="rounded-xl border border-emerald-900/20 bg-white p-5 shadow">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-emerald-950">{t.title}</h2>
          <div className="flex gap-2">
            <button
              onClick={() => setLanguage("en")}
              className={`rounded-lg px-3 py-2 font-semibold ${language === "en" ? "bg-emerald-900 text-white" : "bg-emerald-50 text-emerald-950"}`}
            >
              English
            </button>
            <button
              onClick={() => setLanguage("es")}
              className={`rounded-lg px-3 py-2 font-semibold ${language === "es" ? "bg-emerald-900 text-white" : "bg-emerald-50 text-emerald-950"}`}
            >
              Español
            </button>
            <button
              onClick={() => setOpen(false)}
              className="rounded-lg bg-stone-100 px-3 py-2 font-semibold text-stone-800"
            >
              {t.close}
            </button>
          </div>
        </div>

        <p className="mt-3 text-base text-stone-700">{t.disclaimer}</p>

        <form onSubmit={ask} className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t.placeholder}
            maxLength={500}
            className="min-h-12 flex-1 rounded-lg border border-stone-300 px-4 text-base"
          />
          <button
            type="submit"
            disabled={busy}
            className="min-h-12 rounded-lg bg-amber-500 px-6 text-base font-bold text-emerald-950 disabled:opacity-60"
          >
            {busy ? t.sending : t.send}
          </button>
        </form>

        {reply && <p className="mt-4 text-base leading-relaxed text-stone-900">{reply}</p>}

        <div className="mt-4 grid gap-3">
          {resources.map((r) => (
            <article key={r._id || `${r.name}-${r.city}`} className="rounded-lg bg-emerald-50 p-4">
              <h3 className="text-lg font-bold text-emerald-950">{r.name}</h3>
              <p className="text-sm font-semibold text-emerald-900">
                {r.category} · {r.city}
              </p>
              {r.description && <p className="mt-1 text-base text-stone-800">{r.description}</p>}
              {r.address && <p className="mt-1 text-base text-stone-700">{r.address}</p>}
              {r.phone && (
                <a
                  href={`tel:${String(r.phone).replace(/[^0-9+]/g, "")}`}
                  className="mt-3 inline-block rounded-lg bg-emerald-900 px-4 py-3 font-bold text-white"
                >
                  {t.call} {r.phone}
                </a>
              )}
              {r.website && (
                <p className="mt-2">
                  <a href={r.website} target="_blank" rel="noreferrer" className="font-semibold text-emerald-900 underline">
                    {r.website}
                  </a>
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
