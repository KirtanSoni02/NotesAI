import React from 'react';
import Icon from '../../../components/AppIcon';

const EncryptionInfoPanel = () => {
  const securityFeatures = [
    {
      icon: 'Lock',
      title: 'End-to-End Encryption',
      description: 'Your notes are encrypted locally before storage'
    },
    {
      icon: 'Eye',
      title: 'Zero-Knowledge',
      description: 'We cannot see your encrypted content'
    },
    {
      icon: 'Shield',
      title: 'Secure Storage',
      description: 'Encrypted data stored with industry standards'
    }
  ];

  return (
    <div className="space-y-4">
      <div className="p-4 bg-warning/10 border border-warning/20 rounded-lg">
        <div className="flex items-start space-x-3">
          <Icon name="AlertTriangle" size={20} className="text-warning mt-0.5" />
          <div>
            <h3 className="font-medium text-foreground mb-2">Important Security Notice</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Your master password cannot be recovered if lost</li>
              <li>• Encrypted notes will show as "Locked 🔒" in sidebar</li>
              <li>• Password is required each time to unlock notes</li>
              <li>• Store your password securely outside this application</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="space-y-3">
        <h3 className="font-medium text-foreground flex items-center">
          <Icon name="ShieldCheck" size={18} className="mr-2 text-success" />
          Security Features
        </h3>
        
        {securityFeatures?.map((feature, index) => (
          <div key={index} className="flex items-start space-x-3 p-3 bg-card border border-border rounded-lg">
            <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-lg">
              <Icon name={feature?.icon} size={16} className="text-primary" />
            </div>
            <div>
              <h4 className="font-medium text-foreground text-sm">{feature?.title}</h4>
              <p className="text-xs text-muted-foreground mt-1">{feature?.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="p-3 bg-success/10 border border-success/20 rounded-lg">
        <div className="flex items-center space-x-2">
          <Icon name="CheckCircle" size={16} className="text-success" />
          <span className="text-sm font-medium text-success">
            Your data remains private and secure
          </span>
        </div>
      </div>
    </div>
  );
};

export default EncryptionInfoPanel;