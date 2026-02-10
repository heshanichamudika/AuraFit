import React from 'react';
import Icon from '../../../components/AppIcon';

const FitScoreCard = ({ score, analysis }) => {
  const getScoreColor = (score) => {
    if (score >= 85) return 'text-success';
    if (score >= 70) return 'text-warning';
    return 'text-error';
  };

  const getScoreLabel = (score) => {
    if (score >= 85) return 'Excellent Fit';
    if (score >= 70) return 'Good Fit';
    return 'Needs Adjustment';
  };

  const circumference = 2 * Math.PI * 56;
  const strokeDashoffset = circumference - (circumference * score) / 100;

  return (
    <div className="bg-card rounded-lg p-6 md:p-8 shadow-warm-md">
      <div className="flex items-center space-x-2 mb-6">
        <Icon name="Target" size={20} color="var(--color-primary)" />
        <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground">
          Fit Analysis
        </h3>
      </div>
      <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
        <div className="relative w-32 h-32 md:w-40 md:h-40 flex-shrink-0">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="50%"
              cy="50%"
              r="56"
              stroke="var(--color-muted)"
              strokeWidth="8"
              fill="none"
            />
            <circle
              cx="50%"
              cy="50%"
              r="56"
              stroke={score >= 85 ? 'var(--color-success)' : score >= 70 ? 'var(--color-warning)' : 'var(--color-error)'}
              strokeWidth="8"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-1000"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className={`text-3xl md:text-4xl font-heading font-bold data-text ${getScoreColor(score)}`}>
              {score}%
            </div>
            <div className="text-xs text-muted-foreground mt-1">Fit Score</div>
          </div>
        </div>

        <div className="flex-1 space-y-4">
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${score >= 85 ? 'bg-success' : score >= 70 ? 'bg-warning' : 'bg-error'}`} />
            <span className={`text-base md:text-lg font-medium ${getScoreColor(score)}`}>
              {getScoreLabel(score)}
            </span>
          </div>

          <div className="space-y-3">
            {analysis?.map((item, index) => (
              <div key={index} className="flex items-start space-x-3">
                <Icon 
                  name={item?.positive ? "CheckCircle2" : "AlertCircle"} 
                  size={18} 
                  color={item?.positive ? "var(--color-success)" : "var(--color-warning)"} 
                  className="flex-shrink-0 mt-0.5"
                />
                <p className="text-sm text-card-foreground leading-relaxed">
                  {item?.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FitScoreCard;