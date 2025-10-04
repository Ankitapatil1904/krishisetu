// src/components/Hero.jsx
import React from 'react';
import './Hero.css'; // Component-specific styles

const Hero = () => {
    return (
        <section className="hero-section">
            <div className="hero-content">
                {/* The "Smart Agricultural Solutions" chip */}
                <div className="tagline-chip">
                    Smart Agricultural Solutions
                </div>
                
                {/* Main Title */}
                <h1 className="hero-title">
                    KRISHISETU
                </h1>
                
                {/* Subtitle */}
                <h2 className="hero-subtitle">
                    Smart Pest Outbreak Prediction for Farmers
                </h2>
                
                {/* Description */}
                <p className="hero-description">
                    Harness the power of AI and data analytics to protect your crops from pest outbreaks. 
                    Make informed decisions and secure better harvests with our advanced prediction system.
                </p>

                {/* Call-to-Action Buttons */}
                <div className="cta-group">
                    <button className="btn-primary">
                        Get Started Today →
                    </button>
                    <button className="btn-secondary">
                        Try Prediction Tool
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;