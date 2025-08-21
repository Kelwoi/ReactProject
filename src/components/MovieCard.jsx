import React from "react";
import { useNavigate } from "react-router-dom";

export default function MovieCard({ movie }) {
  const navigate = useNavigate();

  const onOpen = () => {
    navigate(`/movie/${movie.imdbID || movie.localId}`, { state: { movie } });
  };

  return (
    <div className="movie-card" onClick={onOpen}>
      <div className="poster">
        <img src={movie.Poster && movie.Poster !== "N/A" ? movie.Poster : movie.poster || "/no-poster.png"} alt={movie.Title} />
      </div>
      <div className="movie-info">
        <h4>{movie.Title}</h4>
        <p className="year">{movie.Year || movie.year}</p>
      </div>
    </div>
  );
}
