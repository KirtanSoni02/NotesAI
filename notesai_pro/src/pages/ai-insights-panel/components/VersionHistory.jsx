import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VersionHistory = ({ noteId, onVersionRestore }) => {
  const [versions, setVersions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedVersion, setSelectedVersion] = useState(null);
  const [showPreview, setShowPreview] = useState(false);

  // Mock version history data
  const mockVersions = [
    {
      id: 'v1',
      timestamp: new Date(Date.now() - 300000), // 5 minutes ago
      title: 'Project Planning Notes',
      content: `Key objectives for Q4 including AI integration roadmap and team collaboration improvements. Performance metrics and success indicators have been defined.`,
      wordCount: 245,
      changes: 'Added AI integration section',
      author: 'Current User',
      isCurrent: true
    },
    {
      id: 'v2',
      timestamp: new Date(Date.now() - 1800000), // 30 minutes ago
      title: 'Project Planning Notes',
      content: `Key objectives for Q4 including team collaboration improvements. Performance metrics and success indicators have been defined.`,
      wordCount: 198,
      changes: 'Updated performance metrics',
      author: 'Current User',
      isCurrent: false
    },
    {
      id: 'v3',
      timestamp: new Date(Date.now() - 3600000), // 1 hour ago
      title: 'Project Planning Notes',
      content: `Key objectives for Q4. Performance metrics need to be defined.`,
      wordCount: 156,
      changes: 'Initial draft created',
      author: 'Current User',
      isCurrent: false
    }
  ];

  const loadVersionHistory = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setVersions(mockVersions);
    } catch (error) {
      console.error('Failed to load version history:', error);
    } finally {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    if (noteId) {
      loadVersionHistory();
    }
  }, [noteId]);

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now - timestamp) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return timestamp?.toLocaleDateString();
  };

  const handleVersionSelect = (version) => {
    setSelectedVersion(version);
    setShowPreview(true);
  };

  const handleRestore = (version) => {
    onVersionRestore && onVersionRestore(version);
    setShowPreview(false);
    setSelectedVersion(null);
  };

  const compareVersions = (version1, version2) => {
    // Simple word count comparison
    const diff = version1?.wordCount - version2?.wordCount;
    if (diff > 0) return `+${diff} words`;
    if (diff < 0) return `${diff} words`;
    return 'No change';
  };

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Icon name="History" size={16} className="text-accent" />
          <h3 className="font-medium text-foreground">Version History</h3>
        </div>
        <Button
          variant="outline"
          size="sm"
          iconName="RefreshCw"
          iconSize={14}
          onClick={loadVersionHistory}
          loading={isLoading}
        >
          Refresh
        </Button>
      </div>
      {isLoading && (
        <div className="text-center py-6">
          <Icon name="Loader2" size={24} className="text-accent animate-spin mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">Loading version history...</p>
        </div>
      )}
      {!isLoading && versions?.length > 0 && (
        <div className="space-y-3">
          {versions?.map((version, index) => (
            <div
              key={version?.id}
              className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                selectedVersion?.id === version?.id
                  ? 'bg-primary/10 border-primary'
                  : version?.isCurrent
                  ? 'bg-success/10 border-success/30' :'bg-card border-border hover:bg-muted'
              }`}
              onClick={() => handleVersionSelect(version)}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Icon
                    name={version?.isCurrent ? 'CheckCircle' : 'Clock'}
                    size={14}
                    className={version?.isCurrent ? 'text-success' : 'text-muted-foreground'}
                  />
                  <span className="text-sm font-medium text-foreground">
                    {version?.isCurrent ? 'Current Version' : `Version ${versions?.length - index}`}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground font-mono">
                  {formatTimestamp(version?.timestamp)}
                </span>
              </div>

              <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                {version?.changes}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                  <span>{version?.wordCount} words</span>
                  {index < versions?.length - 1 && (
                    <span className="text-accent">
                      {compareVersions(version, versions?.[index + 1])}
                    </span>
                  )}
                </div>
                <div className="flex space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Eye"
                    iconSize={12}
                    onClick={(e) => {
                      e?.stopPropagation();
                      handleVersionSelect(version);
                    }}
                  >
                    Preview
                  </Button>
                  {!version?.isCurrent && (
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="RotateCcw"
                      iconSize={12}
                      onClick={(e) => {
                        e?.stopPropagation();
                        handleRestore(version);
                      }}
                    >
                      Restore
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {!isLoading && versions?.length === 0 && (
        <div className="text-center py-6">
          <Icon name="History" size={32} className="text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">
            No version history available for this note
          </p>
        </div>
      )}
      {/* Version Preview Modal */}
      {showPreview && selectedVersion && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-110">
          <div className="bg-popover border border-border rounded-lg modal-shadow w-full max-w-2xl mx-4 max-h-[80vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center space-x-2">
                <Icon name="Eye" size={20} className="text-accent" />
                <h3 className="text-lg font-semibold text-foreground">
                  Version Preview
                </h3>
              </div>
              <Button
                variant="ghost"
                size="icon"
                iconName="X"
                iconSize={20}
                onClick={() => setShowPreview(false)}
              />
            </div>

            <div className="p-4 overflow-y-auto max-h-96">
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-foreground">{selectedVersion?.title}</h4>
                  <span className="text-sm text-muted-foreground">
                    {formatTimestamp(selectedVersion?.timestamp)}
                  </span>
                </div>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <span>{selectedVersion?.wordCount} words</span>
                  <span>by {selectedVersion?.author}</span>
                  {selectedVersion?.isCurrent && (
                    <span className="text-success font-medium">Current</span>
                  )}
                </div>
              </div>

              <div className="p-3 bg-muted/50 border border-border rounded-lg">
                <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                  {selectedVersion?.content}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end space-x-3 p-4 border-t border-border">
              <Button
                variant="ghost"
                onClick={() => setShowPreview(false)}
              >
                Close
              </Button>
              {!selectedVersion?.isCurrent && (
                <Button
                  variant="default"
                  iconName="RotateCcw"
                  iconPosition="left"
                  iconSize={16}
                  onClick={() => handleRestore(selectedVersion)}
                >
                  Restore This Version
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VersionHistory;