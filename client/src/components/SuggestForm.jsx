import { useState } from "react";
import { submitSuggestion } from "../api";

const CATEGORIES = [
  "Jobs & Training",
  "Housing",
  "ID & Documents",
  "Legal Help",
  "Transportation",
  "Food",
  "Health & Recovery",
  "Money & Benefits",
  "Support & Mentoring",
];

const EMPTY = {
  resourceName: "",
  category: "Jobs & Training",
  details: "",
  submittedBy: "",
};

export default function SuggestForm() {
  const [form, setForm] = useState(EMPTY);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function update(field, value) {
    setForm({ ...form, [field]: value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      await submitSuggestion(form);
      setMessage(
        "Thank you! Your suggestion was sent. Suggestions are reviewed before they appear in the directory.",
      );
      setForm(EMPTY);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow p-6 max-w-2xl mx-auto flex flex-col gap-3"
      >
        <h2 className="text-xl font-bold text-green-900">Suggest a resource</h2>
        <p className="text-sm text-gray-600">
          Know a place in the Columbia area that helps people coming home? Tell
          us about it.
        </p>
        <input
          value={form.resourceName}
          onChange={(e) => update("resourceName", e.target.value)}
          placeholder="Organization name *"
          required
          className="border rounded-lg px-3 py-2"
        />
        <select
          value={form.category}
          onChange={(e) => update("category", e.target.value)}
          className="border rounded-lg px-3 py-2"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <textarea
          value={form.details}
          onChange={(e) => update("details", e.target.value)}
          placeholder="What they do, address, phone, website — anything you know *"
          required
          rows={4}
          className="border rounded-lg px-3 py-2"
        />
        <input
          value={form.submittedBy}
          onChange={(e) => update("submittedBy", e.target.value)}
          placeholder="Your name (optional)"
          className="border rounded-lg px-3 py-2"
        />
        {message && <p className="text-green-700 text-sm">{message}</p>}
        {error && <p className="text-red-700 text-sm">{error}</p>}
        <button
          type="submit"
          className="bg-green-800 text-white rounded-lg py-2 font-semibold"
        >
          Send suggestion
        </button>
      </form>
    </main>
  );
}
