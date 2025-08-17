import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Pagination from './Pagination.tsx';

type Movie = {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
};

type MovieListProps = {
  searchTerm: string;
};

const API_KEY = '2a0d6b8';

const MovieList: React.FC<MovieListProps> = ({ searchTerm }) => {
  const navigate = useNavigate();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [totalResults, setTotalResults] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!searchTerm) {
      setMovies([]);
      setTotalResults(0);
      return;
    }
    setLoading(true);
    setError('');
    fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(searchTerm)}&page=${page}`)
      .then(res => res.json())
      .then(data => {
        if (data.Response === 'True') {
          setMovies(data.Search);
          setTotalResults(Number(data.totalResults));
        } else {
          setMovies([]);
          setTotalResults(0);
          setError(data.Error || 'Erro ao buscar filmes.');
        }
      })
      .catch(() => setError('Erro ao buscar filmes.'))
      .finally(() => setLoading(false));
  }, [searchTerm, page]);

  if (!searchTerm) return null;

  return (
    <div>
      {loading && <p>Carregando...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
        {movies.map(movie => (
          <div key={movie.imdbID} style={{ border: '1px solid #ccc', padding: 10, width: 200 }}>
            <img src={movie.Poster !== 'N/A' ? movie.Poster : '/no-poster.png'} alt={movie.Title} style={{ width: '100%' }} />
            <h3>{movie.Title}</h3>
            <p>{movie.Year}</p>
            <button onClick={() => navigate(`/filme/${movie.imdbID}`)}>Ver Detalhes</button>
          </div>
        ))}
      </div>
      {totalResults > 10 && (
        <Pagination
          currentPage={page}
          totalResults={totalResults}
          onPageChange={setPage}
        />
      )}
    </div>
  );
};

export default MovieList;
