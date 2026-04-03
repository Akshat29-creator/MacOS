import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const OSContext = createContext();

export const useOS = () => {
  const context = useContext(OSContext);
  if (!context) {
    throw new Error('useOS must be used within an OSProvider');
  }
  return context;
};

// Initial file system structure
const initialFileSystem = {
  name: 'root',
  type: 'folder',
  children: [
    {
      name: 'Documents',
      type: 'folder',
      children: [
        { name: 'readme.txt', type: 'file', content: 'Welcome to macOS Simulator!\n\nThis is a virtual file system.\nFeel free to explore and create files.' },
        { name: 'notes.txt', type: 'file', content: 'My notes:\n- Learn React\n- Build cool projects\n- Have fun coding' },
      ],
    },
    {
      name: 'Downloads',
      type: 'folder',
      children: [],
    },
    {
      name: 'Pictures',
      type: 'folder',
      children: [
        { name: 'vacation.jpg', type: 'file', content: '[Image placeholder]' },
      ],
    },
    {
      name: 'Music',
      type: 'folder',
      children: [],
    },
    {
      name: 'Desktop',
      type: 'folder',
      children: [
        { name: 'project_idea.txt', type: 'file', content: 'Build an AI-powered assistant!' },
      ],
    },
  ],
};

// Available apps configuration
const availableApps = [
  { id: 'finder', name: 'Finder', icon: '📁', component: 'Finder', defaultSize: { width: 800, height: 600 } },
  { id: 'terminal', name: 'Terminal', icon: '💻', component: 'Terminal', defaultSize: { width: 700, height: 500 } },
  { id: 'textedit', name: 'TextEdit', icon: '📝', component: 'TextEdit', defaultSize: { width: 600, height: 400 } },
  { id: 'settings', name: 'Settings', icon: '⚙️', component: 'Settings', defaultSize: { width: 700, height: 550 } },
  { id: 'browser', name: 'Browser', icon: '🌐', component: 'Browser', defaultSize: { width: 900, height: 650 } },
  { id: 'assistant', name: 'AI Assistant', icon: '🤖', component: 'AIAssistant', defaultSize: { width: 500, height: 600 } },
];

export function OSProvider({ children }) {
  // Theme state
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : true;
  });

  // Windows state
  const [windows, setWindows] = useState([]);
  const [activeWindowId, setActiveWindowId] = useState(null);
  const [minimizedWindows, setMinimizedWindows] = useState([]);
  const [zIndexCounter, setZIndexCounter] = useState(100);

  // File system state
  const [fileSystem, setFileSystem] = useState(() => {
    const saved = localStorage.getItem('fileSystem');
    return saved ? JSON.parse(saved) : initialFileSystem;
  });

  // System state
  const [currentTime, setCurrentTime] = useState(new Date());
  const [batteryLevel, setBatteryLevel] = useState(85);
  const [wifiConnected, setWifiConnected] = useState(true);
  const [volume, setVolume] = useState(75);
  const [brightness, setBrightness] = useState(100);

  // Spotlight state
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [spotlightQuery, setSpotlightQuery] = useState('');

  // Persist dark mode
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Persist file system
  useEffect(() => {
    localStorage.setItem('fileSystem', JSON.stringify(fileSystem));
  }, [fileSystem]);

  // Update time
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Simulate battery drain
  useEffect(() => {
    const timer = setInterval(() => {
      setBatteryLevel(prev => Math.max(0, prev - 1));
    }, 60000); // Lose 1% per minute
    return () => clearInterval(timer);
  }, []);

  // Open window
  const openWindow = useCallback((appId) => {
    const app = availableApps.find(a => a.id === appId);
    if (!app) return;

    const existingWindow = windows.find(w => w.appId === appId && !w.isClosed);
    
    if (existingWindow) {
      // Restore if minimized
      if (minimizedWindows.includes(existingWindow.id)) {
        setMinimizedWindows(prev => prev.filter(id => id !== existingWindow.id));
      }
      // Bring to front
      bringToFront(existingWindow.id);
      setActiveWindowId(existingWindow.id);
      return;
    }

    const newWindow = {
      id: Date.now(),
      appId: app.id,
      title: app.name,
      icon: app.icon,
      position: { x: 100 + (windows.length * 30), y: 50 + (windows.length * 30) },
      size: { ...app.defaultSize },
      zIndex: zIndexCounter + 1,
      isMinimized: false,
      isMaximized: false,
      isClosed: false,
    };

    setWindows(prev => [...prev, newWindow]);
    setZIndexCounter(prev => prev + 1);
    setActiveWindowId(newWindow.id);
  }, [windows, minimizedWindows, zIndexCounter]);

  // Close window
  const closeWindow = useCallback((windowId) => {
    setWindows(prev => prev.map(w => 
      w.id === windowId ? { ...w, isClosed: true } : w
    ));
  }, []);

  // Minimize window
  const minimizeWindow = useCallback((windowId) => {
    setMinimizedWindows(prev => [...prev, windowId]);
    setActiveWindowId(null);
  }, []);

  // Maximize/Restore window
  const toggleMaximize = useCallback((windowId) => {
    setWindows(prev => prev.map(w => 
      w.id === windowId ? { ...w, isMaximized: !w.isMaximized } : w
    ));
  }, []);

  // Bring window to front
  const bringToFront = useCallback((windowId) => {
    setZIndexCounter(prev => prev + 1);
    setWindows(prev => prev.map(w => 
      w.id === windowId ? { ...w, zIndex: zIndexCounter + 1 } : w
    ));
    setActiveWindowId(windowId);
  }, [zIndexCounter]);

  // Update window position
  const updateWindowPosition = useCallback((windowId, position) => {
    setWindows(prev => prev.map(w => 
      w.id === windowId ? { ...w, position } : w
    ));
  }, []);

  // Update window size
  const updateWindowSize = useCallback((windowId, size) => {
    setWindows(prev => prev.map(w => 
      w.id === windowId ? { ...w, size } : w
    ));
  }, []);

  // Toggle spotlight
  const toggleSpotlight = useCallback(() => {
    setSpotlightOpen(prev => !prev);
    setSpotlightQuery('');
  }, []);

  // File system operations
  const navigateToFolder = useCallback((path) => {
    // Navigate through the file system
    const parts = path.split('/').filter(Boolean);
    let current = fileSystem;
    
    for (const part of parts) {
      if (current.children) {
        current = current.children.find(c => c.name === part);
      }
      if (!current) return null;
    }
    return current;
  }, [fileSystem]);

  const createFile = useCallback((parentPath, fileName, content = '') => {
    const parent = navigateToFolder(parentPath);
    if (!parent || parent.type !== 'folder') return false;

    const newFile = { name: fileName, type: 'file', content };
    setFileSystem(prev => {
      const newFs = JSON.parse(JSON.stringify(prev));
      const newParent = findAndReturn(newFs, parentPath.split('/').filter(Boolean));
      if (newParent) {
        newParent.children.push(newFile);
      }
      return newFs;
    });
    return true;
  }, [navigateToFolder]);

  const deleteItem = useCallback((path) => {
    setFileSystem(prev => {
      const newFs = JSON.parse(JSON.stringify(prev));
      const parts = path.split('/').filter(Boolean);
      const fileName = parts.pop();
      const parent = findAndReturn(newFs, parts);
      if (parent && parent.children) {
        parent.children = parent.children.filter(c => c.name !== fileName);
      }
      return newFs;
    });
  }, []);

  // Helper function to find item in file system
  const findAndReturn = (fs, parts) => {
    let current = fs;
    for (const part of parts) {
      if (current.children) {
        current = current.children.find(c => c.name === part);
      }
      if (!current) return null;
    }
    return current;
  };

  const value = {
    // Theme
    darkMode,
    setDarkMode,
    toggleDarkMode: () => setDarkMode(prev => !prev),
    
    // Windows
    windows,
    activeWindowId,
    minimizedWindows,
    openWindow,
    closeWindow,
    minimizeWindow,
    toggleMaximize,
    bringToFront,
    updateWindowPosition,
    updateWindowSize,
    
    // Apps
    availableApps,
    
    // File system
    fileSystem,
    setFileSystem,
    navigateToFolder,
    createFile,
    deleteItem,
    
    // System
    currentTime,
    batteryLevel,
    wifiConnected,
    volume,
    setVolume,
    brightness,
    setBrightness,
    setWifiConnected,
    
    // Spotlight
    spotlightOpen,
    spotlightQuery,
    setSpotlightQuery,
    toggleSpotlight,
  };

  return (
    <OSContext.Provider value={value}>
      {children}
    </OSContext.Provider>
  );
}
