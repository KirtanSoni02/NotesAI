import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';


const SearchFilters = ({ onFiltersChange, activeFilters = {} }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [filters, setFilters] = useState({
    dateRange: activeFilters?.dateRange || 'all',
    noteType: activeFilters?.noteType || 'all',
    tags: activeFilters?.tags || [],
    encryptionStatus: activeFilters?.encryptionStatus || 'all',
    sortBy: activeFilters?.sortBy || 'relevance',
    sortOrder: activeFilters?.sortOrder || 'desc'
  });

  const dateRangeOptions = [
    { value: 'all', label: 'All Time' },
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'Last 3 Months' },
    { value: 'year', label: 'This Year' }
  ];

  const noteTypeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'text', label: 'Text Notes' },
    { value: 'checklist', label: 'Checklists' },
    { value: 'meeting', label: 'Meeting Notes' },
    { value: 'research', label: 'Research' },
    { value: 'personal', label: 'Personal' }
  ];

  const sortOptions = [
    { value: 'relevance', label: 'Relevance' },
    { value: 'modified', label: 'Last Modified' },
    { value: 'created', label: 'Date Created' },
    { value: 'title', label: 'Title A-Z' }
  ];

  const encryptionOptions = [
    { value: 'all', label: 'All Notes' },
    { value: 'encrypted', label: 'Encrypted Only' },
    { value: 'unencrypted', label: 'Unencrypted Only' }
  ];

  const availableTags = [
    'work', 'personal', 'research', 'meetings', 'planning', 
    'ideas', 'projects', 'urgent', 'review', 'archive'
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleTagToggle = (tag) => {
    const newTags = filters?.tags?.includes(tag)
      ? filters?.tags?.filter(t => t !== tag)
      : [...filters?.tags, tag];
    handleFilterChange('tags', newTags);
  };

  const clearAllFilters = () => {
    const defaultFilters = {
      dateRange: 'all',
      noteType: 'all',
      tags: [],
      encryptionStatus: 'all',
      sortBy: 'relevance',
      sortOrder: 'desc'
    };
    setFilters(defaultFilters);
    onFiltersChange(defaultFilters);
  };

  const hasActiveFilters = filters?.dateRange !== 'all' || 
                          filters?.noteType !== 'all' || 
                          filters?.tags?.length > 0 || 
                          filters?.encryptionStatus !== 'all';

  return (
    <div className="bg-card border border-border rounded-lg workspace-shadow">
      {/* Filter Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <Icon name="Filter" size={18} className="text-primary" />
          <h3 className="font-medium text-foreground">Search Filters</h3>
          {hasActiveFilters && (
            <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
              {filters?.tags?.length + (filters?.dateRange !== 'all' ? 1 : 0) + 
               (filters?.noteType !== 'all' ? 1 : 0) + 
               (filters?.encryptionStatus !== 'all' ? 1 : 0)} active
            </span>
          )}
        </div>
        <div className="flex items-center space-x-2">
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAllFilters}
              iconName="X"
              iconSize={14}
            >
              Clear All
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsExpanded(!isExpanded)}
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
            iconSize={16}
          />
        </div>
      </div>
      {/* Quick Filters */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-foreground">Sort by</span>
          <div className="flex items-center space-x-2">
            <Select
              options={sortOptions}
              value={filters?.sortBy}
              onChange={(value) => handleFilterChange('sortBy', value)}
              className="w-32"
            />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleFilterChange('sortOrder', filters?.sortOrder === 'asc' ? 'desc' : 'asc')}
              iconName={filters?.sortOrder === 'asc' ? "ArrowUp" : "ArrowDown"}
              iconSize={14}
            />
          </div>
        </div>
      </div>
      {/* Expanded Filters */}
      {isExpanded && (
        <div className="p-4 space-y-6">
          {/* Date Range */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Date Range
            </label>
            <Select
              options={dateRangeOptions}
              value={filters?.dateRange}
              onChange={(value) => handleFilterChange('dateRange', value)}
            />
          </div>

          {/* Note Type */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Note Type
            </label>
            <Select
              options={noteTypeOptions}
              value={filters?.noteType}
              onChange={(value) => handleFilterChange('noteType', value)}
            />
          </div>

          {/* Encryption Status */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Encryption Status
            </label>
            <Select
              options={encryptionOptions}
              value={filters?.encryptionStatus}
              onChange={(value) => handleFilterChange('encryptionStatus', value)}
            />
          </div>

          {/* Tags */}
          <div>
            <label className="text-sm font-medium text-foreground mb-3 block">
              Tags ({filters?.tags?.length} selected)
            </label>
            <div className="flex flex-wrap gap-2">
              {availableTags?.map((tag) => (
                <button
                  key={tag}
                  onClick={() => handleTagToggle(tag)}
                  className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
                    filters?.tags?.includes(tag)
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-background text-foreground border-border hover:bg-muted'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchFilters;