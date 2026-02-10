import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const DarkModeToggleCard = () => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement?.classList?.add('dark');
    } else {
      document.documentElement?.classList?.remove('dark');
    }
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <div className="bg-card rounded-lg shadow-warm-md p-6 md:p-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-md">
            <Icon
              name={isDarkMode ? 'Moon' : 'Sun'}
              size={20}
              color="var(--color-primary)"
            />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">
              Dark Mode
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {isDarkMode ? 'Dark theme enabled' : 'Light theme enabled'}
            </p>
          </div>
        </div>

        <button
          onClick={toggleDarkMode}
          className={`
            relative w-14 h-8 rounded-full transition-all duration-base
            ${isDarkMode ? 'bg-primary' : 'bg-muted'}
            focus:outline-none focus:ring-3 focus:ring-ring focus:ring-offset-3
            active:scale-[0.95]
          `}
          aria-label={`Toggle dark mode ${isDarkMode ? 'off' : 'on'}`}
        >
          <div
            className={`
              absolute top-1 w-6 h-6 bg-white rounded-full shadow-warm-sm
              transition-all duration-base
              ${isDarkMode ? 'left-7' : 'left-1'}
            `}
          />
        </button>
      </div>

      <div className="mt-6 p-4 bg-muted rounded-lg">
        <div className="flex items-start space-x-3">
          <Icon name="Lightbulb" size={18} color="var(--color-accent)" />
          <p className="text-sm text-card-foreground">
            Dark mode reduces eye strain in low-light environments and can help save battery life on OLED screens. Your preference is saved automatically.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DarkModeToggleCard;