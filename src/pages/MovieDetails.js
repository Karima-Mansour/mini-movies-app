import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

function MovieDetails() {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [error, setError] = useState('');
    useEffect(() => {
        fetch(`https://www.omdbapi.com/?apikey=YOUR_API_KEY&i=${id}`)
            .then(response => response.json())
            .then(data => {
                if (data.Response === 'True') {
                    setMovie(data);
                } else {
                    setError(data.Error);
                }
            })
            .catch(error => {
                setError('Error loading movie details');
            });

    }, [id]);

    if (error) {
        return (
            <p style={{color: 'red',textAlign: 'center',padding: '40px' }}>{error}</p>
        );
    }
    if (!movie) {
        return (
            <h2 style={{color: '#f5c518',textAlign: 'center',padding: '40px'}}>Loading...</h2>
        );
    }
    return (
        <div style={{backgroundColor: '#101010',minHeight: '100vh',padding: '40px 20px',color: 'white'}}>
            <div style={{maxWidth: '850px',margin: 'auto',backgroundColor: '#222',padding: '25px',borderRadius: '12px',display: 'flex',flexWrap: 'wrap',gap: '25px',alignItems: 'center'}}>
                <img
                    src={movie.Poster !== 'N/A'
                        ? movie.Poster
                        : 'https://placehold.co/250x350'}
                    alt={movie.Title}
                    style={{width: '250px',borderRadius: '10px'}}/>
                <div style={{flex: '1'}}>
                    <h1 style={{color: '#f5c518',marginBottom: '20px'}}>{movie.Title}</h1>
                    <p style={detailStyle}>
                        <strong>Year:</strong> {movie.Year}
                    </p>
                    <p style={detailStyle}>
                        <strong>Genre:</strong> {movie.Genre}
                    </p>
                    <p style={detailStyle}>
                        <strong>Director:</strong> {movie.Director}
                    </p>
                    <p style={detailStyle}>
                        <strong>Actors:</strong> {movie.Actors}
                    </p>
                    <p style={detailStyle}>
                        <strong>Synopsis:</strong> {movie.Plot}
                    </p>
                    <p style={detailStyle}>
                        <strong>IMDb Rating:</strong> ⭐ {movie.imdbRating}
                    </p>
                </div>
            </div>
        </div>
    );
}
const detailStyle = {color: '#ddd',marginBottom: '12px',lineHeight: '1.7'};

export default MovieDetails;