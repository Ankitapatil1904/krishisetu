// src/pages/About.jsx
import React from 'react';
import './About.css'; 

// For icons, we'll use placeholder functions.
const MissionIcon = () => <span className="icon-large mission-icon">🌱</span>;
const AIIcon = () => <span className="icon-large ai-icon">🧠</span>;

const FeatureBlock = ({ icon: Icon, title, content }) => (
    <div className="feature-block">
        <div className="feature-icon-wrapper">
            <Icon />
        </div>
        <h4>{title}</h4>
        <p>{content}</p>
    </div>
);

const About = () => {
    return (
        <div className="about-container">
            <div className="page-header-chip">About Our Platform</div>

            <h1 className="about-title">About <span className="text-primary">KRISHISETU</span></h1>
            <p className="about-intro">
                KRISHISETU is a revolutionary pest outbreak prediction platform that leverages advanced data 
                analytics and artificial intelligence to help farmers protect their crops and maximize their harvests.
            </p>

            <div className="mission-section">
                <div className="mission-text-area">
                    <h2 className="section-heading">Our Mission</h2>
                    <p>
                        We believe every farmer deserves access to cutting-edge technology that can safeguard their livelihood. 
                        Our mission is to democratize agricultural intelligence and make pest prediction accessible to 
                        farmers of all sizes, from smallholders to large agricultural enterprises.
                    </p>
                    <p>
                        By combining meteorological data, soil conditions, crop cycles, and historical pest data, 
                        we provide actionable insights right when they are needed.
                    </p>
                </div>
                {/* Placeholder for a mission image/graphic */}
                <div className="mission-graphic-placeholder">
                    <MissionIcon />
                </div>
            </div>

            <div className="features-grid">
                <FeatureBlock
                    icon={AIIcon}
                    title="AI-Powered Intelligence"
                    content="Our algorithms process millions of data points, including weather forecasts and pest history, to deliver predictions with 98% accuracy."
                />
                <FeatureBlock
                    icon={AIIcon} // Placeholder
                    title="Real-time Alerts"
                    content="Get instant notifications via app or SMS when your farm's risk level changes, allowing for timely preventative action."
                />
                <FeatureBlock
                    icon={AIIcon} // Placeholder
                    title="Simple, Actionable Reports"
                    content="We translate complex data into simple, easy-to-understand risk maps and recommendations."
                />
            </div>
        </div>
    );
};

export default About;