import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const SizeInformationCard = ({ sizeInfo, onUpdateSizes }) => {
  const [localSizes, setLocalSizes] = useState(sizeInfo);
  const [isSaving, setIsSaving] = useState(false);

  const sizeOptions = [
    { value: 'xs', label: 'XS - Extra Small' },
    { value: 's', label: 'S - Small' },
    { value: 'm', label: 'M - Medium' },
    { value: 'l', label: 'L - Large' },
    { value: 'xl', label: 'XL - Extra Large' },
    { value: 'xxl', label: 'XXL - Double Extra Large' }
  ];

  const categories = [
    { id: 'tops', label: 'Tops & Shirts', icon: 'Shirt' },
    { id: 'bottoms', label: 'Bottoms & Pants', icon: 'Scissors' },
    { id: 'dresses', label: 'Dresses', icon: 'Sparkles' },
    { id: 'outerwear', label: 'Jackets & Coats', icon: 'Wind' }
  ];

  const handleSizeChange = (category, value) => {
    setLocalSizes((prev) => ({
      ...prev,
      [category]: value
    }));
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      onUpdateSizes(localSizes);
      setIsSaving(false);
    }, 1000);
  };

  const hasChanges = JSON.stringify(localSizes) !== JSON.stringify(sizeInfo);

  return (
    <div className="bg-card rounded-lg shadow-warm-md p-6 md:p-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-md">
          <Icon name="Ruler" size={20} color="var(--color-primary)" />
        </div>
        <div>
          <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">
            Size Information
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Help us provide accurate fit scores by specifying your sizes
          </p>
        </div>
      </div>
      <div className="space-y-6 mb-6">
        {categories?.map((category) => (
          <div key={category?.id} className="space-y-3">
            <div className="flex items-center space-x-2">
              <Icon name={category?.icon} size={18} color="var(--color-primary)" />
              <label className="text-sm md:text-base font-medium text-foreground">
                {category?.label}
              </label>
            </div>
            <Select
              options={sizeOptions}
              value={localSizes?.[category?.id]}
              onChange={(value) => handleSizeChange(category?.id, value)}
              placeholder="Select your size"
            />
          </div>
        ))}
      </div>
      <div className="bg-muted rounded-lg p-4 mb-6">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={18} color="var(--color-primary)" />
          <div className="flex-1 min-w-0">
            <p className="text-sm text-card-foreground">
              <strong>Size Guide Tip:</strong> If you're between sizes, we recommend selecting the larger size for a more comfortable fit. Our AI will adjust recommendations accordingly.
            </p>
          </div>
        </div>
      </div>
      <Button
        variant="default"
        onClick={handleSave}
        loading={isSaving}
        disabled={!hasChanges}
        iconName="Save"
        iconPosition="left"
        fullWidth
      >
        Save Size Information
      </Button>
    </div>
  );
};

export default SizeInformationCard;