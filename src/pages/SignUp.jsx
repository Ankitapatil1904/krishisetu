// src/pages/SignUp.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Auth.css'; 

const SignUp = ({ onLogin }) => {
    const navigate = useNavigate();

    const handleSignUp = (e) => {
        e.preventDefault();
        // --- REAL WORLD: Create new user account in the backend ---

        // --- SIMULATION: Call the onLogin function to set the user state (auto-login after sign up) ---
        onLogin("New-User-Account"); 
        
        // --- Redirect to the Home page (or Dashboard) ---
        navigate('/'); // Redirect to the Home page
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1 className="auth-title">Join KRISHISETU</h1>
                <p className="auth-subtitle">Create your account to start protecting your crops with AI.</p>
                
                <form className="auth-form" onSubmit={handleSignUp}>
                    {/* Full Name Field */}
                    <div className="form-group">
                        <label htmlFor="fullName">Full Name</label>
                        <input type="text" id="fullName" placeholder="enter your full name" required />
                    </div>

                    {/* Email Field */}
                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input type="email" id="email" placeholder="enter your email" required />
                    </div>
                    
                    {/* Password Field */}
                    <div className="form-group">
                        <label htmlFor="password">Create Password</label>
                        <input type="password" id="password" placeholder="create a strong password" required />
                    </div>
                    
                    <button type="submit" className="btn-primary auth-btn">
                        Create Account
                    </button>
                </form>

                <p className="auth-footer">
                    Already have an account? <Link to="/login" className="footer-link">Login</Link>
                </p>
            </div>
        </div>
    );
};

export default SignUp;