import React from 'react';
import Icon from '../../../components/AppIcon';

const LoadingOverlay = ({ isVisible, message = 'Decrypting note...' }) => {
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-popover border border-border rounded-lg p-6 max-w-sm mx-4 text-center">
        <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mx-auto mb-4">
          <Icon name="Loader2" size={24} className="text-primary animate-spin" />
        </div>
        <h3 className="text-lg font-medium text-foreground mb-2">Processing</h3>
        <p className="text-sm text-muted-foreground">{message}</p>
      </div>
    </div>
  );
};

export default LoadingOverlay;