import React, { useState, useEffect } from 'react';
import { useOS } from '../context/OSContext';

const MenuBar = () => {
  const { isDarkMode, toggleDarkMode, activeWindowId, windows } = useOS();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [batteryLevel] = useState(87);
  const [wifiConnected] = useState(true);
  const [showControlCenter, setShowControlCenter] = useState(false);
  const [showAppleMenu, setShowAppleMenu] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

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

  const activeApp = windows.find(w => w.id === activeWindowId);

  return (
    <div className={`menu-bar absolute top-0 left-0 right-0 h-7 flex items-center justify-between px-4 z-50
      ${isDarkMode ? 'glass-dark text-white' : 'glass-light text-gray-900'}
      backdrop-blur-xl`}>
      
      {/* Left Side - Apple Menu & App Menu */}
      <div className="flex items-center gap-4">
        {/* Apple Icon */}
        <div className="relative">
          <button
            onClick={() => setShowAppleMenu(!showAppleMenu)}
            className="text-lg hover:opacity-70 transition-opacity"
          >
            
          </button>
          
          {showAppleMenu && (
            <div 
              className={`absolute top-6 left-0 w-48 rounded-lg shadow-2xl py-2 animate-scale-in
                ${isDarkMode ? 'bg-gray-800/95 text-white' : 'bg-white/95 text-gray-900'}
                backdrop-blur-xl border ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}
              onClick={() => setShowAppleMenu(false)}
            >
              <div className="px-3 py-2 text-xs opacity-60">About This Mac</div>
              <div className={`h-px my-1 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`} />
              <div className="px-3 py-2 hover:bg-blue-500 hover:text-white cursor-pointer transition-colors">System Settings...</div>
              <div className="px-3 py-2 hover:bg-blue-500 hover:text-white cursor-pointer transition-colors">App Store...</div>
              <div className={`h-px my-1 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`} />
              <div className="px-3 py-2 hover:bg-blue-500 hover:text-white cursor-pointer transition-colors">Recent Items</div>
              <div className={`h-px my-1 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`} />
              <div className="px-3 py-2 hover:bg-blue-500 hover:text-white cursor-pointer transition-colors">Force Quit...</div>
              <div className={`h-px my-1 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`} />
              <div className="px-3 py-2 hover:bg-blue-500 hover:text-white cursor-pointer transition-colors">Sleep</div>
              <div className="px-3 py-2 hover:bg-blue-500 hover:text-white cursor-pointer transition-colors">Restart...</div>
              <div className="px-3 py-2 hover:bg-blue-500 hover:text-white cursor-pointer transition-colors">Shut Down...</div>
            </div>
          )}
        </div>

        {/* App Name */}
        <span className="font-semibold text-sm">
          {activeApp ? activeApp.title : 'Finder'}
        </span>

        {/* Menu Items */}
        <div className="hidden md:flex items-center gap-1 text-sm">
          <span className="px-2 py-1 hover:bg-white/10 rounded cursor-pointer">File</span>
          <span className="px-2 py-1 hover:bg-white/10 rounded cursor-pointer">Edit</span>
          <span className="px-2 py-1 hover:bg-white/10 rounded cursor-pointer">View</span>
          <span className="px-2 py-1 hover:bg-white/10 rounded cursor-pointer">Go</span>
          <span className="px-2 py-1 hover:bg-white/10 rounded cursor-pointer">Window</span>
          <span className="px-2 py-1 hover:bg-white/10 rounded cursor-pointer">Help</span>
        </div>
      </div>

      {/* Right Side - Status Icons */}
      <div className="flex items-center gap-3">
        {/* Battery */}
        <div className="flex items-center gap-1 text-xs">
          <span>{batteryLevel}%</span>
          <div className={`w-6 h-3 rounded border ${isDarkMode ? 'border-white' : 'border-gray-900'} relative`}>
            <div 
              className="absolute inset-0.5 rounded-sm bg-green-500"
              style={{ width: `${batteryLevel * 0.8}%` }}
            />
            <div className={`absolute -right-1 top-1/2 -translate-y-1/2 w-0.5 h-1.5 rounded-r ${isDarkMode ? 'bg-white' : 'bg-gray-900'}`} />
          </div>
        </div>

        {/* WiFi */}
        {wifiConnected && (
          <div className="text-sm">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm0 14a6 6 0 110-12 6 6 0 010 12z"/>
              <circle cx="10" cy="10" r="2"/>
            </svg>
          </div>
        )}

        {/* Control Center */}
        <div className="relative">
          <button
            onClick={() => setShowControlCenter(!showControlCenter)}
            className={`p-1 rounded transition-colors ${isDarkMode ? 'hover:bg-white/10' : 'hover:bg-black/10'}`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {showControlCenter && (
            <div 
              className={`absolute top-6 right-0 w-64 rounded-2xl shadow-2xl p-4 animate-scale-in
                ${isDarkMode ? 'bg-gray-800/95 text-white' : 'bg-white/95 text-gray-900'}
                backdrop-blur-xl border ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}
            >
              {/* Quick Controls */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className={`p-3 rounded-xl ${isDarkMode ? 'bg-blue-500' : 'bg-blue-500'} text-white`}>
                  <svg className="w-5 h-5 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                  </svg>
                  <span className="text-xs font-medium">WiFi</span>
                </div>
                <div className={`p-3 rounded-xl ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                  <svg className="w-5 h-5 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14 12.06a6 6 0 10-8 0m8 0v2.94m0-2.94a6 6 0 01-8 0m8 0v-2.94m0 2.94a6 6 0 00-8 0" />
                  </svg>
                  <span className="text-xs font-medium">Bluetooth</span>
                </div>
                <div className={`p-3 rounded-xl ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                  <svg className="w-5 h-5 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  <span className="text-xs font-medium">Display</span>
                </div>
                <div className={`p-3 rounded-xl ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                  <svg className="w-5 h-5 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15.536a5 5 0 001.414 1.414m2.828-9.9a9 9 0 012.728-2.728" />
                  </svg>
                  <span className="text-xs font-medium">Sound</span>
                </div>
              </div>

              {/* Dark Mode Toggle */}
              <div className={`flex items-center justify-between p-3 rounded-xl ${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
                <span className="text-sm font-medium">Dark Mode</span>
                <div 
                  className={`toggle-switch ${isDarkMode ? 'active' : ''}`}
                  onClick={toggleDarkMode}
                />
              </div>
            </div>
          )}
        </div>

        {/* Time & Date */}
        <div className="text-xs font-medium hidden sm:block">
          <div>{formatTime(currentTime)}</div>
          <div className="text-[10px] opacity-70">{formatDate(currentTime)}</div>
        </div>
      </div>
    </div>
  );
};

export default MenuBar;
