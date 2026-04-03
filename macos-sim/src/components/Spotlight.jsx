import React, { useState, useEffect, useRef } from 'react';
import { useOS } from '../context/OSContext';

const Spotlight = ({ onClose }) => {
  const { isDarkMode, launchApp, windows } = useOS();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  const spotlightItems = [
    { id: 'finder', label: 'Finder', icon: '📁', type: 'App', action: () => launchApp('finder') },
    { id: 'textedit', label: 'TextEdit', icon: '📝', type: 'App', action: () => launchApp('textedit') },
    { id: 'terminal', label: 'Terminal', icon: '💻', type: 'App', action: () => launchApp('terminal') },
    { id: 'browser', label: 'Browser', icon: '🌐', type: 'App', action: () => launchApp('browser') },
    { id: 'ai-assistant', label: 'AI Assistant', icon: '🤖', type: 'App', action: () => launchApp('ai-assistant') },
    { id: 'settings', label: 'Settings', icon: '⚙️', type: 'App', action: () => launchApp('settings') },
  ];

  const filteredItems = spotlightItems.filter(item =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
      if (e.key === 'Enter' && filteredItems.length > 0) {
        filteredItems[0].action();
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [filteredItems, onClose]);

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-start justify-center pt-24"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />
      
      {/* Search Box */}
      <div 
        className={`relative w-full max-w-xl mx-4 rounded-xl shadow-2xl overflow-hidden animate-scale-in
          ${isDarkMode ? 'bg-gray-800/95' : 'bg-white/95'}
          backdrop-blur-xl`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-200 dark:border-gray-700">
          <svg className="w-5 h-5 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search apps, files, and more..."
            className={`flex-1 bg-transparent outline-none text-lg
              ${isDarkMode ? 'text-white placeholder-gray-500' : 'text-gray-900 placeholder-gray-400'}`}
          />
          <kbd className={`px-2 py-1 text-xs rounded ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
            ⏎
          </kbd>
        </div>

        {/* Results */}
        {query && (
          <div className="max-h-80 overflow-y-auto py-2">
            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    item.action();
                    onClose();
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-2 transition-colors
                    ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-blue-50'}`}
                >
                  <span className="text-2xl">{item.icon}</span>
                  <div className="text-left">
                    <div className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      {item.label}
                    </div>
                    <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {item.type}
                    </div>
                  </div>
                </button>
              ))
            ) : (
              <div className={`px-4 py-8 text-center ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                No results found for "{query}"
              </div>
            )}
          </div>
        )}

        {!query && (
          <div className={`px-4 py-8 text-center ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            <p className="text-sm">Type to search for apps and files</p>
            <p className="text-xs mt-2 opacity-70">Press ⌘+Space to close</p>
          </div>
        )}

        {/* Quick Tips */}
        <div className={`px-4 py-3 border-t ${isDarkMode ? 'border-gray-700 bg-gray-900/50' : 'border-gray-200 bg-gray-50'}`}>
          <div className="flex items-center gap-4 text-xs opacity-70">
            <span>⌘+Space to toggle</span>
            <span>↑↓ to navigate</span>
            <span>⏎ to open</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Spotlight;
