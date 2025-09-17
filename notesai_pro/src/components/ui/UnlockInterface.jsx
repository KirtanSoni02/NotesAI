import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';
import Input from './Input';

const UnlockInterface = ({ noteTitle = 'Encrypted Note', onUnlock, onCancel }) => {
  const [password, setPassword] = useState('');
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [error, setError] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [showPassword, setShowPassword] = useState(false);

  const maxAttempts = 3;

  const handleUnlock = async () => {
    if (!password?.trim()) {
      setError('Please enter your password');
      return;
    }

    setIsUnlocking(true);
    setError('');

    try {
      // Simulate password verification
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simulate password validation (in real app, this would be actual verification)
      const isValidPassword = password === 'correct-password' || password?.length >= 8;
      
      if (isValidPassword) {
        console.log('Note unlocked successfully');
        onUnlock && onUnlock();
      } else {
        const newAttempts = attempts + 1;
        setAttempts(newAttempts);
        
        if (newAttempts >= maxAttempts) {
          setError(`Maximum unlock attempts reached. Please try again later.`);
        } else {
          setError(`Incorrect password. ${maxAttempts - newAttempts} attempts remaining.`);
        }
        setPassword('');
      }
    } catch (error) {
      setError('Failed to unlock note. Please try again.');
    } finally {
      setIsUnlocking(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !isUnlocking && attempts < maxAttempts) {
      handleUnlock();
    }
  };

  const isLocked = attempts >= maxAttempts;

  return (
    <div className="flex items-center justify-center min-h-96 p-8">
      <div className="w-full max-w-md">
        {/* Lock Icon and Title */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center w-16 h-16 bg-warning/10 rounded-full mx-auto mb-4">
            <Icon 
              name={isLocked ? "LockKeyhole" : "Lock"} 
              size={32} 
              className={isLocked ? "text-error" : "text-warning"} 
            />
          </div>
          <h2 className="text-2xl font-semibold text-foreground mb-2">
            {isLocked ? 'Note Locked' : 'Encrypted Note'}
          </h2>
          <p className="text-muted-foreground">
            {isLocked 
              ? 'Too many failed attempts. Please try again later.'
              : `Enter your password to access "${noteTitle}"`
            }
          </p>
        </div>

        {!isLocked && (
          <>
            {/* Password Input */}
            <div className="space-y-4 mb-6">
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  label="Master Password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e?.target?.value)}
                  onKeyPress={handleKeyPress}
                  error={error}
                  disabled={isUnlocking}
                  className="pr-12"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  iconName={showPassword ? 'EyeOff' : 'Eye'}
                  iconSize={16}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2 top-8"
                  disabled={isUnlocking}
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
              <Button
                variant="default"
                fullWidth
                onClick={handleUnlock}
                loading={isUnlocking}
                disabled={!password?.trim() || isUnlocking}
                iconName="Unlock"
                iconPosition="left"
                iconSize={16}
              >
                {isUnlocking ? 'Unlocking...' : 'Unlock Note'}
              </Button>

              <Button
                variant="ghost"
                fullWidth
                onClick={onCancel}
                disabled={isUnlocking}
                iconName="ArrowLeft"
                iconPosition="left"
                iconSize={16}
              >
                Back to Notes
              </Button>
            </div>

            {/* Security Info */}
            <div className="mt-6 p-3 bg-muted/50 border border-border rounded-lg">
              <div className="flex items-start space-x-2">
                <Icon name="Info" size={14} className="text-primary mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium text-foreground mb-1">Security Information</p>
                  <p className="text-muted-foreground text-xs">
                    This note is protected with AES-256 encryption. Your password is never stored or transmitted.
                  </p>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Locked State Actions */}
        {isLocked && (
          <div className="space-y-4">
            <div className="p-4 bg-error/10 border border-error/20 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="AlertCircle" size={16} className="text-error" />
                <span className="font-medium text-error">Account Temporarily Locked</span>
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

        {/* Footer */}
        <div className="mt-8 text-center">
          <div className="flex items-center justify-center space-x-2 text-xs text-muted-foreground">
            <Icon name="Shield" size={12} />
            <span>End-to-end encrypted</span>
            <span>•</span>
            <span>Zero-knowledge architecture</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnlockInterface;