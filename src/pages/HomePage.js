import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const HomePage = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/trending/movie/week?api_key=${process.env.REACT_APP_TMDB_KEY}`
        );
        const data = await res.json();
        setMovies(data.results.slice(0, 8)); // show top 8 trending
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    };

    fetchMovies();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-900 via-black to-gray-900 text-white">
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <h1 className="text-5xl font-bold mb-4">🎬 Online Movie Booking</h1>
        <p className="text-lg mb-6 text-gray-300">
          Book your favorite movies anytime, anywhere.
        </p>

        <div className="flex gap-6">
          <Link
            to="/login"
            className="bg-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="bg-green-600 px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition"
          >
            Register
          </Link>
        </div>
      </div>

      {/* Trending Movies Section */}
      <div className="px-8 py-12">
        <h2 className="text-3xl font-bold mb-6">🔥 Trending Movies</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:scale-105 transition-transform"
            >
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                className="w-full h-72 object-cover"
              />
              <div className="p-3">
                <h3 className="text-lg font-semibold">{movie.title}</h3>
                <p className="text-sm text-gray-400">
                  ⭐ {movie.vote_average.toFixed(1)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
