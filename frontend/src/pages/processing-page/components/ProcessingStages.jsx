import React from 'react';
import Icon from '../../../components/AppIcon';

const ProcessingStages = ({ currentStage }) => {
  const stages = [
    {
      id: 1,
      name: 'Uploading',
      icon: 'Upload',
      description: 'Securing your images'
    },
    {
      id: 2,
      name: 'AI Processing',
      icon: 'Sparkles',
      description: 'Analyzing fit and style'
    },
    {
      id: 3,
      name: 'Generating',
      icon: 'Wand2',
      description: 'Creating your try-on'
    }
  ];

  return (
    <div className="w-full max-w-3xl mx-auto mb-8 md:mb-12">
      <div className="flex items-center justify-between relative">
        <div className="absolute top-6 left-0 right-0 h-0.5 bg-muted -z-10">
          <div 
            className="h-full bg-primary transition-all duration-500"
            style={{ width: `${((currentStage - 1) / 2) * 100}%` }}
          />
        </div>

        {stages?.map((stage, index) => {
          const isActive = currentStage === stage?.id;
          const isCompleted = currentStage > stage?.id;
          
          return (
            <div 
              key={stage?.id}
              className="flex flex-col items-center flex-1"
            >
              <div 
                className={`
                  w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center
                  transition-all duration-500 mb-3 md:mb-4
                  ${isCompleted 
                    ? 'bg-primary shadow-warm-md' 
                    : isActive 
                      ? 'bg-primary shadow-warm-lg animate-pulse' 
                      : 'bg-muted'
                  }
                `}
              >
                <Icon 
                  name={isCompleted ? 'Check' : stage?.icon}
                  size={24}
                  color={isCompleted || isActive ? 'var(--color-primary-foreground)' : 'var(--color-muted-foreground)'}
                />
              </div>
              <div className="text-center">
                <p 
                  className={`
                    text-sm md:text-base font-medium mb-1
                    ${isActive || isCompleted ? 'text-foreground' : 'text-muted-foreground'}
                  `}
                >
                  {stage?.name}
                </p>
                <p className="text-xs md:text-sm text-muted-foreground hidden md:block">
                  {stage?.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProcessingStages;