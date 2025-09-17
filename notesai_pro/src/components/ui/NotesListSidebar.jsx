import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';
import Input from './Input';

const NotesListSidebar = ({ isCollapsed = false, onToggleCollapse }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNoteId, setSelectedNoteId] = useState('note-1');
  const [sortBy, setSortBy] = useState('modified');

  // Mock notes data
  const notes = [
    {
      id: 'note-1',
      title: 'Project Planning Notes',
      preview: 'Key objectives for Q4 including AI integration roadmap...',
      lastModified: '2025-09-17T05:30:00',
      isEncrypted: false,
      isPinned: true,
      tags: ['work', 'planning']
    },
    {
      id: 'note-2',
      title: 'Research: Machine Learning Trends',
      preview: 'Latest developments in transformer architectures and their applications...',
      lastModified: '2025-09-17T04:15:00',
      isEncrypted: true,
      isPinned: false,
      tags: ['research', 'ml']
    },
    {
      id: 'note-3',
      title: 'Meeting Notes - Team Sync',
      preview: 'Discussion points from weekly team synchronization meeting...',
      lastModified: '2025-09-16T16:45:00',
      isEncrypted: false,
      isPinned: false,
      tags: ['meetings']
    },
    {
      id: 'note-4',
      title: 'Personal Journal Entry',
      preview: 'Reflections on productivity improvements and goal setting...',
      lastModified: '2025-09-16T09:20:00',
      isEncrypted: true,
      isPinned: false,
      tags: ['personal']
    },
    {
      id: 'note-5',
      title: 'Book Summary: Deep Work',
      preview: 'Key insights from Cal Newport\'s book on focused productivity...',
      lastModified: '2025-09-15T14:30:00',
      isEncrypted: false,
      isPinned: true,
      tags: ['books', 'productivity']
    }
  ];

  const filteredNotes = notes?.filter(note =>
    note?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
    note?.preview?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
    note?.tags?.some(tag => tag?.toLowerCase()?.includes(searchQuery?.toLowerCase()))
  );

  const sortedNotes = [...filteredNotes]?.sort((a, b) => {
    switch (sortBy) {
      case 'title':
        return a?.title?.localeCompare(b?.title);
      case 'created':
        return new Date(b.lastModified) - new Date(a.lastModified);
      case 'modified':
      default:
        return new Date(b.lastModified) - new Date(a.lastModified);
    }
  });

  const pinnedNotes = sortedNotes?.filter(note => note?.isPinned);
  const regularNotes = sortedNotes?.filter(note => !note?.isPinned);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);

    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else if (diffInHours < 48) {
      return 'Yesterday';
    } else {
      return date?.toLocaleDateString();
    }
  };

  const handleNoteSelect = (noteId) => {
    setSelectedNoteId(noteId);
  };

  const handleCreateNote = () => {
    console.log('Creating new note...');
  };

  if (isCollapsed) {
    return (
      <div className="fixed left-0 top-16 bottom-0 w-16 bg-surface border-r border-border z-20 flex flex-col items-center py-4">
        <Button
          variant="ghost"
          size="icon"
          iconName="PanelLeftOpen"
          iconSize={20}
          onClick={onToggleCollapse}
          className="mb-4"
        />
        <Button
          variant="ghost"
          size="icon"
          iconName="Plus"
          iconSize={20}
          onClick={handleCreateNote}
          className="mb-2"
        />
        <Button
          variant="ghost"
          size="icon"
          iconName="Search"
          iconSize={20}
          className="mb-2"
        />
      </div>
    );
  }

  return (
    <div className="fixed left-0 top-16 bottom-0 w-320 bg-surface border-r border-border z-20 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground">Notes</h2>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="icon"
            iconName="Plus"
            iconSize={18}
            onClick={handleCreateNote}
          />
          <Button
            variant="ghost"
            size="icon"
            iconName="PanelLeftClose"
            iconSize={18}
            onClick={onToggleCollapse}
          />
        </div>
      </div>
      {/* Search and Sort */}
      <div className="p-4 space-y-3 border-b border-border">
        <Input
          type="search"
          placeholder="Search notes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e?.target?.value)}
          className="w-full"
        />
        
        <div className="flex items-center justify-between">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e?.target?.value)}
            className="text-sm bg-background border border-border rounded px-2 py-1 text-foreground"
          >
            <option value="modified">Last Modified</option>
            <option value="created">Date Created</option>
            <option value="title">Title A-Z</option>
          </select>
          
          <Button
            variant="ghost"
            size="sm"
            iconName="Filter"
            iconSize={16}
          >
            Filter
          </Button>
        </div>
      </div>
      {/* Notes List */}
      <div className="flex-1 overflow-y-auto">
        {/* Pinned Notes */}
        {pinnedNotes?.length > 0 && (
          <div className="p-4">
            <div className="flex items-center space-x-2 mb-3">
              <Icon name="Pin" size={14} className="text-muted-foreground" />
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Pinned
              </span>
            </div>
            <div className="space-y-2">
              {pinnedNotes?.map((note) => (
                <div
                  key={note?.id}
                  onClick={() => handleNoteSelect(note?.id)}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                    selectedNoteId === note?.id
                      ? 'bg-primary/10 border-primary' :'bg-card border-border hover:bg-muted'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium text-sm text-foreground line-clamp-1">
                      {note?.title}
                    </h3>
                    <div className="flex items-center space-x-1 ml-2">
                      {note?.isEncrypted && (
                        <Icon name="Lock" size={12} className="text-warning" />
                      )}
                      <Icon name="Pin" size={12} className="text-primary" />
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                    {note?.preview}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {note?.tags?.slice(0, 2)?.map((tag) => (
                        <span
                          key={tag}
                          className="px-1.5 py-0.5 bg-muted text-xs rounded text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground font-mono">
                      {formatDate(note?.lastModified)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Regular Notes */}
        {regularNotes?.length > 0 && (
          <div className="p-4">
            {pinnedNotes?.length > 0 && (
              <div className="flex items-center space-x-2 mb-3">
                <Icon name="FileText" size={14} className="text-muted-foreground" />
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  All Notes
                </span>
              </div>
            )}
            <div className="space-y-2">
              {regularNotes?.map((note) => (
                <div
                  key={note?.id}
                  onClick={() => handleNoteSelect(note?.id)}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                    selectedNoteId === note?.id
                      ? 'bg-primary/10 border-primary' :'bg-card border-border hover:bg-muted'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium text-sm text-foreground line-clamp-1">
                      {note?.title}
                    </h3>
                    {note?.isEncrypted && (
                      <Icon name="Lock" size={12} className="text-warning ml-2" />
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                    {note?.preview}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {note?.tags?.slice(0, 2)?.map((tag) => (
                        <span
                          key={tag}
                          className="px-1.5 py-0.5 bg-muted text-xs rounded text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground font-mono">
                      {formatDate(note?.lastModified)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {filteredNotes?.length === 0 && (
          <div className="flex flex-col items-center justify-center h-64 text-center p-4">
            <Icon name="FileText" size={48} className="text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">
              {searchQuery ? 'No notes found' : 'No notes yet'}
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              {searchQuery 
                ? 'Try adjusting your search terms' :'Create your first note to get started'
              }
            </p>
            <Button
              variant="outline"
              iconName="Plus"
              iconPosition="left"
              iconSize={16}
              onClick={handleCreateNote}
            >
              Create Note
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotesListSidebar;