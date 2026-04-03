import React, { useState } from 'react';
import { useOS } from '../context/OSContext';

const Settings = () => {
  const { isDarkMode, toggleDarkMode } = useOS();
  const [activeTab, setActiveTab] = useState('general');
  const [brightness, setBrightness] = useState(80);
  const [volume, setVolume] = useState(60);

  const tabs = [
    { id: 'general', label: 'General', icon: '⚙️' },
    { id: 'display', label: 'Display', icon: '🖥️' },
    { id: 'sound', label: 'Sound', icon: '🔊' },
    { id: 'network', label: 'Network', icon: '📶' },
    { id: 'about', label: 'About', icon: 'ℹ️' },
  ];

  return (
    <div className={`h-full flex ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      {/* Sidebar */}
      <div className={`w-48 border-r ${isDarkMode ? 'border-gray-700 bg-gray-800/50' : 'border-gray-200 bg-gray-50'} p-2`}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm mb-1 transition-colors
              ${activeTab === tab.id 
                ? 'bg-blue-500 text-white' 
                : isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'
              }`}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 p-6 overflow-auto">
        {activeTab === 'general' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-4">General Settings</h2>
            
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Appearance</div>
                <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Toggle between light and dark mode
                </div>
              </div>
              <div 
                className={`toggle-switch ${isDarkMode ? 'active' : ''}`}
                onClick={toggleDarkMode}
              />
            </div>

            <div className={`h-px ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`} />

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Reduce Motion</div>
                <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Minimize animations in the interface
                </div>
              </div>
              <div className="toggle-switch" />
            </div>
          </div>
        )}

        {activeTab === 'display' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-4">Display Settings</h2>
            
            <div>
              <div className="font-medium mb-2">Brightness</div>
              <input
                type="range"
                min="0"
                max="100"
                value={brightness}
                onChange={(e) => setBrightness(Number(e.target.value))}
                className="slider-macos"
              />
              <div className={`text-sm mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {brightness}%
              </div>
            </div>

            <div className={`h-px ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`} />

            <div>
              <div className="font-medium mb-2">Night Shift</div>
              <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Automatically adjust display color temperature
              </div>
              <div className="toggle-switch mt-2" />
            </div>
          </div>
        )}

        {activeTab === 'sound' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-4">Sound Settings</h2>
            
            <div>
              <div className="font-medium mb-2">Volume</div>
              <input
                type="range"
                min="0"
                max="100"
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="slider-macos"
              />
              <div className={`text-sm mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {volume}%
              </div>
            </div>

            <div className={`h-px ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`} />

            <div>
              <div className="font-medium mb-2">Output Device</div>
              <select className={`w-full p-2 rounded-lg ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'} border`}>
                <option>Built-in Speakers</option>
                <option>Headphones</option>
                <option>Bluetooth Device</option>
              </select>
            </div>
          </div>
        )}

        {activeTab === 'network' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-4">Network Settings</h2>
            
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Wi-Fi</div>
                <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Connected to "Home Network"
                </div>
              </div>
              <div className="toggle-switch active" />
            </div>

            <div className={`h-px ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`} />

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Bluetooth</div>
                <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  2 devices connected
                </div>
              </div>
              <div className="toggle-switch active" />
            </div>

            <div className={`h-px ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`} />

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">AirDrop</div>
                <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Receive from contacts only
                </div>
              </div>
              <button className="btn-secondary text-xs">Change</button>
            </div>
          </div>
        )}

        {activeTab === 'about' && (
          <div className="space-y-6">
            <div className="text-center py-8">
              <div className="text-6xl mb-4">🍎</div>
              <h2 className="text-2xl font-semibold">macOS Simulator</h2>
              <p className={`text-sm mt-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Version 1.0.0
              </p>
            </div>

            <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className={isDarkMode ? 'text-gray-400' : 'text-gray-500'}>Model Name</div>
                <div>MacBook Pro (Simulated)</div>
                
                <div className={isDarkMode ? 'text-gray-400' : 'text-gray-500'}>Processor</div>
                <div>Virtual Apple M3</div>
                
                <div className={isDarkMode ? 'text-gray-400' : 'text-gray-500'}>Memory</div>
                <div>16 GB</div>
                
                <div className={isDarkMode ? 'text-gray-400' : 'text-gray-500'}>Storage</div>
                <div>512 GB SSD</div>
              </div>
            </div>

            <div className={`text-xs text-center ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
              © 2024 macOS Simulator. All rights reserved.
              <br />
              This is a simulation and not affiliated with Apple Inc.
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Settings;
