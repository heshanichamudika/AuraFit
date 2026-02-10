import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CTASection = () => {
  const navigate = useNavigate();

  const features = [
    {
      id: 1,
      icon: "Zap",
      text: "30-second processing"
    },
    {
      id: 2,
      icon: "Shield",
      text: "100% secure & private"
    },
    {
      id: 3,
      icon: "Sparkles",
      text: "AI-powered accuracy"
    },
    {
      id: 4,
      icon: "Download",
      text: "Unlimited downloads"
    }
  ];

  return (
    <section className="bg-gradient-to-br from-primary via-primary/95 to-secondary py-12 md:py-16 lg:py-24 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-[1400px] mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 md:px-6 py-2 md:py-3 mb-4 md:mb-6">
            <Icon name="TrendingUp" size={20} color="var(--color-accent)" />
            <span className="text-xs md:text-sm font-medium text-white">
              Join 50,000+ Happy Users
            </span>
          </div>

          <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-heading font-bold text-white mb-4 md:mb-6 leading-tight max-w-4xl mx-auto">
            Ready to Transform Your Online Shopping Experience?
          </h2>

          <p className="text-base md:text-lg lg:text-xl text-white/90 mb-6 md:mb-8 lg:mb-10 max-w-2xl mx-auto leading-relaxed">
            Start trying on clothes virtually today. No credit card required. No installation needed. Just upload and see the magic happen.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center mb-8 md:mb-10 lg:mb-12">
            <Button
              variant="default"
              size="xl"
              iconName="Camera"
              iconPosition="left"
              onClick={() => navigate('/upload-page')}
              className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-warm-xl"
            >
              Start Free Try-On Now
            </Button>

            <Button
              variant="outline"
              size="xl"
              iconName="PlayCircle"
              iconPosition="left"
              className="bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20"
            >
              Watch How It Works
            </Button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto">
            {features?.map((feature) => (
              <div 
                key={feature?.id}
                className="flex items-center justify-center space-x-2 bg-white/10 backdrop-blur-sm rounded-lg px-3 md:px-4 py-3 md:py-4"
              >
                <Icon name={feature?.icon} size={18} color="var(--color-accent)" />
                <span className="text-xs md:text-sm font-medium text-white">
                  {feature?.text}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 md:mt-10 lg:mt-12 flex flex-wrap items-center justify-center gap-4 md:gap-6 lg:gap-8">
            <div className="flex items-center space-x-2">
              <Icon name="CheckCircle2" size={20} color="var(--color-accent)" />
              <span className="text-sm md:text-base text-white/90">
                No credit card required
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="CheckCircle2" size={20} color="var(--color-accent)" />
              <span className="text-sm md:text-base text-white/90">
                Free forever plan
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="CheckCircle2" size={20} color="var(--color-accent)" />
              <span className="text-sm md:text-base text-white/90">
                Cancel anytime
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;