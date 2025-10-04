// src/pages/Dashboard.jsx
import React from 'react';
import './Dashboard.css';

// For icons, we'll use simple placeholders or standard Unicode characters.
const PredictionIcon = () => <span className="stat-icon prediction-icon">{}</span>;
const HighRiskIcon = () => <span className="stat-icon high-risk-icon">⚠️</span>;
const ModerateIcon = () => <span className="stat-icon moderate-icon">ⓘ</span>;
const NewPredictionIcon = () => <span className="button-icon">➕</span>;
const RiskMapIcon = () => <span className="button-icon">🗺️</span>;

// Reusable Metric Card Component
const MetricCard = ({ title, value, unit, icon: Icon, colorClass }) => (
    <div className={`metric-card ${colorClass}`}>
        <div className="card-top">
            <h4 className="card-title">{title}</h4>
            <Icon />
        </div>
        <div className="card-value-group">
            <p className="card-value">{value}</p>
            <p className="card-unit">{unit}</p>
        </div>
    </div>
);

const Dashboard = () => {
    // This value would typically come from user authentication data
    const userName = "Ankita"; 

    return (
        <div className="dashboard-container">
            {/* Welcome Banner (The dark green section) */}
            <div className="welcome-banner">
                <h1 className="banner-title">Welcome back, {userName}!</h1>
                <p className="banner-subtitle">
                    Here's your farm's pest risk overview. Stay ahead, stay protected.
                </p>
            </div>

            {/* Metric Cards Section */}
            <div className="metric-cards-grid">
                <MetricCard
                    title="Total Predictions"
                    value="0"
                    unit="made this season"
                    icon={PredictionIcon}
                    colorClass="total-predictions"
                />
                <MetricCard
                    title="High-Risk Alerts"
                    value="0"
                    unit="requiring immediate attention"
                    icon={HighRiskIcon}
                    colorClass="high-risk"
                />
                <MetricCard
                    title="Moderate Alerts"
                    value="0"
                    unit="to monitor closely"
                    icon={ModerateIcon}
                    colorClass="moderate-risk"
                />
            </div>

            {/* Main Content: Recent Predictions & Quick Actions */}
            <div className="dashboard-main-content">
                
                {/* Left Panel: Recent Predictions */}
                <div className="recent-predictions-panel panel">
                    <h2 className="panel-header">Recent Predictions</h2>
                    <div className="recent-content">
                        <p className="no-predictions-message">
                            You haven't made any predictions yet.
                        </p>
                        {/* In a real app, this would be a list of PredictionCard components */}
                    </div>
                </div>

                {/* Right Panel: Quick Actions */}
                <div className="quick-actions-panel panel">
                    <h2 className="panel-header">Quick Actions</h2>
                    <div className="quick-actions-list">
                        <button className="btn-primary quick-action-btn">
                            <NewPredictionIcon /> Make a New Prediction
                        </button>
                        <button className="btn-secondary quick-action-btn map-action">
                            <RiskMapIcon /> View Regional Risk Map
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;