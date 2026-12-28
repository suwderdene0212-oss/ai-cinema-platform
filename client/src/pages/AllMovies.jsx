import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { useApp } from "../context/AppContext";
import { GENRES } from "../data/mockMovies";
import MovieCard from "../components/MovieCard";

export default function AllMovies() {
  const { lang, movies } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialGenre = searchParams.get("genre") || "All";

  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState(initialGenre);
  const [sortBy, setSortBy] = useState("newest");

  const filteredMovies = useMemo(() => {
    let result = [...movies];

    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.titleEn.toLowerCase().includes(q)
      );
    }

    if (genre !== "All") {
      result = result.filter((m) => m.genre === genre);
    }

    if (sortBy === "newest") {
      result.sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate));
    } else if (sortBy === "popular") {
      result.sort((a, b) => Number(b.rating) - Number(a.rating));
    }

    return result;
  }, [movies, query, genre, sortBy]);

  const handleGenreChange = (g) => {
    setGenre(g);
    if (g === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ genre: g });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">
            {lang === "mn" ? "Бүх кино ба цуврал" : "All Movies & Series"}
          </h1>
          <p className="mt-1 text-sm text-cinema-muted">
            {lang === "mn"
              ? `Нийт ${filteredMovies.length} бүтээл олдлоо`
              : `${filteredMovies.length} titles found`}
          </p>
        </div>

        {/* Хайлт ба эрэмбэлэх */}
        <div className="flex flex-wrap gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === "mn" ? "Кино хайх..." : "Search title..."}
              className="w-60 rounded-lg border border-zinc-700 bg-cinema-card py-2 pl-9 pr-3 text-sm text-white placeholder-zinc-500 focus:border-cinema-accent focus:outline-none"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-lg border border-zinc-700 bg-cinema-card px-3 py-2 text-sm text-white focus:border-cinema-accent focus:outline-none"
          >
            <option value="newest">
              {lang === "mn" ? "Хамгийн шинэ" : "Newest"}
            </option>
            <option value="popular">
              {lang === "mn" ? "Хамгийн эрэлттэй" : "Most Popular"}
            </option>
          </select>
        </div>
      </div>

      {/* Төрлөөр шүүх товчлуурууд */}
      <div className="mb-8 flex flex-wrap gap-2">
        {GENRES.map((g) => (
          <button
            key={g}
            onClick={() => handleGenreChange(g)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              genre === g
                ? "bg-cinema-accent text-white"
                : "border border-zinc-700 bg-cinema-card text-zinc-300 hover:border-zinc-500"
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      {filteredMovies.length === 0 ? (
        <div className="rounded-xl border border-zinc-800 bg-cinema-card py-16 text-center text-cinema-muted">
          {lang === "mn"
            ? "Таны хайлтад тохирох кино олдсонгүй."
            : "No movies match your search."}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:gap-6">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}