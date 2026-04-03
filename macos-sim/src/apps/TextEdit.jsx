import { useState } from 'react';
import { useOS } from '../context/OSContext';

export function TextEdit() {
  const [content, setContent] = useState('');
  const [fileName, setFileName] = useState('Untitled.txt');
  const [isSaved, setIsSaved] = useState(true);
  const [fontSize, setFontSize] = useState(14);
  const [showWordCount, setShowWordCount] = useState(false);

  const handleContentChange = (e) => {
    setContent(e.target.value);
    setIsSaved(false);
  };

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const charCount = content.length;
  const lineCount = content.split('\n').length;

  const handleSave = () => {
    // Simulate save
    setIsSaved(true);
    alert(`File "${fileName}" saved!`);
  };

  const handleClear = () => {
    if (confirm('Are you sure you want to clear all content?')) {
      setContent('');
      setIsSaved(true);
    }
  };

  return (
    <div className="h-full flex flex-col bg-white dark:bg-macos-dark">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={fileName}
            onChange={(e) => setFileName(e.target.value)}
            className="px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-900"
          />
          {!isSaved && <span className="text-xs text-orange-500">● Unsaved</span>}
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={handleSave}
            className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors"
          >
            Save
          </button>
          <button
            onClick={handleClear}
            className="px-3 py-1 bg-gray-200 dark:bg-gray-700 text-sm rounded hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            Clear
          </button>
          <button
            onClick={() => setShowWordCount(!showWordCount)}
            className={`px-3 py-1 text-sm rounded transition-colors ${
              showWordCount 
                ? 'bg-blue-500 text-white' 
                : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            Stats
          </button>
        </div>
      </div>

      {/* Format toolbar */}
      <div className="flex items-center space-x-4 px-4 py-2 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
        <div className="flex items-center space-x-2">
          <label className="text-xs text-gray-500">Font Size:</label>
          <input
            type="range"
            min="10"
            max="24"
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            className="w-24"
          />
          <span className="text-xs w-8">{fontSize}px</span>
        </div>
      </div>

      {/* Editor */}
      <textarea
        value={content}
        onChange={handleContentChange}
        className="flex-1 p-4 outline-none resize-none bg-white dark:bg-macos-dark text-gray-800 dark:text-gray-200"
        style={{ fontSize: `${fontSize}px`, fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif' }}
        placeholder="Start typing..."
        spellCheck={false}
      />

      {/* Status bar */}
      <div className="px-4 py-1 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-xs text-gray-500 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span>Lines: {lineCount}</span>
          <span>Words: {wordCount}</span>
          <span>Characters: {charCount}</span>
        </div>
        <div className="flex items-center space-x-2">
          <span>UTF-8</span>
          <span>Ln {lineCount}, Col {content.split('\n').pop()?.length || 0}</span>
        </div>
      </div>

      {/* Word count popup */}
      {showWordCount && (
        <div className="absolute bottom-12 right-4 glass rounded-lg shadow-xl p-4 animate-window-open">
          <h3 className="font-semibold mb-2 text-sm">Document Statistics</h3>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between space-x-4">
              <span>Words:</span>
              <span className="font-medium">{wordCount}</span>
            </div>
            <div className="flex justify-between space-x-4">
              <span>Characters:</span>
              <span className="font-medium">{charCount}</span>
            </div>
            <div className="flex justify-between space-x-4">
              <span>Lines:</span>
              <span className="font-medium">{lineCount}</span>
            </div>
            <div className="flex justify-between space-x-4">
              <span>Pages (est.):</span>
              <span className="font-medium">{Math.ceil(wordCount / 250)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
