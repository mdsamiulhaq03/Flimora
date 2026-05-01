import { useEffect, useState } from "react";
import MovieCard from "./assets/components/MovieCard";

const API_URL = "https://www.omdbapi.com/?apikey=936b057c";

type Movie = {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
};

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  async function searchMovies(title: string) {
    if (!title) return;

    const response = await fetch(`${API_URL}&s=${title}`);
    const data = await response.json();

    if (data.Response === "True") {
      setMovies(data.Search);
    } else {
      setMovies([]);
    }
  }

  // 🔥 LIVE SEARCH (runs when typing)
  useEffect(() => {
    const timeout = setTimeout(() => {
      searchMovies(searchTerm);
    }, 500); // debounce delay

    return () => clearTimeout(timeout);
  }, [searchTerm]);

  return (
    <div className="min-h-screen flex flex-col items-center bg-black text-white gap-8 py-10">
      {/* Title */}
      <h1 className="text-6xl font-extrabold bg-gradient-to-r from-[#d4af37] via-[#ffffff] to-[#c0c0c0] bg-clip-text text-transparent">
        FLIMORA
      </h1>

      {/* Search */}
      <div className="w-full max-w-md">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search movies..."
          className="w-full px-5 py-3 rounded-xl bg-white/10 text-white border border-white/20 outline-none"
        />
      </div>

      {/* Movies */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default App;
