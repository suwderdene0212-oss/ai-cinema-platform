import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronLeft, ChevronRight, Lock, Crown, Play } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Watch() {
  const { id, ep } = useParams();
  const episodeNumber = Number(ep) || 1;
  const { lang, movies, canWatchEpisode, recordWatchHistory } = useApp();

  const movie = movies.find((m) => m.id === id);
  const currentEpisode = movie?.episodes.find(
    (e) => e.episodeNumber === episodeNumber
  );

  const unlocked = canWatchEpisode(episodeNumber);

  useEffect(() => {
    if (movie && currentEpisode && unlocked) {
      recordWatchHistory(movie.id, episodeNumber);
    }
  }, [movie?.id, episodeNumber, unlocked]);

  if (!movie || !currentEpisode) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-white">Анги олдсонгүй</h1>
        <Link to="/movies" className="mt-4 inline-block text-cinema-accent">
          ← Бүх кино руу буцах
        </Link>
      </div>
    );
  }

  const prevEp = episodeNumber > 1 ? episodeNumber - 1 : null;
  const nextEp =
    episodeNumber < movie.totalEpisodes ? episodeNumber + 1 : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-4 flex items-center justify-between">
        <Link
          to={`/movie/${movie.id}`}
          className="text-sm text-cinema-muted hover:text-white"
        >
          ← {lang === "mn" ? movie.title : movie.titleEn}
        </Link>
        <span className="text-xs font-medium text-zinc-400">
          {episodeNumber} / {movie.totalEpisodes}
        </span>
      </div>

      {/* Видео тоглуулагч эсвэл Түгжээтэй дэлгэц */}
      <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-black">
        {unlocked ? (
          <video
            key={`${movie.id}-${episodeNumber}`}
            src={currentEpisode.videoUrl}
            controls
            autoPlay
            poster={movie.backdrop}
            className="aspect-video w-full"
          />
        ) : (
          <div className="flex aspect-video flex-col items-center justify-center bg-gradient-to-b from-zinc-900 to-black p-6 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-cinema-gold/40 bg-cinema-gold/10 text-cinema-gold">
              <Lock className="h-8 w-8" />
            </div>
            <h2 className="text-2xl font-bold text-white">
              {episodeNumber}-р анги түгжээтэй байна
            </h2>
            <p className="mt-2 max-w-md text-sm text-zinc-400">
              Эхний 7 анги үнэгүй. 8-р ангиас хойшх бүх ангийг үзэхийн тулд
              Premium эрхээ идэвхжүүлнэ үү.
            </p>
            <Link
              to="/premium"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-cinema-gold px-6 py-3 text-sm font-bold text-black transition hover:bg-amber-400"
            >
              <Crown className="h-4 w-4" />
              Premium эрх нээх
            </Link>
          </div>
        )}
      </div>

      {/* Гарчиг ба Өмнөх / Дараагийн анги */}
      <div className="mt-6 flex flex-col gap-4 border-b border-zinc-800 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">
            {currentEpisode.title}
          </h1>
          <p className="mt-1 text-sm text-cinema-muted">
            {currentEpisode.description}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          {prevEp ? (
            <Link
              to={`/watch/${movie.id}/${prevEp}`}
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-cinema-card px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
            >
              <ChevronLeft className="h-4 w-4" />
              Өмнөх
            </Link>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 px-4 py-2 text-sm text-zinc-600">
              <ChevronLeft className="h-4 w-4" />
              Өмнөх
            </span>
          )}

          {nextEp ? (
            <Link
              to={`/watch/${movie.id}/${nextEp}`}
              className="inline-flex items-center gap-1 rounded-lg bg-cinema-accent px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
            >
              Дараагийн анги
              <ChevronRight className="h-4 w-4" />
            </Link>
          ) : null}
        </div>
      </div>

      {/* Ангиудын жагсаалт */}
      <div className="mt-8">
        <h2 className="mb-4 text-lg font-bold text-white">Бүх ангиуд</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6">
          {movie.episodes.map((item) => {
            const isCurrent = item.episodeNumber === episodeNumber;
            const isOpen = canWatchEpisode(item.episodeNumber);
            return (
              <Link
                key={item.episodeNumber}
                to={`/watch/${movie.id}/${item.episodeNumber}`}
                className={`flex items-center justify-between rounded-lg border px-3 py-2.5 text-sm font-medium transition ${
                  isCurrent
                    ? "border-cinema-accent bg-cinema-accent/20 text-white"
                    : isOpen
                    ? "border-zinc-800 bg-cinema-card text-zinc-200 hover:border-zinc-600"
                    : "border-zinc-800/60 bg-zinc-900/40 text-zinc-400 hover:border-cinema-gold/50"
                }`}
              >
                <span>{item.episodeNumber}-р анги</span>
                {isOpen ? (
                  <Play className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Lock className="h-3.5 w-3.5 text-cinema-gold" />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}