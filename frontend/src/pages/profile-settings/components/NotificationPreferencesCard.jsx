import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';

const NotificationPreferencesCard = ({ preferences, onUpdatePreferences }) => {
  const [localPreferences, setLocalPreferences] = useState(preferences);
  const [isSaving, setIsSaving] = useState(false);

  const notificationOptions = [
    {
      id: 'newFeatures',
      label: 'New Features & Updates',
      description: 'Get notified about new AI features and platform improvements',
      icon: 'Sparkles'
    },
    {
      id: 'styleRecommendations',
      label: 'Style Recommendations',
      description: 'Receive personalized style suggestions based on your preferences',
      icon: 'Lightbulb'
    },
    {
      id: 'accountSecurity',
      label: 'Account Security',
      description: 'Important alerts about your account security and login activity',
      icon: 'Shield',
      disabled: true,
      note: 'Required for account safety'
    },
    {
      id: 'weeklyDigest',
      label: 'Weekly Digest',
      description: 'Summary of your try-on activity and trending styles',
      icon: 'Mail'
    },
    {
      id: 'promotions',
      label: 'Promotions & Offers',
      description: 'Special deals and exclusive offers from partner brands',
      icon: 'Tag'
    }
  ];

  const handleToggle = (id) => {
    setLocalPreferences((prev) => ({
      ...prev,
      [id]: !prev?.[id]
    }));
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      onUpdatePreferences(localPreferences);
      setIsSaving(false);
    }, 1000);
  };

  const hasChanges = JSON.stringify(localPreferences) !== JSON.stringify(preferences);

  return (
    <div className="bg-card rounded-lg shadow-warm-md p-6 md:p-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-md">
          <Icon name="Bell" size={20} color="var(--color-primary)" />
        </div>
        <div>
          <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">
            Notification Preferences
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Manage how you receive updates and alerts
          </p>
        </div>
      </div>
      <div className="space-y-4 mb-6">
        {notificationOptions?.map((option) => (
          <div
            key={option?.id}
            className={`
              p-4 rounded-lg border border-border transition-all duration-base
              ${option?.disabled ? 'bg-muted/50' : 'hover:bg-muted'}
            `}
          >
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 mt-1">
                <div className="w-10 h-10 bg-primary/10 rounded-md flex items-center justify-center">
                  <Icon name={option?.icon} size={18} color="var(--color-primary)" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <Checkbox
                  checked={localPreferences?.[option?.id]}
                  onChange={() => !option?.disabled && handleToggle(option?.id)}
                  disabled={option?.disabled}
                  label={option?.label}
                  description={option?.description}
                />
                {option?.note && (
                  <p className="text-xs text-muted-foreground mt-2 ml-6">
                    {option?.note}
                  </p>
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
        Save Preferences
      </Button>
    </div>
  );
};

export default NotificationPreferencesCard;