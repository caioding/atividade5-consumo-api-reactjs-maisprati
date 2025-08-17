import React, { useState } from 'react';
import MovieList from './components/MovieList.tsx';
import SearchBar from './components/SearchBar.tsx';
import Favorites from './components/Favorites.tsx';
import MovieDetails from './components/MovieDetails.tsx';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <Router>
      <div className="container">
        <h1>Busca de Filmes OMDb</h1>
        <nav style={{ marginBottom: 20 }}>
          <Link to="/" style={{ marginRight: 10 }}>Buscar Filmes</Link>
          <Link to="/favoritos">Favoritos</Link>
        </nav>
        <Routes>
          <Route path="/" element={
            <>
              <SearchBar onSearch={setSearchTerm} />
              <MovieList searchTerm={searchTerm} />
            </>
          } />
          <Route path="/filme/:id" element={<MovieDetails />} />
          <Route path="/favoritos" element={<Favorites />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
