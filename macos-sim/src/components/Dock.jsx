import React, { useState } from 'react';
import { useOS } from '../context/OSContext';

const Dock = () => {
  const { isDarkMode, launchApp, windows, activeWindowId, minimizeWindow } = useOS();
  const [hoveredApp, setHoveredApp] = useState(null);

  const dockApps = [
    { id: 'finder', icon: '📁', label: 'Finder', color: 'from-blue-400 to-blue-600' },
    { id: 'textedit', icon: '📝', label: 'TextEdit', color: 'from-cyan-400 to-blue-500' },
    { id: 'terminal', icon: '💻', label: 'Terminal', color: 'from-gray-700 to-gray-900' },
    { id: 'browser', icon: '🌐', label: 'Browser', color: 'from-green-400 to-emerald-600' },
    { id: 'ai-assistant', icon: '🤖', label: 'AI Assistant', color: 'from-purple-400 to-pink-500' },
    { id: 'settings', icon: '⚙️', label: 'Settings', color: 'from-gray-500 to-gray-700' },
  ];

  const handleAppClick = (app) => {
    const existingWindow = windows.find(w => w.appId === app.id);
    if (existingWindow) {
      if (existingWindow.isMinimized) {
        // Restore minimized window
        minimizeWindow(existingWindow.id);
      } else if (activeWindowId === existingWindow.id) {
        // Minimize if already active
        minimizeWindow(existingWindow.id);
      } else {
        // Focus existing window
      }
    } else {
      // Launch new app
      launchApp(app.id);
    }
  };

  return (
    <div className="dock absolute bottom-3 left-1/2 -translate-x-1/2 z-50">
      <div 
        className={`flex items-end gap-2 px-4 py-3 rounded-2xl 
          ${isDarkMode ? 'glass-dark' : 'glass-light'}
          backdrop-blur-xl border ${isDarkMode ? 'border-white/10' : 'border-black/10'}
          shadow-2xl`}
      >
        {dockApps.map((app, index) => {
          const isOpen = windows.some(w => w.appId === app.id);
          const isActive = activeWindowId && windows.find(w => w.id === activeWindowId)?.appId === app.id;
          const isHovered = hoveredApp === app.id;

          return (
            <div
              key={app.id}
              className="relative flex flex-col items-center"
              onMouseEnter={() => setHoveredApp(app.id)}
              onMouseLeave={() => setHoveredApp(null)}
            >
              {/* Tooltip */}
              <div 
                className={`absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 rounded text-xs font-medium whitespace-nowrap transition-all duration-200
                  ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}
                  ${isDarkMode ? 'bg-gray-800 text-white' : 'bg-gray-900 text-white'}`}
              >
                {app.label}
                <div className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45
                  ${isDarkMode ? 'bg-gray-800' : 'bg-gray-900'}`} />
              </div>

              {/* App Icon */}
              <button
                onClick={() => handleAppClick(app)}
                className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${app.color}
                  flex items-center justify-center text-2xl shadow-lg
                  transform transition-all duration-200 ease-out
                  hover:scale-125 hover:-translate-y-2
                  active:scale-105
                  ${isHovered ? 'scale-110 -translate-y-1' : ''}`}
              >
                {app.icon}
                
                {/* Active indicator */}
                {isOpen && (
                  <div className={`absolute -bottom-1 w-1 h-1 rounded-full 
                    ${isActive ? 'bg-white w-3' : 'bg-white/50'}`} />
                )}
              </button>
            </div>
          );
        })}

        {/* Separator */}
        <div className={`w-px h-10 mx-1 ${isDarkMode ? 'bg-white/20' : 'bg-black/20'}`} />

        {/* Trash / Downloads area */}
        <div
          className="relative flex flex-col items-center"
          onMouseEnter={() => setHoveredApp('trash')}
          onMouseLeave={() => setHoveredApp(null)}
        >
          <div 
            className={`absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 rounded text-xs font-medium whitespace-nowrap transition-all duration-200
              ${hoveredApp === 'trash' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}
              ${isDarkMode ? 'bg-gray-800 text-white' : 'bg-gray-900 text-white'}`}
          >
            Trash
            <div className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45
              ${isDarkMode ? 'bg-gray-800' : 'bg-gray-900'}`} />
          </div>
          <button
            className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-lg
              transform transition-all duration-200 ease-out
              hover:scale-125 hover:-translate-y-2
              ${isDarkMode ? 'bg-gray-700/50' : 'bg-white/50'}`}
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dock;
