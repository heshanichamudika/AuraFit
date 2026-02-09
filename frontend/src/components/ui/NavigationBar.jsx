import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const NavigationBar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { label: 'Try On', path: '/landing-page', icon: 'Camera' },
    { label: 'Upload', path: '/upload-page', icon: 'Upload' },
    { label: 'My Closet', path: '/my-closet', icon: 'Shirt' },
    { label: 'Profile', path: '/profile-settings', icon: 'User' }
  ];

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const isActive = (path) => {
    return location?.pathname === path;
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 bg-card shadow-warm-md z-[1000]">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <div 
              className="flex items-center cursor-pointer"
              onClick={() => handleNavigation('/landing-page')}
            >
              <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-md mr-3">
                <Icon name="Sparkles" size={24} color="var(--color-primary)" />
              </div>
              <span className="text-xl font-heading font-semibold text-foreground">
                VirtualTryOn Studio
              </span>
            </div>

            <div className="hidden md:flex items-center space-x-6">
              {navigationItems?.map((item) => (
                <button
                  key={item?.path}
                  onClick={() => handleNavigation(item?.path)}
                  className={`
                    flex items-center space-x-2 px-4 py-2 rounded-md font-medium text-sm
                    transition-all duration-base
                    ${isActive(item?.path)
                      ? 'bg-primary text-primary-foreground shadow-warm-sm'
                      : 'text-foreground hover:bg-muted hover:text-foreground active:scale-[0.97]'
                    }
                  `}
                >
                  <Icon name={item?.icon} size={18} />
                  <span>{item?.label}</span>
                </button>
              ))}
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden fixed top-4 right-4 z-[1100] p-2 rounded-md bg-card shadow-warm-md hover:bg-muted transition-all duration-base active:scale-[0.97]"
              aria-label="Toggle menu"
            >
              <Icon 
                name={isMobileMenuOpen ? 'X' : 'Menu'} 
                size={24} 
                color="var(--color-foreground)" 
              />
            </button>
          </div>
        </div>
      </nav>
      {isMobileMenuOpen && (
        <>
          <div 
            className="fixed inset-0 bg-background z-[1050] md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="fixed top-0 right-0 bottom-0 w-64 bg-card shadow-warm-2xl z-[1100] md:hidden animate-slide-in-right">
            <div className="flex flex-col h-full pt-20 px-6">
              <div className="flex flex-col space-y-2">
                {navigationItems?.map((item) => (
                  <button
                    key={item?.path}
                    onClick={() => handleNavigation(item?.path)}
                    className={`
                      flex items-center space-x-3 px-4 py-3 rounded-md font-medium text-base
                      transition-all duration-base
                      ${isActive(item?.path)
                        ? 'bg-primary text-primary-foreground shadow-warm-sm'
                        : 'text-foreground hover:bg-muted active:scale-[0.97]'
                      }
                    `}
                  >
                    <Icon name={item?.icon} size={20} />
                    <span>{item?.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default NavigationBar;