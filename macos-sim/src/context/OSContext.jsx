import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const OSContext = createContext();

export const useOS = () => {
  const context = useContext(OSContext);
  if (!context) {
    throw new Error('useOS must be used within an OSProvider');
  }
  return context;
};

export const OSProvider = ({ children }) => {
  // Theme state
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('macos-dark-mode');
    return saved ? JSON.parse(saved) : false;
  });

  // Windows state
  const [windows, setWindows] = useState([]);
  const [activeWindowId, setActiveWindowId] = useState(null);
  const [focusedWindowId, setFocusedWindowId] = useState(null);
  const [nextZIndex, setNextZIndex] = useState(10);

  // Spotlight state
  const [showSpotlight, setShowSpotlight] = useState(false);

  // Desktop icons
  const desktopIcons = [
    { id: 'my-computer', label: 'My Computer', icon: '🖥️', app: 'finder' },
    { id: 'documents', label: 'Documents', icon: '📁', app: 'finder' },
    { id: 'downloads', label: 'Downloads', icon: '📥', app: 'finder' },
    { id: 'trash', label: 'Trash', icon: '🗑️', app: null },
  ];

  // App definitions
  const apps = {
    finder: { title: 'Finder', defaultWidth: 800, defaultHeight: 500 },
    textedit: { title: 'TextEdit', defaultWidth: 600, defaultHeight: 400 },
    terminal: { title: 'Terminal', defaultWidth: 700, defaultHeight: 450 },
    settings: { title: 'Settings', defaultWidth: 700, defaultHeight: 500 },
    browser: { title: 'Browser', defaultWidth: 900, defaultHeight: 600 },
    'ai-assistant': { title: 'AI Assistant', defaultWidth: 500, defaultHeight: 600 },
  };

  // Persist dark mode
  useEffect(() => {
    localStorage.setItem('macos-dark-mode', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Cmd+Space for Spotlight
      if ((e.metaKey || e.ctrlKey) && e.code === 'Space') {
        e.preventDefault();
        setShowSpotlight(prev => !prev);
      }
      
      // Cmd+W to close active window
      if ((e.metaKey || e.ctrlKey) && e.code === 'KeyW') {
        e.preventDefault();
        if (activeWindowId) {
          closeWindow(activeWindowId);
        }
      }

      // Cmd+M to minimize
      if ((e.metaKey || e.ctrlKey) && e.code === 'KeyM') {
        e.preventDefault();
        if (activeWindowId) {
          minimizeWindow(activeWindowId);
        }
      }

      // Escape to close spotlight
      if (e.key === 'Escape' && showSpotlight) {
        setShowSpotlight(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeWindowId, showSpotlight]);

  const toggleDarkMode = useCallback(() => {
    setIsDarkMode(prev => !prev);
  }, []);

  const launchApp = useCallback((appId) => {
    const app = apps[appId];
    if (!app) return;

    // Check if app is already open
    const existingWindow = windows.find(w => w.appId === appId);
    if (existingWindow) {
      if (existingWindow.isMinimized) {
        // Restore minimized window
        setWindows(prev => prev.map(w => 
          w.id === existingWindow.id 
            ? { ...w, isMinimized: false, zIndex: nextZIndex }
            : w
        ));
        setActiveWindowId(existingWindow.id);
        setFocusedWindowId(existingWindow.id);
        setNextZIndex(prev => prev + 1);
      } else {
        // Focus existing window
        setActiveWindowId(existingWindow.id);
        setFocusedWindowId(existingWindow.id);
        setWindows(prev => prev.map(w => 
          w.id === existingWindow.id 
            ? { ...w, zIndex: nextZIndex }
            : w
        ));
        setNextZIndex(prev => prev + 1);
      }
      return;
    }

    // Create new window with random offset
    const offset = windows.length * 30;
    const newWindow = {
      id: Date.now().toString(),
      appId,
      title: app.title,
      x: 100 + offset,
      y: 50 + offset,
      width: app.defaultWidth,
      height: app.defaultHeight,
      zIndex: nextZIndex,
      isMinimized: false,
      isMaximized: false,
      prevState: null,
    };

    setWindows(prev => [...prev, newWindow]);
    setActiveWindowId(newWindow.id);
    setFocusedWindowId(newWindow.id);
    setNextZIndex(prev => prev + 1);
  }, [windows, nextZIndex]);

  const closeWindow = useCallback((windowId) => {
    setWindows(prev => prev.filter(w => w.id !== windowId));
    if (activeWindowId === windowId) {
      const remaining = windows.filter(w => w.id !== windowId);
      setActiveWindowId(remaining.length > 0 ? remaining[remaining.length - 1].id : null);
      setFocusedWindowId(remaining.length > 0 ? remaining[remaining.length - 1].id : null);
    }
  }, [activeWindowId, windows]);

  const minimizeWindow = useCallback((windowId) => {
    setWindows(prev => prev.map(w => 
      w.id === windowId 
        ? { ...w, isMinimized: !w.isMinimized }
        : w
    ));
    
    if (activeWindowId === windowId) {
      const remaining = windows.filter(w => w.id !== windowId && !w.isMinimized);
      setActiveWindowId(remaining.length > 0 ? remaining[remaining.length - 1].id : null);
      setFocusedWindowId(remaining.length > 0 ? remaining[remaining.length - 1].id : null);
    }
  }, [activeWindowId, windows]);

  const maximizeWindow = useCallback((windowId) => {
    setWindows(prev => prev.map(w => {
      if (w.id !== windowId) return w;
      
      if (w.isMaximized) {
        // Restore previous state
        return {
          ...w,
          x: w.prevState.x,
          y: w.prevState.y,
          width: w.prevState.width,
          height: w.prevState.height,
          isMaximized: false,
          prevState: null,
        };
      } else {
        // Maximize
        const prevState = { x: w.x, y: w.y, width: w.width, height: w.height };
        return {
          ...w,
          x: 0,
          y: 28, // Below menu bar
          width: window.innerWidth,
          height: window.innerHeight - 28 - 80, // Account for menu bar and dock
          isMaximized: true,
          prevState,
        };
      }
    }));
  }, []);

  const focusWindow = useCallback((windowId) => {
    setActiveWindowId(windowId);
    setFocusedWindowId(windowId);
    setWindows(prev => prev.map(w => 
      w.id === windowId 
        ? { ...w, zIndex: nextZIndex }
        : w
    ));
    setNextZIndex(prev => prev + 1);
  }, [nextZIndex]);

  const activateWindow = useCallback((windowId) => {
    setWindows(prev => prev.map(w => 
      w.id === windowId 
        ? { ...w, isMinimized: false, zIndex: nextZIndex }
        : w
    ));
    setActiveWindowId(windowId);
    setFocusedWindowId(windowId);
    setNextZIndex(prev => prev + 1);
  }, [nextZIndex]);

  const updateWindowPosition = useCallback((windowId, x, y) => {
    setWindows(prev => prev.map(w => 
      w.id === windowId ? { ...w, x, y } : w
    ));
  }, []);

  const updateWindowSize = useCallback((windowId, width, height) => {
    setWindows(prev => prev.map(w => 
      w.id === windowId ? { ...w, width, height } : w
    ));
  }, []);

  const toggleSpotlight = useCallback(() => {
    setShowSpotlight(prev => !prev);
  }, []);

  const value = {
    isDarkMode,
    toggleDarkMode,
    windows,
    activeWindowId,
    focusedWindowId,
    showSpotlight,
    desktopIcons,
    launchApp,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    focusWindow,
    activateWindow,
    updateWindowPosition,
    updateWindowSize,
    toggleSpotlight,
  };

  return (
    <OSContext.Provider value={value}>
      {children}
    </OSContext.Provider>
  );
};
