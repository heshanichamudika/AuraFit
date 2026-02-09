import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';

const LoadingSpinner = ({ 
  progress = 0, 
  stage = 'Processing', 
  tips = [
    'AI is analyzing your photo for the best fit',
    'Adjusting lighting and shadows for realistic results',
    'Mapping garment details to your body shape',
    'Fine-tuning colors and textures',
    'Almost there! Finalizing your virtual try-on'
  ],
  onCancel = null 
}) => {
  const [currentTipIndex, setCurrentTipIndex] = useState(0);
  const [displayProgress, setDisplayProgress] = useState(0);

  useEffect(() => {
    const tipInterval = setInterval(() => {
      setCurrentTipIndex((prev) => (prev + 1) % tips?.length);
    }, 4000);

    return () => clearInterval(tipInterval);
  }, [tips?.length]);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setDisplayProgress((prev) => {
        if (prev >= progress) return progress;
        return Math.min(prev + 1, progress);
      });
    }, 30);

    return () => clearInterval(progressInterval);
  }, [progress]);

  const estimatedTime = Math.max(0, Math.ceil((100 - displayProgress) * 0.3));

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] px-6 py-12">
      <div className="relative w-32 h-32 mb-8">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="64"
            cy="64"
            r="56"
            stroke="var(--color-muted)"
            strokeWidth="8"
            fill="none"
          />
          <circle
            cx="64"
            cy="64"
            r="56"
            stroke="var(--color-primary)"
            strokeWidth="8"
            fill="none"
            strokeDasharray={`${2 * Math.PI * 56}`}
            strokeDashoffset={`${2 * Math.PI * 56 * (1 - displayProgress / 100)}`}
            strokeLinecap="round"
            className="transition-all duration-300"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-heading font-semibold text-primary data-text">
              {displayProgress}%
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center space-x-2 mb-4">
        <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
        <h3 className="text-xl font-heading font-medium text-foreground">
          {stage}
        </h3>
      </div>
      {estimatedTime > 0 && (
        <p className="text-sm text-muted-foreground mb-6 data-text">
          Estimated time: {estimatedTime}s
        </p>
      )}
      <div className="max-w-md w-full bg-card rounded-lg p-6 mb-6 shadow-warm-sm">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0 mt-1">
            <Icon name="Lightbulb" size={20} color="var(--color-accent)" />
          </div>
          <p className="text-sm text-card-foreground leading-relaxed animate-fade-in">
            {tips?.[currentTipIndex]}
          </p>
        </div>
      </div>
      {onCancel && (
        <button
          onClick={onCancel}
          className="flex items-center space-x-2 px-6 py-3 rounded-md border border-border text-foreground hover:bg-muted transition-all duration-base active:scale-[0.97]"
        >
          <Icon name="X" size={18} />
          <span className="font-medium">Cancel</span>
        </button>
      )}
      <div className="mt-8 flex items-center space-x-2 text-xs text-muted-foreground">
        <Icon name="Shield" size={14} />
        <span>Your photos are processed securely and never stored</span>
      </div>
    </div>
  );
};

export default LoadingSpinner;