import React from 'react';
import Icon from '../../../components/AppIcon';

const ProcessSteps = () => {
  const steps = [
    {
      id: 1,
      icon: "Upload",
      title: "Upload Your Photo",
      description: "Take or upload a clear photo of yourself. Our AI works best with full-body shots in good lighting.",
      color: "var(--color-primary)"
    },
    {
      id: 2,
      icon: "Wand2",
      title: "AI Magic Happens",
      description: "Our advanced AI analyzes your body shape, skin tone, and proportions to create a realistic try-on experience.",
      color: "var(--color-accent)"
    },
    {
      id: 3,
      icon: "Eye",
      title: "See Your Result",
      description: "View yourself wearing the clothing item with realistic fit, shadows, and lighting. Download or save to your closet.",
      color: "var(--color-secondary)"
    }
  ];

  return (
    <section className="bg-background py-12 md:py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-12 lg:mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 rounded-full px-4 md:px-6 py-2 md:py-3 mb-4 md:mb-6">
            <Icon name="Zap" size={20} color="var(--color-primary)" />
            <span className="text-xs md:text-sm font-medium text-primary">
              Simple 3-Step Process
            </span>
          </div>

          <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-3 md:mb-4">
            How It Works
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience the future of online shopping in three simple steps. No technical knowledge required.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-12">
          {steps?.map((step, index) => (
            <div key={step?.id} className="relative">
              <div className="bg-card rounded-xl p-6 md:p-8 shadow-warm-md hover:shadow-warm-lg transition-all duration-base h-full">
                <div className="flex flex-col items-center text-center">
                  <div 
                    className="w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mb-4 md:mb-6"
                    style={{ backgroundColor: `${step?.color}15` }}
                  >
                    <Icon name={step?.icon} size={32} color={step?.color} />
                  </div>

                  <div className="absolute top-4 right-4 w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-base md:text-lg font-heading font-bold text-primary data-text">
                      {step?.id}
                    </span>
                  </div>

                  <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-3 md:mb-4">
                    {step?.title}
                  </h3>

                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    {step?.description}
                  </p>
                </div>
              </div>

              {index < steps?.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-6 lg:-right-8 transform -translate-y-1/2 z-10">
                  <Icon name="ArrowRight" size={24} color="var(--color-primary)" className="opacity-30" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 md:mt-12 lg:mt-16 text-center">
          <div className="inline-flex items-center space-x-2 bg-success/10 rounded-full px-4 md:px-6 py-2 md:py-3">
            <Icon name="Clock" size={18} color="var(--color-success)" />
            <span className="text-xs md:text-sm font-medium text-success">
              Average processing time: 30 seconds
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSteps;