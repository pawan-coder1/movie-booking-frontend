import React, { useEffect, useState } from "react";
import { getMovies } from "../services/api";

const fallbackImage = "https://via.placeholder.com/400x600?text=No+Image";

const MovieList = ({ selectMovie }) => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    getMovies()
      .then(res => setMovies(res.data))
      .catch(err => console.log(err));
  }, []);

  if (!movies.length) return <p className="text-center mt-10">No movies available</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
      {movies.map(movie => (
        <div key={movie.id} className="bg-white shadow rounded overflow-hidden">
          {/* Movie Poster with fallback */}
          <img
            src={movie.posterUrl || fallbackImage}
            alt={movie.title}
            className="w-full h-auto max-h-96 object-contain mx-auto"
          />

          <div className="p-4">
            <h3 className="text-xl font-bold">{movie.title}</h3>
            <p className="text-gray-600">{movie.genre} | {movie.durationMinutes} min</p>
            <p className="text-gray-700 mt-2">{movie.description}</p>

            <button
              className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              onClick={() => selectMovie(movie)}
            >
              Select
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MovieList;
