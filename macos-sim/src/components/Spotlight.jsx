import { useState } from 'react';
import { useOS } from '../context/OSContext';

export function Spotlight() {
  const { spotlightOpen, spotlightQuery, setSpotlightQuery, toggleSpotlight, openWindow, availableApps } = useOS();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useState(null);

  // Search results
  const getSearchResults = () => {
    if (!spotlightQuery.trim()) return [];
    
    const query = spotlightQuery.toLowerCase();
    const results = [];

    // Search apps
    availableApps.forEach(app => {
      if (app.name.toLowerCase().includes(query)) {
        results.push({ type: 'app', ...app });
      }
    });

    // Search files (simplified)
    const searchFiles = (folder, path = '') => {
      if (folder.children) {
        folder.children.forEach(item => {
          const itemPath = `${path}/${folder.name}`;
          if (item.name.toLowerCase().includes(query)) {
            results.push({ 
              type: 'file', 
              name: item.name, 
              path: itemPath,
              icon: item.type === 'folder' ? '📁' : '📄'
            });
          }
          if (item.type === 'folder') {
            searchFiles(item, itemPath);
          }
        });
      }
    };

    searchFiles(useOS.getState().fileSystem);

    return results.slice(0, 10);
  };

  const results = getSearchResults();

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => Math.min(prev + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter' && results[selectedIndex]) {
      const result = results[selectedIndex];
      if (result.type === 'app') {
        openWindow(result.id);
      }
      toggleSpotlight();
    } else if (e.key === 'Escape') {
      toggleSpotlight();
    }
  };

  if (!spotlightOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-32">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={toggleSpotlight}
      ></div>

      {/* Search box */}
      <div className="relative w-full max-w-xl mx-4 animate-window-open">
        <div className="glass rounded-xl shadow-2xl overflow-hidden">
          {/* Search input */}
          <div className="flex items-center px-4 py-3 border-b border-gray-300 dark:border-gray-600">
            <span className="text-2xl mr-3">🔍</span>
            <input
              ref={inputRef}
              type="text"
              value={spotlightQuery}
              onChange={(e) => {
                setSpotlightQuery(e.target.value);
                setSelectedIndex(0);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Search apps, files, and more..."
              className="flex-1 bg-transparent text-lg outline-none text-gray-800 dark:text-white placeholder-gray-500"
              autoFocus
            />
            {spotlightQuery && (
              <button
                onClick={() => setSpotlightQuery('')}
                className="ml-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              >
                ✕
              </button>
            )}
          </div>

          {/* Results */}
          {results.length > 0 && (
            <div className="max-h-96 overflow-y-auto py-2">
              {results.map((result, index) => (
                <button
                  key={`${result.type}-${result.id || result.name}`}
                  onClick={() => {
                    if (result.type === 'app') {
                      openWindow(result.id);
                    }
                    toggleSpotlight();
                  }}
                  className={`w-full px-4 py-3 flex items-center space-x-3 transition-colors ${
                    index === selectedIndex
                      ? 'bg-blue-500 text-white'
                      : 'hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  <span className="text-2xl">{result.icon || result.icon}</span>
                  <div className="text-left">
                    <div className="font-medium">{result.name || result.title}</div>
                    <div className={`text-xs ${
                      index === selectedIndex ? 'text-blue-100' : 'text-gray-500'
                    }`}>
                      {result.type === 'app' ? 'Application' : result.path}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* No results */}
          {spotlightQuery && results.length === 0 && (
            <div className="px-4 py-8 text-center text-gray-500">
              No results found for "{spotlightQuery}"
            </div>
          )}

          {/* Empty state */}
          {!spotlightQuery && (
            <div className="px-4 py-8 text-center text-gray-500">
              <div className="text-4xl mb-2">🔍</div>
              <div>Search for apps, files, and more</div>
              <div className="text-xs mt-2">Press ⌘+Space to open Spotlight</div>
            </div>
          )}

          {/* Quick actions */}
          <div className="border-t border-gray-300 dark:border-gray-600 px-4 py-2">
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>Navigate with ↑↓</span>
              <span>Press Enter to open</span>
              <span>Esc to close</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
