import React, { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";

const OMDB_KEY = "4fa6e15a";

export default function Home() {
  const [query, setQuery] = useState("batman");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);


  const loadCustom = () => {
    const raw = localStorage.getItem("customMovies");
    return raw ? JSON.parse(raw) : [];
  };

  const search = async (q) => {
    if (!q) {
      setMovies(loadCustom());
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`https://www.omdbapi.com/?apikey=${OMDB_KEY}&s=${encodeURIComponent(q)}`);
      const data = await res.json();
      if (data.Search) setMovies([...data.Search, ...loadCustom()]);
      else setMovies([...loadCustom()]);
    } catch (e) {
      console.error(e);
      setMovies(loadCustom());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    search(query);
  }, []);

  return (
    <div className="page">
      <div className="search-row">
        <input
          className="search-input"
          placeholder="Пошук фільмів..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && search(query)}
        />
        <button className="btn" onClick={() => search(query)}>🔎 Пошук</button>
      </div>

      <h2>Результати</h2>
      {loading ? <div className="info">Завантаження...</div> : null}
      <div className="grid">
        {movies.length === 0 && !loading ? <div className="info">Нічого не знайдено</div> : null}
        {movies.map((m) => (
          <MovieCard key={m.imdbID || m.localId} movie={m} />
        ))}
      </div>
    </div>
  );
}
