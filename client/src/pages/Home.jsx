import { Link } from "react-router-dom";
import { Film, Crown, LogIn } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Home() {
  const { lang, movies, currentUser } = useApp();

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-zinc-800 bg-cinema-card text-cinema-accent">
        <Film className="h-8 w-8" />
      </div>

      <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
        {lang === "mn" ? "AI Cinema Platform" : "AI Cinema Platform"}
      </h1>

      <p className="mt-3 max-w-lg text-sm leading-relaxed text-cinema-muted">
        {lang === "mn"
          ? "Одоогоор системд ямар ч кино оруулаагүй байна. Та бүртгүүлж/нэвтэрч орж болох ба Premium багц, кино түрээсийн сонголтуудыг урьдчилан харж болно."
          : "No movies have been uploaded yet. You can sign in, register, or preview subscription and rental plans."}
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        {!currentUser ? (
          <Link
            to="/auth"
            className="inline-flex items-center gap-2 rounded-lg bg-cinema-accent px-6 py-3 text-sm font-bold text-white transition hover:bg-red-700"
          >
            <LogIn className="h-4 w-4" />
            {lang === "mn" ? "Нэвтрэх / Бүртгүүлэх" : "Login / Register"}
          </Link>
        ) : (
          <Link
            to="/account"
            className="inline-flex items-center gap-2 rounded-lg bg-zinc-800 px-6 py-3 text-sm font-bold text-white transition hover:bg-zinc-700"
          >
            {lang === "mn" ? "Миний хаяг руу орох" : "Go to My Account"}
          </Link>
        )}

        <Link
          to="/premium"
          className="inline-flex items-center gap-2 rounded-lg border border-cinema-gold/50 bg-cinema-gold/10 px-6 py-3 text-sm font-bold text-cinema-gold transition hover:bg-cinema-gold/20"
        >
          <Crown className="h-4 w-4" />
          {lang === "mn" ? "Premium багц харах" : "View Premium"}
        </Link>
      </div>

      {movies.length > 0 && (
        <p className="mt-6 text-xs text-zinc-400">
          Нийт {movies.length} кино байна.
        </p>
      )}
    </div>
  );
}