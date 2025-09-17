import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import SummarySection from './components/SummarySection';
import TagSuggestions from './components/TagSuggestions';
import GrammarSuggestions from './components/GrammarSuggestions';
import KeyPointsHighlighter from './components/KeyPointsHighlighter';
import TranslationControls from './components/TranslationControls';
import VersionHistory from './components/VersionHistory';

const AIInsightsPanel = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('summary');
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [noteContent, setNoteContent] = useState('');
  const [currentNote, setCurrentNote] = useState(null);

  // Mock note data
  const mockNote = {
    id: 'note-1',
    title: 'Project Planning Notes',
    content: `Key objectives for Q4 including AI integration roadmap and team collaboration improvements. The strategic planning phase involves comprehensive analysis of current workflows and identification of optimization opportunities.\n\nAI integration strategies focus on enhancing productivity through automated content analysis, intelligent tagging systems, and real-time grammar checking capabilities. Implementation timeline spans across multiple phases with careful consideration of user experience and system performance.\n\nTeam collaboration improvements include streamlined communication channels, shared workspace optimization, and enhanced project tracking mechanisms. Performance metrics and success indicators have been defined to measure the effectiveness of implemented changes.\n\nResource allocation and budget considerations are crucial for successful project execution. Regular review cycles ensure alignment with organizational goals and stakeholder expectations.`,
    tags: ['planning', 'ai'],
    lastModified: new Date()
  };

  useEffect(() => {
    // Check if mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    // Load mock note content
    setCurrentNote(mockNote);
    setNoteContent(mockNote?.content);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const tabs = [
    { id: 'summary', label: 'Summary', icon: 'FileText' },
    { id: 'tags', label: 'Tags', icon: 'Tag' },
    { id: 'grammar', label: 'Grammar', icon: 'CheckCircle' },
    { id: 'keypoints', label: 'Key Points', icon: 'Key' },
    { id: 'translate', label: 'Translate', icon: 'Languages' },
    { id: 'history', label: 'History', icon: 'History' }
  ];

  const handleSummaryGenerated = (summary) => {
    console.log('Summary generated:', summary);
  };

  const handleTagsApplied = (tags) => {
    console.log('Tags applied:', tags);
  };

  const handleTextCorrected = (correction) => {
    console.log('Text corrected:', correction);
  };

  const handleKeyPointsExtracted = (keyPoints) => {
    console.log('Key points extracted:', keyPoints);
  };

  const handleTranslationComplete = (translation, language) => {
    console.log('Translation complete:', { translation, language });
  };

  const handleVersionRestore = (version) => {
    console.log('Version restored:', version);
    setNoteContent(version?.content);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'summary':
        return (
          <SummarySection
            noteContent={noteContent}
            onSummaryGenerated={handleSummaryGenerated}
          />
        );
      case 'tags':
        return (
          <TagSuggestions
            noteContent={noteContent}
            existingTags={currentNote?.tags || []}
            onTagsApplied={handleTagsApplied}
          />
        );
      case 'grammar':
        return (
          <GrammarSuggestions
            noteContent={noteContent}
            onTextCorrected={handleTextCorrected}
          />
        );
      case 'keypoints':
        return (
          <KeyPointsHighlighter
            noteContent={noteContent}
            onKeyPointsExtracted={handleKeyPointsExtracted}
          />
        );
      case 'translate':
        return (
          <TranslationControls
            noteContent={noteContent}
            onTranslationComplete={handleTranslationComplete}
          />
        );
      case 'history':
        return (
          <VersionHistory
            noteId={currentNote?.id}
            onVersionRestore={handleVersionRestore}
          />
        );
      default:
        return null;
    }
  };

  if (isMobile && isCollapsed) {
    return (
      <div className="fixed inset-0 bg-background">
        <Header />
        <div className="pt-16 h-full flex items-center justify-center">
          <Button
            variant="default"
            size="lg"
            iconName="Brain"
            iconPosition="left"
            iconSize={20}
            onClick={() => setIsCollapsed(false)}
          >
            Open AI Insights
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16 h-screen flex">
        {/* Main Content Area - Mock Editor */}
        <div className={`flex-1 ${isMobile && !isCollapsed ? 'hidden' : 'flex'} flex-col`}>
          <div className="p-6 border-b border-border">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-semibold text-foreground mb-2">
                  {currentNote?.title || 'Untitled Note'}
                </h1>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <span>Last modified: {currentNote?.lastModified?.toLocaleString()}</span>
                  <span>•</span>
                  <span>{noteContent?.split(' ')?.length} words</span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  iconName="Save"
                  iconPosition="left"
                  iconSize={16}
                >
                  Save
                </Button>
                {isMobile && (
                  <Button
                    variant="default"
                    iconName="Brain"
                    iconPosition="left"
                    iconSize={16}
                    onClick={() => setIsCollapsed(false)}
                  >
                    AI Insights
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Mock Editor */}
          <div className="flex-1 p-6">
            <div className="h-full border border-border rounded-lg p-4 bg-card">
              <textarea
                value={noteContent}
                onChange={(e) => setNoteContent(e?.target?.value)}
                className="w-full h-full resize-none border-none outline-none bg-transparent text-foreground"
                placeholder="Start writing your note..."
              />
            </div>
          </div>
        </div>

        {/* AI Insights Panel */}
        <div className={`${
          isMobile 
            ? (isCollapsed ? 'hidden' : 'fixed inset-0 z-50 bg-background')
            : (isCollapsed ? 'w-16' : 'w-96')
        } border-l border-border bg-surface flex flex-col transition-all duration-300`}>
          
          {/* Panel Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center space-x-2">
              <Icon name="Brain" size={20} className="text-accent" />
              {!isCollapsed && (
                <h2 className="text-lg font-semibold text-foreground">AI Insights</h2>
              )}
            </div>
            <div className="flex items-center space-x-2">
              {isMobile && !isCollapsed && (
                <Button
                  variant="ghost"
                  size="icon"
                  iconName="X"
                  iconSize={20}
                  onClick={() => setIsCollapsed(true)}
                />
              )}
              {!isMobile && (
                <Button
                  variant="ghost"
                  size="icon"
                  iconName={isCollapsed ? "PanelRightOpen" : "PanelRightClose"}
                  iconSize={18}
                  onClick={() => setIsCollapsed(!isCollapsed)}
                />
              )}
            </div>
          </div>

          {isCollapsed && !isMobile ? (
            /* Collapsed State */
            (<div className="flex flex-col items-center py-4 space-y-3 z=10">
              {tabs?.slice(0, 4)?.map((tab) => (
                <Button
                  key={tab?.id}
                  variant="ghost"
                  size="icon"
                  iconName={tab?.icon}
                  iconSize={20}
                  onClick={() => {
                    setActiveTab(tab?.id);
                    setIsCollapsed(false);
                  }}
                  className={activeTab === tab?.id ? 'bg-accent/10 text-accent' : ''}
                />
              ))}
            </div>)
          ) : (
            /* Expanded State */
            (<>
              {/* Tabs */}
              <div className="flex overflow-x-auto border-b border-border">
                {tabs?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
                      activeTab === tab?.id
                        ? 'text-accent border-b-2 border-accent bg-accent/5' :'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Icon name={tab?.icon} size={16} />
                    <span>{tab?.label}</span>
                  </button>
                ))}
              </div>
              {/* Tab Content */}
              <div className="flex-1 overflow-y-auto">
                {renderTabContent()}
              </div>
              {/* Footer */}
              <div className="p-4 border-t border-border">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>AI powered by GPT-4</span>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                    <span>Online</span>
                  </div>
                </div>
              </div>
            </>)
          )}
        </div>
      </div>
      {/* Navigation Buttons */}
      <div className="fixed bottom-6 left-6 flex space-x-3">
        <Button
          variant="outline"
          iconName="ArrowLeft"
          iconPosition="left"
          iconSize={16}
          onClick={() => navigate('/notes-dashboard')}
        >
          Back to Dashboard
        </Button>
        <Button
          variant="outline"
          iconName="Search"
          iconPosition="left"
          iconSize={16}
          onClick={() => navigate('/search-results')}
        >
          Search Notes
        </Button>
      </div>
    </div>
  );
};

export default AIInsightsPanel;