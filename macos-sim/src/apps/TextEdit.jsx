import React, { useState } from 'react';
import { useOS } from '../context/OSContext';

const TextEdit = () => {
  const { isDarkMode } = useOS();
  const [content, setContent] = useState('');
  const [fileName, setFileName] = useState('Untitled.txt');

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const charCount = content.length;

  return (
    <div className={`h-full flex flex-col ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      {/* Toolbar */}
      <div className={`flex items-center gap-2 px-4 py-2 border-b ${isDarkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-gray-50'}`}>
        <input
          type="text"
          value={fileName}
          onChange={(e) => setFileName(e.target.value)}
          className={`px-2 py-1 rounded text-sm outline-none ${isDarkMode ? 'bg-gray-700 focus:bg-gray-600' : 'bg-white border focus:border-blue-500'}`}
        />
        <div className="flex-1" />
        <button className="btn-primary text-xs">Save</button>
      </div>

      {/* Editor */}
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Start typing..."
        className={`flex-1 p-4 resize-none outline-none font-mono text-sm leading-relaxed
          ${isDarkMode ? 'bg-gray-900 text-white placeholder-gray-600' : 'bg-white text-gray-900 placeholder-gray-400'}`}
        spellCheck={false}
      />

      {/* Status Bar */}
      <div className={`px-4 py-1.5 text-xs border-t flex items-center gap-4 ${isDarkMode ? 'border-gray-700 text-gray-400' : 'border-gray-200 text-gray-500'}`}>
        <span>{wordCount} words</span>
        <span>{charCount} characters</span>
        <span>Line {content.split('\n').length}</span>
      </div>
    </div>
  );
};

export default TextEdit;
