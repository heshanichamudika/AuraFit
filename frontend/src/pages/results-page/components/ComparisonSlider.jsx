import React, { useState, useRef, useEffect } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const ComparisonSlider = ({ beforeImage, beforeImageAlt, afterImage, afterImageAlt }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef?.current) return;
    
    const rect = containerRef?.current?.getBoundingClientRect();
    const x = clientX - rect?.left;
    const percentage = Math.max(0, Math.min(100, (x / rect?.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseDown = () => setIsDragging(true);
  
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e?.clientX);
  };

  const handleTouchMove = (e) => {
    if (e?.touches?.length > 0) {
      handleMove(e?.touches?.[0]?.clientX);
    }
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging]);

  return (
    <div 
      ref={containerRef}
      className="relative w-full aspect-[3/4] bg-muted rounded-lg overflow-hidden shadow-warm-lg cursor-col-resize select-none"
      onTouchMove={handleTouchMove}
    >
      <div className="absolute inset-0">
        <Image 
          src={beforeImage} 
          alt={beforeImageAlt}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-md">
          <span className="text-xs font-medium text-foreground">Before</span>
        </div>
      </div>

      <div 
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <Image 
          src={afterImage} 
          alt={afterImageAlt}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur-sm px-3 py-1.5 rounded-md">
          <span className="text-xs font-medium text-primary-foreground">After</span>
        </div>
      </div>

      <div 
        className="absolute top-0 bottom-0 w-1 bg-primary shadow-warm-md cursor-col-resize z-10"
        style={{ left: `${sliderPosition}%` }}
        onMouseDown={handleMouseDown}
        onTouchStart={() => setIsDragging(true)}
        onTouchEnd={() => setIsDragging(false)}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-primary rounded-full shadow-warm-lg flex items-center justify-center">
          <Icon name="ChevronsLeftRight" size={20} color="var(--color-primary-foreground)" />
        </div>
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-full flex items-center space-x-2">
        <Icon name="Move" size={14} color="var(--color-muted-foreground)" />
        <span className="text-xs text-muted-foreground">Drag to compare</span>
      </div>
    </div>
  );
};

export default ComparisonSlider;