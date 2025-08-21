import React, { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";

const OMDB_KEY = "4fa6e15a";

function generateSessions() {

  const times = ["10:00", "13:00", "16:30", "19:00", "21:30"];
  const result = [];
  for (let i = 0; i < 4; i++) {
    const daysFromNow = Math.floor(Math.random() * 3); // 0..2
    const date = new Date();
    date.setDate(date.getDate() + daysFromNow);
    const time = times[Math.floor(Math.random() * times.length)];
    const iso = new Date(`${date.toISOString().split("T")[0]}T${time}:00`).toISOString();
    result.push({ id: `${iso}-${i}`, time, date: date.toDateString(), iso });
  }
  return result;
}

export default function MovieDetails() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const stateMovie = location.state && location.state.movie;
  const [movie, setMovie] = useState(stateMovie || null);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (movie) {
      setSessions(generateSessions());
      return;
    }


    async function fetchMovie() {
      setLoading(true);
      try {

        const custom = JSON.parse(localStorage.getItem("customMovies") || "[]");
        const foundLocal = custom.find((c) => c.localId === id);
        if (foundLocal) {
          setMovie(foundLocal);
          setSessions(generateSessions());
          return;
        }

        const res = await fetch(`https://www.omdbapi.com/?apikey=${OMDB_KEY}&i=${id}&plot=full`);
        const data = await res.json();
        if (data && data.Title) {
          setMovie(data);
          setSessions(generateSessions());
        } else {
          setMovie({ Title: "Не знайдено" });
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }

    fetchMovie();

  }, [id]);

  const addToFavorites = () => {
    const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
    if (!favs.find((f) => f.imdbID === movie.imdbID && movie.imdbID)) {
      favs.push({ Title: movie.Title, imdbID: movie.imdbID, Poster: movie.Poster });
      localStorage.setItem("favorites", JSON.stringify(favs));
      alert("Додано в обране");
    } else {
      alert("Вже в обраному");
    }
  };

  const onBook = (session) => {
    navigate("/booking", { state: { movie, session } });
  };

  if (loading) return <div className="page info">Завантаження...</div>;

  if (!movie) return <div className="page info">Фільм не знайдено</div>;

  return (
    <div className="page details">
      <div className="details-left">
        <img src={movie.Poster && movie.Poster !== "N/A" ? movie.Poster : movie.poster || "/no-poster.png"} alt={movie.Title} />
      </div>
      <div className="details-right">
        <h1>{movie.Title}</h1>
        <p className="meta">{movie.Year} • {movie.Genre || movie.genres || ""} • {movie.Runtime || ""}</p>
        <p className="plot">{movie.Plot || movie.plot || "Опис відсутній."}</p>

        <div className="actions">
          <button className="btn" onClick={addToFavorites}>💚 Додати в обране</button>
        </div>

        <h3>Сеанси</h3>
        <div className="sessions">
          {sessions.map((s) => (
            <div key={s.id} className="session">
              <div>
                <div className="session-time">{s.time}</div>
                <div className="session-date">{s.date}</div>
              </div>
              <button className="btn small" onClick={() => onBook(s)}>Забронювати</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
