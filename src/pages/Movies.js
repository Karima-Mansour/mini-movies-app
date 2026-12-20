import React, { useState } from 'react';

import SearchForm from '../components/SearchForm';
import MovieCard from '../components/MovieCard';

function Movies() {
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const searchMovies = (search) => {
        setLoading(true);
        setError('');
        fetch(`https://www.omdbapi.com/?apikey=YOUR_API_KEY&s=${encodeURIComponent(search)}`)
            .then(response => response.json())
            .then(data => {
                if (data.Response === 'True') {
                    setMovies(data.Search);
                    setError('');
                } else {
                    setMovies([]);
                    setError('No movies found');
                }
                setLoading(false);
            })
            .catch(error => {
                setError('Something went wrong');
                setMovies([]);
                setLoading(false);
            });
    };
    return (
        <div style={{backgroundColor: '#101010',minHeight: '100vh',padding: '40px 20px',color: 'white'}}>
            <h1 style={{textAlign: 'center',color: '#f5c518'}}>Search Movies</h1>
            <SearchForm onSearch={searchMovies} />
            {loading && (
                <p style={{textAlign: 'center'}}>
                    Loading...
                </p>
            )}
            {error && (
                <p style={{
                    textAlign: 'center',
                    color: 'red'
                }}>
                    {error}
                </p>
            )}
            <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center'
            }}>
                {movies.map(movie => (
                    <MovieCard
                        key={movie.imdbID}
                        movie={movie}
                    />
                ))}
            </div>
        </div>
    );
}

export default Movies;