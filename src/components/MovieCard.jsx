import { Link } from 'react-router-dom';
import { useState } from 'react';


const MovieCard = ({ movie }) => {
  const [rating, setRating] = useState(1);
  const handleClick = () => setRating((r) => (r % 5) + 1);

  return (
    <Link to={`/movie/${movie.imdbID}`} className="movie-card" onClick={handleClick}>
      <img
        src={movie.Poster !== 'N/A'
          ? movie.Poster
          : 'https://via.placeholder.com/160x225?text=No+Image'}
        alt={movie.Title}
      />
      <h4>{movie.Title}</h4>
      <p>{movie.Year}</p>
      <p>Рейтинг: {rating} ⭐</p>
    </Link>
  );
};

export default MovieCard;
