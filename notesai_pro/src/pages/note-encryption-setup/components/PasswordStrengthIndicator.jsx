import React from 'react';
import Icon from '../../../components/AppIcon';

const PasswordStrengthIndicator = ({ password }) => {
  const calculateStrength = (pwd) => {
    let score = 0;
    const checks = {
      length: pwd?.length >= 8,
      lowercase: /[a-z]/?.test(pwd),
      uppercase: /[A-Z]/?.test(pwd),
      numbers: /\d/?.test(pwd),
      special: /[!@#$%^&*(),.?":{}|<>]/?.test(pwd),
      longLength: pwd?.length >= 12
    };

    Object.values(checks)?.forEach(check => {
      if (check) score++;
    });

    return { score, checks };
  };

  const { score, checks } = calculateStrength(password);
  
  const getStrengthLevel = () => {
    if (score <= 2) return { level: 'Weak', color: 'bg-error', textColor: 'text-error' };
    if (score <= 4) return { level: 'Medium', color: 'bg-warning', textColor: 'text-warning' };
    return { level: 'Strong', color: 'bg-success', textColor: 'text-success' };
  };

  const strength = getStrengthLevel();
  const progressWidth = Math.min((score / 6) * 100, 100);

  if (!password) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">Password Strength</span>
        <span className={`text-sm font-medium ${strength?.textColor}`}>
          {strength?.level}
        </span>
      </div>
      <div className="w-full bg-muted rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all duration-300 ${strength?.color}`}
          style={{ width: `${progressWidth}%` }}
        />
      </div>
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className={`flex items-center space-x-1 ${checks?.length ? 'text-success' : 'text-muted-foreground'}`}>
          <Icon name={checks?.length ? 'Check' : 'X'} size={12} />
          <span>8+ characters</span>
        </div>
        <div className={`flex items-center space-x-1 ${checks?.lowercase ? 'text-success' : 'text-muted-foreground'}`}>
          <Icon name={checks?.lowercase ? 'Check' : 'X'} size={12} />
          <span>Lowercase</span>
        </div>
        <div className={`flex items-center space-x-1 ${checks?.uppercase ? 'text-success' : 'text-muted-foreground'}`}>
          <Icon name={checks?.uppercase ? 'Check' : 'X'} size={12} />
          <span>Uppercase</span>
        </div>
        <div className={`flex items-center space-x-1 ${checks?.numbers ? 'text-success' : 'text-muted-foreground'}`}>
          <Icon name={checks?.numbers ? 'Check' : 'X'} size={12} />
          <span>Numbers</span>
        </div>
        <div className={`flex items-center space-x-1 ${checks?.special ? 'text-success' : 'text-muted-foreground'}`}>
          <Icon name={checks?.special ? 'Check' : 'X'} size={12} />
          <span>Special chars</span>
        </div>
        <div className={`flex items-center space-x-1 ${checks?.longLength ? 'text-success' : 'text-muted-foreground'}`}>
          <Icon name={checks?.longLength ? 'Check' : 'X'} size={12} />
          <span>12+ chars</span>
        </div>
      </div>
    </div>
  );
};

export default PasswordStrengthIndicator;