import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const RecommendationCard = ({ item, onSelect }) => {
  return (
    <div 
      onClick={() => onSelect(item)}
      className="flex-shrink-0 w-48 md:w-56 bg-card rounded-lg overflow-hidden shadow-warm-sm hover:shadow-warm-md transition-all duration-base cursor-pointer group"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <Image 
          src={item?.image} 
          alt={item?.imageAlt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-base"
        />
        {item?.isNew && (
          <div className="absolute top-3 right-3 bg-accent px-2 py-1 rounded-md">
            <span className="text-xs font-medium text-accent-foreground">New</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-base" />
      </div>
      <div className="p-4">
        <h4 className="text-sm font-medium text-foreground line-clamp-1 mb-1">
          {item?.name}
        </h4>
        <p className="text-xs text-muted-foreground line-clamp-1 mb-2">
          {item?.category}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <Icon name="Star" size={14} color="var(--color-accent)" fill="var(--color-accent)" />
            <span className="text-xs font-medium text-foreground data-text">
              {item?.rating}
            </span>
          </div>
          <span className="text-sm font-semibold text-primary data-text">
            ${item?.price}
          </span>
        </div>
      </div>
    </div>
  );
};

export default RecommendationCard;