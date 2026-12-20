import React from 'react';

function About() {
    return (
        <div style={{backgroundColor: '#101010',minHeight: '100vh',padding: '50px 20px',color: 'white',textAlign: 'center'}}>
            <div style={{maxWidth: '700px',margin: 'auto',padding: '35px',backgroundColor: '#222',borderRadius: '12px',border: '1px solid #f5c518'}}>
                <h1 style={{color: '#f5c518',marginBottom: '25px'}}>About Mini Movies</h1>
                <p style={{color: '#ddd',fontSize: '17px',lineHeight: '1.8'}}>Mini Movies is a React application that allows users to search and discover movies. </p>
                <p style={{color: '#ddd',fontSize: '17px',lineHeight: '1.8',marginTop: '20px'}}> Users can see movie posters, titles,years, actors, genres and ratings.</p>
                <h3 style={{color: '#f5c518',marginTop: '25px'}}>Powered by OMDb API </h3>
            </div>
        </div>
    );
}

export default About;