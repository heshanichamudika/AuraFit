import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TryOnCard = ({ tryOn, onShare, onDownload, onDelete, onCreateOutfit }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [showActions, setShowActions] = useState(false);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return date?.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div 
      className="group relative bg-card rounded-lg overflow-hidden shadow-warm-sm hover:shadow-warm-md transition-all duration-base"
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="relative aspect-[3/4] bg-muted overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 shimmer">
            <div className="w-full h-full bg-muted" />
          </div>
        )}
        <Image
          src={tryOn?.image}
          alt={tryOn?.imageAlt}
          className={`w-full h-full object-cover transition-all duration-base ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          } group-hover:scale-105`}
          onLoad={() => setImageLoaded(true)}
        />
        
        {tryOn?.fitScore && (
          <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm rounded-full px-3 py-1.5 flex items-center space-x-1.5">
            <Icon name="Target" size={14} color="var(--color-success)" />
            <span className="text-xs font-semibold data-text text-foreground">
              {tryOn?.fitScore}%
            </span>
          </div>
        )}

        {tryOn?.isNew && (
          <div className="absolute top-3 left-3 bg-accent text-accent-foreground rounded-full px-3 py-1.5">
            <span className="text-xs font-semibold">New</span>
          </div>
        )}

        <div className={`
          absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent
          transition-opacity duration-base
          ${showActions ? 'opacity-100' : 'opacity-0 md:opacity-0'}
        `}>
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between space-x-2">
            <Button
              variant="secondary"
              size="sm"
              iconName="Share2"
              iconPosition="left"
              onClick={() => onShare(tryOn?.id)}
              className="flex-1"
            >
              Share
            </Button>
            <Button
              variant="secondary"
              size="sm"
              iconName="Download"
              iconPosition="left"
              onClick={() => onDownload(tryOn?.id)}
              className="flex-1"
            >
              Download
            </Button>
          </div>
        </div>
      </div>
      <div className="p-4 md:p-5">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1 min-w-0">
            <h3 className="text-base md:text-lg font-heading font-semibold text-foreground truncate mb-1">
              {tryOn?.itemName}
            </h3>
            <p className="text-sm text-muted-foreground caption">
              {formatDate(tryOn?.savedDate)}
            </p>
          </div>
          <button
            onClick={() => onDelete(tryOn?.id)}
            className="flex-shrink-0 p-2 rounded-md hover:bg-muted transition-all duration-base active:scale-[0.97]"
            aria-label="Delete try-on"
          >
            <Icon name="Trash2" size={18} color="var(--color-error)" />
          </button>
        </div>

        {tryOn?.tags && tryOn?.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {tryOn?.tags?.map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-muted rounded text-xs caption text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Sparkles"
            iconPosition="left"
            onClick={() => onCreateOutfit(tryOn?.id)}
            fullWidth
          >
            Create Outfit
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TryOnCard;