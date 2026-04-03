import { useState, useRef } from 'react';

export function Browser() {
  const [url, setUrl] = useState('https://example.com');
  const [inputValue, setInputValue] = useState('https://example.com');
  const [history, setHistory] = useState(['https://example.com']);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const navigateTo = (newUrl) => {
    setIsLoading(true);
    setUrl(newUrl);
    setInputValue(newUrl);
    
    // Update history
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newUrl);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);

    // Simulate loading
    setTimeout(() => setIsLoading(false), 500);
  };

  const handleGoBack = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      const prevUrl = history[historyIndex - 1];
      setUrl(prevUrl);
      setInputValue(prevUrl);
    }
  };

  const handleGoForward = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      const nextUrl = history[historyIndex + 1];
      setUrl(nextUrl);
      setInputValue(nextUrl);
    }
  };

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 500);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      let newUrl = inputValue;
      if (!newUrl.startsWith('http://') && !newUrl.startsWith('https://')) {
        newUrl = 'https://' + newUrl;
      }
      navigateTo(newUrl);
    }
  };

  return (
    <div className="h-full flex flex-col bg-white dark:bg-macos-dark">
      {/* Toolbar */}
      <div className="flex items-center space-x-2 px-4 py-2 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
        {/* Navigation buttons */}
        <div className="flex items-center space-x-1">
          <button
            onClick={handleGoBack}
            disabled={historyIndex <= 0}
            className={`p-2 rounded-full ${
              historyIndex > 0 
                ? 'hover:bg-gray-200 dark:hover:bg-gray-700' 
                : 'opacity-30 cursor-not-allowed'
            }`}
          >
            ←
          </button>
          <button
            onClick={handleGoForward}
            disabled={historyIndex >= history.length - 1}
            className={`p-2 rounded-full ${
              historyIndex < history.length - 1 
                ? 'hover:bg-gray-200 dark:hover:bg-gray-700' 
                : 'opacity-30 cursor-not-allowed'
            }`}
          >
            →
          </button>
          <button
            onClick={handleRefresh}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            {isLoading ? '⏳' : '↻'}
          </button>
        </div>

        {/* URL bar */}
        <div className="flex-1 flex items-center">
          <div className="flex-1 flex items-center px-4 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-full">
            <span className="text-green-500 mr-2">🔒</span>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent outline-none text-sm"
            />
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center space-x-1">
          <button className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
            📑
          </button>
          <button className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
            ⋮
          </button>
        </div>
      </div>

      {/* Content area - Simulated browser content */}
      <div className="flex-1 overflow-auto bg-white dark:bg-gray-900">
        {isLoading ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <div className="animate-spin text-4xl mb-4">⟳</div>
              <div className="text-gray-500">Loading...</div>
            </div>
          </div>
        ) : (
          <div className="p-8 max-w-4xl mx-auto">
            {/* Simulated webpage content */}
            <div className="prose dark:prose-invert max-w-none">
              <div className="text-center py-12">
                <h1 className="text-4xl font-bold mb-4">Welcome to the Web</h1>
                <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
                  This is a simulated browser window within macOS Simulator.
                </p>
                
                <div className="grid grid-cols-3 gap-4 mt-8">
                  <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded-lg text-center">
                    <div className="text-3xl mb-2">🌐</div>
                    <h3 className="font-semibold">Browse</h3>
                    <p className="text-sm text-gray-500">Explore the web</p>
                  </div>
                  <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded-lg text-center">
                    <div className="text-3xl mb-2">🔖</div>
                    <h3 className="font-semibold">Bookmarks</h3>
                    <p className="text-sm text-gray-500">Save your favorites</p>
                  </div>
                  <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded-lg text-center">
                    <div className="text-3xl mb-2">📱</div>
                    <h3 className="font-semibold">Responsive</h3>
                    <p className="text-sm text-gray-500">Works on all devices</p>
                  </div>
                </div>

                <div className="mt-12 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <h2 className="text-xl font-semibold mb-2">Try entering a URL</h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    Type any URL in the address bar above and press Enter to simulate navigation.
                    This is a demo environment, so actual websites won't load, but you can 
                    experience the browser interface!
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-center space-x-4 text-sm text-gray-500">
                  <span>Keyboard Shortcuts:</span>
                  <kbd className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded">⌘</kbd>
                  <span>+</span>
                  <kbd className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded">L</kbd>
                  <span>to focus URL bar</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Status bar */}
      <div className="px-4 py-1 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-xs text-gray-500 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span>🔒 Secure connection</span>
        </div>
        <div className="flex items-center space-x-2">
          <span>{url}</span>
        </div>
      </div>
    </div>
  );
}
