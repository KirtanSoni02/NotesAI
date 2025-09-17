import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import SearchResultItem from './SearchResultItem';

const SearchResultsList = ({ 
  results = [], 
  searchQuery, 
  onNoteSelect, 
  onNotePin, 
  onNotePreview,
  onBulkAction,
  isLoading = false 
}) => {
  const [selectedNotes, setSelectedNotes] = useState(new Set());
  const [selectAll, setSelectAll] = useState(false);

  const handleSelectNote = (noteId) => {
    const newSelected = new Set(selectedNotes);
    if (newSelected?.has(noteId)) {
      newSelected?.delete(noteId);
    } else {
      newSelected?.add(noteId);
    }
    setSelectedNotes(newSelected);
    setSelectAll(newSelected?.size === results?.length);
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedNotes(new Set(results.map(note => note.id)));
    } else {
      setSelectedNotes(new Set());
    }
    setSelectAll(checked);
  };

  const handleBulkAction = (action) => {
    onBulkAction(action, Array.from(selectedNotes));
    setSelectedNotes(new Set());
    setSelectAll(false);
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(5)]?.map((_, index) => (
          <div key={index} className="animate-pulse">
            <div className="p-4 bg-card border border-border rounded-lg">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-muted rounded w-full mb-1"></div>
                  <div className="h-3 bg-muted rounded w-2/3"></div>
                </div>
                <div className="w-16 h-4 bg-muted rounded"></div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex space-x-2">
                  <div className="h-5 bg-muted rounded w-12"></div>
                  <div className="h-5 bg-muted rounded w-16"></div>
                </div>
                <div className="h-3 bg-muted rounded w-16"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (results?.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mb-4">
          <Icon name="Search" size={32} className="text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium text-foreground mb-2">
          No results found
        </h3>
        <p className="text-muted-foreground mb-6 max-w-md">
          We couldn't find any notes matching "{searchQuery}". Try adjusting your search terms or filters.
        </p>
        <div className="space-y-2 text-sm text-muted-foreground">
          <p className="font-medium">Search suggestions:</p>
          <ul className="space-y-1">
            <li>• Check your spelling</li>
            <li>• Try different keywords</li>
            <li>• Use fewer search terms</li>
            <li>• Remove filters to broaden results</li>
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Results Header */}
      <div className="flex items-center justify-between p-4 bg-card border border-border rounded-lg">
        <div className="flex items-center space-x-4">
          <Checkbox
            checked={selectAll}
            onChange={(e) => handleSelectAll(e?.target?.checked)}
            label={`Select all ${results?.length} results`}
          />
          <span className="text-sm text-muted-foreground">
            {results?.length} {results?.length === 1 ? 'result' : 'results'} for "{searchQuery}"
          </span>
        </div>

        {/* Bulk Actions */}
        {selectedNotes?.size > 0 && (
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">
              {selectedNotes?.size} selected
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleBulkAction('pin')}
              iconName="Pin"
              iconSize={14}
            >
              Pin
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleBulkAction('tag')}
              iconName="Tag"
              iconSize={14}
            >
              Tag
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleBulkAction('export')}
              iconName="Download"
              iconSize={14}
            >
              Export
            </Button>
          </div>
        )}
      </div>
      {/* Results List */}
      <div className="space-y-3">
        {results?.map((note) => (
          <div key={note?.id} className="flex items-start space-x-3">
            <div className="pt-4">
              <Checkbox
                checked={selectedNotes?.has(note?.id)}
                onChange={() => handleSelectNote(note?.id)}
              />
            </div>
            <div className="flex-1">
              <SearchResultItem
                note={note}
                searchQuery={searchQuery}
                onSelect={onNoteSelect}
                onPin={onNotePin}
                onPreview={onNotePreview}
                isSelected={selectedNotes?.has(note?.id)}
              />
            </div>
          </div>
        ))}
      </div>
      {/* Load More */}
      {results?.length >= 20 && (
        <div className="flex justify-center pt-6">
          <Button
            variant="outline"
            iconName="ChevronDown"
            iconPosition="right"
            iconSize={16}
          >
            Load More Results
          </Button>
        </div>
      )}
    </div>
  );
};

export default SearchResultsList;