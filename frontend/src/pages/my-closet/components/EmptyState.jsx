import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyState = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-[500px] px-6 py-12 text-center">
      <div className="w-24 h-24 md:w-32 md:h-32 bg-primary/10 rounded-full flex items-center justify-center mb-6">
        <Icon name="Shirt" size={48} color="var(--color-primary)" className="md:w-16 md:h-16" />
      </div>
      
      <h2 className="text-2xl md:text-3xl font-heading font-semibold text-foreground mb-3">
        Your Closet is Empty
      </h2>
      
      <p className="text-base md:text-lg text-muted-foreground max-w-md mb-8 leading-relaxed">
        Start building your virtual wardrobe by trying on clothes with our AI-powered technology. Save your favorite looks and create stunning outfits!
      </p>

      <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4">
        <Button
          variant="default"
          size="lg"
          iconName="Upload"
          iconPosition="left"
          onClick={() => navigate('/upload-page')}
        >
          Start Virtual Try-On
        </Button>
        
        <Button
          variant="outline"
          size="lg"
          iconName="Sparkles"
          iconPosition="left"
          onClick={() => navigate('/landing-page')}
        >
          See Examples
        </Button>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl">
        <div className="flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-3">
            <Icon name="Camera" size={24} color="var(--color-accent)" />
          </div>
          <h3 className="text-sm font-heading font-semibold text-foreground mb-1">
            Upload Photos
          </h3>
          <p className="text-xs text-muted-foreground caption">
            Add your photo and clothing items
          </p>
        </div>

        <div className="flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-3">
            <Icon name="Wand2" size={24} color="var(--color-accent)" />
          </div>
          <h3 className="text-sm font-heading font-semibold text-foreground mb-1">
            AI Magic
          </h3>
          <p className="text-xs text-muted-foreground caption">
            Let AI create realistic try-ons
          </p>
        </div>

        <div className="flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-3">
            <Icon name="Save" size={24} color="var(--color-accent)" />
          </div>
          <h3 className="text-sm font-heading font-semibold text-foreground mb-1">
            Save & Share
          </h3>
          <p className="text-xs text-muted-foreground caption">
            Build your virtual wardrobe
          </p>
        </div>
      </div>
    </div>
  );
};

export default EmptyState;