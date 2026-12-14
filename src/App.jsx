import { BrowserRouter, Routes, Route } from "react-router-dom";

import MoviesList from "./pages/movies/MoviesList";
import MovieDetail from "./pages/movies/MovieDetail";
import CharactersList from "./pages/characters/CharactersList";
import LocationsList from "./pages/locations/LocationsList";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

import "./App.css";

function PlaceholderPage({ title }) {
  return (
    <main>
      <h1>{title}</h1>
      <p>Cette page sera bientôt disponible.</p>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/movies" element={<MoviesList />} />

        <Route path="/movies/:id" element={<MovieDetail />} />

        <Route path="/characters" element={<CharactersList />} />

        <Route path="/locations" element={<LocationsList />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;