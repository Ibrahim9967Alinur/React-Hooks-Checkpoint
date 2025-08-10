import MovieCard from "./MovieCard";

export default function MovieList({ movies }) {
  return (
    <div className="flex flex-wrap justify-center">
      {movies.length > 0 ? (
        movies.map((movie, index) => <MovieCard key={index} {...movie} />)
      ) : (
        <p className="text-gray-500 mt-6">No movies found</p>
      )}
    </div>
  );
}
