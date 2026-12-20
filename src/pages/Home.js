import React, { useState, useEffect } from 'react';
import MovieCard from '../components/MovieCard';
function Home() {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    useEffect(() => {
        fetch('https://www.omdbapi.com/?apikey=YOUR_API_KEY&s=Batman')
            .then(response => response.json())
            .then(data => {
                if (data.Response === 'True') {
                    setMovies(data.Search);
                } else {
                    setError(data.Error);
                }
                setLoading(false);
            })
            .catch(error => {
                setError('Error loading movies');
                setLoading(false);
            });
    }, []);
    return (
        <div style={{backgroundColor: '#101010',minHeight: '100vh',padding: '40px 20px',color: 'white'}}>
            <h1 style={{textAlign: 'center',color: '#f5c518',fontSize: '35px'}}>Trending Movies</h1>
            <p style={{textAlign: 'center',color: '#aaa',margin: '15px' }}>Discover your favorite movies</p>
            {loading && <p style={{textAlign: 'center'}}>Loading...</p>}
            {error && <p style={{textAlign: 'center', color: 'red'}}>{error}</p>}
            <div style={{display: 'flex',flexWrap: 'wrap',justifyContent: 'center'}}>
                {movies.map(movie => (
                    <MovieCard key={movie.imdbID}
                        movie={movie}
                    />
                ))}
            </div>
        </div>
    );
}
export default Home;