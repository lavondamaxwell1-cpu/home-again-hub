import { useEffect, useState } from "react";
import { fetchResources, getMe, toggleFavorite } from "../api";
import { CITIES } from "../data/cities";
import ResourceCard from "./ResourceCard";
import Welcome from "./Welcome";
import CategoryBrowse from "./CategoryBrowse";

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

export default function Directory({ user }) {
  const [resources, setResources] = useState([]);
  const [category, setCategory] = useState(() => new URLSearchParams(window.location.search).get("category") || "");
  const [counts, setCounts] = useState({});
  const [visibleCount, setVisibleCount] = useState(12);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchResources({ category, search, city })
      .then((data) => {
        setResources(data);
        setError("");
      })
      .catch(() => setError("Could not load resources. Is the server running?"))
      .finally(() => setLoading(false));
  }, [category, search, city]);

  useEffect(() => {
    if (!user) {
      setFavoriteIds([]);
      return;
    }
    getMe()
      .then((me) => setFavoriteIds(me.favorites.map((f) => f._id)))
      .catch(() => setFavoriteIds([]));
  }, [user]);
  useEffect(() => { fetchResources({ category: "", search: "", city: "" }).then((data) => { const tally = {}; data.forEach((r) => { tally[r.category] = (tally[r.category] || 0) + 1; }); setCounts(tally); }).catch(() => {}); }, []);
  useEffect(() => { setVisibleCount(12); }, [category, search, city, showFavorites]);

  async function handleToggleFavorite(id) {
    try {
      const favorites = await toggleFavorite(id);
      setFavoriteIds(favorites.map((f) => f._id));
    } catch {
      setError("Could not update favorites. Please sign in again.");
    }
  }

  const shown = showFavorites
    ? resources.filter((r) => favoriteIds.includes(r._id))
    : resources;

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <Welcome />
      <CategoryBrowse counts={counts} activeCategory={category} onSelect={setCategory} />
      <label className="block mb-4">
        <span className="text-sm font-medium text-green-900">Your area</span>
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="mt-1 w-full border rounded-lg px-4 py-3 shadow-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-700"
        >
          <option value="">All of South Carolina</option>
          {CITIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </label>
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
        {user && (
          <button
            onClick={() => setShowFavorites(!showFavorites)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium ${
              showFavorites
                ? "bg-amber-400 text-green-950"
                : "bg-white border text-amber-600"
            }`}
          >
            ★ My favorites
          </button>
        )}
      </div>

      <p className="mt-6 text-sm text-gray-600">
        {loading
          ? "Loading…"
          : `${shown.length} resource${shown.length === 1 ? "" : "s"} found`}
      </p>
      {error && <p className="mt-2 text-red-700">{error}</p>}

      <div id="resource-results" className="grid gap-5 mt-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.slice(0, visibleCount).map((r) => (
          <ResourceCard
            key={r._id}
            resource={r}
            isFavorite={favoriteIds.includes(r._id)}
            onToggleFavorite={user ? handleToggleFavorite : null}
          />
        ))}
      </div>
      {!loading && visibleCount < shown.length && (<div className="mt-6 text-center"><button type="button" onClick={() => setVisibleCount((c) => c + 12)} className="px-5 py-2.5 rounded-full bg-[#123332] text-white font-semibold">Show more ({shown.length - visibleCount} remaining)</button></div>)}
      {!loading && shown.length === 0 && !error && (
        <p className="mt-6 text-gray-600">
          {showFavorites
            ? "No favorites saved yet — tap the star on any resource to save it here."
            : "No resources match that search yet."}
        </p>
      )}
    </main>
  );
}
