import { useState } from 'react';
import { useOS } from '../context/OSContext';

export function Settings() {
  const { darkMode, toggleDarkMode, volume, setVolume, brightness, setBrightness, wifiConnected, setWifiConnected } = useOS();
  const [activeTab, setActiveTab] = useState('general');

  const tabs = [
    { id: 'general', name: 'General', icon: '⚙️' },
    { id: 'display', name: 'Display', icon: '🖥️' },
    { id: 'sound', name: 'Sound', icon: '🔊' },
    { id: 'network', name: 'Network', icon: '📶' },
    { id: 'about', name: 'About', icon: 'ℹ️' },
  ];

  return (
    <div className="h-full flex bg-gray-100 dark:bg-macos-dark">
      {/* Sidebar */}
      <div className="w-48 border-r border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`w-full text-left px-3 py-2 rounded-lg mb-1 flex items-center space-x-2 transition-colors ${
              activeTab === tab.id
                ? 'bg-blue-500 text-white'
                : 'hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            <span>{tab.icon}</span>
            <span className="text-sm">{tab.name}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {activeTab === 'general' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-4">General Settings</h2>
            
            {/* Appearance */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
              <h3 className="font-medium mb-3">Appearance</h3>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-sm">Dark Mode</div>
                  <div className="text-xs text-gray-500">Use dark theme for the system</div>
                </div>
                <button
                  onClick={toggleDarkMode}
                  className={`w-12 h-6 rounded-full transition-colors ${darkMode ? 'bg-blue-500' : 'bg-gray-400'}`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${darkMode ? 'translate-x-6' : 'translate-x-0.5'}`}></div>
                </button>
              </div>
            </div>

            {/* Language */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
              <h3 className="font-medium mb-3">Language & Region</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Language</span>
                  <select className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm bg-transparent">
                    <option>English</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                    <option>Japanese</option>
                  </select>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Region</span>
                  <select className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm bg-transparent">
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>Canada</option>
                    <option>Australia</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'display' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-4">Display Settings</h2>
            
            {/* Brightness */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
              <h3 className="font-medium mb-3">Brightness</h3>
              <div className="flex items-center space-x-4">
                <span>☀️</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={brightness}
                  onChange={(e) => setBrightness(Number(e.target.value))}
                  className="flex-1 h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer"
                />
                <span className="text-sm w-12">{brightness}%</span>
              </div>
            </div>

            {/* Resolution */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
              <h3 className="font-medium mb-3">Resolution</h3>
              <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded text-sm bg-transparent">
                <option>1920 × 1080 (Recommended)</option>
                <option>1440 × 900</option>
                <option>1280 × 720</option>
                <option>1024 × 768</option>
              </select>
            </div>

            {/* Night Shift */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
              <h3 className="font-medium mb-3">Night Shift</h3>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-sm">Enable Night Shift</div>
                  <div className="text-xs text-gray-500">Reduce blue light in the evening</div>
                </div>
                <button className="w-12 h-6 rounded-full bg-gray-400 transition-colors">
                  <div className="w-5 h-5 bg-white rounded-full shadow-md transform translate-x-0.5"></div>
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'sound' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-4">Sound Settings</h2>
            
            {/* Volume */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
              <h3 className="font-medium mb-3">Output Volume</h3>
              <div className="flex items-center space-x-4">
                <span>🔈</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className="flex-1 h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer"
                />
                <span className="text-sm w-12">{volume}%</span>
                <span>🔊</span>
              </div>
            </div>

            {/* Sound Effects */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
              <h3 className="font-medium mb-3">Sound Effects</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Play sound on startup</span>
                  <button className="w-10 h-5 rounded-full bg-blue-500 transition-colors">
                    <div className="w-4 h-4 bg-white rounded-full shadow-md transform translate-x-5"></div>
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Play feedback on click</span>
                  <button className="w-10 h-5 rounded-full bg-gray-400 transition-colors">
                    <div className="w-4 h-4 bg-white rounded-full shadow-md transform translate-x-0.5"></div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'network' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-4">Network Settings</h2>
            
            {/* WiFi */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
              <h3 className="font-medium mb-3">Wi-Fi</h3>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="font-medium text-sm">Wireless Network</div>
                  <div className="text-xs text-gray-500">{wifiConnected ? 'Connected' : 'Disconnected'}</div>
                </div>
                <button
                  onClick={() => setWifiConnected(!wifiConnected)}
                  className={`w-12 h-6 rounded-full transition-colors ${wifiConnected ? 'bg-green-500' : 'bg-gray-400'}`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${wifiConnected ? 'translate-x-6' : 'translate-x-0.5'}`}></div>
                </button>
              </div>
              
              {wifiConnected && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded">
                    <div className="flex items-center space-x-2">
                      <span>📶</span>
                      <span className="text-sm">Home Network</span>
                    </div>
                    <span className="text-xs text-green-500">Connected</span>
                  </div>
                  <div className="flex items-center justify-between p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded cursor-pointer">
                    <div className="flex items-center space-x-2">
                      <span>📶</span>
                      <span className="text-sm">Office WiFi</span>
                    </div>
                    <span className="text-xs text-gray-500">Secure</span>
                  </div>
                  <div className="flex items-center justify-between p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded cursor-pointer">
                    <div className="flex items-center space-x-2">
                      <span>📶</span>
                      <span className="text-sm">Guest Network</span>
                    </div>
                    <span className="text-xs text-gray-500">Open</span>
                  </div>
                </div>
              )}
            </div>

            {/* Bluetooth */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
              <h3 className="font-medium mb-3">Bluetooth</h3>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-sm">Bluetooth</div>
                  <div className="text-xs text-gray-500">Currently off</div>
                </div>
                <button className="w-12 h-6 rounded-full bg-gray-400 transition-colors">
                  <div className="w-5 h-5 bg-white rounded-full shadow-md transform translate-x-0.5"></div>
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'about' && (
          <div className="space-y-6">
            <div className="text-center py-8">
              <div className="text-6xl mb-4">🍎</div>
              <h2 className="text-2xl font-bold">macOS Simulator</h2>
              <p className="text-gray-500 mt-2">Version 1.0.0</p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
              <h3 className="font-medium mb-3">System Information</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">OS Name</span>
                  <span>macOS Simulator</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Version</span>
                  <span>1.0.0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Build</span>
                  <span>2024.01</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Architecture</span>
                  <span>Web-based</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Memory</span>
                  <span>Virtual</span>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
              <h3 className="font-medium mb-3">Credits</h3>
              <p className="text-sm text-gray-500">
                Built with React and Tailwind CSS. This is a simulation inspired by macOS 
                and is not affiliated with Apple Inc.
              </p>
            </div>

            <div className="text-center pt-4">
              <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm">
                Check for Updates
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
