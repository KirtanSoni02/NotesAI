import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SearchSuggestions = ({ 
  suggestions = [], 
  recentSearches = [], 
  onSuggestionClick, 
  onRecentSearchClick,
  onClearRecentSearches 
}) => {
  if (suggestions?.length === 0 && recentSearches?.length === 0) {
    return null;
  }

  return (
    <div className="bg-popover border border-border rounded-lg shadow-modal">
      {/* Search Suggestions */}
      {suggestions?.length > 0 && (
        <div className="p-3 border-b border-border">
          <div className="flex items-center space-x-2 mb-3">
            <Icon name="Lightbulb" size={14} className="text-accent" />
            <span className="text-sm font-medium text-foreground">Suggestions</span>
          </div>
          <div className="space-y-1">
            {suggestions?.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => onSuggestionClick(suggestion?.query)}
                className="w-full flex items-center justify-between p-2 text-left rounded hover:bg-muted transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <Icon name="Search" size={14} className="text-muted-foreground" />
                  <span className="text-sm text-foreground">{suggestion?.query}</span>
                </div>
                {suggestion?.resultCount && (
                  <span className="text-xs text-muted-foreground">
                    {suggestion?.resultCount} results
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
      {/* Recent Searches */}
      {recentSearches?.length > 0 && (
        <div className="p-3">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <Icon name="Clock" size={14} className="text-muted-foreground" />
              <span className="text-sm font-medium text-foreground">Recent Searches</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearRecentSearches}
              iconName="X"
              iconSize={12}
              className="text-muted-foreground"
            >
              Clear
            </Button>
          </div>
          <div className="space-y-1">
            {recentSearches?.map((search, index) => (
              <button
                key={index}
                onClick={() => onRecentSearchClick(search?.query)}
                className="w-full flex items-center justify-between p-2 text-left rounded hover:bg-muted transition-colors group"
              >
                <div className="flex items-center space-x-3">
                  <Icon name="History" size={14} className="text-muted-foreground" />
                  <span className="text-sm text-foreground">{search?.query}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-muted-foreground">
                    {search?.timestamp}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    iconName="X"
                    iconSize={10}
                    className="opacity-0 group-hover:opacity-100 text-muted-foreground"
                    onClick={(e) => {
                      e?.stopPropagation();
                      // Handle individual search removal
                    }}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
      {/* Search Tips */}
      <div className="p-3 border-t border-border bg-muted/30">
        <div className="flex items-start space-x-2">
          <Icon name="Info" size={14} className="text-primary mt-0.5" />
          <div className="text-xs text-muted-foreground">
            <p className="font-medium mb-1">Search Tips:</p>
            <ul className="space-y-0.5">
              <li>• Use quotes for exact phrases: "project meeting"</li>
              <li>• Search by tags: #work #personal</li>
              <li>• Filter by date: created:today modified:week</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchSuggestions;