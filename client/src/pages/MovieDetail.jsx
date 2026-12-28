import { Link, useParams } from "react-router-dom";
import { Play, Lock, Check, Plus, Calendar, Film, Star } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function MovieDetail() {
  const { id } = useParams();
  const { lang, movies, myList, toggleMyList, canWatchEpisode } = useApp();

  const movie = movies.find((m) => m.id === id);

  if (!movie) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-white">Кино олдсонгүй</h1>
        <Link to="/movies" className="mt-4 inline-block text-cinema-accent">
          ← Бүх кино руу буцах
        </Link>
      </div>
    );
  }

  const isSaved = myList.includes(movie.id);
  const title = lang === "mn" ? movie.title : movie.titleEn;
  const description = lang === "mn" ? movie.description : movie.descriptionEn;

  return (
    <div>
      {/* Banner */}
      <section className="relative border-b border-zinc-800">
        <img
          src={movie.backdrop}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cinema-bg via-cinema-bg/80 to-cinema-bg/40" />

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row lg:px-8">
          <img
            src={movie.poster}
            alt={title}
            className="w-56 shrink-0 self-start rounded-xl border border-zinc-700 object-cover shadow-2xl"
          />

          <div className="flex flex-col justify-end">
            <div className="mb-3 flex flex-wrap items-center gap-3 text-xs font-medium text-zinc-300">
              <span className="rounded bg-cinema-accent px-2.5 py-1 text-white">
                {movie.genre}
              </span>
              <span className="flex items-center gap-1 text-amber-400">
                <Star className="h-3.5 w-3.5 fill-amber-400" />
                {movie.rating}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {movie.releaseDate}
              </span>
              <span className="flex items-center gap-1">
                <Film className="h-3.5 w-3.5" />
                {movie.totalEpisodes} {lang === "mn" ? "анги" : "episodes"}
              </span>
            </div>

            <h1 className="text-3xl font-extrabold text-white sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl leading-relaxed text-zinc-300">
              {description}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to={`/watch/${movie.id}/1`}
                className="inline-flex items-center gap-2 rounded-lg bg-cinema-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                <Play className="h-4 w-4 fill-white" />
                {lang === "mn" ? "1-р анги үзэх" : "Watch Episode 1"}
              </Link>

              <button
                onClick={() => toggleMyList(movie.id)}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-600 bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800"
              >
                {isSaved ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
                {isSaved
                  ? lang === "mn"
                    ? "Жагсаалтад байна"
                    : "Saved"
                  : lang === "mn"
                  ? "Миний жагсаалт"
                  : "My List"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Трейлер ба Ангиуд */}
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-3 lg:px-8">
        {/* Трейлер */}
        <div className="lg:col-span-1">
          <h2 className="mb-3 text-lg font-bold text-white">
            {lang === "mn" ? "Трейлер" : "Trailer"}
          </h2>
          <div className="overflow-hidden rounded-xl border border-zinc-800 bg-black">
            <video
              src={movie.trailerUrl}
              controls
              poster={movie.backdrop}
              className="aspect-video w-full object-cover"
            />
          </div>
          <p className="mt-3 text-xs text-cinema-muted">
            {lang === "mn"
              ? "Эхний 7 анги бүх хэрэглэгчдэд үнэгүй. 8-р ангиас эхлэн Premium эрх шаардлагатай."
              : "Episodes 1–7 are free for everyone. Episode 8+ requires Premium."}
          </p>
        </div>

        {/* Ангиудын жагсаалт */}
        <div className="lg:col-span-2">
          <h2 className="mb-3 text-lg font-bold text-white">
            {lang === "mn" ? "Бүх ангиуд" : "Episodes"} ({movie.totalEpisodes})
          </h2>

          <div className="grid gap-3 sm:grid-cols-2">
            {movie.episodes.map((ep) => {
              const unlocked = canWatchEpisode(ep.episodeNumber);
              return (
                <Link
                  key={ep.episodeNumber}
                  to={`/watch/${movie.id}/${ep.episodeNumber}`}
                  className={`flex items-center justify-between rounded-xl border p-4 transition ${
                    unlocked
                      ? "border-zinc-800 bg-cinema-card hover:border-zinc-600"
                      : "border-zinc-800/70 bg-zinc-900/50 hover:border-cinema-gold/60"
                  }`}
                >
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {ep.episodeNumber}-р анги
                    </p>
                    <p className="mt-0.5 text-xs text-cinema-muted">
                      {ep.duration}
                    </p>
                  </div>

                  {unlocked ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-400">
                      <Play className="h-3 w-3 fill-emerald-400" />
                      {ep.episodeNumber <= 7 ? "Үнэгүй" : "Нээлттэй"}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-cinema-gold/15 px-2.5 py-1 text-[11px] font-semibold text-cinema-gold">
                      <Lock className="h-3 w-3" />
                      Premium
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}