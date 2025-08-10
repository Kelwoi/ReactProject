import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import MovieCard from '../components/MovieCard';

const API_KEY = '4fa6e15a';

const genreToQuery = {
  action:   'action',
  comedy:   'comedy',
  drama:    'drama',
  fantasy:  'fantasy',
  horror:   'horror',
  scifi:    'sci-fi'
};

const Genre = () => {
  const { genreName } = useParams();
  const query = genreToQuery[genreName] || 'movie';
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchMovies = async () => {
      const res  = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`);
      const data = await res.json();
      setMovies(data.Search || []);
    };
    fetchMovies();
  }, [query]);

  return (
    <div className="content">
      <h1>{genreName.toUpperCase()}</h1>

      <div className="movie-grid">
        {movies.length
          ? movies.map((m) => <MovieCard key={m.imdbID} movie={m} />)
          : <p>Фільми не знайдені.</p>}
      </div>
    </div>
  );
};

export default Genre;
