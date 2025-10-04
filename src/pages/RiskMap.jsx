// src/pages/RiskMap.jsx
import React from 'react';
import './RiskMap.css';

// Placeholder icons
const MapIcon = () => <span className="map-icon">🗺️</span>;
const HighRiskBadge = () => <span className="risk-badge high-risk-badge">⚠️ High Risk</span>;
const ModerateRiskBadge = () => <span className="risk-badge moderate-risk-badge">ⓘ Moderate Risk</span>;
const LowRiskBadge = () => <span className="risk-badge low-risk-badge">✔ Low Risk</span>;
const RefreshIcon = () => <span className="refresh-icon">🔄</span>;

// Component for a single region's status
const RegionalStatusItem = ({ region, riskLevel }) => {
    let Badge;
    if (riskLevel === 'High') {
        Badge = HighRiskBadge;
    } else if (riskLevel === 'Moderate') {
        Badge = ModerateRiskBadge;
    } else {
        Badge = LowRiskBadge;
    }
    
    return (
        <div className="regional-status-item">
            <p>{region}</p>
            <Badge />
        </div>
    );
};

// Component for the current statistics section
const CurrentStats = () => (
    <div className="current-stats-section">
        <h3>Current Statistics</h3>
        <div className="stats-group">
            <div className="stat-value high-risk-stat">4</div>
            <p>High Risk</p>
        </div>
        <div className="stats-group">
            <div className="stat-value moderate-risk-stat">5</div>
            <p>Moderate</p>
        </div>
        <div className="stats-group">
            <div className="stat-value low-risk-stat">3</div>
            <p>Low Risk</p>
        </div>
    </div>
);


const RiskMap = () => {
    return (
        <div className="riskmap-container">
            <h1 className="page-main-title">Pest Outbreak Risk Map</h1>
            <p className="page-sub-title">Interactive map showing current pest outbreak risk levels across different regions in India</p>

            <div className="riskmap-main-content">
                
                {/* Left Column: The Interactive Map Placeholder */}
                <div className="map-panel">
                    <div className="map-header">
                        <h2><MapIcon /> India Risk Map</h2>
                        <button className="refresh-button"><RefreshIcon /></button>
                    </div>
                    
                    <p className="map-instructions">Click on any region to view detailed risk information</p>

                    <div className="map-placeholder">
                        <MapIcon />
                        <h3>Interactive Map</h3>
                        <p>
                            This is a placeholder for the interactive map. In the full 
                            version, you'll see a detailed map of India with color-coded 
                            regions based on pest outbreak risk levels.
                        </p>
                    </div>

                    <div className="risk-legend">
                        <h4>Risk Levels</h4>
                        <ul>
                            <li className="high-risk-legend">High Risk</li>
                            <li className="moderate-risk-legend">Moderate Risk</li>
                            <li className="low-risk-legend">Low Risk</li>
                        </ul>
                    </div>
                </div>

                {/* Right Column: Regional Status and Statistics Sidebar */}
                <div className="sidebar-panel">
                    <div className="regional-status-section">
                        <h2>Regional Risk Status</h2>
                        <div className="status-list">
                            <RegionalStatusItem region="Punjab" riskLevel="High" />
                            <RegionalStatusItem region="Haryana" riskLevel="High" />
                            <RegionalStatusItem region="Uttar Pradesh" riskLevel="Moderate" />
                            <RegionalStatusItem region="Rajasthan" riskLevel="Low" />
                        </div>
                    </div>

                    <CurrentStats />
                </div>
            </div>
        </div>
    );
};

export default RiskMap;