import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const API_KEY = '2a0d6b8';

const MovieDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError('');
    fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`)
      .then(res => res.json())
      .then(data => {
        if (data.Response === 'True') {
          setMovie(data);
        } else {
          setError(data.Error || 'Erro ao buscar detalhes.');
        }
      })
      .catch(() => setError('Erro ao buscar detalhes.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Carregando detalhes...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  if (!movie) return null;

  return (
    <div style={{ margin: 20 }}>
      <button onClick={() => navigate(-1)}>Voltar</button>
      <h2>{movie.Title} ({movie.Year})</h2>
      <img src={movie.Poster !== 'N/A' ? movie.Poster : '/no-poster.png'} alt={movie.Title} style={{ width: 200 }} />
      <p><strong>Diretor:</strong> {movie.Director}</p>
      <p><strong>Elenco:</strong> {movie.Actors}</p>
      <p><strong>Sinopse:</strong> {movie.Plot}</p>
      <p><strong>Avaliação:</strong> {movie.imdbRating}</p>
      <FavoriteButton movie={movie} />
    </div>
  );
};

// Botão de favoritos inline
const FavoriteButton: React.FC<{ movie: any }> = ({ movie }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem('favorites') || '[]');
    setIsFavorite(favs.some((m: any) => m.imdbID === movie.imdbID));
  }, [movie.imdbID]);

  const toggleFavorite = () => {
    const favs = JSON.parse(localStorage.getItem('favorites') || '[]');
    if (isFavorite) {
      const newFavs = favs.filter((m: any) => m.imdbID !== movie.imdbID);
      localStorage.setItem('favorites', JSON.stringify(newFavs));
      setIsFavorite(false);
    } else {
      favs.push({ imdbID: movie.imdbID, Title: movie.Title, Year: movie.Year, Poster: movie.Poster });
      localStorage.setItem('favorites', JSON.stringify(favs));
      setIsFavorite(true);
    }
  };

  return (
    <button onClick={toggleFavorite} style={{ marginTop: 10 }}>
      {isFavorite ? 'Remover dos Favoritos' : 'Adicionar aos Favoritos'}
    </button>
  );
};

export default MovieDetails;
