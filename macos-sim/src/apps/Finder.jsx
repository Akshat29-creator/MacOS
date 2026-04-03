import React, { useState } from 'react';
import { useOS } from '../context/OSContext';

const Finder = () => {
  const { isDarkMode } = useOS();
  const [currentPath, setCurrentPath] = useState('/');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [selectedFile, setSelectedFile] = useState(null);

  const fileSystem = {
    '/': [
      { id: 'documents', name: 'Documents', type: 'folder', icon: '📁', modified: '2024-01-15' },
      { id: 'downloads', name: 'Downloads', type: 'folder', icon: '📥', modified: '2024-01-14' },
      { id: 'desktop', name: 'Desktop', type: 'folder', icon: '🖥️', modified: '2024-01-13' },
      { id: 'pictures', name: 'Pictures', type: 'folder', icon: '🖼️', modified: '2024-01-12' },
      { id: 'music', name: 'Music', type: 'folder', icon: '🎵', modified: '2024-01-11' },
      { id: 'videos', name: 'Videos', type: 'folder', icon: '🎬', modified: '2024-01-10' },
      { id: 'readme', name: 'README.txt', type: 'file', icon: '📄', size: '2 KB', modified: '2024-01-09' },
      { id: 'notes', name: 'Notes.txt', type: 'file', icon: '📝', size: '1 KB', modified: '2024-01-08' },
    ],
    '/documents': [
      { id: 'work', name: 'Work', type: 'folder', icon: '📁', modified: '2024-01-15' },
      { id: 'personal', name: 'Personal', type: 'folder', icon: '📁', modified: '2024-01-14' },
      { id: 'report', name: 'Report.pdf', type: 'file', icon: '📕', size: '245 KB', modified: '2024-01-13' },
      { id: 'budget', name: 'Budget.xlsx', type: 'file', icon: '📊', size: '89 KB', modified: '2024-01-12' },
    ],
    '/downloads': [
      { id: 'installer', name: 'Installer.dmg', type: 'file', icon: '📦', size: '1.2 GB', modified: '2024-01-14' },
      { id: 'image', name: 'Photo.jpg', type: 'file', icon: '🖼️', size: '3.5 MB', modified: '2024-01-13' },
    ],
  };

  const currentFiles = fileSystem[currentPath] || [];

  const navigateTo = (path) => {
    setCurrentPath(path);
    setSelectedFile(null);
  };

  const handleFolderClick = (folderId) => {
    if (currentPath === '/') {
      navigateTo(`/${folderId}`);
    }
  };

  const goBack = () => {
    if (currentPath !== '/') {
      navigateTo('/');
    }
  };

  const goForward = () => {
    // Simplified - in real app would have history
  };

  const goHome = () => {
    navigateTo('/');
  };

  return (
    <div className={`h-full flex flex-col ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      {/* Toolbar */}
      <div className={`flex items-center gap-2 px-4 py-2 border-b ${isDarkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-gray-50'}`}>
        {/* Navigation buttons */}
        <div className="flex items-center gap-1">
          <button 
            onClick={goBack}
            className={`p-1.5 rounded transition-colors ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'}`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button 
            onClick={goForward}
            className={`p-1.5 rounded transition-colors ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'}`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Path bar */}
        <div className={`flex-1 flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm ${isDarkMode ? 'bg-gray-700' : 'bg-white border border-gray-300'}`}>
          <button onClick={goHome} className="hover:text-blue-500">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </button>
          <span className="opacity-50">/</span>
          <span className="font-medium">{currentPath === '/' ? 'Home' : currentPath.substring(1)}</span>
        </div>

        {/* View toggle */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-1.5 rounded transition-colors ${viewMode === 'grid' ? 'bg-blue-500 text-white' : isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'}`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-1.5 rounded transition-colors ${viewMode === 'list' ? 'bg-blue-500 text-white' : isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'}`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Sidebar and Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <div className={`w-48 border-r ${isDarkMode ? 'border-gray-700 bg-gray-800/50' : 'border-gray-200 bg-gray-50'} p-2`}>
          <div className="text-xs font-semibold opacity-50 mb-2 px-2">Favorites</div>
          <button 
            onClick={() => navigateTo('/')}
            className={`w-full flex items-center gap-2 px-2 py-1.5 rounded text-sm transition-colors ${currentPath === '/' ? 'bg-blue-500 text-white' : isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'}`}
          >
            <span>🏠</span>
            Home
          </button>
          <button 
            onClick={() => navigateTo('/documents')}
            className={`w-full flex items-center gap-2 px-2 py-1.5 rounded text-sm transition-colors ${currentPath === '/documents' ? 'bg-blue-500 text-white' : isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'}`}
          >
            <span>📁</span>
            Documents
          </button>
          <button 
            onClick={() => navigateTo('/downloads')}
            className={`w-full flex items-center gap-2 px-2 py-1.5 rounded text-sm transition-colors ${currentPath === '/downloads' ? 'bg-blue-500 text-white' : isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'}`}
          >
            <span>📥</span>
            Downloads
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-auto p-4">
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-4 gap-4">
              {currentFiles.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedFile(item.id)}
                  onDoubleClick={() => item.type === 'folder' && handleFolderClick(item.id)}
                  className={`flex flex-col items-center p-3 rounded-lg cursor-pointer transition-colors
                    ${selectedFile === item.id 
                      ? 'bg-blue-500 text-white' 
                      : isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
                    }`}
                >
                  <span className="text-4xl mb-2">{item.icon}</span>
                  <span className="text-xs text-center line-clamp-2">{item.name}</span>
                </div>
              ))}
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead className={isDarkMode ? 'text-gray-400' : 'text-gray-500'}>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-2 px-3 font-medium">Name</th>
                  <th className="text-left py-2 px-3 font-medium">Date Modified</th>
                  <th className="text-left py-2 px-3 font-medium">Size</th>
                </tr>
              </thead>
              <tbody>
                {currentFiles.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => setSelectedFile(item.id)}
                    onDoubleClick={() => item.type === 'folder' && handleFolderClick(item.id)}
                    className={`cursor-pointer transition-colors
                      ${selectedFile === item.id 
                        ? 'bg-blue-500 text-white' 
                        : isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-50'
                      }`}
                  >
                    <td className="py-2 px-3 flex items-center gap-2">
                      <span>{item.icon}</span>
                      <span>{item.name}</span>
                    </td>
                    <td className="py-2 px-3 opacity-70">{item.modified}</td>
                    <td className="py-2 px-3 opacity-70">{item.size || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Status Bar */}
      <div className={`px-4 py-1.5 text-xs border-t ${isDarkMode ? 'border-gray-700 text-gray-400' : 'border-gray-200 text-gray-500'}`}>
        {currentFiles.length} items{selectedFile ? ` • 1 selected` : ''}
      </div>
    </div>
  );
};

export default Finder;
