export default function MovieCard({ title, description, posterURL, rating }) {
  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden w-64 m-4">
      <img
        src={posterURL}
        alt={title}
        className="w-full h-80 object-cover"
      />
      <div className="p-4">
        <h2 className="text-xl font-bold">{title}</h2>
        <p className="text-gray-600 text-sm mb-2">{description}</p>
        <p className="text-yellow-500 font-bold">⭐ {rating}/5</p>
      </div>
    </div>
  );
}
