import React from 'react';
import Icon from '../../../components/AppIcon';

const UploadTips = () => {
  const tips = [
    {
      icon: 'Camera',
      title: 'Photo Quality',
      description: 'Use well-lit, high-resolution photos for best results'
    },
    {
      icon: 'User',
      title: 'Body Position',
      description: 'Stand straight, facing camera with arms slightly away from body'
    },
    {
      icon: 'Shirt',
      title: 'Clothing Items',
      description: 'Upload clear product images on white or neutral backgrounds'
    },
    {
      icon: 'Zap',
      title: 'Processing Time',
      description: 'AI processing typically takes 20-30 seconds per try-on'
    }
  ];

  return (
    <div className="w-full bg-card rounded-lg p-4 md:p-6 shadow-warm-sm">
      <div className="flex items-center space-x-2 mb-4">
        <Icon name="Lightbulb" size={24} color="var(--color-accent)" />
        <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground">
          Tips for Best Results
        </h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tips?.map((tip, index) => (
          <div key={index} className="flex items-start space-x-3">
            <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-md flex items-center justify-center">
              <Icon name={tip?.icon} size={20} color="var(--color-primary)" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm md:text-base font-medium text-foreground mb-1">
                {tip?.title}
              </h4>
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                {tip?.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-start space-x-2 text-muted-foreground">
          <Icon name="Shield" size={16} className="flex-shrink-0 mt-0.5" />
          <p className="text-xs md:text-sm">
            Your photos are processed securely and automatically deleted after 24 hours. We never store or share your images.
          </p>
        </div>
      </div>
    </div>
  );
};

export default UploadTips;