'use client';

import { useState } from 'react';
import { Menu, Plus, MessageSquare, Image, Search, Settings, LogOut, ChevronDown, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SidebarProps {
  isOpen: boolean;
  onToggle: (open: boolean) => void;
}

export function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const [showSettings, setShowSettings] = useState(false);
  const [isExpanded, setIsExpanded] = useState(isOpen);

  const handleToggle = () => {
    const newState = !isExpanded;
    setIsExpanded(newState);
    onToggle(newState);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={handleToggle}
        className="fixed top-4 left-4 z-50 md:hidden p-2 rounded-lg hover:bg-secondary/50 transition-colors"
        aria-label="Toggle sidebar"
      >
        <Menu className="w-5 h-5 text-foreground" />
      </button>

      {/* Sidebar Overlay */}
      {isExpanded && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => handleToggle()}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-sidebar border-r border-sidebar-border flex flex-col transition-transform duration-300 z-40 ${
          isExpanded ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        } md:translate-x-0`}
      >
        {/* Logo Section */}
        <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-sidebar-primary to-sidebar-accent rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-sidebar-primary-foreground" />
            </div>
            <span className="font-bold text-foreground hidden sm:inline">WriteAI</span>
          </div>
          <button
            onClick={() => handleToggle()}
            className="md:hidden p-1"
            aria-label="Close sidebar"
          >
            <Menu className="w-5 h-5 text-foreground" />
          </button>
        </div>

        {/* New Chat Button */}
        <div className="p-4 border-b border-sidebar-border">
          <Button
            className="w-full bg-sidebar-primary hover:bg-sidebar-primary/90 text-sidebar-primary-foreground gap-2 rounded-lg"
            onClick={() => console.log('New chat')}
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">New chat</span>
          </Button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          <div className="space-y-2">
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-sidebar-accent/20 transition-colors text-sidebar-foreground text-sm">
              <MessageSquare className="w-5 h-5 flex-shrink-0" />
              <span className="hidden sm:inline">Chat</span>
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-sidebar-accent/20 transition-colors text-sidebar-foreground text-sm">
              <Image className="w-5 h-5 flex-shrink-0" />
              <span className="hidden sm:inline">Images</span>
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-sidebar-accent/20 transition-colors text-sidebar-foreground text-sm">
              <Search className="w-5 h-5 flex-shrink-0" />
              <span className="hidden sm:inline">Search</span>
            </button>
          </div>

          {/* Divider */}
          <div className="h-px bg-sidebar-border my-4" />

          {/* Chat History Section */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-sidebar-foreground/60 px-3 uppercase">History</p>
            <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-sidebar-accent/20 transition-colors text-sidebar-foreground text-sm truncate">
              Writing tips and tricks
            </button>
            <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-sidebar-accent/20 transition-colors text-sidebar-foreground text-sm truncate">
              Content calendar planning
            </button>
            <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-sidebar-accent/20 transition-colors text-sidebar-foreground text-sm truncate">
              Email campaigns
            </button>
          </div>
        </nav>

        {/* Settings Section */}
        <div className="border-t border-sidebar-border p-4 space-y-2">
          {/* Account Info */}
          <div className="bg-sidebar-accent/10 rounded-lg p-3 mb-3">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="w-full flex items-center justify-between"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sidebar-primary to-sidebar-accent flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-sidebar-primary-foreground">JD</span>
                </div>
                <div className="hidden sm:block text-left min-w-0">
                  <p className="text-xs font-semibold text-sidebar-foreground truncate">John Doe</p>
                  <p className="text-xs text-sidebar-foreground/60 truncate">john@example.com</p>
                </div>
              </div>
              <ChevronDown className={`w-4 h-4 text-sidebar-foreground/60 flex-shrink-0 transition-transform ${showSettings ? 'rotate-180' : ''}`} />
            </button>

            {/* Account Settings Dropdown */}
            {showSettings && (
              <div className="mt-3 space-y-1 border-t border-sidebar-border/50 pt-3">
                <button className="w-full text-left px-3 py-2 rounded text-xs text-sidebar-foreground hover:bg-sidebar-accent/30 transition-colors flex items-center gap-2">
                  <Settings className="w-4 h-4" />
                  Settings
                </button>
                <button className="w-full text-left px-3 py-2 rounded text-xs text-sidebar-foreground hover:bg-sidebar-accent/30 transition-colors flex items-center gap-2">
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            )}
          </div>

          {/* Settings Button */}
          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-sidebar-accent/20 transition-colors text-sidebar-foreground text-sm">
            <Settings className="w-5 h-5 flex-shrink-0" />
            <span className="hidden sm:inline">Settings</span>
          </button>
        </div>
      </aside>

      {/* Main Content Offset */}
      <div className={`transition-all duration-300 ${isExpanded ? 'md:ml-64' : 'md:ml-64'}`} />
    </>
  );
}
