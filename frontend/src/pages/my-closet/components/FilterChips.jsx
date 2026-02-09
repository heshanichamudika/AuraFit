import React from 'react';
import Icon from '../../../components/AppIcon';

const FilterChips = ({ categories, activeCategory, onCategoryChange }) => {
  return (
    <div className="flex flex-wrap gap-2 md:gap-3">
      {categories?.map((category) => {
        const isActive = activeCategory === category?.value;
        return (
          <button
            key={category?.value}
            onClick={() => onCategoryChange(category?.value)}
            className={`
              flex items-center space-x-2 px-4 md:px-5 py-2 md:py-2.5 rounded-full font-medium text-sm md:text-base
              transition-all duration-base active:scale-[0.97]
              ${isActive
                ? 'bg-primary text-primary-foreground shadow-warm-md'
                : 'bg-card text-card-foreground border border-border hover:bg-muted hover:shadow-warm-sm'
              }
            `}
          >
            <Icon name={category?.icon} size={18} />
            <span>{category?.label}</span>
            {category?.count > 0 && (
              <span className={`
                px-2 py-0.5 rounded-full text-xs font-semibold data-text
                ${isActive ? 'bg-primary-foreground/20' : 'bg-muted'}
              `}>
                {category?.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default FilterChips;