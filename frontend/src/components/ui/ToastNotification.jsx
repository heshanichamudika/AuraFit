import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import Icon from '../AppIcon';

const ToastContext = createContext(null);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return context;
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'info', duration = 4000, action = null) => {
    const id = Date.now() + Math.random();
    const newToast = { id, message, type, action };
    
    setToasts((prev) => [...prev, newToast]);

    if (duration > 0) {
      setTimeout(() => {
        hideToast(id);
      }, duration);
    }

    return id;
  }, []);

  const hideToast = useCallback((id) => {
    setToasts((prev) => prev?.filter((toast) => toast?.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast, hideToast, toasts }}>
      {children}
      <ToastContainer toasts={toasts} onClose={hideToast} />
    </ToastContext.Provider>
  );
};

const ToastContainer = ({ toasts, onClose }) => {
  return (
    <div className="fixed top-4 right-4 z-[1200] flex flex-col space-y-3 max-md:top-20 max-md:left-4 max-md:right-4">
      {toasts?.map((toast, index) => (
        <Toast 
          key={toast?.id} 
          toast={toast} 
          onClose={onClose}
          index={index}
        />
      ))}
    </div>
  );
};

const Toast = ({ toast, onClose, index }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 10);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => onClose(toast?.id), 250);
  };

  const getToastStyles = () => {
    switch (toast?.type) {
      case 'success':
        return {
          bg: 'bg-success',
          text: 'text-success-foreground',
          icon: 'CheckCircle2',
          iconColor: 'var(--color-success-foreground)'
        };
      case 'error':
        return {
          bg: 'bg-error',
          text: 'text-error-foreground',
          icon: 'AlertCircle',
          iconColor: 'var(--color-error-foreground)'
        };
      case 'warning':
        return {
          bg: 'bg-warning',
          text: 'text-warning-foreground',
          icon: 'AlertTriangle',
          iconColor: 'var(--color-warning-foreground)'
        };
      default:
        return {
          bg: 'bg-card',
          text: 'text-card-foreground',
          icon: 'Info',
          iconColor: 'var(--color-primary)'
        };
    }
  };

  const styles = getToastStyles();

  return (
    <div
      className={`
        ${styles?.bg} ${styles?.text} rounded-lg shadow-warm-lg p-4 min-w-[320px] max-w-md
        transform transition-all duration-base
        ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}
        max-md:min-w-0 max-md:w-full
      `}
      style={{ 
        transitionDelay: `${index * 50}ms`,
      }}
    >
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0 mt-0.5">
          <Icon name={styles?.icon} size={20} color={styles?.iconColor} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium leading-relaxed break-words">
            {toast?.message}
          </p>
          {toast?.action && (
            <button
              onClick={() => {
                toast?.action?.onClick();
                handleClose();
              }}
              className="mt-2 text-sm font-medium underline hover:no-underline transition-all duration-base"
            >
              {toast?.action?.label}
            </button>
          )}
        </div>
        <button
          onClick={handleClose}
          className="flex-shrink-0 p-1 rounded hover:bg-black/10 transition-all duration-base active:scale-[0.97]"
          aria-label="Close notification"
        >
          <Icon name="X" size={16} color={styles?.iconColor} />
        </button>
      </div>
    </div>
  );
};