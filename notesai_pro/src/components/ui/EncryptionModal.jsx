import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';
import Input from './Input';

const EncryptionModal = ({ isOpen = false, onClose, mode = 'setup' }) => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [securityLevel, setSecurityLevel] = useState('standard');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const securityLevels = {
    basic: {
      name: 'Basic',
      description: 'AES-128 encryption, suitable for general notes',
      icon: 'Shield',
      color: 'text-primary'
    },
    standard: {
      name: 'Standard',
      description: 'AES-256 encryption, recommended for most users',
      icon: 'ShieldCheck',
      color: 'text-success'
    },
    maximum: {
      name: 'Maximum',
      description: 'AES-256 + additional security layers',
      icon: 'ShieldAlert',
      color: 'text-warning'
    }
  };

  const validatePassword = (pwd) => {
    const errors = {};
    if (pwd?.length < 8) {
      errors.password = 'Password must be at least 8 characters';
    }
    if (!/(?=.*[a-z])/?.test(pwd)) {
      errors.password = 'Password must contain lowercase letters';
    }
    if (!/(?=.*[A-Z])/?.test(pwd)) {
      errors.password = 'Password must contain uppercase letters';
    }
    if (!/(?=.*\d)/?.test(pwd)) {
      errors.password = 'Password must contain numbers';
    }
    if (!/(?=.*[@$!%*?&])/?.test(pwd)) {
      errors.password = 'Password must contain special characters';
    }
    return errors;
  };

  const handleSetupEncryption = async () => {
    const passwordErrors = validatePassword(password);
    const newErrors = { ...passwordErrors };

    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (Object.keys(newErrors)?.length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsProcessing(true);
    setErrors({});

    try {
      // Simulate encryption setup
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log('Encryption setup completed with level:', securityLevel);
      onClose();
    } catch (error) {
      setErrors({ general: 'Failed to setup encryption. Please try again.' });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCancel = () => {
    setPassword('');
    setConfirmPassword('');
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-110">
      <div className="bg-popover border border-border rounded-lg modal-shadow w-full max-w-md mx-4">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-warning/10 rounded-lg">
              <Icon name="Shield" size={20} className="text-warning" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                {mode === 'setup' ? 'Setup Note Encryption' : 'Modify Encryption'}
              </h2>
              <p className="text-sm text-muted-foreground">
                Secure your sensitive notes with end-to-end encryption
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            iconName="X"
            iconSize={20}
            onClick={handleCancel}
          />
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Security Level Selection */}
          <div>
            <label className="text-sm font-medium text-foreground mb-3 block">
              Security Level
            </label>
            <div className="space-y-3">
              {Object.entries(securityLevels)?.map(([key, level]) => (
                <label
                  key={key}
                  className={`flex items-start space-x-3 p-3 border rounded-lg cursor-pointer transition-colors ${
                    securityLevel === key
                      ? 'border-primary bg-primary/5' :'border-border hover:bg-muted'
                  }`}
                >
                  <input
                    type="radio"
                    name="securityLevel"
                    value={key}
                    checked={securityLevel === key}
                    onChange={(e) => setSecurityLevel(e?.target?.value)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <Icon name={level?.icon} size={16} className={level?.color} />
                      <span className="font-medium text-foreground">{level?.name}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{level?.description}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Password Input */}
          <div className="space-y-4">
            <div className="relative">
              <Input
                type={showPassword ? 'text' : 'password'}
                label="Master Password"
                placeholder="Enter a strong password"
                value={password}
                onChange={(e) => setPassword(e?.target?.value)}
                error={errors?.password}
                required
              />
              <Button
                variant="ghost"
                size="icon"
                iconName={showPassword ? 'EyeOff' : 'Eye'}
                iconSize={16}
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-8"
              />
            </div>

            <Input
              type={showPassword ? 'text' : 'password'}
              label="Confirm Password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e?.target?.value)}
              error={errors?.confirmPassword}
              required
            />
          </div>

          {/* Password Strength Indicator */}
          {password && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Password Strength</span>
                <span className="text-sm font-medium text-foreground">
                  {password?.length >= 12 ? 'Strong' : password?.length >= 8 ? 'Medium' : 'Weak'}
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all ${
                    password?.length >= 12
                      ? 'bg-success w-full'
                      : password?.length >= 8
                      ? 'bg-warning w-2/3' :'bg-error w-1/3'
                  }`}
                />
              </div>
            </div>
          )}

          {/* Security Notice */}
          <div className="p-3 bg-warning/10 border border-warning/20 rounded-lg">
            <div className="flex items-start space-x-2">
              <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-foreground mb-1">Important Security Notice</p>
                <p className="text-muted-foreground">
                  Your master password cannot be recovered if lost. Make sure to store it securely.
                </p>
              </div>
            </div>
          </div>

          {/* Error Message */}
          {errors?.general && (
            <div className="p-3 bg-error/10 border border-error/20 rounded-lg">
              <div className="flex items-center space-x-2">
                <Icon name="AlertCircle" size={16} className="text-error" />
                <span className="text-sm text-error">{errors?.general}</span>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-border">
          <Button
            variant="ghost"
            onClick={handleCancel}
            disabled={isProcessing}
          >
            Cancel
          </Button>
          <Button
            variant="default"
            onClick={handleSetupEncryption}
            loading={isProcessing}
            iconName="Shield"
            iconPosition="left"
            iconSize={16}
          >
            {mode === 'setup' ? 'Setup Encryption' : 'Update Encryption'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EncryptionModal;