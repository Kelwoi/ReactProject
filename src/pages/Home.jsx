import { useEffect, useState } from 'react';
import MovieCard from '../components/MovieCard';

const API_KEY = '4fa6e15a';

const queries = [
  'avengers', 'batman', 'spider', 'love', 'dark',
  'war', 'king', 'man', 'alien', 'dream'
];

const PAGE_SIZE = 20;

const Home = () => {
  const [allMovies, setAllMovies] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);


  useEffect(() => {
    const fetchAllMovies = async () => {
      const all = [];
      for (const query of queries) {
        const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}&page=1`);
        const data = await res.json();
        if (data.Search) {
          all.push(...data.Search);
        }
      }
      setAllMovies(all);
    };

    fetchAllMovies();
  }, []);

  const totalPages = Math.ceil(allMovies.length / PAGE_SIZE);
  const paginatedMovies = allMovies.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const goToPage = (pageNum) => {
    if (pageNum >= 1 && pageNum <= totalPages) setCurrentPage(pageNum);
  };

  return (
    <div className="content">
      <h1>🎞 Усі фільми</h1>

      <div className="movie-grid">
        {paginatedMovies.length ? (
          paginatedMovies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))
        ) : (
          <p>Завантаження...</p>
        )}
      </div>

      <div className="pagination">
        <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1}>
          ⬅️ Попередня
        </button>
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i + 1}
            onClick={() => goToPage(i + 1)}
            className={i + 1 === currentPage ? 'active' : ''}
          >
            {i + 1}
          </button>
        ))}
        <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages}>
          Наступна ➡️
        </button>
      </div>
    </div>
  );
};

export default Home;
