import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddMovie() {
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [poster, setPoster] = useState("");
  const [plot, setPlot] = useState("");
  const navigate = useNavigate();

  const save = (e) => {
    e.preventDefault();
    const custom = JSON.parse(localStorage.getItem("customMovies") || "[]");
    const movie = {
      Title: title,
      Year: year,
      poster,
      plot,
      localId: `local_${Date.now()}`,
    };
    custom.push(movie);
    localStorage.setItem("customMovies", JSON.stringify(custom));
    alert("Фільм додано!");
    navigate("/");
  };

  return (
    <div className="page">
      <h2>Додати фільм</h2>
      <form className="add-form" onSubmit={save}>
        <label>Назва<input value={title} onChange={e => setTitle(e.target.value)} required/></label>
        <label>Рік<input value={year} onChange={e => setYear(e.target.value)} /></label>
        <label>Постер (URL)<input value={poster} onChange={e => setPoster(e.target.value)} /></label>
        <label>Опис<textarea value={plot} onChange={e => setPlot(e.target.value)} /></label>
        <div><button className="btn" type="submit">Додати</button></div>
      </form>
    </div>
  );
}
