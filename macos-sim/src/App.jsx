import { useEffect, useCallback } from 'react';
import { OSProvider, useOS } from './context/OSContext';
import { MenuBar } from './components/MenuBar';
import { Dock } from './components/Dock';
import { Window } from './components/Window';
import { Spotlight } from './components/Spotlight';
import { Finder } from './apps/Finder';
import { Terminal } from './apps/Terminal';
import { TextEdit } from './apps/TextEdit';
import { Settings } from './apps/Settings';
import { Browser } from './apps/Browser';
import { AIAssistant } from './apps/AIAssistant';

// Map app IDs to components
const appComponents = {
  finder: Finder,
  terminal: Terminal,
  textedit: TextEdit,
  settings: Settings,
  browser: Browser,
  assistant: AIAssistant,
};

function Desktop() {
  const { 
    windows, 
    minimizedWindows, 
    activeWindowId, 
    bringToFront,
    toggleSpotlight,
    openWindow,
    darkMode 
  } = useOS();

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Cmd + Space for Spotlight
      if ((e.metaKey || e.ctrlKey) && e.code === 'Space') {
        e.preventDefault();
        toggleSpotlight();
      }
      
      // Cmd + Tab for app switching (simplified)
      if ((e.metaKey || e.ctrlKey) && e.code === 'Tab') {
        e.preventDefault();
        // Could implement app switcher here
      }
      
      // Cmd + Q to close active window
      if ((e.metaKey || e.ctrlKey) && e.code === 'KeyQ') {
        e.preventDefault();
        // Could implement quit functionality
      }
      
      // Cmd + W to close window
      if ((e.metaKey || e.ctrlKey) && e.code === 'KeyW') {
        e.preventDefault();
        // Could implement close window functionality
      }
      
      // Cmd + N for new window
      if ((e.metaKey || e.ctrlKey) && e.code === 'KeyN') {
        e.preventDefault();
        openWindow('finder');
      }
      
      // Escape to close spotlight
      if (e.key === 'Escape') {
        toggleSpotlight();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [toggleSpotlight, openWindow]);

  const getActiveAppContent = (window) => {
    const AppComponent = appComponents[window.appId];
    return AppComponent ? <AppComponent /> : null;
  };

  return (
    <div className={`h-screen w-screen overflow-hidden ${darkMode ? 'dark' : ''}`}>
      {/* Desktop Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          background: darkMode 
            ? 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)'
            : 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)'
        }}
        onClick={() => {
          // Click on desktop to deselect
        }}
      >
        {/* Desktop Icons (optional) */}
        <div className="absolute top-12 right-4 flex flex-col items-end space-y-4 p-4">
          <button 
            onDoubleClick={() => openWindow('finder')}
            className="flex flex-col items-center p-2 rounded hover:bg-white/20 transition-colors group"
          >
            <span className="text-4xl mb-1">📁</span>
            <span className="text-xs text-white drop-shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
              Documents
            </span>
          </button>
          <button 
            onDoubleClick={() => openWindow('settings')}
            className="flex flex-col items-center p-2 rounded hover:bg-white/20 transition-colors group"
          >
            <span className="text-4xl mb-1">⚙️</span>
            <span className="text-xs text-white drop-shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
              Settings
            </span>
          </button>
        </div>
      </div>

      {/* Menu Bar */}
      <MenuBar />

      {/* Windows */}
      {windows.filter(w => !w.isClosed).map((window) => (
        <Window key={window.id} window={window}>
          {getActiveAppContent(window)}
        </Window>
      ))}

      {/* Spotlight Search */}
      <Spotlight />

      {/* Dock */}
      <Dock />

      {/* Welcome hint */}
      {windows.length === 0 && (
        <div className="absolute bottom-32 left-1/2 transform -translate-x-1/2 text-center animate-pulse">
          <p className="text-white text-lg drop-shadow-lg">
            Click on an app icon in the Dock to get started!
          </p>
          <p className="text-white/80 text-sm mt-2 drop-shadow-lg">
            Press <kbd className="px-2 py-1 bg-white/20 rounded">⌘</kbd> + <kbd className="px-2 py-1 bg-white/20 rounded">Space</kbd> for Spotlight Search
          </p>
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <OSProvider>
      <Desktop />
    </OSProvider>
  );
}

export default App;
