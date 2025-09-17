import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const NoteHeader = ({ 
  noteTitle = '', 
  onTitleChange, 
  onSave, 
  onDelete, 
  onPin, 
  onEncrypt,
  isPinned = false,
  isEncrypted = false,
  hasChanges = false,
  lastSaved = null
}) => {
  const navigate = useNavigate();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleDelete = () => {
    if (showDeleteConfirm) {
      onDelete();
      setShowDeleteConfirm(false);
    } else {
      setShowDeleteConfirm(true);
      setTimeout(() => setShowDeleteConfirm(false), 3000);
    }
  };

  const handleEncrypt = () => {
    if (isEncrypted) {
      navigate('/encrypted-note-unlock');
    } else {
      navigate('/note-encryption-setup');
    }
  };

  const formatLastSaved = (timestamp) => {
    if (!timestamp) return '';
    const now = new Date();
    const saved = new Date(timestamp);
    const diffInMinutes = Math.floor((now - saved) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Saved just now';
    if (diffInMinutes < 60) return `Saved ${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `Saved ${Math.floor(diffInMinutes / 60)}h ago`;
    return `Saved ${saved?.toLocaleDateString()}`;
  };

  return (
    <div className="bg-card border-b border-border p-4 space-y-4">
      {/* Title Input */}
      <div className="flex-1">
        <Input
          type="text"
          placeholder="Untitled Note"
          value={noteTitle}
          onChange={(e) => onTitleChange(e?.target?.value)}
          className="text-2xl font-semibold border-none bg-transparent p-0 focus:ring-0"
        />
      </div>
      {/* Action Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {/* Save Button */}
          <Button
            variant={hasChanges ? "default" : "ghost"}
            size="sm"
            iconName="Save"
            iconPosition="left"
            iconSize={16}
            onClick={onSave}
            disabled={!hasChanges}
          >
            Save
          </Button>

          {/* Pin Button */}
          <Button
            variant={isPinned ? "default" : "ghost"}
            size="sm"
            iconName="Pin"
            iconPosition="left"
            iconSize={16}
            onClick={onPin}
            className={isPinned ? "text" : ""}
          >
            {isPinned ? 'Pinned' : 'Pin'}
          </Button>

          {/* Encrypt Button */}
          <Button
            variant={isEncrypted ? "warning" : "ghost"}
            size="sm"
            iconName={isEncrypted ? "Lock" : "Shield"}
            iconPosition="left"
            iconSize={16}
            onClick={handleEncrypt}
          >
            {isEncrypted ? 'Encrypted' : 'Encrypt'}
          </Button>

          {/* Delete Button */}
          <Button
            variant={showDeleteConfirm ? "destructive" : "ghost"}
            size="sm"
            iconName={showDeleteConfirm ? "AlertTriangle" : "Trash2"}
            iconPosition="left"
            iconSize={16}
            onClick={handleDelete}
          >
            {showDeleteConfirm ? 'Confirm Delete' : 'Delete'}
          </Button>
        </div>

        {/* Status Info */}
        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
          {hasChanges && (
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-warning rounded-full animate-pulse" />
              <span>Unsaved changes</span>
            </div>
          )}
          
          {lastSaved && !hasChanges && (
            <div className="flex items-center space-x-1">
              <Icon name="Check" size={14} className="text-success" />
              <span>{formatLastSaved(lastSaved)}</span>
            </div>
          )}

          {isPinned && (
            <div className="flex items-center space-x-1">
              <Icon name="Pin" size={14} className="text-primary" />
              <span>Pinned</span>
            </div>
          )}

          {isEncrypted && (
            <div className="flex items-center space-x-1">
              <Icon name="Lock" size={14} className="text-warning" />
              <span>Encrypted</span>
            </div>
          )}
        </div>
      </div>
      {/* Quick Actions */}
      <div className="flex items-center space-x-2">
        <Button
          variant="ghost"
          size="sm"
          iconName="Copy"
          iconSize={14}
          onClick={() => navigator.clipboard?.writeText(noteTitle)}
        >
          Copy Title
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          iconName="Share"
          iconSize={14}
        >
          Share
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          iconName="Download"
          iconSize={14}
        >
          Export
        </Button>

        <Button
          variant="ghost"
          size="sm"
          iconName="History"
          iconSize={14}
        >
          Version History
        </Button>
      </div>
    </div>
  );
};

export default NoteHeader;