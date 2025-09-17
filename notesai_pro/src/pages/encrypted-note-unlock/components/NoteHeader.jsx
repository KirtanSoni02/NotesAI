import React from 'react';
import Icon from '../../../components/AppIcon';

const NoteHeader = ({ noteTitle, isLocked = false }) => {
  return (
    <div className="text-center mb-8">
      <div className="flex items-center justify-center w-16 h-16 bg-warning/10 rounded-full mx-auto mb-4">
        <Icon 
          name={isLocked ? "LockKeyhole" : "Lock"} 
          size={32} 
          className={isLocked ? "text-error" : "text-warning"} 
        />
      </div>
      <h1 className="text-2xl font-semibold text-foreground mb-2">
        {isLocked ? 'Note Locked' : 'Encrypted Note'}
      </h1>
      <p className="text-muted-foreground">
        {isLocked 
          ? 'Too many failed attempts. Please try again later.'
          : `Enter your password to access "${noteTitle}"`
        }
      </p>
    </div>
  );
};

export default NoteHeader;