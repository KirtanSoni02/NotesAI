import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const AIInsightsPanel = ({ isCollapsed = false, onToggleCollapse }) => {
  const [activeTab, setActiveTab] = useState('suggestions');
  const [isProcessing, setIsProcessing] = useState(false);

  // Mock AI insights data
  const insights = {
    suggestions: [
      {
        id: 1,
        type: 'grammar',
        text: 'Consider changing "their" to "there" in paragraph 2',
        confidence: 0.95,
        position: { line: 2, column: 15 }
      },
      {
        id: 2,
        type: 'style',
        text: 'This sentence could be more concise',
        confidence: 0.78,
        position: { line: 5, column: 8 }
      },
      {
        id: 3,
        type: 'clarity',
        text: 'Consider adding a transition between these paragraphs',
        confidence: 0.82,
        position: { line: 8, column: 1 }
      }
    ],
    summary: {
      wordCount: 1247,
      readingTime: '5 min',
      keyPoints: [
        'Project planning and roadmap development',
        'AI integration strategies',
        'Team collaboration improvements',
        'Q4 objectives and milestones'
      ],
      sentiment: 'positive',
      complexity: 'medium'
    },
    translations: [
      { language: 'Spanish', status: 'available' },
      { language: 'French', status: 'available' },
      { language: 'German', status: 'processing' },
      { language: 'Japanese', status: 'available' }
    ]
  };

  const handleApplySuggestion = (suggestionId) => {
    console.log('Applying suggestion:', suggestionId);
    setIsProcessing(true);
    setTimeout(() => setIsProcessing(false), 1000);
  };

  const handleGenerateSummary = () => {
    console.log('Generating summary...');
    setIsProcessing(true);
    setTimeout(() => setIsProcessing(false), 2000);
  };

  const handleTranslate = (language) => {
    console.log('Translating to:', language);
    setIsProcessing(true);
    setTimeout(() => setIsProcessing(false), 1500);
  };

  if (isCollapsed) {
    return (
      <div className="fixed right-0 top-16 bottom-0 w-16 bg-surface border-l border-border z-20 flex flex-col items-center py-4">
        <Button
          variant="ghost"
          size="icon"
          iconName="PanelRightOpen"
          iconSize={20}
          onClick={onToggleCollapse}
          className="mb-4"
        />
        <Button
          variant="ghost"
          size="icon"
          iconName="Brain"
          iconSize={20}
          className="mb-2"
        />
        <Button
          variant="ghost"
          size="icon"
          iconName="Sparkles"
          iconSize={20}
          className="mb-2"
        />
      </div>
    );
  }

  return (
    <div className="fixed right-0 top-16 bottom-0 w-300 bg-surface border-l border-border z-20 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Brain" size={20} className="text-accent" />
          <h2 className="text-lg font-semibold text-foreground">AI Insights</h2>
        </div>
        <Button
          variant="ghost"
          size="icon"
          iconName="PanelRightClose"
          iconSize={18}
          onClick={onToggleCollapse}
        />
      </div>
      {/* Tabs */}
      <div className="flex border-b border-border">
        <button
          onClick={() => setActiveTab('suggestions')}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === 'suggestions' ?'text-accent border-b-2 border-accent bg-accent/5' :'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Icon name="Lightbulb" size={16} className="inline mr-2" />
          Suggestions
        </button>
        <button
          onClick={() => setActiveTab('summary')}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === 'summary' ?'text-accent border-b-2 border-accent bg-accent/5' :'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Icon name="FileText" size={16} className="inline mr-2" />
          Summary
        </button>
        <button
          onClick={() => setActiveTab('translate')}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === 'translate' ?'text-accent border-b-2 border-accent bg-accent/5' :'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Icon name="Languages" size={16} className="inline mr-2" />
          Translate
        </button>
      </div>
      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Suggestions Tab */}
        {activeTab === 'suggestions' && (
          <div className="p-4 space-y-4">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground">
                {insights?.suggestions?.length} suggestions found
              </span>
              <Button
                variant="outline"
                size="sm"
                iconName="RefreshCw"
                iconSize={14}
                loading={isProcessing}
              >
                Refresh
              </Button>
            </div>

            {insights?.suggestions?.map((suggestion) => (
              <div
                key={suggestion?.id}
                className="p-3 bg-card border border-border rounded-lg workspace-shadow"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Icon
                      name={
                        suggestion?.type === 'grammar' ? 'CheckCircle' :
                        suggestion?.type === 'style' ? 'Edit3' : 'Eye'
                      }
                      size={16}
                      className={
                        suggestion?.type === 'grammar' ? 'text-success' :
                        suggestion?.type === 'style' ? 'text-primary' : 'text-accent'
                      }
                    />
                    <span className="text-xs font-medium text-muted-foreground uppercase">
                      {suggestion?.type}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground font-mono">
                    {Math.round(suggestion?.confidence * 100)}%
                  </span>
                </div>
                
                <p className="text-sm text-foreground mb-3">
                  {suggestion?.text}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground font-mono">
                    Line {suggestion?.position?.line}
                  </span>
                  <div className="flex space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="X"
                      iconSize={14}
                    >
                      Dismiss
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Check"
                      iconSize={14}
                      onClick={() => handleApplySuggestion(suggestion?.id)}
                    >
                      Apply
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Summary Tab */}
        {activeTab === 'summary' && (
          <div className="p-4 space-y-4">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground">Document Analysis</span>
              <Button
                variant="outline"
                size="sm"
                iconName="Sparkles"
                iconSize={14}
                loading={isProcessing}
                onClick={handleGenerateSummary}
              >
                Regenerate
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="p-3 bg-card border border-border rounded-lg">
                <div className="text-2xl font-semibold text-foreground">
                  {insights?.summary?.wordCount?.toLocaleString()}
                </div>
                <div className="text-xs text-muted-foreground">Words</div>
              </div>
              <div className="p-3 bg-card border border-border rounded-lg">
                <div className="text-2xl font-semibold text-foreground">
                  {insights?.summary?.readingTime}
                </div>
                <div className="text-xs text-muted-foreground">Reading Time</div>
              </div>
            </div>

            {/* Key Points */}
            <div className="p-3 bg-card border border-border rounded-lg workspace-shadow">
              <h3 className="font-medium text-foreground mb-3 flex items-center">
                <Icon name="Key" size={16} className="mr-2 text-accent" />
                Key Points
              </h3>
              <ul className="space-y-2">
                {insights?.summary?.keyPoints?.map((point, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <Icon name="ArrowRight" size={14} className="mt-0.5 text-muted-foreground" />
                    <span className="text-sm text-foreground">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sentiment & Complexity */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-card border border-border rounded-lg">
                <div className="flex items-center space-x-2 mb-1">
                  <Icon name="Heart" size={14} className="text-success" />
                  <span className="text-xs font-medium text-muted-foreground">Sentiment</span>
                </div>
                <div className="text-sm font-medium text-foreground capitalize">
                  {insights?.summary?.sentiment}
                </div>
              </div>
              <div className="p-3 bg-card border border-border rounded-lg">
                <div className="flex items-center space-x-2 mb-1">
                  <Icon name="BarChart3" size={14} className="text-primary" />
                  <span className="text-xs font-medium text-muted-foreground">Complexity</span>
                </div>
                <div className="text-sm font-medium text-foreground capitalize">
                  {insights?.summary?.complexity}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Translate Tab */}
        {activeTab === 'translate' && (
          <div className="p-4 space-y-4">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground">Available Languages</span>
              <Button
                variant="outline"
                size="sm"
                iconName="Plus"
                iconSize={14}
              >
                Add Language
              </Button>
            </div>

            {insights?.translations?.map((translation, index) => (
              <div
                key={index}
                className="p-3 bg-card border border-border rounded-lg workspace-shadow"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Icon name="Globe" size={16} className="text-accent" />
                    <span className="font-medium text-foreground">
                      {translation?.language}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {translation?.status === 'processing' ? (
                      <div className="flex items-center space-x-2">
                        <Icon name="Loader2" size={14} className="animate-spin text-accent" />
                        <span className="text-xs text-muted-foreground">Processing...</span>
                      </div>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        iconName="ArrowRight"
                        iconSize={14}
                        onClick={() => handleTranslate(translation?.language)}
                      >
                        Translate
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Translation Options */}
            <div className="p-3 bg-muted/50 border border-border rounded-lg">
              <h3 className="font-medium text-foreground mb-3 flex items-center">
                <Icon name="Settings" size={16} className="mr-2 text-muted-foreground" />
                Translation Options
              </h3>
              <div className="space-y-2">
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded" defaultChecked />
                  <span className="text-sm text-foreground">Preserve formatting</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm text-foreground">Include technical terms</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded" defaultChecked />
                  <span className="text-sm text-foreground">Maintain tone</span>
                </label>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Footer */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>AI powered by GPT-4</span>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse-subtle"></div>
            <span>Online</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIInsightsPanel;