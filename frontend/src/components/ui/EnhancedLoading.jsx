// frontend/src/components/ui/EnhancedLoading.jsx
import React, { useState, useEffect } from 'react';
import './EnhancedLoading.css';

const EnhancedLoading = ({ 
  title = "AI Fashion Studio", 
  message = "Processing your virtual try-on...",
  currentStage = 0,
  totalStages = 5
}) => {
  const [dots, setDots] = useState(0);
  
  // Animation for loading dots
  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => (prev + 1) % 4);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  // Define the processing stages
  const stages = [
    { id: 1, name: "📤 Uploading Images", description: "Sending your images to our secure servers" },
    { id: 2, name: "🎨 Analyzing Clothing", description: "Detecting clothing features, colors, and patterns" },
    { id: 3, name: "🤖 AI Processing", description: "Generating 3D model and applying to your photo" },
    { id: 4, name: "✨ Rendering Result", description: "Creating photorealistic try-on image" },
    { id: 5, name: "✅ Finalizing", description: "Optimizing and preparing your result" }
  ];

  const progressPercentage = Math.round((currentStage / totalStages) * 100);

  return (
    <div className="enhanced-loading-overlay">
      <div className="enhanced-loading-container">
        {/* Top Section - Fixed Height */}
        <div className="loading-top-section">
          {/* Animated Logo */}
          <div className="loading-logo">
            <div className="logo-circle">
              <div className="logo-icon">👕</div>
            </div>
            <div className="logo-rings">
              <div className="logo-ring logo-ring-1"></div>
              <div className="logo-ring logo-ring-2"></div>
              <div className="logo-ring logo-ring-3"></div>
            </div>
          </div>

          {/* Title */}
          <h2 className="loading-title">{title}</h2>
          
          {/* Progress Bar */}
          <div className="progress-container">
            <div className="progress-info">
              <span className="progress-text">Processing</span>
              <span className="progress-percentage">{progressPercentage}%</span>
            </div>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${progressPercentage}%` }}
              >
                <div className="progress-glow"></div>
              </div>
            </div>
          </div>

          {/* Current Stage */}
          <div className="current-stage">
            <div className="stage-icon">
              {stages[currentStage - 1]?.name?.charAt(0) || '👕'}
            </div>
            <div className="stage-details">
              <div className="stage-name">
                Stage {currentStage} of {totalStages}: {stages[currentStage - 1]?.name || 'Starting...'}
              </div>
              <div className="stage-description">
                {stages[currentStage - 1]?.description || 'Initializing AI system'}
              </div>
            </div>
          </div>
        </div>

        {/* Scrollable Middle Section */}
        <div className="loading-scrollable-section">
          {/* All Stages Progress */}
          <div className="stages-timeline">
            {stages.map((stage, index) => (
              <div 
                key={stage.id} 
                className={`stage-item ${index < currentStage ? 'completed' : ''} ${index === currentStage - 1 ? 'active' : ''}`}
              >
                <div className="stage-number">
                  {index < currentStage ? '✓' : index + 1}
                </div>
                <div className="stage-info">
                  <div className="stage-name">{stage.name}</div>
                  {index === currentStage - 1 && (
                    <div className="stage-status">In progress{'.'.repeat(dots)}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section - Fixed Height */}
        <div className="loading-bottom-section">
          {/* Estimated Time */}
          <div className="estimated-time">
            <div className="time-icon">⏱️</div>
            <div className="time-info">
              <div className="time-label">Estimated time remaining</div>
              <div className="time-value">30-60 seconds</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedLoading;