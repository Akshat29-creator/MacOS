import { useState } from 'react';
import { useOS } from '../context/OSContext';

export function Finder() {
  const { fileSystem, navigateToFolder, deleteItem } = useOS();
  const [currentPath, setCurrentPath] = useState(['root']);
  const [selectedItem, setSelectedItem] = useState(null);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  const getCurrentFolder = () => {
    let current = fileSystem;
    for (const part of currentPath.slice(1)) {
      if (current.children) {
        current = current.children.find(c => c.name === part);
      }
      if (!current) return null;
    }
    return current;
  };

  const currentFolder = getCurrentFolder();

  const navigateTo = (folderName) => {
    setCurrentPath(prev => [...prev, folderName]);
  };

  const navigateUp = () => {
    if (currentPath.length > 1) {
      setCurrentPath(prev => prev.slice(0, -1));
      setSelectedItem(null);
    }
  };

  const handleItemClick = (item) => {
    setSelectedItem(item.name);
  };

  const handleItemDoubleClick = (item) => {
    if (item.type === 'folder') {
      navigateTo(item.name);
      setSelectedItem(null);
    }
  };

  const getPathString = () => {
    return '/' + currentPath.slice(1).join('/');
  };

  if (!currentFolder) {
    return (
      <div className="p-4 text-center text-gray-500">
        Folder not found
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-white dark:bg-macos-dark">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
        {/* Navigation buttons */}
        <div className="flex items-center space-x-2">
          <button
            onClick={navigateUp}
            disabled={currentPath.length <= 1}
            className={`p-1 rounded ${
              currentPath.length > 1 
                ? 'hover:bg-gray-200 dark:hover:bg-gray-700' 
                : 'opacity-30 cursor-not-allowed'
            }`}
          >
            ←
          </button>
          <button
            onClick={() => { setCurrentPath(['root']); setSelectedItem(null); }}
            className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            🏠
          </button>
        </div>

        {/* Path bar */}
        <div className="flex-1 mx-4 px-3 py-1 bg-white dark:bg-gray-900 rounded border border-gray-300 dark:border-gray-600 text-sm">
          {getPathString()}
        </div>

        {/* View options */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-1 rounded ${viewMode === 'grid' ? 'bg-blue-500 text-white' : 'hover:bg-gray-200 dark:hover:bg-gray-700'}`}
          >
            ▦
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-1 rounded ${viewMode === 'list' ? 'bg-blue-500 text-white' : 'hover:bg-gray-200 dark:hover:bg-gray-700'}`}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Sidebar and Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <div className="w-48 border-r border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-2 overflow-y-auto">
          <div className="text-xs font-semibold text-gray-500 mb-2 px-2">Favorites</div>
          <button
            onClick={() => { setCurrentPath(['root', 'Desktop']); setSelectedItem(null); }}
            className={`w-full text-left px-2 py-1 rounded flex items-center space-x-2 ${
              currentPath.includes('Desktop') ? 'bg-blue-500 text-white' : 'hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            <span>🖥️</span>
            <span className="text-sm">Desktop</span>
          </button>
          <button
            onClick={() => { setCurrentPath(['root', 'Documents']); setSelectedItem(null); }}
            className={`w-full text-left px-2 py-1 rounded flex items-center space-x-2 ${
              currentPath.includes('Documents') ? 'bg-blue-500 text-white' : 'hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            <span>📄</span>
            <span className="text-sm">Documents</span>
          </button>
          <button
            onClick={() => { setCurrentPath(['root', 'Downloads']); setSelectedItem(null); }}
            className={`w-full text-left px-2 py-1 rounded flex items-center space-x-2 ${
              currentPath.includes('Downloads') ? 'bg-blue-500 text-white' : 'hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            <span>⬇️</span>
            <span className="text-sm">Downloads</span>
          </button>
          <button
            onClick={() => { setCurrentPath(['root', 'Pictures']); setSelectedItem(null); }}
            className={`w-full text-left px-2 py-1 rounded flex items-center space-x-2 ${
              currentPath.includes('Pictures') ? 'bg-blue-500 text-white' : 'hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            <span>🖼️</span>
            <span className="text-sm">Pictures</span>
          </button>
          <button
            onClick={() => { setCurrentPath(['root', 'Music']); setSelectedItem(null); }}
            className={`w-full text-left px-2 py-1 rounded flex items-center space-x-2 ${
              currentPath.includes('Music') ? 'bg-blue-500 text-white' : 'hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            <span>🎵</span>
            <span className="text-sm">Music</span>
          </button>
        </div>

        {/* Main content */}
        <div className="flex-1 overflow-y-auto p-4">
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-4 gap-4">
              {currentFolder.children && currentFolder.children.map((item) => (
                <div
                  key={item.name}
                  onClick={() => handleItemClick(item)}
                  onDoubleClick={() => handleItemDoubleClick(item)}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedItem === item.name
                      ? 'bg-blue-500 text-white'
                      : 'hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  <div className="text-4xl text-center mb-2">
                    {item.type === 'folder' ? '📁' : '📄'}
                  </div>
                  <div className="text-xs text-center truncate">{item.name}</div>
                </div>
              ))}
              {(!currentFolder.children || currentFolder.children.length === 0) && (
                <div className="col-span-4 text-center text-gray-500 py-8">
                  This folder is empty
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-1">
              {currentFolder.children && currentFolder.children.map((item) => (
                <div
                  key={item.name}
                  onClick={() => handleItemClick(item)}
                  onDoubleClick={() => handleItemDoubleClick(item)}
                  className={`flex items-center space-x-3 px-3 py-2 rounded cursor-pointer transition-colors ${
                    selectedItem === item.name
                      ? 'bg-blue-500 text-white'
                      : 'hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  <span className="text-xl">
                    {item.type === 'folder' ? '📁' : '📄'}
                  </span>
                  <span className="text-sm flex-1">{item.name}</span>
                  <span className="text-xs opacity-60">
                    {item.type === 'folder' ? 'Folder' : 'File'}
                  </span>
                </div>
              ))}
              {(!currentFolder.children || currentFolder.children.length === 0) && (
                <div className="text-center text-gray-500 py-8">
                  This folder is empty
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Status bar */}
      <div className="px-4 py-1 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-xs text-gray-500">
        {currentFolder.children ? currentFolder.children.length : 0} items
      </div>
    </div>
  );
}
