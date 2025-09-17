import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const UnlockForm = ({ noteTitle, onUnlock, onCancel, isLoading = false }) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [attempts, setAttempts] = useState(0);

  const maxAttempts = 3;

  const handlePasswordChange = (e) => {
    setPassword(e?.target?.value);
    if (error) setError('');
  };

  const handleUnlock = async () => {
    if (!password?.trim()) {
      setError('Please enter your password');
      return;
    }

    try {
      const success = await onUnlock(password);
      if (!success) {
        const newAttempts = attempts + 1;
        setAttempts(newAttempts);
        
        if (newAttempts >= maxAttempts) {
          setError('Maximum unlock attempts reached. Note has been temporarily locked.');
        } else {
          setError(`Incorrect password. ${maxAttempts - newAttempts} attempts remaining.`);
        }
        setPassword('');
      }
    } catch (err) {
      setError('Failed to unlock note. Please try again.');
    }
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !isLoading && attempts < maxAttempts) {
      handleUnlock();
    }
  };

  const isLocked = attempts >= maxAttempts;

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Password Input */}
      <div className="space-y-4 mb-6">
        <div className="relative">
          <Input
            type={showPassword ? 'text' : 'password'}
            label="Master Password"
            placeholder="Enter your password"
            value={password}
            onChange={handlePasswordChange}
            onKeyPress={handleKeyPress}
            error={error}
            disabled={isLoading || isLocked}
            required
            className="pr-12"
          />
          <Button
            variant="ghost"
            size="icon"
            iconName={showPassword ? 'EyeOff' : 'Eye'}
            iconSize={16}
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-2 top-8"
            disabled={isLoading || isLocked}
          />
        </div>

        {/* Attempts Counter */}
        {attempts > 0 && attempts < maxAttempts && (
          <div className="flex items-center space-x-2 text-sm text-warning">
            <Icon name="AlertTriangle" size={14} />
            <span>{attempts} of {maxAttempts} attempts used</span>
          </div>
        )}
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col space-y-3">
        {!isLocked ? (
          <>
            <Button
              variant="default"
              fullWidth
              onClick={handleUnlock}
              loading={isLoading}
              disabled={!password?.trim() || isLoading}
              iconName="Unlock"
              iconPosition="left"
              iconSize={16}
            >
              {isLoading ? 'Unlocking...' : 'Unlock Note'}
            </Button>

            <Button
              variant="ghost"
              fullWidth
              onClick={onCancel}
              disabled={isLoading}
              iconName="ArrowLeft"
              iconPosition="left"
              iconSize={16}
            >
              Back to Notes
            </Button>
          </>
        ) : (
          <div className="space-y-4">
            <div className="p-4 bg-error/10 border border-error/20 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="AlertCircle" size={16} className="text-error" />
                <span className="font-medium text-error">Note Temporarily Locked</span>
              </div>
              <p className="text-sm text-muted-foreground">
                For security reasons, this note has been locked after multiple failed attempts.
              </p>
            </div>

            <div className="flex flex-col space-y-2">
              <Button
                variant="ghost"
                fullWidth
                onClick={onCancel}
                iconName="ArrowLeft"
                iconPosition="left"
                iconSize={16}
              >
                Back to Notes
              </Button>
              
              <Button
                variant="outline"
                fullWidth
                iconName="HelpCircle"
                iconPosition="left"
                iconSize={16}
              >
                Forgot Password?
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UnlockForm;