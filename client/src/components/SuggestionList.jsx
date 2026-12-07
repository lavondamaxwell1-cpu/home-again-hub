import { useEffect, useState } from "react";
import { fetchSuggestions, deleteSuggestion } from "../api";

export default function SuggestionList() {
  const [suggestions, setSuggestions] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSuggestions()
      .then(setSuggestions)
      .catch(() => setError("Could not load suggestions."));
  }, []);

  async function handleDelete(id) {
    try {
      await deleteSuggestion(id);
      setSuggestions(suggestions.filter((s) => s._id !== id));
    } catch {
      setError("Could not remove that suggestion.");
    }
  }

  if (error)
    return <p className="text-red-700 text-sm max-w-2xl mx-auto">{error}</p>;
  if (suggestions.length === 0) {
    return (
      <p className="max-w-2xl mx-auto text-gray-600 bg-white rounded-xl shadow p-6">
        No suggestions waiting — when visitors suggest a resource, it will show
        up here for your review.
      </p>
    );
  }

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-3">
      <h3 className="text-lg font-bold text-green-900">
        Suggestions to review ({suggestions.length})
      </h3>
      {suggestions.map((s) => (
        <div
          key={s._id}
          className="bg-white rounded-xl shadow p-4 flex flex-col gap-1"
        >
          <p className="font-semibold text-green-950">
            {s.resourceName}{" "}
            <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
              {s.category}
            </span>
          </p>
          <p className="text-sm text-gray-700 whitespace-pre-line">
            {s.details}
          </p>
          {s.submittedBy && (
            <p className="text-xs text-gray-500">
              Suggested by {s.submittedBy}
            </p>
          )}
          <button
            onClick={() => handleDelete(s._id)}
            className="self-start text-sm text-red-700 underline mt-1"
          >
            Remove (reviewed)
          </button>
        </div>
      ))}
    </div>
  );
}
