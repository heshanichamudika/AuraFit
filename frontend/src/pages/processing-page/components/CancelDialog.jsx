import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CancelDialog = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1300] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <div className="relative bg-card rounded-lg md:rounded-xl shadow-warm-2xl max-w-md w-full p-6 md:p-8 animate-fade-in">
        <div className="flex items-start space-x-4 mb-6">
          <div className="flex-shrink-0 w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
            <Icon 
              name="AlertTriangle"
              size={24}
              color="var(--color-warning)"
            />
          </div>
          <div className="flex-1">
            <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-2">
              Cancel Processing?
            </h3>
            <p className="text-sm md:text-base text-card-foreground leading-relaxed">
              Your virtual try-on is almost ready. Canceling now will discard all progress and you'll need to start over.
            </p>
          </div>
        </div>

        <div className="flex flex-col-reverse sm:flex-row gap-3">
          <Button
            variant="outline"
            fullWidth
            onClick={onClose}
            iconName="ArrowLeft"
            iconPosition="left"
          >
            Continue Processing
          </Button>
          <Button
            variant="destructive"
            fullWidth
            onClick={onConfirm}
            iconName="X"
            iconPosition="left"
          >
            Yes, Cancel
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CancelDialog;