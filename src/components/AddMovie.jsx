import { useState } from "react";

export default function AddMovie({ onAdd }) {
  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 0,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newMovie.title || !newMovie.description || !newMovie.posterURL) return;
    onAdd(newMovie);
    setNewMovie({ title: "", description: "", posterURL: "", rating: 0 });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md rounded-lg p-4 max-w-lg mx-auto mb-6"
    >
      <h2 className="text-lg font-bold mb-4">Add a New Movie</h2>
      <input
        type="text"
        placeholder="Title"
        value={newMovie.title}
        onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
        className="w-full mb-2 px-3 py-2 border rounded"
      />
      <textarea
        placeholder="Description"
        value={newMovie.description}
        onChange={(e) => setNewMovie({ ...newMovie, description: e.target.value })}
        className="w-full mb-2 px-3 py-2 border rounded"
      />
      <input
        type="text"
        placeholder="Poster URL"
        value={newMovie.posterURL}
        onChange={(e) => setNewMovie({ ...newMovie, posterURL: e.target.value })}
        className="w-full mb-2 px-3 py-2 border rounded"
      />
      <input
        type="number"
        min="0"
        max="5"
        placeholder="Rating"
        value={newMovie.rating}
        onChange={(e) => setNewMovie({ ...newMovie, rating: Number(e.target.value) })}
        className="w-full mb-4 px-3 py-2 border rounded"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Add Movie
      </button>
    </form>
  );
}
