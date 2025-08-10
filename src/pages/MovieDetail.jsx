import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const API_KEY = '4fa6e15a';

const generateRandomTimes = () => {
  const times = ['10:00', '12:30', '15:00', '17:45', '19:00', '21:30'];
  const shuffled = times.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.floor(Math.random() * 4) + 2);
};

const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    const fetchMovie = async () => {
      const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`);
      const data = await res.json();
      setMovie(data);
      setSessions(generateRandomTimes());
    };
    fetchMovie();
  }, [id]);

  if (!movie) return <div className="content"><p>Завантаження...</p></div>;

  return (
    <div className="content">
      <Link to="/" style={{ textDecoration: 'none' }}>⬅️ Назад</Link>
      <div className="movie-detail">
        <img
          src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450'}
          alt={movie.Title}
        />
        <div>
          <h1>{movie.Title}</h1>
          <p><strong>Рік:</strong> {movie.Year}</p>
          <p><strong>Жанр:</strong> {movie.Genre}</p>
          <p><strong>Опис:</strong> {movie.Plot}</p>

          <h3>🎟 Сеанси на сьогодні</h3>
          <ul>
            {sessions.map((time, i) => (
              <li key={i}>🕒 {time}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
