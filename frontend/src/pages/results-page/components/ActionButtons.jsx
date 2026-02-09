import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const ActionButtons = ({ onDownload, onSave, onTryAnother, onShare }) => {
  const [selectedQuality, setSelectedQuality] = useState('high');
  const [showShareMenu, setShowShareMenu] = useState(false);

  const qualityOptions = [
    { value: 'low', label: 'Low Quality (Fast)', description: '800x1200px' },
    { value: 'medium', label: 'Medium Quality', description: '1200x1800px' },
    { value: 'high', label: 'High Quality (Best)', description: '2000x3000px' }
  ];

  const shareOptions = [
    { name: 'Facebook', icon: 'Facebook', color: '#1877F2' },
    { name: 'Twitter', icon: 'Twitter', color: '#1DA1F2' },
    { name: 'Instagram', icon: 'Instagram', color: '#E4405F' },
    { name: 'WhatsApp', icon: 'MessageCircle', color: '#25D366' }
  ];

  const handleDownload = () => {
    onDownload(selectedQuality);
  };

  const handleShare = (platform) => {
    onShare(platform);
    setShowShareMenu(false);
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="bg-card rounded-lg p-4 md:p-6 shadow-warm-sm">
        <label className="block text-sm font-medium text-foreground mb-3">
          Download Quality
        </label>
        <Select
          options={qualityOptions}
          value={selectedQuality}
          onChange={setSelectedQuality}
          placeholder="Select quality"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
        <Button
          variant="default"
          iconName="Download"
          iconPosition="left"
          onClick={handleDownload}
          fullWidth
        >
          Download
        </Button>

        <Button
          variant="outline"
          iconName="Heart"
          iconPosition="left"
          onClick={onSave}
          fullWidth
        >
          Save to Closet
        </Button>

        <Button
          variant="secondary"
          iconName="RefreshCw"
          iconPosition="left"
          onClick={onTryAnother}
          fullWidth
        >
          Try Another
        </Button>

        <div className="relative">
          <Button
            variant="outline"
            iconName="Share2"
            iconPosition="left"
            onClick={() => setShowShareMenu(!showShareMenu)}
            fullWidth
          >
            Share
          </Button>

          {showShareMenu && (
            <>
              <div 
                className="fixed inset-0 z-40"
                onClick={() => setShowShareMenu(false)}
              />
              <div className="absolute bottom-full mb-2 left-0 right-0 bg-card rounded-lg shadow-warm-lg border border-border p-3 z-50">
                <div className="grid grid-cols-2 gap-2">
                  {shareOptions?.map((platform) => (
                    <button
                      key={platform?.name}
                      onClick={() => handleShare(platform?.name)}
                      className="flex items-center space-x-2 px-3 py-2 rounded-md hover:bg-muted transition-all duration-base active:scale-[0.97]"
                    >
                      <Icon name={platform?.icon} size={18} color={platform?.color} />
                      <span className="text-sm text-foreground">{platform?.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
      <div className="flex items-center justify-center space-x-2 text-xs text-muted-foreground pt-2">
        <Icon name="Lock" size={12} />
        <span>Your images are processed securely and never stored</span>
      </div>
    </div>
  );
};

export default ActionButtons;