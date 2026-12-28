import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import AllMovies from "./pages/AllMovies";
import MovieDetail from "./pages/MovieDetail";
import Watch from "./pages/Watch";
import Premium from "./pages/Premium";
import MyList from "./pages/MyList";
import Account from "./pages/Account";
import Auth from "./pages/Auth";

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="flex min-h-screen flex-col bg-cinema-bg text-cinema-text">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/movies" element={<AllMovies />} />
              <Route path="/categories" element={<AllMovies />} />
              <Route path="/my-list" element={<MyList />} />
              <Route path="/movie/:id" element={<MovieDetail />} />
              <Route path="/watch/:id/:ep" element={<Watch />} />
              <Route path="/premium" element={<Premium />} />
              <Route path="/account" element={<Account />} />
              <Route path="/auth" element={<Auth />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}