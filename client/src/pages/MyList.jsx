import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import MovieCard from "../components/MovieCard";

export default function MyList() {
  const { lang, movies, myList } = useApp();
  const savedMovies = movies.filter((m) => myList.includes(m.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-3xl font-bold text-white">
        {lang === "mn" ? "Миний жагсаалт" : "My List"}
      </h1>

      {savedMovies.length === 0 ? (
        <div className="rounded-xl border border-zinc-800 bg-cinema-card py-16 text-center">
          <p className="text-cinema-muted">
            {lang === "mn"
              ? "Одоогоор хадгалсан кино алга байна."
              : "Your list is currently empty."}
          </p>
          <Link
            to="/movies"
            className="mt-4 inline-block rounded-lg bg-cinema-accent px-5 py-2.5 text-sm font-semibold text-white"
          >
            {lang === "mn" ? "Кино үзэх" : "Browse Movies"}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:gap-6">
          {savedMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}