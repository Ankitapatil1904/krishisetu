// src/App.jsx
import React from 'react';
// These imports assume you have created the component files:
import Navbar from './components/Navbar';
import Footer from './components/Footer'; 
import Home from './pages/Home';

const App = () => {
    return (
        <div className="app-main">
            <Navbar />
            
            <main>
                <Home />
            </main>

            <Footer />
        </div>
    );
};

export default App;