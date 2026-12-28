import { Check, Crown, Film } from "lucide-react";
import { useApp } from "../context/AppContext";

const PLANS = [
  {
    id: "monthly",
    name: "Сарын эрх",
    price: "9,900₮",
    period: "/ сар",
    features: [
      "Бүх цувралын 8-р ангиас хойшх ангиуд нээлттэй",
      "Full HD 1080p чанар",
      "Хүссэн үедээ цуцлах боломж",
    ],
  },
  {
    id: "quarterly",
    name: "3 сарын эрх",
    price: "19,900₮",
    period: "/ 3 сар",
    popular: true,
    features: [
      "Сарын эрхийн бүх давуу тал",
      "Хэмнэлттэй багц",
      "Зар сурталчилгаагүй",
    ],
  },
  {
    id: "half-year",
    name: "6 сарын эрх",
    price: "29,900₮",
    period: "/ 6 сар",
    features: [
      "Бүх цувралын бүх анги нээлттэй",
      "2 төхөөрөмж дээр үзэх",
      "Шинэ бүтээлийг түрүүлж үзэх",
    ],
  },
  {
    id: "yearly",
    name: "Жилийн эрх",
    price: "39,900₮",
    period: "/ жил",
    features: [
      "Бүх боломж 100% нээлттэй",
      "Хамгийн хямд жилийн багц",
      "VIP тэмдэг",
    ],
  },
];

export default function Premium() {
  const {
    movies,
    isSubscribed,
    planName,
    rentedMovies,
    activateDemoSubscription,
    cancelDemoSubscription,
    rentDemoMovie,
  } = useApp();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-cinema-gold/40 bg-cinema-gold/10 px-3 py-1 text-xs font-semibold text-cinema-gold">
          <Crown className="h-3.5 w-3.5" />
          Premium Багц ба Кино Түрээс
        </span>
        <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
          Өөрт тохирох эрхээ сонгоорой
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-cinema-muted">
          Demo төлбөрийн интерфейс (бодит гүйлгээ хийгдэхгүй). Эхний 7 анги
          үргэлж үнэгүй.
        </p>

        {isSubscribed && (
          <div className="mx-auto mt-6 flex max-w-md items-center justify-between rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-5 py-3 text-sm text-emerald-300">
            <span>
              Идэвхтэй багц: <strong>{planName}</strong>
            </span>
            <button
              onClick={cancelDemoSubscription}
              className="text-xs underline hover:text-white"
            >
              Цуцлах
            </button>
          </div>
        )}
      </div>

      {/* 4 багц */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PLANS.map((plan) => (
          <div
            key={plan.id}
            className={`flex flex-col rounded-2xl border p-5 ${
              plan.popular
                ? "border-cinema-gold bg-cinema-card shadow-lg shadow-amber-500/10"
                : "border-zinc-800 bg-cinema-card"
            }`}
          >
            {plan.popular && (
              <span className="mb-2 self-start rounded-full bg-cinema-gold px-2.5 py-0.5 text-[10px] font-bold text-black">
                Санал болгох
              </span>
            )}
            <h2 className="text-lg font-bold text-white">{plan.name}</h2>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="text-2xl font-extrabold text-white">
                {plan.price}
              </span>
              <span className="text-xs text-cinema-muted">{plan.period}</span>
            </div>

            <ul className="mt-5 flex-1 space-y-2.5 text-xs text-zinc-300">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => activateDemoSubscription(plan.name)}
              className={`mt-6 w-full rounded-lg py-2.5 text-xs font-bold transition ${
                plan.popular
                  ? "bg-cinema-gold text-black hover:bg-amber-400"
                  : "bg-cinema-accent text-white hover:bg-red-700"
              }`}
            >
              Demo эрх идэвхжүүлэх
            </button>
          </div>
        ))}
      </div>

      {/* Нэг бүтэн кино түрээслэх хэсэг (2,500₮) */}
      <div className="mt-12 rounded-2xl border border-zinc-800 bg-cinema-card p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-xl font-bold text-white">
              <Film className="h-5 w-5 text-cinema-gold" />
              Нэг бүтэн кино түрээслэх — 2,500₮
            </h2>
            <p className="text-sm text-cinema-muted">
              Багц авалгүйгээр зөвхөн сонгосон нэг киноны бүх ангийг нээх.
            </p>
          </div>
        </div>

        {movies.length === 0 ? (
          <p className="mt-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 text-sm text-cinema-muted">
            Одоогоор түрээслэх кино нэмэгдээгүй байна.
          </p>
        ) : (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {movies.map((movie) => {
              const isRented = rentedMovies.includes(movie.id);
              return (
                <div
                  key={movie.id}
                  className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/60 p-3"
                >
                  <span className="text-sm font-semibold text-white">
                    {movie.title}
                  </span>
                  <button
                    onClick={() => rentDemoMovie(movie.id)}
                    disabled={isRented || isSubscribed}
                    className="rounded-lg bg-zinc-800 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-zinc-700 disabled:opacity-50"
                  >
                    {isSubscribed || isRented ? "Нээлттэй" : "2,500₮ Түрээс"}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}