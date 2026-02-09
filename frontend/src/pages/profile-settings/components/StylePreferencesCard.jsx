import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StylePreferencesCard = ({ selectedStyles, onUpdateStyles }) => {
  const [localStyles, setLocalStyles] = useState(selectedStyles);
  const [isSaving, setIsSaving] = useState(false);

  const styleOptions = [
    {
      id: 'casual',
      name: 'Casual',
      description: 'Relaxed, everyday wear for comfort',
      icon: 'Shirt',
      color: 'var(--color-accent)'
    },
    {
      id: 'formal',
      name: 'Formal',
      description: 'Professional and elegant attire',
      icon: 'Briefcase',
      color: 'var(--color-primary)'
    },
    {
      id: 'sporty',
      name: 'Sporty',
      description: 'Athletic and active lifestyle',
      icon: 'Dumbbell',
      color: 'var(--color-success)'
    },
    {
      id: 'bohemian',
      name: 'Bohemian',
      description: 'Free-spirited and artistic style',
      icon: 'Flower2',
      color: 'var(--color-secondary)'
    }
  ];

  const toggleStyle = (styleId) => {
    setLocalStyles((prev) =>
      prev?.includes(styleId)
        ? prev?.filter((id) => id !== styleId)
        : [...prev, styleId]
    );
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      onUpdateStyles(localStyles);
      setIsSaving(false);
    }, 1000);
  };

  const hasChanges = JSON.stringify(localStyles?.sort()) !== JSON.stringify(selectedStyles?.sort());

  return (
    <div className="bg-card rounded-lg shadow-warm-md p-6 md:p-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-md">
          <Icon name="Sparkles" size={20} color="var(--color-primary)" />
        </div>
        <div>
          <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">
            Style Preferences
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Select your preferred styles for better AI recommendations
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {styleOptions?.map((style) => {
          const isSelected = localStyles?.includes(style?.id);
          return (
            <button
              key={style?.id}
              onClick={() => toggleStyle(style?.id)}
              className={`
                relative p-6 rounded-lg border-2 transition-all duration-base text-left
                ${isSelected
                  ? 'border-primary bg-primary/5 shadow-warm-sm'
                  : 'border-border hover:border-primary/30 hover:bg-muted'
                }
                active:scale-[0.98]
              `}
            >
              <div className="flex items-start space-x-4">
                <div
                  className={`
                    flex items-center justify-center w-12 h-12 rounded-md transition-all duration-base
                    ${isSelected ? 'bg-primary/20' : 'bg-muted'}
                  `}
                >
                  <Icon
                    name={style?.icon}
                    size={24}
                    color={isSelected ? style?.color : 'var(--color-muted-foreground)'}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base md:text-lg font-medium text-foreground mb-1">
                    {style?.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {style?.description}
                  </p>
                </div>
                {isSelected && (
                  <div className="flex-shrink-0">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                      <Icon name="Check" size={14} color="var(--color-primary-foreground)" />
                    </div>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
      {localStyles?.length === 0 && (
        <div className="bg-warning/10 border border-warning/20 rounded-lg p-4 mb-6">
          <div className="flex items-start space-x-3">
            <Icon name="AlertTriangle" size={20} color="var(--color-warning)" />
            <p className="text-sm text-warning-foreground">
              Please select at least one style preference for personalized recommendations
            </p>
          </div>
        </div>
      )}
      <Button
        variant="default"
        onClick={handleSave}
        loading={isSaving}
        disabled={!hasChanges || localStyles?.length === 0}
        iconName="Save"
        iconPosition="left"
        fullWidth
      >
        Save Preferences
      </Button>
    </div>
  );
};

export default StylePreferencesCard;