import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { movies } from '../data/movies';

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find(m => m.id === parseInt(id));

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '40px',
        textAlign: 'center',
        fontFamily: 'Arial, sans-serif',
        marginLeft: '450px'
      }}
    >
      <h2 style={{ marginBottom: '20px', fontSize: '32px' }}>{movie.title}</h2>
      <img
        src={movie.image}
        alt={movie.title}
        style={{
          width: '300px',
          height: '450px',
          objectFit: 'cover',
          borderRadius: '8px',
          marginBottom: '20px',
          boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
        }}
      />
      <p style={{ maxWidth: '600px', marginBottom: '30px', fontSize: '18px', lineHeight: '1.5' }}>
        This is a detailed page for the movie <strong>{movie.title}</strong>. Enjoy your booking experience!
      </p>
      <button
        onClick={() => navigate(`/book/${id}`)}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          backgroundColor: '#007bff',
          color: '#fff',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
        }}
      >
        Book Seat
      </button>
    </div>
  );
};

export default MovieDetails;