import React, { useRef } from 'react';
import RecommendationCard from './RecommendationCard';
import Icon from '../../../components/AppIcon';

const RecommendationsSection = ({ recommendations, onSelectRecommendation }) => {
  const scrollContainerRef = useRef(null);

  const scroll = (direction) => {
    if (scrollContainerRef?.current) {
      const scrollAmount = direction === 'left' ? -300 : 300;
      scrollContainerRef?.current?.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-card rounded-lg p-6 md:p-8 shadow-warm-md">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Icon name="Sparkles" size={20} color="var(--color-accent)" />
          <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground">
            Style Recommendations
          </h3>
        </div>

        <div className="hidden md:flex items-center space-x-2">
          <button
            onClick={() => scroll('left')}
            className="p-2 rounded-md border border-border hover:bg-muted transition-all duration-base active:scale-[0.97]"
            aria-label="Scroll left"
          >
            <Icon name="ChevronLeft" size={20} color="var(--color-foreground)" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="p-2 rounded-md border border-border hover:bg-muted transition-all duration-base active:scale-[0.97]"
            aria-label="Scroll right"
          >
            <Icon name="ChevronRight" size={20} color="var(--color-foreground)" />
          </button>
        </div>
      </div>
      <p className="text-sm text-muted-foreground mb-6">
        Based on your try-on, we think you'll love these complementary pieces
      </p>
      <div 
        ref={scrollContainerRef}
        className="flex space-x-4 overflow-x-auto scrollbar-custom pb-4 -mx-2 px-2"
      >
        {recommendations?.map((item) => (
          <RecommendationCard
            key={item?.id}
            item={item}
            onSelect={onSelectRecommendation}
          />
        ))}
      </div>
    </div>
  );
};

export default RecommendationsSection;