import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SearchResultItem = ({ 
  note, 
  searchQuery, 
  onSelect, 
  onPin, 
  onPreview, 
  isSelected = false 
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const highlightText = (text, query) => {
    if (!query || !text) return text;
    
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    const parts = text?.split(regex);
    
    return parts?.map((part, index) => 
      regex?.test(part) ? (
        <mark key={index} className="bg-yellow-200 text-yellow-900 px-0.5 rounded">
          {part}
        </mark>
      ) : part
    );
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);

    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else if (diffInHours < 48) {
      return 'Yesterday';
    } else {
      return date?.toLocaleDateString();
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (onPreview) {
      const timer = setTimeout(() => {
        setShowPreview(true);
        onPreview(note);
      }, 500);
      return () => clearTimeout(timer);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setShowPreview(false);
  };

  const handleClick = () => {
    onSelect(note);
  };

  const handlePinToggle = (e) => {
    e?.stopPropagation();
    onPin(note?.id, !note?.isPinned);
  };

  return (
    <div
      className={`group relative p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
        isSelected
          ? 'bg-primary/10 border-primary shadow-md'
          : 'bg-card border-border hover:bg-muted hover:shadow-md'
      }`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      {/* Main Content */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-2">
            <h3 className="font-medium text-foreground line-clamp-1">
              {highlightText(note?.title, searchQuery)}
            </h3>
            <div className="flex items-center space-x-1">
              {note?.isPinned && (
                <Icon name="Pin" size={12} className="text-primary" />
              )}
              {note?.isEncrypted && (
                <Icon name="Lock" size={12} className="text-warning" />
              )}
              {note?.hasAiSummary && (
                <Icon name="Brain" size={12} className="text-accent" />
              )}
            </div>
          </div>
          
          <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
            {highlightText(note?.preview, searchQuery)}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex flex-wrap gap-1">
              {note?.tags?.slice(0, 3)?.map((tag) => (
                <span
                  key={tag}
                  className="px-1.5 py-0.5 bg-muted text-xs rounded text-muted-foreground"
                >
                  {highlightText(tag, searchQuery)}
                </span>
              ))}
              {note?.tags?.length > 3 && (
                <span className="px-1.5 py-0.5 bg-muted text-xs rounded text-muted-foreground">
                  +{note?.tags?.length - 3}
                </span>
              )}
            </div>
            
            <span className="text-xs text-muted-foreground font-mono">
              {formatDate(note?.lastModified)}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className={`flex items-center space-x-1 ml-3 transition-opacity ${
          isHovered ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}>
          <Button
            variant="ghost"
            size="icon"
            onClick={handlePinToggle}
            iconName="Pin"
            iconSize={14}
            className={note?.isPinned ? 'text-primary' : 'text-muted-foreground'}
          />
          <Button
            variant="ghost"
            size="icon"
            iconName="ExternalLink"
            iconSize={14}
            className="text-muted-foreground"
          />
        </div>
      </div>
      {/* Match Context */}
      {note?.matchContext && (
        <div className="mt-3 pt-3 border-t border-border">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Search" size={12} className="text-muted-foreground" />
            <span className="text-xs font-medium text-muted-foreground">
              Found in content
            </span>
          </div>
          <p className="text-xs text-muted-foreground bg-muted/50 p-2 rounded">
            ...{highlightText(note?.matchContext, searchQuery)}...
          </p>
        </div>
      )}
      {/* Relevance Score */}
      {note?.relevanceScore && (
        <div className="absolute top-2 right-2">
          <div className="flex items-center space-x-1 px-2 py-1 bg-primary/10 rounded-full">
            <Icon name="Target" size={10} className="text-primary" />
            <span className="text-xs font-medium text-primary">
              {Math.round(note?.relevanceScore * 100)}%
            </span>
          </div>
        </div>
      )}
      {/* Preview Tooltip */}
      {showPreview && (
        <div className="absolute left-full top-0 ml-2 w-80 bg-popover border border-border rounded-lg shadow-modal z-50 p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-medium text-foreground">{note?.title}</h4>
            <div className="flex items-center space-x-1">
              {note?.isPinned && <Icon name="Pin" size={12} className="text-primary" />}
              {note?.isEncrypted && <Icon name="Lock" size={12} className="text-warning" />}
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-3 line-clamp-4">
            {note?.fullContent || note?.preview}
          </p>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{note?.wordCount} words</span>
            <span>{formatDate(note?.lastModified)}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchResultItem;