import { useState, useEffect } from 'react';
import { useOS } from '../context/OSContext';

export function MenuBar() {
  const { currentTime, batteryLevel, wifiConnected, darkMode, toggleDarkMode, availableApps, openWindow } = useOS();
  const [showControlCenter, setShowControlCenter] = useState(false);
  const [showAppleMenu, setShowAppleMenu] = useState(false);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setShowControlCenter(false);
      setShowAppleMenu(false);
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-8 glass z-50 flex items-center justify-between px-4 select-none">
      {/* Left side - Apple menu and app menus */}
      <div className="flex items-center space-x-4">
        {/* Apple menu */}
        <div className="relative">
          <button 
            onClick={(e) => { e.stopPropagation(); setShowAppleMenu(!showAppleMenu); }}
            className="text-lg hover:bg-white/20 px-2 py-1 rounded transition-colors"
          >
            
          </button>
          {showAppleMenu && (
            <div className="absolute top-full left-0 mt-1 w-48 glass rounded-lg shadow-xl py-2 animate-window-open">
              <div className="px-4 py-2 border-b border-gray-300 dark:border-gray-600">
                <span className="font-semibold text-sm">macOS Simulator</span>
              </div>
              <button className="w-full text-left px-4 py-2 hover:bg-blue-500 hover:text-white text-sm transition-colors">
                About This Mac
              </button>
              <button className="w-full text-left px-4 py-2 hover:bg-blue-500 hover:text-white text-sm transition-colors">
                System Preferences
              </button>
              <button className="w-full text-left px-4 py-2 hover:bg-blue-500 hover:text-white text-sm transition-colors">
                App Store
              </button>
              <div className="border-t border-gray-300 dark:border-gray-600 my-1"></div>
              <button className="w-full text-left px-4 py-2 hover:bg-blue-500 hover:text-white text-sm transition-colors">
                Recent Items
              </button>
              <div className="border-t border-gray-300 dark:border-gray-600 my-1"></div>
              <button className="w-full text-left px-4 py-2 hover:bg-blue-500 hover:text-white text-sm transition-colors">
                Force Quit
              </button>
              <div className="border-t border-gray-300 dark:border-gray-600 my-1"></div>
              <button 
                onClick={() => { toggleDarkMode(); setShowAppleMenu(false); }}
                className="w-full text-left px-4 py-2 hover:bg-blue-500 hover:text-white text-sm transition-colors"
              >
                Toggle Dark Mode
              </button>
              <div className="border-t border-gray-300 dark:border-gray-600 my-1"></div>
              <button className="w-full text-left px-4 py-2 hover:bg-blue-500 hover:text-white text-sm transition-colors">
                Sleep
              </button>
              <button className="w-full text-left px-4 py-2 hover:bg-blue-500 hover:text-white text-sm transition-colors">
                Restart
              </button>
              <button className="w-full text-left px-4 py-2 hover:bg-blue-500 hover:text-white text-sm transition-colors">
                Shut Down
              </button>
            </div>
          )}
        </div>

        {/* App name */}
        <span className="font-semibold text-sm hidden sm:block">Finder</span>

        {/* Menu items */}
        <nav className="hidden md:flex items-center space-x-1">
          <span className="menu-item text-sm">File</span>
          <span className="menu-item text-sm">Edit</span>
          <span className="menu-item text-sm">View</span>
          <span className="menu-item text-sm">Go</span>
          <span className="menu-item text-sm">Window</span>
          <span className="menu-item text-sm">Help</span>
        </nav>
      </div>

      {/* Right side - Status icons */}
      <div className="flex items-center space-x-3">
        {/* Battery */}
        <div className="flex items-center space-x-1">
          <span className="text-xs">{batteryLevel}%</span>
          <div className="w-6 h-3 border border-current rounded-sm relative">
            <div 
              className={`h-full ${batteryLevel < 20 ? 'bg-red-500' : 'bg-green-500'} rounded-sm`}
              style={{ width: `${batteryLevel}%` }}
            ></div>
            <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-0.5 h-1.5 bg-current rounded-r-sm"></div>
          </div>
        </div>

        {/* WiFi */}
        <button className="hover:bg-white/20 px-2 py-1 rounded transition-colors">
          {wifiConnected ? '📶' : '📴'}
        </button>

        {/* Volume */}
        <button className="hover:bg-white/20 px-2 py-1 rounded transition-colors">
          🔊
        </button>

        {/* Control Center */}
        <div className="relative">
          <button 
            onClick={(e) => { e.stopPropagation(); setShowControlCenter(!showControlCenter); }}
            className="hover:bg-white/20 px-2 py-1 rounded transition-colors"
          >
            🎛️
          </button>
          {showControlCenter && (
            <div className="absolute top-full right-0 mt-2 w-64 glass rounded-xl shadow-xl p-4 animate-window-open">
              <div className="space-y-4">
                {/* WiFi Toggle */}
                <div className="flex items-center justify-between">
                  <span className="text-sm">WiFi</span>
                  <button 
                    onClick={() => useOS.getState().setWifiConnected(!wifiConnected)}
                    className={`w-12 h-6 rounded-full transition-colors ${wifiConnected ? 'bg-green-500' : 'bg-gray-400'}`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${wifiConnected ? 'translate-x-6' : 'translate-x-0.5'}`}></div>
                  </button>
                </div>
                
                {/* Dark Mode Toggle */}
                <div className="flex items-center justify-between">
                  <span className="text-sm">Dark Mode</span>
                  <button 
                    onClick={toggleDarkMode}
                    className={`w-12 h-6 rounded-full transition-colors ${darkMode ? 'bg-blue-500' : 'bg-gray-400'}`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${darkMode ? 'translate-x-6' : 'translate-x-0.5'}`}></div>
                  </button>
                </div>

                {/* Brightness */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm">Brightness</span>
                    <span className="text-xs text-gray-500">☀️</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    defaultValue="100"
                    className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                {/* Volume */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm">Volume</span>
                    <span className="text-xs text-gray-500">🔊</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    defaultValue="75"
                    className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Time and Date */}
        <div className="text-right text-sm hidden lg:block">
          <div>{formatTime(currentTime)}</div>
          <div className="text-xs text-gray-500">{formatDate(currentTime)}</div>
        </div>
      </div>
    </div>
  );
}
