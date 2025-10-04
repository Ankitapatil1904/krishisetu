// src/App.js (Updated for Authentication)
import React, { useState } from 'react'; // <-- Import useState
import { Routes, Route, Navigate } from 'react-router-dom'; // <-- Import Navigate for redirection

// Import all page components
import Navbar from './components/Navbar';
import Footer from './components/Footer'; 
import Home from './pages/Home';
import About from './pages/About';
import Dashboard from './pages/Dashboard';
import Predict from './pages/Predict';
import Contact from './pages/Contact';
import RiskMap from './pages/RiskMap';
import Login from './pages/Login';      // <-- NEW
import SignUp from './pages/SignUp';    // <-- NEW

const App = () => {
    // State to track the currently logged-in user (null means logged out)
    const [user, setUser] = useState(null); 

    // Function to simulate login and sign up
    const handleLogin = (username) => {
        setUser(username);
        // You would typically store a token in localStorage here
    };

    // Function to simulate logout
    const handleLogout = () => {
        setUser(null);
        // You would typically remove the token from localStorage here
    };

    // Helper component to protect routes (Redirects to Login if no user)
    const ProtectedRoute = ({ element: Element }) => {
        // If user is logged in, show the requested element, otherwise redirect to login
        return user ? <Element /> : <Navigate to="/login" replace />;
    };

    return (
        <div className="app-main">
            {/* Pass user status and logout function to Navbar */}
            <Navbar user={user} onLogout={handleLogout} /> 
            
            <main>
                <Routes>
                    {/* Public Routes - Accessible to everyone */}
                    <Route path="/" element={<Home />} /> 
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    
                    {/* Auth Routes - Pass the handleLogin function */}
                    {/* If a user tries to access /login or /signup while logged in, redirect them home */}
                    <Route 
                        path="/login" 
                        element={user ? <Navigate to="/" replace /> : <Login onLogin={handleLogin} />} 
                    />
                    <Route 
                        path="/signup" 
                        element={user ? <Navigate to="/" replace /> : <SignUp onLogin={handleLogin} />} 
                    />

                    {/* Protected Routes - Only accessible when logged in */}
                    <Route path="/riskmap" element={<ProtectedRoute element={RiskMap} />} />
                    <Route path="/dashboard" element={<ProtectedRoute element={Dashboard} />} />
                    <Route path="/predict" element={<ProtectedRoute element={Predict} />} />
                </Routes>
            </main>

            <Footer />
        </div>
    );
};

export default App;