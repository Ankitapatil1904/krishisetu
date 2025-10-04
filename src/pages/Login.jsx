// src/pages/Login.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Auth.css'; // We'll use one CSS file for both Auth pages

// Assume onLogin is passed from App.js to simulate successful authentication
const Login = ({ onLogin }) => {
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        // --- REAL WORLD: Authenticate user against a backend service ---
        
        // --- SIMULATION: Call the onLogin function to set the user state ---
        onLogin("Logged-In-User"); 
        
        // --- Redirect to the Home page (or Dashboard) after "successful" login ---
        navigate('/'); // Redirect to the Home page
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1 className="auth-title">Welcome Back to KRISHISETU</h1>
                <p className="auth-subtitle">Sign in to access your pest prediction dashboard.</p>
                
                <form className="auth-form" onSubmit={handleLogin}>
                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input type="email" id="email" placeholder="enter your email" required />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input type="password" id="password" placeholder="enter your password" required />
                    </div>

                    <div className="form-options">
                        <label>
                            <input type="checkbox" /> Remember me
                        </label>
                        <Link to="#" className="forgot-link">Forgot Password?</Link>
                    </div>

                    <button type="submit" className="btn-primary auth-btn">
                        Login
                    </button>
                </form>

                <p className="auth-footer">
                    Don't have an account? <Link to="/signup" className="footer-link">Sign Up</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;