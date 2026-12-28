import { Link } from "react-router-dom";
import { Crown, User, History, LogOut, LogIn } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Account() {
  const {
    currentUser,
    logoutDemoUser,
    isSubscribed,
    planName,
    rentedMovies,
    watchHistory,
    movies,
  } = useApp();

  if (!currentUser) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center px-4 py-20 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-zinc-800 text-zinc-300">
          <User className="h-7 w-7" />
        </div>
        <h1 className="text-2xl font-bold text-white">Та нэвтрээгүй байна</h1>
        <p className="mt-2 text-sm text-cinema-muted">
          Хаяг, захиалга, түрээслэсэн кино болон түүхээ харахын тулд нэвтэрнэ үү.
        </p>
        <Link
          to="/auth"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-cinema-accent px-6 py-3 text-sm font-bold text-white hover:bg-red-700"
        >
          <LogIn className="h-4 w-4" />
          Нэвтрэх / Бүртгүүлэх
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-zinc-800 bg-cinema-card p-6">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-zinc-800 text-zinc-200">
            <User className="h-7 w-7" />
          </div>
          <h1 className="mt-4 text-xl font-bold text-white">{currentUser.name}</h1>
          <p className="text-sm text-cinema-muted">{currentUser.email}</p>

          <div className="mt-6 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
            <p className="text-xs text-cinema-muted">Захиалгын төлөв</p>
            <div className="mt-1 flex items-center gap-2 font-semibold">
              <Crown
                className={`h-4 w-4 ${
                  isSubscribed ? "text-cinema-gold" : "text-zinc-500"
                }`}
              />
              <span className={isSubscribed ? "text-cinema-gold" : "text-zinc-300"}>
                {isSubscribed ? `Premium (${planName})` : "Үнэгүй эрх"}
              </span>
            </div>
            <p className="mt-2 text-xs text-zinc-400">
              Түрээслэсэн кино: {rentedMovies.length}
            </p>
          </div>

          <button
            onClick={logoutDemoUser}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 py-2.5 text-sm font-semibold text-zinc-200 hover:bg-zinc-800"
          >
            <LogOut className="h-4 w-4" />
            Гарах
          </button>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-cinema-card p-6 md:col-span-2">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-white">
            <History className="h-5 w-5 text-cinema-accent" />
            Сүүлд үзсэн түүх
          </h2>
          {watchHistory.length === 0 || movies.length === 0 ? (
            <p className="text-sm text-cinema-muted">
              Одоогоор үзсэн киноны түүх алга байна.
            </p>
          ) : (
            <p className="text-sm text-zinc-300">
              Нийт {watchHistory.length} бичлэг байна.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}