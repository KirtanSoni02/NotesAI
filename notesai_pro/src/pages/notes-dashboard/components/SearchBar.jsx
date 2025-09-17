import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const SearchBar = ({ onSearch, searchResults = [] }) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef?.current && !searchRef?.current?.contains(event?.target)) {
        setShowResults(false);
        setIsExpanded(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (searchQuery) => {
    setQuery(searchQuery);
    if (searchQuery?.trim()) {
      onSearch(searchQuery);
      setShowResults(true);
    } else {
      setShowResults(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && query?.trim()) {
      navigate('/search-results', { state: { query, results: searchResults } });
      setShowResults(false);
      setIsExpanded(false);
    }
  };

  const handleResultClick = (noteId) => {
    console.log('Opening note:', noteId);
    setShowResults(false);
    setIsExpanded(false);
    setQuery('');
  };

  const handleExpand = () => {
    setIsExpanded(true);
  };

  const handleCollapse = () => {
    if (!query?.trim()) {
      setIsExpanded(false);
      setShowResults(false);
    }
  };

  // Mock search results for demonstration
  const mockResults = query?.trim() ? [
    {
      id: 'note-1',
      title: 'Project Planning Notes',
      snippet: 'Key objectives for Q4 including AI integration roadmap...',
      lastModified: '2025-09-17T05:30:00',
      isPinned: true
    },
    {
      id: 'note-2',
      title: 'Research: Machine Learning Trends',
      snippet: 'Latest developments in transformer architectures...',
      lastModified: '2025-09-17T04:15:00',
      isPinned: false
    }
  ]?.filter(note => 
    note?.title?.toLowerCase()?.includes(query?.toLowerCase()) ||
    note?.snippet?.toLowerCase()?.includes(query?.toLowerCase())
  ) : [];

  return (
    <div ref={searchRef} className="relative">
      {/* Search Input */}
      <div className={`transition-all duration-300 ${isExpanded ? 'w-80' : 'w-10'}`}>
        {isExpanded ? (
          <div className="relative">
            <Input
              type="search"
              placeholder="Search notes..."
              value={query}
              onChange={(e) => handleSearch(e?.target?.value)}
              onKeyPress={handleKeyPress}
              onBlur={handleCollapse}
              className="pl-10 pr-10"
              autoFocus
            />
            <Icon 
              name="Search" 
              size={16} 
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
            />
            {query && (
              <Button
                variant="ghost"
                size="icon"
                iconName="X"
                iconSize={14}
                onClick={() => {
                  setQuery('');
                  handleSearch('');
                }}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 w-6 h-6"
              />
            )}
          </div>
        ) : (
          <Button
            variant="ghost"
            size="icon"
            iconName="Search"
            iconSize={20}
            onClick={handleExpand}
          />
        )}
      </div>
      {/* Search Results Dropdown */}
      {showResults && isExpanded && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-lg shadow-modal z-50 max-h-80 overflow-y-auto">
          {mockResults?.length > 0 ? (
            <>
              <div className="p-3 border-b border-border">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    {mockResults?.length} results for "{query}"
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="ExternalLink"
                    iconSize={14}
                    onClick={() => navigate('/search-results', { state: { query, results: mockResults } })}
                  >
                    View All
                  </Button>
                </div>
              </div>
              
              <div className="py-2">
                {mockResults?.slice(0, 5)?.map((result) => (
                  <button
                    key={result?.id}
                    onClick={() => handleResultClick(result?.id)}
                    className="w-full text-left px-3 py-2 hover:bg-muted transition-colors"
                  >
                    <div className="flex items-start justify-between mb-1">
                      <h4 className="font-medium text-sm text-foreground line-clamp-1">
                        {result?.title}
                      </h4>
                      {result?.isPinned && (
                        <Icon name="Pin" size={12} className="text-primary ml-2" />
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-1">
                      {result?.snippet}
                    </p>
                    <span className="text-xs text-muted-foreground">
                      {new Date(result.lastModified)?.toLocaleDateString()}
                    </span>
                  </button>
                ))}
              </div>
            </>
          ) : query?.trim() ? (
            <div className="p-4 text-center">
              <Icon name="Search" size={32} className="text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">No notes found for "{query}"</p>
              <Button
                variant="ghost"
                size="sm"
                iconName="Plus"
                iconPosition="left"
                iconSize={14}
                className="mt-2"
              >
                Create Note
              </Button>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
};

export default SearchBar;