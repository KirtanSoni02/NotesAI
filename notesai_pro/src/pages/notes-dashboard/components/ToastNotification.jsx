import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ToastNotification = ({ 
  message = '', 
  type = 'info', 
  isVisible = false, 
  onClose, 
  duration = 4000,
  action = null 
}) => {
  const [isShowing, setIsShowing] = useState(isVisible);

  useEffect(() => {
    setIsShowing(isVisible);
    
    if (isVisible && duration > 0) {
      const timer = setTimeout(() => {
        handleClose();
      }, duration);
      
      return () => clearTimeout(timer);
    }
  }, [isVisible, duration]);

  const handleClose = () => {
    setIsShowing(false);
    setTimeout(() => {
      onClose && onClose();
    }, 300);
  };

  const getToastConfig = () => {
    switch (type) {
      case 'success':
        return {
          icon: 'CheckCircle',
          bgColor: 'bg-success',
          textColor: 'text-success-foreground',
          borderColor: 'border-success'
        };
      case 'error':
        return {
          icon: 'AlertCircle',
          bgColor: 'bg-error',
          textColor: 'text-error-foreground',
          borderColor: 'border-error'
        };
      case 'warning':
        return {
          icon: 'AlertTriangle',
          bgColor: 'bg-warning',
          textColor: 'text-warning-foreground',
          borderColor: 'border-warning'
        };
      case 'info':
      default:
        return {
          icon: 'Info',
          bgColor: 'bg-primary',
          textColor: 'text-primary-foreground',
          borderColor: 'border-primary'
        };
    }
  };

  const config = getToastConfig();

  return (
    <AnimatePresence>
      {isShowing && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.95 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed top-20 right-4 z-110 max-w-sm"
        >
          <div className={`${config?.bgColor} ${config?.textColor} border ${config?.borderColor} rounded-lg shadow-modal p-4`}>
            <div className="flex items-start space-x-3">
              <Icon 
                name={config?.icon} 
                size={20} 
                className={config?.textColor}
              />
              
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">
                  {message}
                </p>
                
                {action && (
                  <div className="mt-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={action?.onClick}
                      className={`${config?.textColor} hover:bg-white/20`}
                    >
                      {action?.label}
                    </Button>
                  </div>
                )}
              </div>
              
              <Button
                variant="ghost"
                size="icon"
                iconName="X"
                iconSize={16}
                onClick={handleClose}
                className={`${config?.textColor} hover:bg-white/20 w-6 h-6`}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Toast Manager Hook
export const useToast = () => {
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = 'info', options = {}) => {
    const id = Date.now();
    const toast = {
      id,
      message,
      type,
      isVisible: true,
      ...options
    };
    
    setToasts(prev => [...prev, toast]);
    
    return id;
  };

  const hideToast = (id) => {
    setToasts(prev => prev?.filter(toast => toast?.id !== id));
  };

  const ToastContainer = () => (
    <div className="fixed top-0 right-0 z-110 p-4 space-y-2">
      {toasts?.map(toast => (
        <ToastNotification
          key={toast?.id}
          message={toast?.message}
          type={toast?.type}
          isVisible={toast?.isVisible}
          onClose={() => hideToast(toast?.id)}
          duration={toast?.duration}
          action={toast?.action}
        />
      ))}
    </div>
  );

  return {
    showToast,
    hideToast,
    ToastContainer
  };
};

export default ToastNotification;