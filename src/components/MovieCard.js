import React from 'react';
import { Link } from 'react-router-dom';

function MovieCard({ movie }) {
    return (
        <div style={{
            backgroundColor: '#222',
            width: '200px',
            margin: '15px',
            borderRadius: '10px',
            overflow: 'hidden',
            textAlign: 'center',
            color: 'white'
        }}>
            <Link
                to={`/movie/${movie.imdbID}`}
                style={{
                    textDecoration: 'none',
                    color: 'white'
                }}
            >
                <img
                    src={
                        movie.Poster !== 'N/A'
                        ? movie.Poster
                        : 'https://placehold.co/200x300'
                    }
                    alt={movie.Title}
                    style={{
                        width: '100%',
                        height: '280px',
                        objectFit: 'cover'
                    }}
                />
                <h3 style={{ padding: '10px' }}>
                    {movie.Title}
                </h3>
                <p style={{
                    color: '#f5c518',
                    paddingBottom: '10px'
                }}>
                    {movie.Year}
                </p>
            </Link>
        </div>
    );
}

export default MovieCard;