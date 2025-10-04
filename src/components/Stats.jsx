// src/components/Stats.jsx
import React from 'react';
import './Stats.css'; // Component-specific styles

// Reusable component for each individual stat item
const StatItem = ({ value, label }) => (
    <div className="stat-item">
        <div className="stat-value">{value}</div>
        <div className="stat-label">{label}</div>
    </div>
);

const Stats = () => {
    // Data for the statistics
    const statsData = [
        { value: '98%', label: 'Accuracy Rate' },
        { value: '50K+', label: 'Farmers Helped' },
        { value: '40%', label: 'Crop Loss Reduced' },
    ];

    return (
        <section className="stats-container">
            {statsData.map((stat) => (
                <StatItem key={stat.label} value={stat.value} label={stat.label} />
            ))}
        </section>
    );
};

export default Stats;