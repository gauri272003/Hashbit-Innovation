import React from 'react';
import { movies } from '../data/movies';
import { useNavigate } from 'react-router-dom';

const MovieList = () => {
  const navigate = useNavigate();

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', padding: '20px' , marginLeft: '150px'}}>
      {movies.map(movie => (
        <div key={movie.id} onClick={() => navigate(`/movie/${movie.id}`)} style={{ cursor: 'pointer' }}>
          <img src={movie.image} alt={movie.title} width="100%" />
          <h4>{movie.title}</h4>
        </div>
      ))}
    </div>
  );
};

export default MovieList;