// src/components/Footer.jsx
import React from 'react';
import './Footer.css';
import logo from '../assets/logo.png'; 

// For icons, you'd typically use a library like react-icons, 
// but for simplicity, we'll use placeholders.
const PhoneIcon = () => <span className="icon-placeholder">📞</span>;
const MailIcon = () => <span className="icon-placeholder">✉️</span>;

const Footer = () => {
    return (
        <footer className="footer-container">
            <div className="footer-content">
                
                {/* Section 1: Logo and Description */}
                <div className="footer-section brand-info">
                    <div className="footer-logo-group">
                        <img src={logo} alt="KrishiSetu Logo" className="footer-logo-icon" />
                        <span className="footer-logo-text">KRISHISETU</span>
                    </div>
                    <p className="footer-description">
                        Empowering farmers with AI-driven pest outbreak predictions 
                        for better crop protection and sustainable agriculture.
                    </p>
                </div>

                {/* Section 2: Quick Links */}
                <div className="footer-section quick-links">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/about">About</a></li>
                        <li><a href="/contact">Contact</a></li>
                        <li><a href="/riskmap">Risk Map</a></li>
                    </ul>
                </div>

                {/* Section 3: Contact Us */}
                <div className="footer-section contact-us">
                    <h4>Contact Us</h4>
                    <p className="contact-item">
                        <PhoneIcon /> +91-9876543210
                    </p>
                    <p className="contact-item">
                        <MailIcon /> support@krishisetu.org
                    </p>
                </div>
            </div>

            {/* Copyright Bar */}
            <div className="footer-copyright">
                © {new Date().getFullYear()} KRISHISETU – Connecting Farmers with Smart Pest Solutions
            </div>
        </footer>
    );
};

export default Footer;