import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav style={{
            backgroundColor: '#181818',
            padding: '20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap'
        }}>
            <h2 style={{ color: '#f5c518' }}> Mini Movie</h2>
            <div style={{ display: 'flex', gap: '20px' }}>
                <Link to="/" style={linkStyle}>Home</Link>
                <Link to="/movies" style={linkStyle}>Movies</Link>
                <Link to="/about" style={linkStyle}>About</Link>
            </div>
        </nav>
    );
}
const linkStyle = {
    color: 'white',
    textDecoration: 'none',
    fontSize: '16px'
};
export default Navbar;