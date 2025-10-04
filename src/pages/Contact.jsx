// src/pages/Contact.jsx
import React from 'react';
import './Contact.css';

// Placeholder icons (we use Unicode characters for simplicity)
const PhoneIcon = () => <span className="contact-icon phone-icon">📞</span>;
const MailIcon = () => <span className="contact-icon mail-icon">✉️</span>;
const LocationIcon = () => <span className="contact-icon location-icon">📍</span>;
const SendIcon = () => <span className="send-icon">🚀</span>; // Changed to a clean send icon

const Contact = () => {
    return (
        <div className="contact-container">
            <div className="page-header-chip">Get in Touch</div>

            <h1 className="contact-title">Contact Us</h1>
            <p className="contact-intro">
                Have questions about KRISHISETU? Need technical support? Our team is here to help 
                you protect your crops and maximize your agricultural success.
            </p>

            <div className="contact-main-content">
                
                {/* Left Column: Support Options Sidebar */}
                <div className="support-options-panel">
                    
                    {/* Phone Support Block */}
                    <div className="support-block phone-support-block">
                        <PhoneIcon />
                        <h2>Phone Support</h2>
                        <p className="authority-text">Authority Contact Number</p>
                        <p className="contact-detail phone-number">+91-9876543210</p>
                        <p className="availability-text">Available 24/7 for emergencies</p>
                    </div>

                    {/* Email Support Block */}
                    <div className="support-block email-support-block">
                        <MailIcon />
                        <h2>Email Support</h2>
                        <p className="availability-text">Send us your queries</p>
                        <p className="contact-detail email-address">support@krishisetu.org</p>
                        <p className="availability-text response-time">Response within 24 hours</p>
                    </div>

                    {/* Mission Block (Bottom Left) */}
                    <div className="support-block mission-block">
                        <LocationIcon />
                        <h2>Our Mission</h2>
                        <p className="mission-text">
                            Supporting farmers across India with AI-powered pest outbreak predictions 
                            for better crop protection and sustainable agriculture.
                        </p>
                    </div>
                </div>

                {/* Right Column: Contact Form */}
                <div className="contact-form-panel">
                    <div className="form-header-banner">
                        <h2 className="form-header-title">Send us a Message</h2>
                        <p className="form-header-subtitle">
                            Fill out the form below and we'll get back to you as soon as possible.
                        </p>
                    </div>
                    
                    <form className="contact-form">
                        <div className="form-row">
                            {/* Full Name Field */}
                            <div className="form-group half-width">
                                <label htmlFor="fullName">Full Name *</label>
                                <input type="text" id="fullName" placeholder="Enter your full name" required />
                            </div>
                            {/* Email Address Field */}
                            <div className="form-group half-width">
                                <label htmlFor="emailAddress">Email Address *</label>
                                <input type="email" id="emailAddress" placeholder="Enter your email address" required />
                            </div>
                        </div>

                        {/* Message Field */}
                        <div className="form-group">
                            <label htmlFor="message">Message *</label>
                            <textarea 
                                id="message" 
                                rows="5" 
                                placeholder="Tell us about your query, feedback, or how we can help you..." 
                                required
                            ></textarea>
                        </div>
                        
                        {/* Technical/Partnership Inquiries */}
                        <div className="inquiries-section">
                            <div className="inquiry-block">
                                <h4>Technical Support</h4>
                                <p>Having trouble with predictions or account access? Our technical team is ready to assist you.</p>
                            </div>
                            <div className="inquiry-block">
                                <h4>Partnership Inquiries</h4>
                                <p>Interested in partnering with KRISHISETU? Contact us to explore collaboration opportunities.</p>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button type="submit" className="btn-primary send-message-btn">
                            <SendIcon /> Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;