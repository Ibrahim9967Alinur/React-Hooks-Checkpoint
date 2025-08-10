export default function Filter({ filter, setFilter }) {
  return (
    <div className="flex justify-center space-x-4 mb-6">
      <input
        type="text"
        placeholder="Search by title..."
        value={filter.title}
        onChange={(e) => setFilter({ ...filter, title: e.target.value })}
        className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none"
      />

      <input
        type="number"
        min="0"
        max="5"
        placeholder="Min rating"
        value={filter.rating}
        onChange={(e) => setFilter({ ...filter, rating: Number(e.target.value) })}
        className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none w-28"
      />
    </div>
  );
}
