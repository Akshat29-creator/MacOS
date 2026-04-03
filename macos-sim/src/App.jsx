import React, { useState, useEffect, useCallback } from 'react';
import { OSProvider, useOS } from './context/OSContext';
import MenuBar from './components/MenuBar';
import Dock from './components/Dock';
import Window from './components/Window';
import Spotlight from './components/Spotlight';
import Finder from './apps/Finder';
import TextEdit from './apps/TextEdit';
import Terminal from './apps/Terminal';
import Settings from './apps/Settings';
import Browser from './apps/Browser';
import AIAssistant from './apps/AIAssistant';

const Desktop = () => {
  const { 
    windows, 
    activeWindowId, 
    focusedWindowId,
    isDarkMode, 
    showSpotlight,
    desktopIcons,
    activateWindow,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    updateWindowPosition,
    updateWindowSize,
    focusWindow,
    toggleSpotlight 
  } = useOS();

  const [selectedIcon, setSelectedIcon] = useState(null);
  const [doubleClickTimer, setDoubleClickTimer] = useState(null);

  const handleIconClick = (icon) => {
    setSelectedIcon(icon.id);
    
    if (doubleClickTimer) {
      clearTimeout(doubleClickTimer);
      setDoubleClickTimer(null);
      // Double click - launch app
      if (icon.app) {
        const existingWindow = windows.find(w => w.appId === icon.app && w.isMinimized);
        if (existingWindow) {
          activateWindow(existingWindow.id);
        } else {
          // App will be launched by Dock component
        }
      }
    } else {
      const timer = setTimeout(() => {
        setDoubleClickTimer(null);
      }, 300);
      setDoubleClickTimer(timer);
    }
  };

  const handleIconDoubleClick = (icon) => {
    if (icon.app) {
      const existingWindow = windows.find(w => w.appId === icon.app);
      if (existingWindow) {
        if (existingWindow.isMinimized) {
          activateWindow(existingWindow.id);
        } else {
          focusWindow(existingWindow.id);
        }
      }
    }
  };

  return (
    <div className={`desktop w-full h-full overflow-hidden relative ${isDarkMode ? 'dark' : ''}`}>
      {/* Wallpaper */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-all duration-500"
        style={{
          background: isDarkMode 
            ? 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)'
            : 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)'
        }}
      />
      
      {/* Desktop Icons Grid */}
      <div className="absolute top-10 left-4 flex flex-col gap-4 z-0">
        {desktopIcons.map((icon) => (
          <div
            key={icon.id}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg cursor-pointer transition-all duration-200 w-24
              ${selectedIcon === icon.id 
                ? 'bg-white/20 backdrop-blur-sm' 
                : 'hover:bg-white/10'
              }`}
            onClick={() => handleIconClick(icon)}
            onDoubleClick={() => handleIconDoubleClick(icon)}
          >
            <div className="text-5xl drop-shadow-lg">{icon.icon}</div>
            <span className="text-white text-xs font-medium text-center drop-shadow-md line-clamp-2">
              {icon.label}
            </span>
          </div>
        ))}
      </div>

      {/* Windows */}
      {windows.map((window) => (
        <Window
          key={window.id}
          window={window}
          isActive={activeWindowId === window.id}
          isFocused={focusedWindowId === window.id}
          onClose={() => closeWindow(window.id)}
          onMinimize={() => minimizeWindow(window.id)}
          onMaximize={() => maximizeWindow(window.id)}
          onFocus={() => focusWindow(window.id)}
          onPositionChange={(x, y) => updateWindowPosition(window.id, x, y)}
          onSizeChange={(w, h) => updateWindowSize(window.id, w, h)}
        >
          {window.appId === 'finder' && <Finder />}
          {window.appId === 'terminal' && <Terminal />}
          {window.appId === 'textedit' && <TextEdit />}
          {window.appId === 'settings' && <Settings />}
          {window.appId === 'browser' && <Browser />}
          {window.appId === 'ai-assistant' && <AIAssistant />}
        </Window>
      ))}

      {/* Spotlight Search */}
      {showSpotlight && <Spotlight onClose={toggleSpotlight} />}

      {/* Menu Bar */}
      <MenuBar />

      {/* Dock */}
      <Dock />
    </div>
  );
};

function App() {
  return (
    <OSProvider>
      <Desktop />
    </OSProvider>
  );
}

export default App;
