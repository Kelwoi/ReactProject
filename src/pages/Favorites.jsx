import React, { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";

export default function Favorites() {
  const [favs, setFavs] = useState([]);

  useEffect(() => {
    setFavs(JSON.parse(localStorage.getItem("favorites") || "[]"));
  }, []);

  const remove = (imdbID) => {
    const updated = favs.filter(f => f.imdbID !== imdbID);
    setFavs(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div className="page">
      <h2>Обрані фільми</h2>
      {favs.length === 0 ? <div className="info">Порожньо</div> : null}
      <div className="grid">
        {favs.map(f => (
          <div key={f.imdbID} className="fav-item">
            <MovieCard movie={f} />
            <button className="btn small" onClick={() => remove(f.imdbID)}>Видалити</button>
          </div>
        ))}
      </div>
    </div>
  );
}
