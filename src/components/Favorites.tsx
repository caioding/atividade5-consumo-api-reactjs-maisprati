import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

type Movie = {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
};

const Favorites: React.FC = () => {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState<Movie[]>([]);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem('favorites') || '[]');
    setFavorites(favs);
  }, []);

  const removeFavorite = (id: string) => {
    const newFavs = favorites.filter(f => f.imdbID !== id);
    setFavorites(newFavs);
    localStorage.setItem('favorites', JSON.stringify(newFavs));
  };

  if (favorites.length === 0) return <p>Nenhum favorito salvo.</p>;

  return (
    <div>
      <h2>Favoritos</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
        {favorites.map(movie => (
          <div key={movie.imdbID} style={{ border: '1px solid #ccc', padding: 10, width: 200 }}>
            <img src={movie.Poster !== 'N/A' ? movie.Poster : '/no-poster.png'} alt={movie.Title} style={{ width: '100%' }} />
            <h3>{movie.Title}</h3>
            <p>{movie.Year}</p>
            <button onClick={() => navigate(`/filme/${movie.imdbID}`)}>Ver Detalhes</button>
            <button onClick={() => removeFavorite(movie.imdbID)} style={{ marginTop: 10 }}>Remover</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Favorites;
