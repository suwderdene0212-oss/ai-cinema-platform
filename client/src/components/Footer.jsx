import { Link } from "react-router-dom";
import { Film } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-zinc-800/80 bg-cinema-card/60">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-cinema-muted sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-zinc-200">
          <Film className="h-4 w-4 text-cinema-accent" />
          <span className="font-semibold">AI Cinema</span>
        </div>

        <div className="flex flex-wrap justify-center gap-5">
          <Link to="/movies" className="hover:text-white">
            Бүх кино
          </Link>
          <Link to="/categories" className="hover:text-white">
            Төрлүүд
          </Link>
          <Link to="/premium" className="hover:text-cinema-gold">
            Premium
          </Link>
          <Link to="/account" className="hover:text-white">
            Миний хаяг
          </Link>
        </div>

        <p className="text-xs">© 2026 AI Cinema Platform</p>
      </div>
    </footer>
  );
}