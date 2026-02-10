import React from 'react';
import Icon from '../../../components/AppIcon';

const BackgroundSelector = ({ selectedBackground, onBackgroundChange }) => {
  const backgrounds = [
    {
      id: 'white',
      label: 'White',
      icon: 'Square',
      color: '#FFFFFF',
      description: 'Clean studio look'
    },
    {
      id: 'gray',
      label: 'Gray',
      icon: 'Square',
      color: '#E5E7EB',
      description: 'Neutral backdrop'
    },
    {
      id: 'outdoor',
      label: 'Outdoor',
      icon: 'Trees',
      color: '#86EFAC',
      description: 'Natural setting'
    },
    {
      id: 'indoor',
      label: 'Indoor',
      icon: 'Home',
      color: '#FDE68A',
      description: 'Room environment'
    }
  ];

  return (
    <div className="w-full">
      <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-2">
        Choose Background
      </h3>
      <p className="text-sm md:text-base text-muted-foreground mb-4">
        Select the environment for your virtual try-on
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {backgrounds?.map((bg) => (
          <button
            key={bg?.id}
            onClick={() => onBackgroundChange(bg?.id)}
            className={`
              relative p-4 rounded-lg border-2 transition-all duration-base
              ${selectedBackground === bg?.id
                ? 'border-primary bg-primary/5 shadow-warm-md scale-[1.02]'
                : 'border-border bg-card hover:border-primary/50 hover:shadow-warm-sm active:scale-[0.98]'
              }
            `}
          >
            <div className="flex flex-col items-center space-y-2">
              <div
                className="w-12 h-12 md:w-14 md:h-14 rounded-md flex items-center justify-center shadow-warm-sm"
                style={{ backgroundColor: bg?.color }}
              >
                <Icon 
                  name={bg?.icon} 
                  size={24} 
                  color={bg?.id === 'white' ? 'var(--color-muted-foreground)' : 'var(--color-foreground)'} 
                />
              </div>
              <div className="text-center">
                <p className="text-sm md:text-base font-medium text-foreground">
                  {bg?.label}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {bg?.description}
                </p>
              </div>
            </div>

            {selectedBackground === bg?.id && (
              <div className="absolute top-2 right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                <Icon name="Check" size={14} color="var(--color-primary-foreground)" />
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default BackgroundSelector;