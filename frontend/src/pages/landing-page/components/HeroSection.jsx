import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative bg-gradient-to-br from-primary via-primary/90 to-secondary overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 md:px-6 py-2 md:py-3 mb-4 md:mb-6">
              <Icon name="Sparkles" size={20} color="var(--color-accent)" />
              <span className="text-xs md:text-sm font-medium text-white">
                AI-Powered Fashion Technology
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-heading font-bold text-white mb-4 md:mb-6 leading-tight">
              Try Before You Buy with Virtual Try-On Studio
            </h1>

            <p className="text-base md:text-lg lg:text-xl text-white/90 mb-6 md:mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Eliminate the uncertainty of online shopping. See how clothes look on you before purchasing with our advanced AI technology. Reduce returns, save time, and shop with confidence.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center lg:justify-start">
              <Button
                variant="default"
                size="lg"
                iconName="Camera"
                iconPosition="left"
                onClick={() => navigate('/upload-page')}
                className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-warm-lg">

                Get Started Free
              </Button>

              <Button
                variant="outline"
                size="lg"
                iconName="Play"
                iconPosition="left"
                className="bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20">

                Watch Demo
              </Button>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 md:gap-6 lg:gap-8 mt-8 md:mt-12">
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={20} color="var(--color-accent)" />
                <span className="text-sm md:text-base text-white/90 data-text">
                  50,000+ Users
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Star" size={20} color="var(--color-accent)" />
                <span className="text-sm md:text-base text-white/90 data-text">
                  4.9/5 Rating
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Shield" size={20} color="var(--color-accent)" />
                <span className="text-sm md:text-base text-white/90">
                  100% Secure
                </span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-warm-2xl">
              <Image
                src="https://img.rocket.new/generatedImages/rocket_gen_img_17e4c6207-1764636652200.png"
                alt="Young woman in casual white t-shirt and jeans using smartphone for virtual try-on shopping in modern bright room with plants"
                className="w-full h-64 md:h-80 lg:h-96 object-cover" />

              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
              
              <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6 right-4 md:right-6 bg-white/95 backdrop-blur-sm rounded-lg p-3 md:p-4 shadow-warm-lg">
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-success/10 rounded-full flex items-center justify-center">
                    <Icon name="CheckCircle2" size={20} color="var(--color-success)" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs md:text-sm font-medium text-foreground">
                      Perfect Fit Confirmed
                    </p>
                    <p className="text-xs text-muted-foreground">
                      AI analyzed 127 data points
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 md:-top-6 md:-right-6 w-20 h-20 md:w-24 md:h-24 bg-accent rounded-full flex items-center justify-center shadow-warm-xl">
              <div className="text-center">
                <p className="text-xl md:text-2xl font-heading font-bold text-accent-foreground data-text">
                  98%
                </p>
                <p className="text-xs text-accent-foreground/80">
                  Accuracy
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default HeroSection;