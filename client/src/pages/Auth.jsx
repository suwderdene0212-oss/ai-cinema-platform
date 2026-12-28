import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogIn, UserPlus } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Auth() {
  const { lang, registerDemoUser, loginDemoUser } = useApp();
  const navigate = useNavigate();

  const [mode, setMode] = useState("login"); // "login" | "register"
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Имэйл болон нууц үгээ оруулна уу.");
      return;
    }

    if (mode === "register") {
      if (!name.trim()) {
        setError("Нэрээ оруулна уу.");
        return;
      }
      const res = registerDemoUser({ name, email, password });
      if (!res.ok) {
        setError(res.message);
        return;
      }
      navigate("/account");
    } else {
      const res = loginDemoUser({ email, password });
      if (!res.ok) {
        setError(res.message);
        return;
      }
      navigate("/account");
    }
  };

  return (
    <div className="mx-auto flex max-w-md flex-col justify-center px-4 py-16">
      <div className="rounded-2xl border border-zinc-800 bg-cinema-card p-8 shadow-2xl">
        <div className="mb-6 flex rounded-xl border border-zinc-800 bg-zinc-900 p-1">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError("");
            }}
            className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition ${
              mode === "login"
                ? "bg-cinema-accent text-white"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <LogIn className="h-4 w-4" />
            {lang === "mn" ? "Нэвтрэх" : "Login"}
          </button>

          <button
            type="button"
            onClick={() => {
              setMode("register");
              setError("");
            }}
            className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition ${
              mode === "register"
                ? "bg-cinema-accent text-white"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <UserPlus className="h-4 w-4" />
            {lang === "mn" ? "Бүртгүүлэх" : "Register"}
          </button>
        </div>

        <h1 className="text-2xl font-bold text-white">
          {mode === "login"
            ? lang === "mn"
              ? "Хаягтаа нэвтрэх"
              : "Sign In"
            : lang === "mn"
            ? "Шинэ хаяг нээх"
            : "Create Account"}
        </h1>
        <p className="mt-1 text-xs text-cinema-muted">
          Stage 1 туршилтын бүртгэл (хөтчид түр хадгалагдана).
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === "register" && (
            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                {lang === "mn" ? "Нэр" : "Name"}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Жишээ: Тэмүүлэн"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2.5 text-sm text-white focus:border-cinema-accent focus:outline-none"
              />
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-300">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2.5 text-sm text-white focus:border-cinema-accent focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-300">
              {lang === "mn" ? "Нууц үг" : "Password"}
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2.5 text-sm text-white focus:border-cinema-accent focus:outline-none"
            />
          </div>

          {error && (
            <p className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-cinema-accent py-3 text-sm font-bold text-white transition hover:bg-red-700"
          >
            {mode === "login"
              ? lang === "mn"
                ? "Нэвтрэх"
                : "Sign In"
              : lang === "mn"
              ? "Бүртгүүлэх"
              : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
}