import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Crown, Film, Globe, Menu, X, User } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Navbar() {
  const { lang, setLang, isSubscribed } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  const labels = {
    mn: {
      home: "Нүүр",
      all: "Бүх кино",
      categories: "Төрлүүд",
      myList: "Миний жагсаалт",
      premium: "Premium",
      account: "Миний хаяг",
    },
    en: {
      home: "Home",
      all: "All Movies",
      categories: "Categories",
      myList: "My List",
      premium: "Premium",
      account: "My Account",
    },
  };

  const t = labels[lang];

  const navItems = [
    { to: "/", label: t.home },
    { to: "/movies", label: t.all },
    { to: "/categories", label: t.categories },
    { to: "/my-list", label: t.myList },
    { to: "/premium", label: t.premium, isPremium: true },
    { to: "/account", label: t.account },
  ];

  const linkClass = ({ isActive }, isPremium) =>
    `flex items-center gap-1.5 text-sm font-medium transition-colors ${
      isActive
        ? isPremium
          ? "text-cinema-gold"
          : "text-white"
        : isPremium
        ? "text-cinema-gold/80 hover:text-cinema-gold"
        : "text-cinema-muted hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-cinema-bg/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Лого */}
        <Link to="/" className="flex items-center gap-2 text-white">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cinema-accent">
            <Film className="h-5 w-5 text-white" />
          </div>
          <div className="leading-none">
            <span className="text-lg font-bold tracking-tight">AI Cinema</span>
            <span className="block text-[10px] uppercase tracking-widest text-cinema-muted">
              Original Series
            </span>
          </div>
        </Link>

        {/* Компьютерийн цэс */}
        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={(state) => linkClass(state, item.isPremium)}
            >
              {item.isPremium && <Crown className="h-4 w-4" />}
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Баруун талын товчлуурууд */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setLang(lang === "mn" ? "en" : "mn")}
            className="flex items-center gap-1.5 rounded-full border border-zinc-700 px-3 py-1.5 text-xs font-semibold text-zinc-200 transition hover:border-zinc-500 hover:bg-zinc-800"
            title="Хэл солих"
          >
            <Globe className="h-3.5 w-3.5" />
            {lang === "mn" ? "EN" : "MN"}
          </button>

          <Link
            to="/account"
            className={`hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition sm:flex ${
              isSubscribed
                ? "bg-cinema-gold/20 text-cinema-gold border border-cinema-gold/40"
                : "bg-zinc-800 text-zinc-200 hover:bg-zinc-700"
            }`}
          >
            <User className="h-3.5 w-3.5" />
            {isSubscribed ? "VIP" : lang === "mn" ? "Үнэгүй" : "Free"}
          </Link>

          {/* Гар утасны цэс нээх товч */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 text-zinc-300 hover:bg-zinc-800 md:hidden"
            aria-label="Цэс нээх"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Гар утасны цэс */}
      {menuOpen && (
        <div className="border-t border-zinc-800 bg-cinema-card px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={(state) => linkClass(state, item.isPremium)}
              >
                {item.isPremium && <Crown className="h-4 w-4" />}
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}