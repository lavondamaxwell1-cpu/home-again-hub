import { useState } from "react";
import { addResource } from "../api";
import { CITIES } from "../data/cities";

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
  name: "",
  category: "Jobs & Training",
  city: "Columbia",
  description: "",
  address: "",
  phone: "",
  website: "",
  cost: "Free",
  serves: "",
};

export default function AddResourceForm() {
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
      const saved = await addResource(form);
      setMessage(`Added: ${saved.name}`);
      setForm(EMPTY);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow p-6 max-w-2xl mx-auto flex flex-col gap-3"
    >
      <h2 className="text-xl font-bold text-green-900">Add a resource</h2>
      <input
        value={form.name}
        onChange={(e) => update("name", e.target.value)}
        placeholder="Organization name *"
        required
        className="border rounded-lg px-3 py-2"
      />
      <select
        value={form.city}
        onChange={(e) => update("city", e.target.value)}
        className="border rounded-lg px-3 py-2"
      >
        <option value="Statewide">Statewide (shows under every city)</option>
        {CITIES.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <select value={form.category} onChange={(e) => update("category", e.target.value)} className="border rounded-lg px-3 py-2">{CATEGORIES.map((c) => (<option key={c} value={c}>{c}</option>))}</select>
      <textarea
        value={form.description}
        onChange={(e) => update("description", e.target.value)}
        placeholder="What they do *"
        required
        rows={3}
        className="border rounded-lg px-3 py-2"
      />
      <input
        value={form.address}
        onChange={(e) => update("address", e.target.value)}
        placeholder="Address (optional)"
        className="border rounded-lg px-3 py-2"
      />
      <input
        value={form.phone}
        onChange={(e) => update("phone", e.target.value)}
        placeholder="Phone (optional)"
        className="border rounded-lg px-3 py-2"
      />
      <input
        value={form.website}
        onChange={(e) => update("website", e.target.value)}
        placeholder="Website (optional)"
        className="border rounded-lg px-3 py-2"
      />
      <select
        value={form.cost}
        onChange={(e) => update("cost", e.target.value)}
        className="border rounded-lg px-3 py-2"
      >
        <option value="Free">Free</option>
        <option value="Paid">Paid</option>
        <option value="Free & Paid">Free & Paid</option>
      </select>
      <input
        value={form.serves}
        onChange={(e) => update("serves", e.target.value)}
        placeholder="Who it helps (optional)"
        className="border rounded-lg px-3 py-2"
      />
      {message && <p className="text-green-700 text-sm">{message}</p>}
      {error && <p className="text-red-700 text-sm">{error}</p>}
      <button
        type="submit"
        className="bg-green-800 text-white rounded-lg py-2 font-semibold"
      >
        Add resource
      </button>
    </form>
  );
}
