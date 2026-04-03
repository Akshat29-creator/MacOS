import React, { useState } from 'react';
import { useOS } from '../context/OSContext';

const Browser = () => {
  const { isDarkMode } = useOS();
  const [url, setUrl] = useState('https://www.example.com');
  const [displayUrl, setDisplayUrl] = useState('https://www.example.com');
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const handleNavigate = (e) => {
    e.preventDefault();
    let newUrl = url;
    if (!newUrl.startsWith('http')) {
      newUrl = 'https://' + newUrl;
    }
    setDisplayUrl(newUrl);
    setHistory(prev => [...prev.slice(0, historyIndex + 1), newUrl]);
    setHistoryIndex(prev => prev + 1);
  };

  const goBack = () => {
    if (historyIndex > 0) {
      setHistoryIndex(prev => prev - 1);
      setDisplayUrl(history[historyIndex - 1]);
      setUrl(history[historyIndex - 1]);
    }
  };

  const goForward = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(prev => prev + 1);
      setDisplayUrl(history[historyIndex + 1]);
      setUrl(history[historyIndex + 1]);
    }
  };

  const refresh = () => {
    // Simulate refresh
  };

  return (
    <div className={`h-full flex flex-col ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      {/* Toolbar */}
      <div className={`flex items-center gap-2 px-4 py-2 border-b ${isDarkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-gray-50'}`}>
        {/* Navigation buttons */}
        <div className="flex items-center gap-1">
          <button 
            onClick={goBack}
            disabled={historyIndex <= 0}
            className={`p-1.5 rounded transition-colors ${historyIndex <= 0 ? 'opacity-30' : ''} ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'}`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button 
            onClick={goForward}
            disabled={historyIndex >= history.length - 1}
            className={`p-1.5 rounded transition-colors ${historyIndex >= history.length - 1 ? 'opacity-30' : ''} ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'}`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <button 
            onClick={refresh}
            className={`p-1.5 rounded transition-colors ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'}`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </div>

        {/* URL Bar */}
        <form onSubmit={handleNavigate} className="flex-1">
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-white border border-gray-300'}`}>
            <svg className="w-3 h-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="flex-1 bg-transparent outline-none text-sm"
            />
          </div>
        </form>

        {/* Bookmarks */}
        <button className={`p-1.5 rounded transition-colors ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'}`}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">🌐</div>
          <h2 className="text-xl font-semibold mb-2">Browser Simulation</h2>
          <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} mb-4`}>
            This is a simulated browser window. In a real implementation, this would render web content.
          </p>
          <div className={`p-4 rounded-lg text-left text-xs ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
            <div className="font-medium mb-2">Current URL:</div>
            <div className="break-all opacity-70">{displayUrl}</div>
          </div>
          <div className="mt-4 flex items-center justify-center gap-2">
            <button className="btn-primary">Visit Example</button>
            <button className="btn-secondary">New Tab</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Browser;
