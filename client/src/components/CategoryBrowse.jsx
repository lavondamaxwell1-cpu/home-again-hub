// CategoryBrowse.jsx — Home Again Hub "Browse by category" tiles
// What this does: shows the 9 Hub categories as big, plain-language tiles
// on the Directory page, under the Welcome section. Tapping a tile filters
// the directory to that category (city picker and search still work on top
// of it). Tapping the same tile again, or "All resources", clears the filter.
// Counts come from the `counts` prop, which Directory.jsx fills by fetching
// the full resource list once (unfiltered), so the numbers stay true even
// while a category is selected.
//
// Counts verified live Dec 9, 2026 (43 resources total):
// Housing 14, Support & Mentoring 7, Food 7, Jobs & Training 5,
// Money & Benefits 4, Legal Help 2, Transportation 2,
// ID & Documents 1, Health & Recovery 1.
// These will grow when the 40 sober-living + Greenlink entries are added
// (Housing especially) — the counts prop updates automatically.

const CATEGORIES = [
  {
    name: "Housing",
    icon: "🏠",
    line: "A place to stay — shelter, transitional housing, sober living",
  },
  {
    name: "Jobs & Training",
    icon: "💼",
    line: "Work, training, and help getting hired",
  },
  { name: "Food", icon: "🍽️", line: "Meals and food help, free or low-cost" },
  {
    name: "ID & Documents",
    icon: "🪪",
    line: "State ID, Social Security card, birth certificate",
  },
  {
    name: "Legal Help",
    icon: "⚖️",
    line: "Expungement, pardons, and free legal aid",
  },
  {
    name: "Transportation",
    icon: "🚌",
    line: "Buses and rides to get where you need to go",
  },
  {
    name: "Health & Recovery",
    icon: "❤️",
    line: "Clinics, recovery support, and health care",
  },
  {
    name: "Money & Benefits",
    icon: "💵",
    line: "Benefits, bills help, and money basics",
  },
  {
    name: "Support & Mentoring",
    icon: "🤝",
    line: "People who walk with you — mentors and support groups",
  },
];

export default function CategoryBrowse({
  counts = {},
  activeCategory = "",
  onSelect,
}) {
  const pick = (name) => {
    // Tapping the active tile clears the filter; otherwise select it.
    // Also updates the address bar (?category=Housing) so prison staff
    // can bookmark or share one category at a time.
    const next = name === activeCategory ? "" : name;
    const url = new URL(window.location.href);
    if (next) url.searchParams.set("category", next);
    else url.searchParams.delete("category");
    window.history.replaceState(null, "", url);
    onSelect(next);
    // Jump down to the results so the filtered cards are in view.
    document
      .getElementById("resource-results")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="mb-6">
      <h2 className="text-xl font-bold text-[#123332] mb-1">
        Browse by category
      </h2>
      <p className="text-sm text-gray-600 mb-4">
        Tap a category to see only that kind of help. The city picker and search
        box still work, so you can narrow it further.
      </p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((c) => {
          const n = counts[c.name] || 0;
          const active = c.name === activeCategory;
          return (
            <button
              key={c.name}
              type="button"
              onClick={() => pick(c.name)}
              aria-pressed={active}
              className={
                "text-left rounded-2xl border-2 px-4 py-4 transition " +
                (active
                  ? "bg-[#123332] text-white border-[#123332]"
                  : "bg-white text-[#123332] border-emerald-100 hover:border-[#123332]")
              }
            >
              <span className="text-2xl" aria-hidden="true">
                {c.icon}
              </span>
              <span className="block font-bold mt-1">{c.name}</span>
              <span
                className={
                  "block text-sm " +
                  (active ? "text-emerald-100" : "text-gray-600")
                }
              >
                {c.line}
              </span>
              <span
                className={
                  "block text-sm font-semibold mt-2 " +
                  (active ? "text-amber-300" : "text-emerald-700")
                }
              >
                {n} {n === 1 ? "resource" : "resources"}
              </span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => pick("")}
          className="text-left rounded-2xl border-2 px-4 py-4 bg-amber-50 text-[#123332] border-amber-200 hover:border-[#123332] transition"
        >
          <span className="text-2xl" aria-hidden="true">
            🔍
          </span>
          <span className="block font-bold mt-1">All resources</span>
          <span className="block text-sm text-gray-600">
            See everything at once, with search and the city picker.
          </span>
          <span className="block text-sm font-semibold mt-2 text-emerald-700">
            {Object.values(counts).reduce((a, b) => a + b, 0)} resources
          </span>
        </button>
      </div>
    </section>
  );
}
