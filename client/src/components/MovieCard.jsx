import { Link } from "react-router-dom";
import { Play, Plus, Check, Star } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function MovieCard({ movie }) {
  const { lang, myList, toggleMyList } = useApp();
  const isSaved = myList.includes(movie.id);
  const title = lang === "mn" ? movie.title : movie.titleEn;

  return (
    <div className="group relative overflow-hidden rounded-xl border border-zinc-800/80 bg-cinema-card transition duration-300 hover:-translate-y-1 hover:border-zinc-600 hover:shadow-xl hover:shadow-black/50">
      <Link to={`/movie/${movie.id}`} className="block">
        <div className="relative aspect-[2/3] w-full overflow-hidden">
          <img
            src={movie.poster}
            alt={title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

          {/* Дээд хэсгийн үнэлгээ ба төлөв */}
          <div className="absolute left-3 top-3 flex items-center gap-1 rounded-md bg-black/70 px-2 py-1 text-xs font-semibold text-amber-400 backdrop-blur-sm">
            <Star className="h-3 w-3 fill-amber-400" />
            {movie.rating}
          </div>

          {movie.isNew && (
            <div className="absolute right-3 top-3 rounded-md bg-cinema-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              {lang === "mn" ? "Шинэ" : "New"}
            </div>
          )}

          {/* Hover дээр гарч ирэх Play товч */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 transition duration-300 group-hover:opacity-100">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cinema-accent/90 text-white shadow-lg">
              <Play className="ml-0.5 h-5 w-5 fill-white" />
            </div>
          </div>

          {/* Доод хэсгийн мэдээлэл */}
          <div className="absolute bottom-0 left-0 right-0 p-3.5">
            <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-300">
              {movie.genre} • {movie.totalEpisodes} {lang === "mn" ? "анги" : "ep"}
            </p>
            <h3 className="mt-0.5 line-clamp-1 text-base font-semibold text-white">
              {title}
            </h3>
            <p className="mt-1 text-[11px] text-emerald-400">
              {lang === "mn" ? "1-7 анги үнэгүй" : "Ep 1-7 Free"}
            </p>
          </div>
        </div>
      </Link>

      {/* Миний жагсаалт руу нэмэх товч */}
      <button
        onClick={() => toggleMyList(movie.id)}
        className={`absolute bottom-3.5 right-3.5 flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition ${
          isSaved
            ? "border-emerald-500/60 bg-emerald-500/20 text-emerald-300"
            : "border-zinc-600 bg-black/60 text-zinc-200 hover:bg-white hover:text-black"
        }`}
        title={isSaved ? "Жагсаалтаас хасах" : "Миний жагсаалтад нэмэх"}
      >
        {isSaved ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
      </button>
    </div>
  );
}