import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../../components/ui/Header';
import NotesListSidebar from '../../components/ui/NotesListSidebar';
import NoteHeader from './components/NoteHeader';
import UnlockForm from './components/UnlockForm';
import SecurityInfo from './components/SecurityInfo';
import LoadingOverlay from './components/LoadingOverlay';

const EncryptedNoteUnlock = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [attempts, setAttempts] = useState(0);

  // Get note data from navigation state or use default
  const noteData = location?.state?.note || {
    id: 'encrypted-note-1',
    title: 'Personal Journal Entry',
    isEncrypted: true,
    lastModified: '2025-09-17T05:30:00'
  };

  // Mock encrypted notes data
  const mockCredentials = {
    'encrypted-note-1': 'secure123',
    'encrypted-note-2': 'mypassword',
    'encrypted-note-3': 'notebook2024'
  };

  useEffect(() => {
    // Auto-focus on password input when component mounts
    const timer = setTimeout(() => {
      const passwordInput = document.querySelector('input[type="password"]');
      if (passwordInput) {
        passwordInput?.focus();
      }
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const handleUnlock = async (password) => {
    setIsLoading(true);

    try {
      // Simulate decryption process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Check against mock credentials
      const correctPassword = mockCredentials?.[noteData?.id];
      
      if (password === correctPassword) {
        // Successful unlock - navigate to dashboard with unlocked note
        navigate('/notes-dashboard', {
          state: {
            unlockedNote: {
              ...noteData,
              isUnlocked: true,
              content: `# ${noteData?.title}\n\nThis is the decrypted content of your secure note. You can now edit and modify this content as needed.\n\n## Key Points\n- Your note has been successfully unlocked\n- All formatting and content is preserved\n- Changes will be automatically encrypted when saved\n\n**Last modified:** ${new Date(noteData.lastModified)?.toLocaleString()}`
            }
          }
        });
        return true;
      } else {
        return false;
      }
    } catch (error) {
      console.error('Unlock error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/notes-dashboard');
  };

  const handleToggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const isLocked = attempts >= 3;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <NotesListSidebar 
          isCollapsed={sidebarCollapsed}
          onToggleCollapse={handleToggleSidebar}
        />
        
        {/* Main Content */}
        <div className={`flex-1 transition-all duration-300 ${
          sidebarCollapsed ? 'ml-16' : 'ml-320'
        } mt-16`}>
          <div className="min-h-screen bg-surface">
            {/* Content Container */}
            <div className="flex items-center justify-center min-h-screen p-8">
              <div className="w-full max-w-lg">
                <NoteHeader 
                  noteTitle={noteData?.title}
                  isLocked={isLocked}
                />

                <div className="bg-card border border-border rounded-lg workspace-shadow p-8">
                  <UnlockForm
                    noteTitle={noteData?.title}
                    onUnlock={handleUnlock}
                    onCancel={handleCancel}
                    isLoading={isLoading}
                  />
                </div>

                <div className="mt-6">
                  <SecurityInfo />
                </div>

                {/* Note Info */}
                <div className="mt-6 p-4 bg-muted/30 border border-border rounded-lg">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <span className="text-muted-foreground">Note ID:</span>
                      <span className="font-mono text-foreground">{noteData?.id}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-muted-foreground">Last Modified:</span>
                      <span className="text-foreground">
                        {new Date(noteData.lastModified)?.toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <LoadingOverlay 
        isVisible={isLoading}
        message="Decrypting your note..."
      />
    </div>
  );
};

export default EncryptedNoteUnlock;