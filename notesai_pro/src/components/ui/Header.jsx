import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);

  const toggleMoreMenu = () => {
    setIsMoreMenuOpen(!isMoreMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-background border-b border-border z-20 h-16">
      <div className="flex items-center justify-between h-full px-6">
        {/* Logo Section */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
            <Icon name="FileText" size={20} color="white" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-lg font-semibold text-foreground">NotesAI Pro</h1>
          </div>
        </div>

        {/* Primary Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          <Button
            variant="ghost"
            className="text-sm font-medium text-foreground hover:text"
            iconName="Home"
            iconPosition="left"
            iconSize={16}
          >
            Dashboard
          </Button>
          
          <Button
            variant="ghost"
            className="text-sm font-medium text-foreground hover:text"
            iconName="Search"
            iconPosition="left"
            iconSize={16}
          >
            Search
          </Button>
          
          <Button
            variant="ghost"
            className="text-sm font-medium text-foreground hover:text"
            iconName="Brain"
            iconPosition="left"
            iconSize={16}
          >
            AI Insights
          </Button>
          
          <Button
            variant="ghost"
            className="text-sm font-medium text-foreground hover:text"
            iconName="Shield"
            iconPosition="left"
            iconSize={16}
          >
            Security
          </Button>

          {/* More Menu */}
          <div className="relative">
            <Button
              variant="ghost"
              className="text-sm font-medium text-foreground hover:text"
              iconName="MoreHorizontal"
              iconPosition="left"
              iconSize={16}
              onClick={toggleMoreMenu}
            >
              More
            </Button>
            
            {isMoreMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-popover border border-border rounded-md shadow-modal z-[300]">
                <div className="py-1">
                  <button className="flex items-center w-full px-3 py-2 text-sm text-foreground hover:bg-muted">
                    <Icon name="Settings" size={16} className="mr-2" />
                    Settings
                  </button>
                  <button className="flex items-center w-full px-3 py-2 text-sm text-foreground hover:bg-muted">
                    <Icon name="HelpCircle" size={16} className="mr-2" />
                    Help & Support
                  </button>
                  <button className="flex items-center w-full px-3 py-2 text-sm text-foreground hover:bg-muted">
                    <Icon name="Download" size={16} className="mr-2" />
                    Export Notes
                  </button>
                  <div className="border-t border-border my-1"></div>
                  <button className="flex items-center w-full px-3 py-2 text-sm text-foreground hover:bg-muted">
                    <Icon name="User" size={16} className="mr-2" />
                    Account
                  </button>
                  <button className="flex items-center w-full px-3 py-2 text-sm text-error hover:bg-muted">
                    <Icon name="LogOut" size={16} className="mr-2" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <Button
            variant="ghost"
            size="icon"
            iconName="Menu"
            iconSize={20}
            onClick={toggleMoreMenu}
          />
        </div>

        {/* Mobile Menu Overlay */}
        {isMoreMenuOpen && (
          <div className="md:hidden fixed inset-0 top-16 bg-background border-t border-border z-150">
            <div className="p-4 space-y-2">
              <Button
                variant="ghost"
                fullWidth
                className="justify-start text-foreground"
                iconName="Home"
                iconPosition="left"
                iconSize={16}
              >
                Dashboard
              </Button>
              
              <Button
                variant="ghost"
                fullWidth
                className="justify-start text-foreground"
                iconName="Search"
                iconPosition="left"
                iconSize={16}
              >
                Search
              </Button>
              
              <Button
                variant="ghost"
                fullWidth
                className="justify-start text-foreground"
                iconName="Brain"
                iconPosition="left"
                iconSize={16}
              >
                AI Insights
              </Button>
              
              <Button
                variant="ghost"
                fullWidth
                className="justify-start text-foreground"
                iconName="Shield"
                iconPosition="left"
                iconSize={16}
              >
                Security
              </Button>

              <div className="border-t border-border my-4"></div>
              
              <Button
                variant="ghost"
                fullWidth
                className="justify-start text-foreground"
                iconName="Settings"
                iconPosition="left"
                iconSize={16}
              >
                Settings
              </Button>
              
              <Button
                variant="ghost"
                fullWidth
                className="justify-start text-foreground"
                iconName="HelpCircle"
                iconPosition="left"
                iconSize={16}
              >
                Help & Support
              </Button>
              
              <Button
                variant="ghost"
                fullWidth
                className="justify-start text-foreground"
                iconName="Download"
                iconPosition="left"
                iconSize={16}
              >
                Export Notes
              </Button>
              
              <div className="border-t border-border my-4"></div>
              
              <Button
                variant="ghost"
                fullWidth
                className="justify-start text-foreground"
                iconName="User"
                iconPosition="left"
                iconSize={16}
              >
                Account
              </Button>
              
              <Button
                variant="ghost"
                fullWidth
                className="justify-start text-error"
                iconName="LogOut"
                iconPosition="left"
                iconSize={16}
              >
                Sign Out
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Overlay to close mobile menu */}
      {isMoreMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-20 z-10"
          onClick={() => setIsMoreMenuOpen(false)}
        />
      )}
    </header>
  );
};

export default Header;