import React from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';

const BackupOptionsSelector = ({ options, onOptionsChange }) => {
  const backupOptions = [
    {
      id: 'cloudBackup',
      label: 'Cloud Backup',
      description: 'Store encrypted backup in cloud storage',
      icon: 'Cloud',
      recommended: true
    },
    {
      id: 'localBackup',
      label: 'Local Backup',
      description: 'Create local backup file on device',
      icon: 'HardDrive',
      recommended: false
    },
    {
      id: 'recoveryKey',
      label: 'Recovery Key',
      description: 'Generate recovery key for password reset',
      icon: 'Key',
      recommended: true
    }
  ];

  const handleOptionChange = (optionId, checked) => {
    onOptionsChange({
      ...options,
      [optionId]: checked
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-foreground">
          Backup Options
        </label>
        <span className="text-xs text-muted-foreground">
          Recommended options selected
        </span>
      </div>
      <div className="space-y-3">
        {backupOptions?.map((option) => (
          <div
            key={option?.id}
            className="flex items-start space-x-3 p-3 bg-card border border-border rounded-lg"
          >
            <Checkbox
              checked={options?.[option?.id] || false}
              onChange={(e) => handleOptionChange(option?.id, e?.target?.checked)}
              className="mt-1"
            />
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <Icon name={option?.icon} size={16} className="text-primary" />
                <span className="font-medium text-foreground">{option?.label}</span>
                {option?.recommended && (
                  <span className="px-2 py-0.5 bg-success/10 text-success text-xs rounded-full">
                    Recommended
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                {option?.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="p-3 bg-muted/30 border border-border rounded-lg">
        <div className="flex items-start space-x-2">
          <Icon name="Info" size={16} className="text-primary mt-0.5" />
          <div className="text-sm">
            <p className="font-medium text-foreground mb-1">Backup Information</p>
            <p className="text-muted-foreground text-xs">
              Backup options help you recover your encrypted notes if you forget your password. 
              Recovery keys are stored separately from your encrypted data.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BackupOptionsSelector;