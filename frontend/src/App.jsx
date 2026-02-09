// frontend/src/App.jsx
import React, { useState } from "react";
import VirtualTryOn from "./components/VirtualTryOn";
import AnalyticsDashboard from "./components/AnalyticsDashboard";
import "./App.css";

function App() {
    const [showAnalytics, setShowAnalytics] = useState(false);
    const [extractedFeatures, setExtractedFeatures] = useState(null);

    // Function to receive features from VirtualTryOn
    const handleFeaturesExtracted = (features) => {
        console.log("🔍 App.jsx received features:", features);
        console.log("🎨 Dominant color array:", features?.dominant_color);
        setExtractedFeatures(features);
    };

    return (
        <div className="app-container">
            {/* Professional Header */}
            <header className="app-header">
                <div className="header-content">
                    <div className="logo-section">
                        <div className="logo-icon">
                            <span className="logo-emoji">👕</span>
                        </div>
                        <div className="logo-text">
                            <h1 className="app-title">AI Fashion Studio</h1>
                            <p className="app-subtitle">Professional Virtual Try-On Platform</p>
                        </div>
                    </div>
                    
                    <div className="header-stats">
                        <div className="stat-item">
                            <div className="stat-value gradient-text">160+</div>
                            <div className="stat-label">Fashion Items</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-value gradient-text-success">85%</div>
                            <div className="stat-label">Success Rate</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-value gradient-text-warning">30s</div>
                            <div className="stat-label">Avg. Processing</div>
                        </div>
                    </div>
                    
                    <div className="header-actions">
                        <button className="user-profile-btn">
                            <span className="user-icon">👤</span>
                            <span className="user-name">Guest User</span>
                        </button>
                    </div>
                </div>
            </header>

            {/* Navigation Tabs - ONLY TWO TABS */}
            <div className="navigation-tabs">
                <button 
                    className={`tab-btn ${!showAnalytics ? 'active' : ''}`}
                    onClick={() => setShowAnalytics(false)}
                >
                    <span className="tab-icon">👕</span>
                    <span className="tab-text">Virtual Try-On</span>
                </button>
                <button 
                    className={`tab-btn ${showAnalytics ? 'active' : ''}`}
                    onClick={() => setShowAnalytics(true)}
                >
                    <span className="tab-icon">📊</span>
                    <span className="tab-text">Analytics Dashboard</span>
                </button>
            </div>

            {/* Debug Panel - Professional Style */}
            <div className="debug-panel-professional">
                <div className="debug-header">
                    <span className="debug-icon">🔧</span>
                    <span className="debug-title">System Monitor</span>
                </div>
                <div className="debug-content">
                    <div className="debug-item">
                        <span className="debug-label">Mode:</span>
                        <span className={`debug-value ${showAnalytics ? 'analytics' : 'tryon'}`}>
                            {showAnalytics ? "Analytics Dashboard" : "Virtual Try-On"}
                        </span>
                    </div>
                    <div className="debug-item">
                        <span className="debug-label">Features:</span>
                        <span className={`debug-value ${extractedFeatures ? 'success' : 'warning'}`}>
                            {extractedFeatures ? "✅ RECEIVED" : "⏳ PENDING"}
                        </span>
                    </div>
                    {extractedFeatures?.dominant_color && (
                        <div className="debug-item">
                            <span className="debug-label">Color:</span>
                            <span className="debug-value">
                                [{extractedFeatures.dominant_color.join(', ')}]
                            </span>
                        </div>
                    )}
                </div>
            </div>

            {/* Main Content */}
            <main className="main-content">
                {showAnalytics ? (
                    <div className="analytics-view">
                        <div className="page-header">
                            <h2 className="page-title">System Analytics & Insights</h2>
                            <p className="page-subtitle">Track performance, upload statistics, and system metrics</p>
                        </div>
                        <AnalyticsDashboard />
                    </div>
                ) : (
                    <div className="tryon-view">
                        <div className="page-header">
                            <h2 className="page-title">AI-Powered Virtual Try-On Studio</h2>
                            <p className="page-subtitle">Upload your photo and clothing items to see how they look on you</p>
                        </div>
                        <VirtualTryOn onFeaturesExtracted={handleFeaturesExtracted} />
                    </div>
                )}
            </main>

            {/* Footer */}
            <footer className="app-footer">
                <div className="footer-content">
                    <div className="footer-section">
                        <h4 className="footer-heading">AI Fashion Studio</h4>
                        <p className="footer-text">Final Year Project by Rashmi Ekanayaka, Himasha Sawani , Heshani Chamudika </p>
                        <p className="footer-text">Professional Virtual Try-On Platform</p>
                    </div>
                    <div className="footer-section">
                        <h4 className="footer-heading">Features</h4>
                        <p className="footer-text">• AI-Powered Virtual Try-On</p>
                        <p className="footer-text">• Smart Recommendations</p>
                        <p className="footer-text">• Result Gallery</p>
                    </div>
                    <div className="footer-section">
                        <h4 className="footer-heading">Technology Stack</h4>
                        <p className="footer-text">React 18 + Flask + Replicate AI</p>
                        <p className="footer-text">Computer Vision + Machine Learning</p>
                        <p className="footer-text">Full-Stack Web Application</p>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p className="footer-copyright">
                        © 2024 AI Fashion Studio - Final Year Project Presentation
                    </p>
                </div>
            </footer>
        </div>
    );
}

export default App;