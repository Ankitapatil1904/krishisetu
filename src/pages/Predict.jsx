// src/pages/Predict.jsx
import React from 'react';
import './Predict.css';

// Placeholder for the AI Brain icon
const AIBrainIcon = () => <span className="ai-brain-icon">🧠</span>;
// Placeholder for the form button icon
const PredictIcon = () => <span className="predict-icon">🔬</span>;


const Predict = () => {
    return (
        <div className="predict-container">
            <h1 className="predict-title">
                Get accurate pest outbreak predictions for your crops using our advanced AI system
            </h1>

            <div className="predict-main-content">
                
                {/* Left Column: The Form Card */}
                <div className="form-card-wrapper">
                    <div className="form-header-banner">
                        <h2 className="form-header-title">Enter Crop Details</h2>
                        <p className="form-header-subtitle">
                            Provide your crop and location information for accurate predictions
                        </p>
                    </div>

                    <form className="prediction-form">
                        {/* Crop Name Field */}
                        <div className="form-group">
                            <label htmlFor="cropName">Crop Name *</label>
                            <input
                                type="text"
                                id="cropName"
                                name="cropName"
                                placeholder="e.g. Rice, Wheat, Cotton, Sugarcane"
                                required
                            />
                        </div>

                        {/* Location Field */}
                        <div className="form-group">
                            <label htmlFor="location">Location *</label>
                            <input
                                type="text"
                                id="location"
                                name="location"
                                placeholder="e.g. Ludhiana, Punjab or Chennai, Tamil Nadu"
                                required
                            />
                        </div>
                        
                        {/* Tip */}
                        <p className="tip-text">
                            **Tip:** Be as specific as possible with your location for more accurate predictions.
                        </p>

                        {/* Submit Button */}
                        <button type="submit" className="btn-primary predict-btn">
                            <PredictIcon /> Predict Risk Level
                        </button>
                    </form>
                </div>

                {/* Right Column: The Information Card */}
                <div className="info-card-wrapper">
                    
                    {/* Top Info Block */}
                    <div className="ai-ready-block">
                        <AIBrainIcon />
                        <h3>AI Ready to Analyze</h3>
                        <p>
                            Fill in the form with your crop and location details to get an instant pest outbreak risk prediction powered by our advanced AI system.
                        </p>
                    </div>

                    {/* Bottom Info Block: How Our AI Works */}
                    <div className="how-it-works-block">
                        <h4>How Our AI Works</h4>
                        <ul>
                            <li>Analyzes weather patterns and climate data</li>
                            <li>Considers soil conditions and crop lifecycle</li>
                            <li>Reviews historical pest outbreak data</li>
                            <li>Uses machine learning for accurate predictions</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Predict;