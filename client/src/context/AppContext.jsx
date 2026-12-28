import { createContext, useContext, useEffect, useState } from "react";
import { MOCK_MOVIES } from "../data/mockMovies";

const AppContext = createContext(null);
const STORAGE_KEY = "ai_cinema_stage1_state_v2";

const DEFAULT_STATE = {
  currentUser: null, // { name, email, role }
  registeredUsers: [], // Stage 1 demo бүртгэлүүд
  myList: [],
  watchHistory: [],
  isSubscribed: false,
  planName: null,
  rentedMovies: [], // Түрээслэсэн киноны ID-нууд
};

export function AppProvider({ children }) {
  const [lang, setLang] = useState("mn");
  const [movies] = useState(MOCK_MOVIES);

  const [state, setState] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        ...DEFAULT_STATE,
        ...saved,
        registeredUsers: Array.isArray(saved.registeredUsers) ? saved.registeredUsers : [],
        myList: Array.isArray(saved.myList) ? saved.myList : [],
        watchHistory: Array.isArray(saved.watchHistory) ? saved.watchHistory : [],
        rentedMovies: Array.isArray(saved.rentedMovies) ? saved.rentedMovies : [],
      };
    } catch {
      return DEFAULT_STATE;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const registerDemoUser = ({ name, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const exists = state.registeredUsers.some((u) => u.email === normalizedEmail);
    if (exists) {
      return { ok: false, message: "Энэ имэйлээр бүртгэл аль хэдийн байна." };
    }
    const newUser = {
      name: name.trim(),
      email: normalizedEmail,
      password, // Stage 1 demo; Stage 3 дээр backend дээр hash хийнэ
      role: "user",
    };
    setState((prev) => ({
      ...prev,
      registeredUsers: [...prev.registeredUsers, newUser],
      currentUser: { name: newUser.name, email: newUser.email, role: newUser.role },
    }));
    return { ok: true };
  };

  const loginDemoUser = ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const found = state.registeredUsers.find(
      (u) => u.email === normalizedEmail && u.password === password
    );
    if (!found) {
      return { ok: false, message: "Имэйл эсвэл нууц үг буруу байна." };
    }
    setState((prev) => ({
      ...prev,
      currentUser: { name: found.name, email: found.email, role: found.role },
    }));
    return { ok: true };
  };

  const logoutDemoUser = () => {
    setState((prev) => ({
      ...prev,
      currentUser: null,
    }));
  };

  const toggleMyList = (movieId) => {
    setState((prev) => {
      const exists = prev.myList.includes(movieId);
      return {
        ...prev,
        myList: exists
          ? prev.myList.filter((id) => id !== movieId)
          : [...prev.myList, movieId],
      };
    });
  };

  const recordWatchHistory = (movieId, episodeNumber) => {
    setState((prev) => {
      const filtered = prev.watchHistory.filter((item) => item.movieId !== movieId);
      return {
        ...prev,
        watchHistory: [
          { movieId, episodeNumber, updatedAt: new Date().toISOString() },
          ...filtered,
        ].slice(0, 12),
      };
    });
  };

  const activateDemoSubscription = (planName) => {
    setState((prev) => ({
      ...prev,
      isSubscribed: true,
      planName,
    }));
  };

  const cancelDemoSubscription = () => {
    setState((prev) => ({
      ...prev,
      isSubscribed: false,
      planName: null,
    }));
  };

  const rentDemoMovie = (movieId) => {
    setState((prev) => ({
      ...prev,
      rentedMovies: prev.rentedMovies.includes(movieId)
        ? prev.rentedMovies
        : [...prev.rentedMovies, movieId],
    }));
  };

  const canWatchEpisode = (movieId, episodeNumber) => {
    if (episodeNumber <= 7) return true;
    if (state.isSubscribed) return true;
    return state.rentedMovies.includes(movieId);
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        movies,
        ...state,
        registerDemoUser,
        loginDemoUser,
        logoutDemoUser,
        toggleMyList,
        recordWatchHistory,
        activateDemoSubscription,
        cancelDemoSubscription,
        rentDemoMovie,
        canWatchEpisode,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}