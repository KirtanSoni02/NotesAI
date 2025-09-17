import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityInfo = () => {
  return (
    <div className="space-y-4">
      {/* Security Notice */}
      <div className="p-3 bg-warning/10 border border-warning/20 rounded-lg">
        <div className="flex items-start space-x-2">
          <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
          <div className="text-sm">
            <p className="font-medium text-foreground mb-1">Important Security Notice</p>
            <p className="text-muted-foreground">
              Your master password cannot be recovered if lost. Make sure you remember it or have it stored securely.
            </p>
          </div>
        </div>
      </div>

      {/* Encryption Info */}
      <div className="p-3 bg-muted/50 border border-border rounded-lg">
        <div className="flex items-start space-x-2">
          <Icon name="Shield" size={14} className="text-primary mt-0.5" />
          <div className="text-sm">
            <p className="font-medium text-foreground mb-1">Encryption Information</p>
            <p className="text-muted-foreground text-xs">
              This note is protected with AES-256 encryption. Your password is never stored or transmitted to our servers.
            </p>
          </div>
        </div>
      </div>

      {/* Footer Security Badges */}
      <div className="text-center">
        <div className="flex items-center justify-center space-x-2 text-xs text-muted-foreground">
          <Icon name="Shield" size={12} />
          <span>End-to-end encrypted</span>
          <span>•</span>
          <span>Zero-knowledge architecture</span>
        </div>
      </div>
    </div>
  );
};

export default SecurityInfo;