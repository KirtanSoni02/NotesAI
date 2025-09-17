import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Header from '../../components/ui/Header';
import NotesListSidebar from '../../components/ui/NotesListSidebar';
import AIInsightsPanel from '../../components/ui/AIInsightsPanel';
import SearchFilters from './components/SearchFilters';
import SearchResultsList from './components/SearchResultsList';
import SearchSuggestions from './components/SearchSuggestions';
import EmptySearchState from './components/EmptySearchState';

const SearchResults = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams?.get('q') || '');
  const [isSearching, setIsSearching] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [aiPanelCollapsed, setAiPanelCollapsed] = useState(true);
  const [searchResults, setSearchResults] = useState([]);
  const [filters, setFilters] = useState({
    dateRange: 'all',
    noteType: 'all',
    tags: [],
    encryptionStatus: 'all',
    sortBy: 'relevance',
    sortOrder: 'desc'
  });

  // Mock search results data
  const mockResults = [
    {
      id: 'search-1',
      title: 'Project Planning and AI Integration Strategy',
      preview: 'Comprehensive roadmap for implementing AI features in our note-taking application. Key objectives include natural language processing, smart categorization, and automated summarization.',
      fullContent: `Comprehensive roadmap for implementing AI features in our note-taking application. Key objectives include natural language processing, smart categorization, and automated summarization.\n\nPhase 1: Research and Development\n- Evaluate AI models and APIs\n- Design user interface mockups\n- Create technical specifications\n\nPhase 2: Implementation\n- Develop core AI features\n- Integrate with existing systems\n- Conduct thorough testing`,
      lastModified: '2025-09-17T04:30:00',
      isPinned: true,
      isEncrypted: false,
      hasAiSummary: true,
      tags: ['work', 'planning', 'ai', 'strategy'],
      wordCount: 247,
      relevanceScore: 0.95,
      matchContext: 'implementing AI features in our note-taking application with natural language processing capabilities'
    },
    {
      id: 'search-2',
      title: 'Machine Learning Research Notes',
      preview: 'Latest developments in transformer architectures and their applications in content analysis. Focus on BERT, GPT models, and their implementation strategies.',
      fullContent: `Latest developments in transformer architectures and their applications in content analysis. Focus on BERT, GPT models, and their implementation strategies.\n\nKey Findings:\n- Transformer models show superior performance in text understanding\n- BERT excels at bidirectional context understanding\n- GPT models are excellent for text generation tasks`,
      lastModified: '2025-09-16T18:45:00',
      isPinned: false,
      isEncrypted: true,
      hasAiSummary: false,
      tags: ['research', 'ml', 'transformers', 'ai'],
      wordCount: 156,
      relevanceScore: 0.87,
      matchContext: 'transformer architectures and their applications in content analysis with focus on BERT and GPT models'
    },
    {
      id: 'search-3',
      title: 'Team Meeting - AI Features Discussion',
      preview: 'Discussion about integrating AI capabilities into the platform. Covered user experience design, technical requirements, and implementation timeline.',
      fullContent: `Discussion about integrating AI capabilities into the platform. Covered user experience design, technical requirements, and implementation timeline.\n\nAttendees: Sarah, Mike, Alex, Jennifer\n\nKey Discussion Points:\n- User interface for AI features\n- Backend architecture requirements\n- Timeline and milestones\n- Budget considerations`,
      lastModified: '2025-09-16T14:20:00',
      isPinned: false,
      isEncrypted: false,
      hasAiSummary: true,
      tags: ['meetings', 'ai', 'team', 'planning'],
      wordCount: 189,
      relevanceScore: 0.78,
      matchContext: 'integrating AI capabilities into the platform with focus on user experience and technical requirements'
    },
    {
      id: 'search-4',
      title: 'AI-Powered Content Summarization Ideas',
      preview: 'Brainstorming session results for automatic content summarization features. Exploring different approaches and user interface concepts.',
      fullContent: `Brainstorming session results for automatic content summarization features. Exploring different approaches and user interface concepts.\n\nApproaches Considered:\n1. Extractive summarization - selecting key sentences\n2. Abstractive summarization - generating new summary text\n3. Hybrid approach combining both methods\n\nUI Concepts:\n- Floating summary panel\n- Inline summary suggestions\n- Expandable summary cards`,
      lastModified: '2025-09-15T11:15:00',
      isPinned: false,
      isEncrypted: false,
      hasAiSummary: false,
      tags: ['ai', 'summarization', 'brainstorming', 'ui'],
      wordCount: 134,
      relevanceScore: 0.82,
      matchContext: 'automatic content summarization features with extractive and abstractive approaches'
    },
    {
      id: 'search-5',
      title: 'Natural Language Processing Implementation',
      preview: 'Technical documentation for NLP features including sentiment analysis, keyword extraction, and content categorization algorithms.',
      fullContent: `Technical documentation for NLP features including sentiment analysis, keyword extraction, and content categorization algorithms.\n\nImplementation Details:\n- Use spaCy for text processing\n- Implement TF-IDF for keyword extraction\n- Train custom models for categorization\n- Integrate sentiment analysis APIs\n\nPerformance Metrics:\n- Processing speed: <100ms per note\n- Accuracy: >85% for categorization\n- Memory usage: <50MB per session`,
      lastModified: '2025-09-14T16:30:00',
      isPinned: true,
      isEncrypted: true,
      hasAiSummary: true,
      tags: ['nlp', 'technical', 'implementation', 'ai'],
      wordCount: 198,
      relevanceScore: 0.91,
      matchContext: 'NLP features including sentiment analysis, keyword extraction, and content categorization'
    }
  ];

  // Mock suggestions and recent searches
  const mockSuggestions = [
    { query: 'AI integration', resultCount: 12 },
    { query: 'machine learning', resultCount: 8 },
    { query: 'project planning', resultCount: 15 },
    { query: 'team meetings', resultCount: 6 }
  ];

  const mockRecentSearches = [
    { query: 'transformer models', timestamp: '2h ago' },
    { query: 'content summarization', timestamp: '1d ago' },
    { query: 'nlp implementation', timestamp: '2d ago' },
    { query: 'ai features', timestamp: '3d ago' }
  ];

  // Debounced search function
  const debounceSearch = useCallback((query) => {
    const timer = setTimeout(() => {
      performSearch(query);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const performSearch = async (query) => {
    if (!query?.trim()) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Filter mock results based on query
      const filteredResults = mockResults?.filter(note => 
        note?.title?.toLowerCase()?.includes(query?.toLowerCase()) ||
        note?.preview?.toLowerCase()?.includes(query?.toLowerCase()) ||
        note?.tags?.some(tag => tag?.toLowerCase()?.includes(query?.toLowerCase())) ||
        (note?.matchContext && note?.matchContext?.toLowerCase()?.includes(query?.toLowerCase()))
      );

      // Apply filters
      let results = filteredResults;
      
      if (filters?.dateRange !== 'all') {
        // Apply date filtering logic
        results = results?.filter(note => {
          const noteDate = new Date(note.lastModified);
          const now = new Date();
          const diffInDays = (now - noteDate) / (1000 * 60 * 60 * 24);
          
          switch (filters?.dateRange) {
            case 'today': return diffInDays < 1;
            case 'week': return diffInDays < 7;
            case 'month': return diffInDays < 30;
            case 'quarter': return diffInDays < 90;
            case 'year': return diffInDays < 365;
            default: return true;
          }
        });
      }

      if (filters?.encryptionStatus !== 'all') {
        results = results?.filter(note => 
          filters?.encryptionStatus === 'encrypted' ? note?.isEncrypted : !note?.isEncrypted
        );
      }

      if (filters?.tags?.length > 0) {
        results = results?.filter(note => 
          filters?.tags?.some(tag => note?.tags?.includes(tag))
        );
      }

      // Apply sorting
      results?.sort((a, b) => {
        switch (filters?.sortBy) {
          case 'relevance':
            return filters?.sortOrder === 'asc' 
              ? a?.relevanceScore - b?.relevanceScore
              : b?.relevanceScore - a?.relevanceScore;
          case 'modified':
            return filters?.sortOrder === 'asc'
              ? new Date(a.lastModified) - new Date(b.lastModified)
              : new Date(b.lastModified) - new Date(a.lastModified);
          case 'title':
            return filters?.sortOrder === 'asc'
              ? a?.title?.localeCompare(b?.title)
              : b?.title?.localeCompare(a?.title);
          default:
            return 0;
        }
      });

      setSearchResults(results);
    } catch (error) {
      console.error('Search error:', error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  useEffect(() => {
    const query = searchParams?.get('q') || '';
    setSearchQuery(query);
    if (query) {
      performSearch(query);
    }
  }, [searchParams]);

  useEffect(() => {
    if (searchQuery) {
      const cleanup = debounceSearch(searchQuery);
      return cleanup;
    }
  }, [searchQuery, debounceSearch]);

  const handleSearchChange = (e) => {
    const query = e?.target?.value;
    setSearchQuery(query);
    
    if (query?.trim()) {
      setSearchParams({ q: query });
      setShowSuggestions(false);
    } else {
      setSearchParams({});
      setSearchResults([]);
    }
  };

  const handleSearchFocus = () => {
    if (!searchQuery?.trim()) {
      setShowSuggestions(true);
    }
  };

  const handleSearchBlur = () => {
    // Delay hiding suggestions to allow clicks
    setTimeout(() => setShowSuggestions(false), 200);
  };

  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion);
    setSearchParams({ q: suggestion });
    setShowSuggestions(false);
  };

  const handleRecentSearchClick = (query) => {
    setSearchQuery(query);
    setSearchParams({ q: query });
    setShowSuggestions(false);
  };

  const handleClearRecentSearches = () => {
    console.log('Clearing recent searches...');
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    if (searchQuery) {
      performSearch(searchQuery);
    }
  };

  const handleNoteSelect = (note) => {
    if (note?.isEncrypted) {
      navigate('/encrypted-note-unlock', { state: { noteId: note?.id, noteTitle: note?.title } });
    } else {
      navigate('/notes-dashboard', { state: { selectedNoteId: note?.id } });
    }
  };

  const handleNotePin = (noteId, isPinned) => {
    console.log('Toggling pin for note:', noteId, isPinned);
    // Update search results
    setSearchResults(prev => 
      prev?.map(note => 
        note?.id === noteId ? { ...note, isPinned } : note
      )
    );
  };

  const handleNotePreview = (note) => {
    console.log('Previewing note:', note?.id);
  };

  const handleBulkAction = (action, noteIds) => {
    console.log('Bulk action:', action, 'for notes:', noteIds);
  };

  const handleCreateNote = () => {
    navigate('/notes-dashboard', { state: { createNew: true } });
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setSearchParams({});
    setSearchResults([]);
    navigate('/notes-dashboard');
  };

  const hasSearchQuery = searchQuery?.trim()?.length > 0;
  const hasResults = searchResults?.length > 0;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="flex">
        {/* Sidebar */}
        <NotesListSidebar 
          isCollapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />

        {/* Main Content */}
        <div className={`flex-1 transition-all duration-300 ${
          sidebarCollapsed ? 'ml-16' : 'ml-320'
        } ${aiPanelCollapsed ? 'mr-0' : 'mr-300'} pt-16`}>
          <div className="p-6 max-w-6xl mx-auto">
            {/* Search Header */}
            <div className="mb-8">
              <div className="flex items-center space-x-4 mb-4">
                <Button
                  variant="ghost"
                  onClick={() => navigate('/notes-dashboard')}
                  iconName="ArrowLeft"
                  iconSize={16}
                >
                  Back to Notes
                </Button>
                <div className="flex items-center space-x-2">
                  <Icon name="Search" size={20} className="text-primary" />
                  <h1 className="text-2xl font-semibold text-foreground">Search Results</h1>
                </div>
              </div>

              {/* Search Input */}
              <div className="relative max-w-2xl">
                <Input
                  type="search"
                  placeholder="Search notes, content, and tags..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  onFocus={handleSearchFocus}
                  onBlur={handleSearchBlur}
                  className="pr-12"
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  {isSearching ? (
                    <Icon name="Loader2" size={16} className="animate-spin text-muted-foreground" />
                  ) : (
                    <Icon name="Search" size={16} className="text-muted-foreground" />
                  )}
                </div>

                {/* Search Suggestions */}
                {showSuggestions && (
                  <div className="absolute top-full left-0 right-0 mt-2 z-50">
                    <SearchSuggestions
                      suggestions={mockSuggestions}
                      recentSearches={mockRecentSearches}
                      onSuggestionClick={handleSuggestionClick}
                      onRecentSearchClick={handleRecentSearchClick}
                      onClearRecentSearches={handleClearRecentSearches}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Content */}
            {!hasSearchQuery ? (
              <EmptySearchState
                onCreateNote={handleCreateNote}
                onClearSearch={handleClearSearch}
              />
            ) : (
              <div className="space-y-6">
                {/* Filters */}
                <SearchFilters
                  onFiltersChange={handleFiltersChange}
                  activeFilters={filters}
                />

                {/* Results */}
                <SearchResultsList
                  results={searchResults}
                  searchQuery={searchQuery}
                  onNoteSelect={handleNoteSelect}
                  onNotePin={handleNotePin}
                  onNotePreview={handleNotePreview}
                  onBulkAction={handleBulkAction}
                  isLoading={isSearching}
                />
              </div>
            )}
          </div>
        </div>

        {/* AI Insights Panel */}
        <AIInsightsPanel
          isCollapsed={aiPanelCollapsed}
          onToggleCollapse={() => setAiPanelCollapsed(!aiPanelCollapsed)}
        />
      </div>
    </div>
  );
};

export default SearchResults;