type Movie = {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
};

export default function MovieCard({ movie }: { movie: Movie }) {
  return (
    <div className="w-72 rounded-2xl overflow-hidden shadow-lg">
      {/* Poster */}
      <div className="relative">
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : "/no-image.png"}
          alt={movie.Title}
          className="w-full h-96 object-cover"
        />

        {/* Bottom gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>

        {/* Bottom content */}
        <div className="absolute bottom-0 w-full p-4 flex flex-col gap-2">
          {/* Title */}
          <h2 className="text-lg font-bold text-white truncate">
            {movie.Title}
          </h2>

          {/* Meta info */}
          <div className="flex justify-between text-xs text-gray-300">
            <span className="text-[#d4af37]">{movie.Year}</span>
            <span>{movie.Type}</span>
          </div>

          {/* Button */}
          <a
            href={`https://www.imdb.com/title/${movie.imdbID}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 text-center py-2 rounded-xl font-semibold text-black bg-gradient-to-r from-[#d4af37] via-white to-[#c0c0c0]"
          >
            View on IMDb
          </a>
        </div>
      </div>
    </div>
  );
}
