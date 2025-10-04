// src/pages/Home.jsx (Updated)
import React from 'react';
import Hero from '../components/Hero'; // Import the Hero component
import Stats from '../components/Stats'; // Import the Stats component

const Home = () => {
    return (
        <>
            <Hero /> {/* Render the Hero section */}
            <Stats /> {/* Render the Stats section below the Hero */}
        </>
    );
};

export default Home;