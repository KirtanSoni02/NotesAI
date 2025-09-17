import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../../components/ui/Header';
import NotesListSidebar from '../../components/ui/NotesListSidebar';

import RichTextEditor from './components/RichTextEditor';
import NoteHeader from './components/NoteHeader';
import AIFeaturesPanel from './components/AIFeaturesPanel';
import SearchBar from './components/SearchBar';
import { useToast } from './components/ToastNotification';

const NotesDashboard = () => {
  const [selectedNoteId, setSelectedNoteId] = useState('note-1');
  const [currentNote, setCurrentNote] = useState(null);
  const [isLeftSidebarCollapsed, setIsLeftSidebarCollapsed] = useState(false);
  const [isRightPanelCollapsed, setIsRightPanelCollapsed] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { showToast, ToastContainer } = useToast();

  // Mock notes data
  const [notes, setNotes] = useState([
    {
      id: 'note-1',
      title: 'Project Planning Notes',
      content: `<h2>Q4 Project Planning</h2>
      <p>Key objectives for Q4 including <strong>AI integration</strong> roadmap and team collaboration improvements.</p>
      <p>Focus areas:</p>
      <ul>
        <li>Machine learning model deployment</li>
        <li>User interface enhancements</li>
        <li>Performance optimization</li>
      </ul>
      <p>The <em>transformer architectures</em> will play a crucial role in our AI strategy, enabling better natural language processing capabilities.</p>`,
      lastModified: '2025-09-17T05:30:00',
      isPinned: true,
      isEncrypted: false,
      tags: ['work', 'planning', 'AI']
    },
    {
      id: 'note-2',
      title: 'Research: Machine Learning Trends',
      content: `<h2>Latest ML Developments</h2>
      <p>Recent developments in <strong>transformer architectures</strong> and their applications in various domains.</p>
      <p>Key findings:</p>
      <ul>
        <li>Improved attention mechanisms</li>
        <li>Better context understanding</li>
        <li>Enhanced productivity in content generation</li>
      </ul>`,
      lastModified: '2025-09-17T04:15:00',
      isPinned: false,
      isEncrypted: true,
      tags: ['research', 'ml', 'technology']
    },
    {
      id: 'note-3',
      title: 'Meeting Notes - Team Sync',
      content: `<h2>Weekly Team Synchronization</h2>
      <p>Discussion points from weekly team meeting focused on <strong>productivity</strong> improvements.</p>
      <p>Action items:</p>
      <ul>
        <li>Review current workflows</li>
        <li>Implement new collaboration tools</li>
        <li>Schedule training sessions</li>
      </ul>`,
      lastModified: '2025-09-16T16:45:00',
      isPinned: false,
      isEncrypted: false,
      tags: ['meetings', 'team']
    }
  ]);

  useEffect(() => {
    // Load selected note
    const note = notes?.find(n => n?.id === selectedNoteId);
    setCurrentNote(note || null);
    setHasUnsavedChanges(false);
  }, [selectedNoteId, notes]);

  useEffect(() => {
    // Load preferences from localStorage
    const savedLeftCollapsed = localStorage.getItem('leftSidebarCollapsed') === 'true';
    const savedRightCollapsed = localStorage.getItem('rightPanelCollapsed') === 'true';
    const savedNoteId = localStorage.getItem('lastOpenedNote');
    
    setIsLeftSidebarCollapsed(savedLeftCollapsed);
    setIsRightPanelCollapsed(savedRightCollapsed);
    
    if (savedNoteId && notes?.find(n => n?.id === savedNoteId)) {
      setSelectedNoteId(savedNoteId);
    }
  }, []);

  const handleNoteContentChange = (content) => {
    if (currentNote) {
      setCurrentNote(prev => ({ ...prev, content }));
      setHasUnsavedChanges(true);
    }
  };

  const handleNoteTitleChange = (title) => {
    if (currentNote) {
      setCurrentNote(prev => ({ ...prev, title }));
      setHasUnsavedChanges(true);
    }
  };

  const handleSaveNote = () => {
    if (currentNote && hasUnsavedChanges) {
      const updatedNotes = notes?.map(note =>
        note?.id === currentNote?.id
          ? { ...currentNote, lastModified: new Date()?.toISOString() }
          : note
      );
      setNotes(updatedNotes);
      setHasUnsavedChanges(false);
      localStorage.setItem('lastOpenedNote', currentNote?.id);
      showToast('Note saved successfully', 'success');
    }
  };

  const handleDeleteNote = () => {
    if (currentNote) {
      const updatedNotes = notes?.filter(note => note?.id !== currentNote?.id);
      setNotes(updatedNotes);
      
      // Select first available note or create new one
      const nextNote = updatedNotes?.[0];
      if (nextNote) {
        setSelectedNoteId(nextNote?.id);
      } else {
        setCurrentNote(null);
        setSelectedNoteId('');
      }
      
      showToast('Note deleted successfully', 'success');
    }
  };

  const handlePinNote = () => {
    if (currentNote) {
      const updatedNote = { ...currentNote, isPinned: !currentNote?.isPinned };
      const updatedNotes = notes?.map(note =>
        note?.id === currentNote?.id ? updatedNote : note
      );
      setNotes(updatedNotes);
      setCurrentNote(updatedNote);
      
      showToast(
        updatedNote?.isPinned ? 'Note pinned' : 'Note unpinned',
        'info'
      );
    }
  };

  const handleEncryptNote = () => {
    if (currentNote) {
      const updatedNote = { ...currentNote, isEncrypted: !currentNote?.isEncrypted };
      const updatedNotes = notes?.map(note =>
        note?.id === currentNote?.id ? updatedNote : note
      );
      setNotes(updatedNotes);
      setCurrentNote(updatedNote);
      
      showToast(
        updatedNote?.isEncrypted ? 'Note encrypted' : 'Note decrypted',
        'success'
      );
    }
  };

  const handleLeftSidebarToggle = () => {
    const newState = !isLeftSidebarCollapsed;
    setIsLeftSidebarCollapsed(newState);
    localStorage.setItem('leftSidebarCollapsed', newState?.toString());
  };

  const handleRightPanelToggle = () => {
    const newState = !isRightPanelCollapsed;
    setIsRightPanelCollapsed(newState);
    localStorage.setItem('rightPanelCollapsed', newState?.toString());
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  // Auto-save functionality
  useEffect(() => {
    if (hasUnsavedChanges) {
      const autoSaveTimer = setTimeout(() => {
        handleSaveNote();
      }, 5000); // Auto-save after 5 seconds of inactivity

      return () => clearTimeout(autoSaveTimer);
    }
  }, [hasUnsavedChanges, currentNote]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e?.ctrlKey || e?.metaKey) {
        switch (e?.key) {
          case 's':
            e?.preventDefault();
            handleSaveNote();
            break;
          case 'n':
            e?.preventDefault();
            // Create new note logic would go here
            showToast('New note created', 'info');
            break;
          case 'f':
            e?.preventDefault();
            // Focus search would go here
            break;
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [currentNote, hasUnsavedChanges]);

  const getMainContentMargin = () => {
    const leftMargin = isLeftSidebarCollapsed ? 'ml-16' : 'ml-320';
    const rightMargin = isRightPanelCollapsed ? 'mr-16' : 'mr-80';
    return `${leftMargin} ${rightMargin}`;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Theme Toggle */}
      
      {/* Search Bar */}
      <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-30">
        <SearchBar onSearch={handleSearch} />
      </div>
      {/* Left Sidebar - Notes List */}
      <NotesListSidebar
        isCollapsed={isLeftSidebarCollapsed}
        onToggleCollapse={handleLeftSidebarToggle}
      />
      {/* Right Panel - AI Features */}
      <AIFeaturesPanel
        noteContent={currentNote?.content || ''}
        isCollapsed={isRightPanelCollapsed}
        onToggleCollapse={handleRightPanelToggle}
      />
      {/* Main Content Area */}
      <motion.main
        className={`pt-16 transition-all duration-300 ${getMainContentMargin()}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="p-6">
          {currentNote ? (
            <div className="space-y-6">
              {/* Note Header */}
              <NoteHeader
                noteTitle={currentNote?.title}
                onTitleChange={handleNoteTitleChange}
                onSave={handleSaveNote}
                onDelete={handleDeleteNote}
                onPin={handlePinNote}
                onEncrypt={handleEncryptNote}
                isPinned={currentNote?.isPinned}
                isEncrypted={currentNote?.isEncrypted}
                hasChanges={hasUnsavedChanges}
                lastSaved={currentNote?.lastModified}
              />

              {/* Rich Text Editor */}
              <RichTextEditor
                content={currentNote?.content}
                onChange={handleNoteContentChange}
                onSave={handleSaveNote}
                isEncrypted={currentNote?.isEncrypted}
              />
            </div>
          ) : (
            /* Empty State */
            (<div className="flex items-center justify-center h-96">
              <div className="text-center">
                <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg
                    className="w-12 h-12 text-muted-foreground"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <h2 className="text-2xl font-semibold text-foreground mb-2">
                  Welcome to NotesAI Pro
                </h2>
                <p className="text-muted-foreground mb-6 max-w-md">
                  Select a note from the sidebar to start editing, or create a new note to begin your productivity journey.
                </p>
                <div className="flex items-center justify-center space-x-3">
                  <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                    Create New Note
                  </button>
                  <button className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-muted transition-colors">
                    Import Notes
                  </button>
                </div>
              </div>
            </div>)
          )}
        </div>
      </motion.main>
      {/* Toast Notifications */}
      <ToastContainer />
    </div>
  );
};

export default NotesDashboard;