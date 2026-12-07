export default function ResourceCard({
  resource,
  isFavorite,
  onToggleFavorite,
}) {
  return (
    <div className="bg-white rounded-xl shadow p-5 border-t-4 border-green-800 flex flex-col gap-2">
      <div className="flex items-start justify-between">
        <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-2 py-1 rounded-full">
          {resource.category}
        </span>
        {onToggleFavorite && (
          <button
            onClick={() => onToggleFavorite(resource._id)}
            title={isFavorite ? "Remove from favorites" : "Save to favorites"}
            className={`text-2xl leading-none ${isFavorite ? "text-amber-500" : "text-gray-300 hover:text-amber-400"}`}
          >
            ★
          </button>
        )}
      </div>
      <h3 className="text-lg font-bold text-green-900">{resource.name}</h3>
      <p className="text-sm text-gray-700">{resource.description}</p>
      {resource.address && (
        <p className="text-sm text-gray-600">📍 {resource.address}</p>
      )}
      {resource.phone && (
        <p className="text-sm text-gray-600">📞 {resource.phone}</p>
      )}
      {resource.website && (
        <a
          href={resource.website}
          target="_blank"
          rel="noreferrer"
          className="text-sm text-green-700 underline"
        >
          Visit website
        </a>
      )}
      <p className="text-xs text-gray-500 mt-auto pt-2 border-t">
        📍 {resource.city} · Cost: {resource.cost}
        {resource.serves ? ` · Helps: ${resource.serves}` : ""}
      </p>
    </div>
  );
}
