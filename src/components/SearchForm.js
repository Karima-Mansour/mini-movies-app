import React, { useState } from 'react';

function SearchForm({ onSearch }) {
    const [search, setSearch] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        if (search.trim() !== '') {
            onSearch(search);
        }
    };
    return (
        <form onSubmit={handleSubmit} style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '10px',
            margin: '30px',
            flexWrap: 'wrap'
        }}>
            <input
                type="text"
                placeholder="Search a movie..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                    padding: '12px',
                    width: '280px',
                    border: '2px solid #f5c518',
                    borderRadius: '8px',
                    backgroundColor: '#222',
                    color: 'white'
                }}
            />

            <button type="submit" style={{
                padding: '12px 25px',
                backgroundColor: '#f5c518',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 'bold'
            }}>
                Search
            </button>
        </form>
    );
}

export default SearchForm;