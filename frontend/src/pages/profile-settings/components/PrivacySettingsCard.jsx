import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';

const PrivacySettingsCard = ({ privacySettings, onUpdatePrivacy }) => {
  const [localSettings, setLocalSettings] = useState(privacySettings);
  const [isSaving, setIsSaving] = useState(false);

  const privacyOptions = [
    {
      id: 'dataCollection',
      label: 'AI Training Data Collection',
      description: 'Allow anonymous usage data to improve AI recommendations and accuracy',
      icon: 'Database',
      benefit: 'Helps improve fit accuracy by 15-20%'
    },
    {
      id: 'personalizedAds',
      label: 'Personalized Recommendations',
      description: 'Use your try-on history to suggest relevant clothing items and styles',
      icon: 'Target',
      benefit: 'Get better style matches based on your preferences'
    },
    {
      id: 'shareWithPartners',
      label: 'Share with Partner Brands',
      description: 'Allow partner fashion brands to see your style preferences for exclusive offers',
      icon: 'Users',
      benefit: 'Access to exclusive deals and early product launches'
    },
    {
      id: 'publicProfile',
      label: 'Public Profile',
      description: 'Make your saved try-ons visible to other users for style inspiration',
      icon: 'Eye',
      benefit: 'Inspire others and discover trending looks'
    }
  ];

  const handleToggle = (id) => {
    setLocalSettings((prev) => ({
      ...prev,
      [id]: !prev?.[id]
    }));
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      onUpdatePrivacy(localSettings);
      setIsSaving(false);
    }, 1000);
  };

  const hasChanges = JSON.stringify(localSettings) !== JSON.stringify(privacySettings);

  return (
    <div className="bg-card rounded-lg shadow-warm-md p-6 md:p-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-md">
          <Icon name="Lock" size={20} color="var(--color-primary)" />
        </div>
        <div>
          <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">
            Privacy Settings
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Control how your data is used and shared
          </p>
        </div>
      </div>
      <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-6">
        <div className="flex items-start space-x-3">
          <Icon name="Shield" size={20} color="var(--color-primary)" />
          <div className="flex-1 min-w-0">
            <p className="text-sm text-card-foreground">
              <strong>Your Privacy Matters:</strong> All uploaded photos are processed securely and automatically deleted after 24 hours. We never store your original images permanently.
            </p>
          </div>
        </div>
      </div>
      <div className="space-y-4 mb-6">
        {privacyOptions?.map((option) => (
          <div
            key={option?.id}
            className="p-4 rounded-lg border border-border hover:bg-muted transition-all duration-base"
          >
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 mt-1">
                <div className="w-10 h-10 bg-primary/10 rounded-md flex items-center justify-center">
                  <Icon name={option?.icon} size={18} color="var(--color-primary)" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <Checkbox
                  checked={localSettings?.[option?.id]}
                  onChange={() => handleToggle(option?.id)}
                  label={option?.label}
                  description={option?.description}
                />
                {option?.benefit && (
                  <div className="flex items-start space-x-2 mt-2 ml-6">
                    <Icon name="CheckCircle2" size={14} color="var(--color-success)" className="mt-0.5" />
                    <p className="text-xs text-success">
                      {option?.benefit}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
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
        Save Privacy Settings
      </Button>
      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={18} color="var(--color-muted-foreground)" />
          <p className="text-sm text-muted-foreground">
            You can request a complete copy of your data or delete your account at any time by contacting our support team at privacy@virtualtryon.studio
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacySettingsCard;