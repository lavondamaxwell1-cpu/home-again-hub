import { useEffect, useState } from "react";
import { fetchResources } from "../api";
import ResourceCard from "./ResourceCard";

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

export default function Directory() {
  const [resources, setResources] = useState([]);
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    fetchResources({ category, search })
      .then((data) => {
        setResources(data);
        setError("");
      })
      .catch(() => setError("Could not load resources. Is the server running?"))
      .finally(() => setLoading(false));
  }, [category, search]);

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search resources… try “housing” or “expungement”"
        className="w-full border rounded-lg px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-700"
      />

      <div className="flex flex-wrap gap-2 mt-5">
        <button
          onClick={() => setCategory("")}
          className={`px-3 py-1.5 rounded-full text-sm font-medium ${
            category === ""
              ? "bg-green-800 text-white"
              : "bg-white border text-green-900"
          }`}
        >
          All
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium ${
              category === c
                ? "bg-green-800 text-white"
                : "bg-white border text-green-900"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-gray-600">
        {loading
          ? "Loading…"
          : `${resources.length} resource${resources.length === 1 ? "" : "s"} found`}
      </p>
      {error && <p className="mt-2 text-red-700">{error}</p>}

      <div className="grid gap-5 mt-4 sm:grid-cols-2 lg:grid-cols-3">
        {resources.map((r) => (
          <ResourceCard key={r._id} resource={r} />
        ))}
      </div>
      {!loading && resources.length === 0 && !error && (
        <p className="mt-6 text-gray-600">
          No resources match that search yet.
        </p>
      )}
    </main>
  );
}
