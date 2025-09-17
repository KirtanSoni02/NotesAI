import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { 
  extractGlossaryTerms, 
  generateNoteSummary, 
  extractKeyPoints,
  suggestTags, 
  analyzeGrammar,
  handleGeminiError 
} from '../../../utils/geminiServices';

const AIFeaturesPanel = ({ noteContent = '', isCollapsed = false, onToggleCollapse }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('glossary');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingType, setProcessingType] = useState('');
  const [error, setError] = useState('');
  
  // AI-generated data states
  const [glossaryTerms, setGlossaryTerms] = useState([]);
  const [summary, setSummary] = useState('');
  const [keyPoints, setKeyPoints] = useState([]);
  const [suggestedTags, setSuggestedTags] = useState([]);
  const [grammarIssues, setGrammarIssues] = useState([]);

  // Auto-analyze note content when it changes
  useEffect(() => {
    if (noteContent && noteContent?.trim()?.length > 50) {
      analyzeNoteContent();
    } else {
      // Clear data if content is too short
      clearAllData();
    }
  }, [noteContent]);

  const clearAllData = () => {
    setGlossaryTerms([]);
    setSummary('');
    setKeyPoints([]);
    setSuggestedTags([]);
    setGrammarIssues([]);
    setError('');
  };

  const analyzeNoteContent = async () => {
    if (!noteContent?.trim()) return;

    try {
      setError('');
      // Run all AI analyses in parallel for better performance
      const [glossary, tags] = await Promise.allSettled([
        extractGlossaryTerms(noteContent),
        suggestTags(noteContent)
      ]);

      // Handle glossary results
      if (glossary?.status === 'fulfilled') {
        setGlossaryTerms(glossary?.value || []);
      } else {
        console.error('Glossary extraction failed:', glossary?.reason);
      }

      // Handle tags results
      if (tags?.status === 'fulfilled') {
        setSuggestedTags(tags?.value || []);
      } else {
        console.error('Tag suggestion failed:', tags?.reason);
      }

    } catch (error) {
      console.error('Error analyzing note content:', error);
      setError('Failed to analyze note content. Please check your API configuration.');
    }
  };

  const handleGenerateSummary = async () => {
    if (!noteContent?.trim()) {
      setError('No content to summarize.');
      return;
    }

    setIsProcessing(true);
    setProcessingType('summary');
    setError('');

    try {
      const [summaryResult, keyPointsResult] = await Promise.allSettled([
        generateNoteSummary(noteContent),
        extractKeyPoints(noteContent)
      ]);

      if (summaryResult?.status === 'fulfilled') {
        setSummary(summaryResult?.value);
      } else {
        throw summaryResult?.reason;
      }

      if (keyPointsResult?.status === 'fulfilled') {
        setKeyPoints(keyPointsResult?.value || []);
      }

    } catch (error) {
      console.error('Error generating summary:', error);
      setError(handleGeminiError(error));
    } finally {
      setIsProcessing(false);
      setProcessingType('');
    }
  };

  const handleCheckGrammar = async () => {
    if (!noteContent?.trim()) {
      setError('No content to check.');
      return;
    }

    setIsProcessing(true);
    setProcessingType('grammar');
    setError('');

    try {
      const issues = await analyzeGrammar(noteContent);
      setGrammarIssues(issues || []);
    } catch (error) {
      console.error('Error checking grammar:', error);
      setError(handleGeminiError(error));
    } finally {
      setIsProcessing(false);
      setProcessingType('');
    }
  };

  const handleRefreshGlossary = async () => {
    if (!noteContent?.trim()) {
      setError('No content to analyze.');
      return;
    }

    setIsProcessing(true);
    setProcessingType('glossary');
    setError('');

    try {
      const terms = await extractGlossaryTerms(noteContent);
      setGlossaryTerms(terms || []);
    } catch (error) {
      console.error('Error refreshing glossary:', error);
      setError(handleGeminiError(error));
    } finally {
      setIsProcessing(false);
      setProcessingType('');
    }
  };

  const handleRefreshTags = async () => {
    if (!noteContent?.trim()) {
      setError('No content to analyze.');
      return;
    }

    setIsProcessing(true);
    setProcessingType('tags');
    setError('');

    try {
      const tags = await suggestTags(noteContent);
      setSuggestedTags(tags || []);
    } catch (error) {
      console.error('Error refreshing tags:', error);
      setError(handleGeminiError(error));
    } finally {
      setIsProcessing(false);
      setProcessingType('');
    }
  };

  const handleApplyTag = (tag) => {
    console.log('Applying tag:', tag);
    // You can implement actual tag application logic here
  };

  const handleFixGrammar = (issue) => {
    console.log('Fixing grammar issue:', issue);
    // You can implement actual grammar fix logic here
  };

  const handleOpenAIInsights = () => {
    navigate('/ai-insights-panel');
  };

  if (isCollapsed) {
    return (
      <div className="fixed right-0 top-16 bottom-0 w-16 bg-surface border-l border-border z-20 flex flex-col items-center py-4 z-(-10)">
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
    <div className="fixed right-0 top-16 bottom-0 w-80 bg-surface border-l border-border z-20 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Brain" size={20} className="text-accent" />
          <h2 className="text-lg font-semibold text-foreground">AI Features</h2>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="icon"
            iconName="ExternalLink"
            iconSize={16}
            onClick={handleOpenAIInsights}
          />
          <Button
            variant="ghost"
            size="icon"
            iconName="PanelRightClose"
            iconSize={18}
            onClick={onToggleCollapse}
          />
        </div>
      </div>
      {/* Error Display */}
      {error && (
        <div className="mx-4 mt-2 p-3 bg-error/10 border border-error/20 rounded-lg">
          <div className="flex items-start space-x-2">
            <Icon name="AlertCircle" size={16} className="text-error mt-0.5 flex-shrink-0" />
            <p className="text-sm text-error">{error}</p>
          </div>
        </div>
      )}
      {/* Tabs */}
      <div className="flex border-b border-border">
        <button
          onClick={() => setActiveTab('glossary')}
          className={`flex-1 px-3 py-2 text-xs font-medium transition-colors ${
            activeTab === 'glossary' ? 'text-accent border-b-2 border-accent bg-accent/5' : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          Glossary
        </button>
        <button
          onClick={() => setActiveTab('summary')}
          className={`flex-1 px-3 py-2 text-xs font-medium transition-colors ${
            activeTab === 'summary' ? 'text-accent border-b-2 border-accent bg-accent/5' : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          Summary
        </button>
        <button
          onClick={() => setActiveTab('tags')}
          className={`flex-1 px-3 py-2 text-xs font-medium transition-colors ${
            activeTab === 'tags' ? 'text-accent border-b-2 border-accent bg-accent/5' : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          Tags
        </button>
        <button
          onClick={() => setActiveTab('grammar')}
          className={`flex-1 px-3 py-2 text-xs font-medium transition-colors ${
            activeTab === 'grammar' ? 'text-accent border-b-2 border-accent bg-accent/5' : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          Grammar
        </button>
      </div>
      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Glossary Tab */}
        {activeTab === 'glossary' && (
          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground">
                {glossaryTerms?.length || 0} terms found
              </span>
              <Button
                variant="ghost"
                size="sm"
                iconName="RefreshCw"
                iconSize={14}
                loading={isProcessing && processingType === 'glossary'}
                onClick={handleRefreshGlossary}
                disabled={!noteContent?.trim()}
              >
                Refresh
              </Button>
            </div>

            {!noteContent?.trim() ? (
              <div className="text-center py-8">
                <Icon name="BookOpen" size={48} className="mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">Start writing to see AI-powered glossary terms</p>
              </div>
            ) : glossaryTerms?.length === 0 && !isProcessing ? (
              <div className="text-center py-8">
                <Icon name="Search" size={48} className="mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">No terms found. Try adding more content.</p>
              </div>
            ) : (
              glossaryTerms?.map((term, index) => (
                <div
                  key={index}
                  className="p-3 bg-card border border-border rounded-lg workspace-shadow"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-foreground text-sm">{term?.term}</h4>
                    <Icon name="BookOpen" size={14} className="text-accent" />
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {term?.definition}
                  </p>
                </div>
              ))
            )}
          </div>
        )}

        {/* Summary Tab */}
        {activeTab === 'summary' && (
          <div className="p-4 space-y-4">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground">AI Summary</span>
              <Button
                variant="outline"
                size="sm"
                iconName="Sparkles"
                iconSize={14}
                loading={isProcessing && processingType === 'summary'}
                onClick={handleGenerateSummary}
                disabled={!noteContent?.trim()}
              >
                Generate
              </Button>
            </div>

            {!noteContent?.trim() ? (
              <div className="text-center py-8">
                <Icon name="FileText" size={48} className="mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">Start writing to generate an AI summary</p>
              </div>
            ) : (
              <>
                <div className="p-4 bg-card border border-border rounded-lg workspace-shadow">
                  <div className="flex items-start space-x-2 mb-3">
                    <Icon name="FileText" size={16} className="text-accent mt-0.5" />
                    <h3 className="font-medium text-foreground">Summary</h3>
                  </div>
                  <p className="text-sm text-foreground leading-relaxed">
                    {summary || 'Click "Generate" to create an AI summary of your note.'}
                  </p>
                </div>

                {/* Key Points */}
                {keyPoints?.length > 0 && (
                  <div className="p-4 bg-card border border-border rounded-lg workspace-shadow">
                    <div className="flex items-start space-x-2 mb-3">
                      <Icon name="Key" size={16} className="text-primary mt-0.5" />
                      <h3 className="font-medium text-foreground">Key Points</h3>
                    </div>
                    <ul className="space-y-2">
                      {keyPoints?.map((point, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <Icon name="ArrowRight" size={12} className="mt-1 text-muted-foreground" />
                          <span className="text-sm text-foreground">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* Tags Tab */}
        {activeTab === 'tags' && (
          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground">Suggested Tags</span>
              <Button
                variant="ghost"
                size="sm"
                iconName="RefreshCw"
                iconSize={14}
                loading={isProcessing && processingType === 'tags'}
                onClick={handleRefreshTags}
                disabled={!noteContent?.trim()}
              >
                Refresh
              </Button>
            </div>

            {!noteContent?.trim() ? (
              <div className="text-center py-8">
                <Icon name="Tag" size={48} className="mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">Start writing to get AI-suggested tags</p>
              </div>
            ) : suggestedTags?.length === 0 && !isProcessing ? (
              <div className="text-center py-8">
                <Icon name="Search" size={48} className="mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">No tags suggested. Try adding more content.</p>
              </div>
            ) : (
              suggestedTags?.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-card border border-border rounded-lg workspace-shadow"
                >
                  <div className="flex items-center space-x-2">
                    <Icon name="Tag" size={14} className="text-accent" />
                    <span className="text-sm font-medium text-foreground">{item?.tag}</span>
                    <span className="text-xs text-muted-foreground">
                      {Math.round((item?.confidence || 0) * 100)}%
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Plus"
                    iconSize={14}
                    onClick={() => handleApplyTag(item?.tag)}
                  >
                    Add
                  </Button>
                </div>
              ))
            )}
          </div>
        )}

        {/* Grammar Tab */}
        {activeTab === 'grammar' && (
          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground">
                {grammarIssues?.length || 0} issues found
              </span>
              <Button
                variant="ghost"
                size="sm"
                iconName="RefreshCw"
                iconSize={14}
                loading={isProcessing && processingType === 'grammar'}
                onClick={handleCheckGrammar}
                disabled={!noteContent?.trim()}
              >
                Check
              </Button>
            </div>

            {!noteContent?.trim() ? (
              <div className="text-center py-8">
                <Icon name="CheckCircle" size={48} className="mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">Start writing to check grammar and style</p>
              </div>
            ) : grammarIssues?.length === 0 && !isProcessing ? (
              <div className="text-center py-8">
                <Icon name="CheckCircle" size={48} className="mx-auto text-success mb-2" />
                <p className="text-sm text-muted-foreground">No issues found. Great writing!</p>
              </div>
            ) : (
              grammarIssues?.map((issue, index) => (
                <div
                  key={index}
                  className="p-3 bg-card border border-border rounded-lg workspace-shadow"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <Icon
                        name={issue?.type === 'grammar' ? 'AlertCircle' : 'Edit3'}
                        size={14}
                        className={issue?.type === 'grammar' ? 'text-error' : 'text-warning'}
                      />
                      <span className="text-xs font-medium text-muted-foreground uppercase">
                        {issue?.type}
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {Math.round((issue?.confidence || 0) * 100)}%
                    </span>
                  </div>
                  
                  <p className="text-sm text-foreground mb-2">
                    <span className="bg-error/20 px-1 rounded">{issue?.text}</span>
                  </p>
                  
                  <p className="text-sm text-muted-foreground mb-3">
                    Suggestion: {issue?.suggestion}
                  </p>
                  
                  <div className="flex space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="X"
                      iconSize={12}
                    >
                      Ignore
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Check"
                      iconSize={12}
                      onClick={() => handleFixGrammar(issue)}
                    >
                      Fix
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
      {/* Footer */}
      <div className="p-3 border-t border-border">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>AI powered by Gemini</span>
          <div className="flex items-center space-x-1">
            <div className={`w-2 h-2 rounded-full animate-pulse ${import.meta.env?.VITE_GEMINI_API_KEY ? 'bg-success' : 'bg-error'}`} />
            <span>{import.meta.env?.VITE_GEMINI_API_KEY ? 'Connected' : 'API Key Required'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIFeaturesPanel;