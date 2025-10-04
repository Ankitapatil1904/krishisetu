// src/components/Navbar.jsx (FINAL VERSION with Authentication Logic)
import React from 'react';
import { Link, useLocation } from 'react-router-dom'; 
import './Navbar.css'; 
import logo from '../assets/logo.png'; 

// 1. Navbar now accepts 'user' and 'onLogout' props
const Navbar = ({ user, onLogout }) => { 
    const location = useLocation();

    // Define all navigation items and their paths, marking which ones are protected
    const navItems = [
        { name: 'Home', path: '/', protected: false },
        { name: 'About', path: '/about', protected: false },
        { name: 'Contact', path: '/contact', protected: false },
        { name: 'Risk Map', path: '/riskmap', protected: true },
        { name: 'Dashboard', path: '/dashboard', protected: true },
        { name: 'Predict', path: '/predict', protected: true },
    ];
    
    // 2. Filter items: show all if logged in, only show public pages if logged out
    const visibleNavItems = user 
        ? navItems
        : navItems.filter(item => !item.protected); 

    return (
        <header className="navbar-container">
            <div className="navbar-left">
                {/* Use Link for the logo as well */}
                <Link to="/" className="logo-link">
                    <img src={logo} alt="KrishiSetu Logo" className="logo-icon" />
                    <div className="logo-text-group">
                        <span className="logo-main-text">KRISHISETU</span>
                        <span className="logo-sub-text">Smart Agricultural Solutions</span>
                    </div>
                </Link>
            </div>

            <nav className="navbar-right">
                {visibleNavItems.map((item) => (
                    // Link component for navigation
                    <Link 
                        key={item.name} 
                        to={item.path} 
                        className={`nav-item ${location.pathname === item.path ? 'nav-item-active' : ''}`}
                    >
                        {item.name}
                    </Link>
                ))}
                
                {/* 3. Conditional Authentication Buttons */}
                {user ? (
                    // If user is logged in, show Logout button
                    <button onClick={onLogout} className="logout-button">
                        Logout
                    </button>
                ) : (
                    // If user is logged out, show Login button
                    <Link to="/login" className="logout-button">
                        Login
                    </Link>
                )}
            </nav>
            <div className="navbar-underline"></div> 
        </header>
    );
};

export default Navbar;