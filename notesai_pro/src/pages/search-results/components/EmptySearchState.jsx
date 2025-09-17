import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptySearchState = ({ onCreateNote, onClearSearch }) => {
  const searchTips = [
    {
      icon: 'Quote',
      title: 'Use quotes for exact phrases',
      example: '"project meeting notes"',
      description: 'Find notes containing the exact phrase'
    },
    {
      icon: 'Hash',
      title: 'Search by tags',
      example: '#work #urgent',
      description: 'Find notes with specific tags'
    },
    {
      icon: 'Calendar',
      title: 'Filter by date',
      example: 'created:today modified:week',
      description: 'Find notes by creation or modification date'
    },
    {
      icon: 'Type',
      title: 'Search in content',
      example: 'keyword in note content',
      description: 'Search within note text and titles'
    }
  ];

  const quickActions = [
    {
      icon: 'Plus',
      title: 'Create New Note',
      description: 'Start writing a new note',
      action: onCreateNote,
      variant: 'default'
    },
    {
      icon: 'ArrowLeft',
      title: 'Back to All Notes',
      description: 'View your complete notes library',
      action: onClearSearch,
      variant: 'outline'
    },
    {
      icon: 'Search',
      title: 'Advanced Search',
      description: 'Use filters and advanced options',
      action: () => console.log('Advanced search'),
      variant: 'ghost'
    }
  ];

  return (
    <div className="max-w-2xl mx-auto py-16 px-6 text-center">
      {/* Main Icon */}
      <div className="w-24 h-24 bg-muted/50 rounded-full flex items-center justify-center mx-auto mb-8">
        <Icon name="Search" size={48} className="text-muted-foreground" />
      </div>
      {/* Header */}
      <h2 className="text-2xl font-semibold text-foreground mb-4">
        Start Your Search Journey
      </h2>
      <p className="text-lg text-muted-foreground mb-12">
        Enter keywords, phrases, or tags to find your notes instantly. Our powerful search helps you discover exactly what you're looking for.
      </p>
      {/* Search Tips */}
      <div className="mb-12">
        <h3 className="text-lg font-medium text-foreground mb-6">
          Search Tips & Tricks
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {searchTips?.map((tip, index) => (
            <div
              key={index}
              className="p-4 bg-card border border-border rounded-lg text-left workspace-shadow"
            >
              <div className="flex items-start space-x-3">
                <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-lg">
                  <Icon name={tip?.icon} size={16} className="text-primary" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-foreground mb-1">
                    {tip?.title}
                  </h4>
                  <code className="text-sm bg-muted px-2 py-1 rounded text-accent font-mono">
                    {tip?.example}
                  </code>
                  <p className="text-sm text-muted-foreground mt-2">
                    {tip?.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Quick Actions */}
      <div className="mb-8">
        <h3 className="text-lg font-medium text-foreground mb-6">
          Quick Actions
        </h3>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {quickActions?.map((action, index) => (
            <Button
              key={index}
              variant={action?.variant}
              onClick={action?.action}
              iconName={action?.icon}
              iconPosition="left"
              iconSize={16}
              className="flex-1 sm:flex-none"
            >
              {action?.title}
            </Button>
          ))}
        </div>
      </div>
      {/* Additional Help */}
      <div className="p-6 bg-muted/30 border border-border rounded-lg">
        <div className="flex items-start space-x-3">
          <Icon name="Lightbulb" size={20} className="text-accent mt-1" />
          <div className="text-left">
            <h4 className="font-medium text-foreground mb-2">
              Pro Tip: Smart Search Features
            </h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Search results are ranked by relevance and recency</li>
              <li>• Use filters to narrow down results by date, type, or encryption status</li>
              <li>• Hover over results for quick previews without opening notes</li>
              <li>• Select multiple results for bulk actions like tagging or exporting</li>
            </ul>
          </div>
        </div>
      </div>
      {/* Footer Stats */}
      <div className="mt-12 pt-8 border-t border-border">
        <div className="grid grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-2xl font-semibold text-foreground">1,247</div>
            <div className="text-sm text-muted-foreground">Total Notes</div>
          </div>
          <div>
            <div className="text-2xl font-semibold text-foreground">156</div>
            <div className="text-sm text-muted-foreground">Tags Created</div>
          </div>
          <div>
            <div className="text-2xl font-semibold text-foreground">89%</div>
            <div className="text-sm text-muted-foreground">Search Accuracy</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmptySearchState;