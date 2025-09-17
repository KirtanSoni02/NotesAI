import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityLevelSelector = ({ selectedLevel, onLevelChange }) => {
  const securityLevels = [
    {
      id: 'basic',
      name: 'Basic',
      description: 'AES-128 encryption, suitable for general notes',
      icon: 'Shield',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      borderColor: 'border-primary/20'
    },
    {
      id: 'standard',
      name: 'Standard',
      description: 'AES-256 encryption, recommended for most users',
      icon: 'ShieldCheck',
      color: 'text-success',
      bgColor: 'bg-success/10',
      borderColor: 'border-success/20'
    },
    {
      id: 'maximum',
      name: 'Maximum',
      description: 'AES-256 + additional security layers',
      icon: 'ShieldAlert',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      borderColor: 'border-warning/20'
    }
  ];

  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-foreground block">
        Security Level
      </label>
      {securityLevels?.map((level) => (
        <label
          key={level?.id}
          className={`flex items-start space-x-3 p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
            selectedLevel === level?.id
              ? `${level?.borderColor} ${level?.bgColor} border-2`
              : 'border-border hover:bg-muted/50'
          }`}
        >
          <input
            type="radio"
            name="securityLevel"
            value={level?.id}
            checked={selectedLevel === level?.id}
            onChange={(e) => onLevelChange(e?.target?.value)}
            className="mt-1 text-primary focus:ring-primary"
          />
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name={level?.icon} size={18} className={level?.color} />
              <span className="font-medium text-foreground">{level?.name}</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {level?.description}
            </p>
          </div>
        </label>
      ))}
    </div>
  );
};

export default SecurityLevelSelector;