import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const ProcessingTips = () => {
  const [currentTipIndex, setCurrentTipIndex] = useState(0);

  const tips = [
    {
      icon: 'Sparkles',
      title: 'AI Magic in Progress',
      description: 'Our advanced AI is analyzing your photo to understand body shape, lighting, and pose for the most realistic try-on experience.'
    },
    {
      icon: 'Ruler',
      title: 'Perfect Fit Analysis',
      description: 'The AI is mapping garment dimensions to your body measurements, ensuring accurate size representation and drape simulation.'
    },
    {
      icon: 'Palette',
      title: 'Color Matching',
      description: 'We\'re adjusting colors and textures to match your skin tone and lighting conditions for natural-looking results.'
    },
    {
      icon: 'Layers',
      title: 'Detail Enhancement',
      description: 'Fine-tuning fabric textures, shadows, and highlights to create photorealistic clothing integration with your image.'
    },
    {
      icon: 'Zap',
      title: 'Quality Optimization',
      description: 'Running final quality checks to ensure your virtual try-on meets our high standards for realism and accuracy.'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTipIndex((prev) => (prev + 1) % tips?.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [tips?.length]);

  return (
    <div className="w-full max-w-2xl mx-auto mb-8 md:mb-12">
      <div className="bg-card rounded-lg md:rounded-xl p-6 md:p-8 shadow-warm-md">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon 
              name={tips?.[currentTipIndex]?.icon}
              size={24}
              color="var(--color-accent)"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-base md:text-lg font-heading font-semibold text-foreground mb-2">
              {tips?.[currentTipIndex]?.title}
            </h3>
            <p className="text-sm md:text-base text-card-foreground leading-relaxed">
              {tips?.[currentTipIndex]?.description}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center space-x-2 mt-6">
          {tips?.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentTipIndex(index)}
              className={`
                h-1.5 rounded-full transition-all duration-300
                ${index === currentTipIndex 
                  ? 'w-8 bg-primary' :'w-1.5 bg-muted hover:bg-muted-foreground/30'
                }
              `}
              aria-label={`Go to tip ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProcessingTips;