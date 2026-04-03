import { useState, useRef, useEffect } from 'react';
import { useOS } from '../context/OSContext';

export function Window({ window: win, children }) {
  const { activeWindowId, bringToFront, closeWindow, minimizeWindow, toggleMaximize, updateWindowPosition, updateWindowSize } = useOS();
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, width: 0, height: 0 });
  const windowRef = useRef(null);

  const isActive = activeWindowId === win.id;
  const isMinimized = false; // Handled by parent

  useEffect(() => {
    if (isDragging || isResizing) {
      document.body.style.cursor = isDragging ? 'grabbing' : 'se-resize';
    } else {
      document.body.style.cursor = 'default';
    }
    
    return () => {
      document.body.style.cursor = 'default';
    };
  }, [isDragging, isResizing]);

  const handleMouseDown = (e) => {
    if (e.target.closest('.window-controls')) return;
    bringToFront(win.id);
  };

  const handleTitleBarMouseDown = (e) => {
    if (e.button !== 0) return; // Only left click
    e.preventDefault();
    bringToFront(win.id);
    setIsDragging(true);
    setDragOffset({
      x: e.clientX - win.position.x,
      y: e.clientY - win.position.y,
    });
  };

  const handleResizeMouseDown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    bringToFront(win.id);
    setIsResizing(true);
    setResizeStart({
      x: e.clientX,
      y: e.clientY,
      width: win.size.width,
      height: win.size.height,
    });
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (isDragging) {
        const newX = Math.max(0, e.clientX - dragOffset.x);
        const newY = Math.max(32, e.clientY - dragOffset.y); // Account for menu bar
        updateWindowPosition(win.id, { x: newX, y: newY });
      }
      
      if (isResizing) {
        const deltaX = e.clientX - resizeStart.x;
        const deltaY = e.clientY - resizeStart.y;
        const newWidth = Math.max(400, resizeStart.width + deltaX);
        const newHeight = Math.max(300, resizeStart.height + deltaY);
        updateWindowSize(win.id, { width: newWidth, height: newHeight });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
    };

    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizing, dragOffset, resizeStart, win.id, updateWindowPosition, updateWindowSize]);

  if (isMinimized) return null;

  return (
    <div
      ref={windowRef}
      className={`absolute window-shadow rounded-lg overflow-hidden transition-opacity duration-200 ${
        isActive ? 'opacity-100' : 'opacity-95'
      } ${win.isMaximized ? 'inset-0 rounded-none' : ''}`}
      style={{
        left: win.isMaximized ? 0 : win.position.x,
        top: win.isMaximized ? 32 : win.position.y,
        width: win.isMaximized ? '100%' : win.size.width,
        height: win.isMaximized ? 'calc(100% - 32px - 80px)' : win.size.height,
        zIndex: win.zIndex,
      }}
      onMouseDown={handleMouseDown}
    >
      {/* Window background */}
      <div className={`w-full h-full flex flex-col ${
        isActive 
          ? 'bg-white dark:bg-macos-dark' 
          : 'bg-gray-100 dark:bg-macos-darker'
      }`}>
        {/* Title bar */}
        <div
          className={`h-10 flex items-center justify-between px-4 cursor-default ${
            isActive
              ? 'bg-gray-200 dark:bg-gray-800'
              : 'bg-gray-100 dark:bg-gray-900'
          }`}
          onMouseDown={handleTitleBarMouseDown}
        >
          {/* Window controls */}
          <div className="window-controls flex items-center space-x-2">
            <button
              onClick={() => closeWindow(win.id)}
              className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 flex items-center justify-center group"
            >
              <span className="opacity-0 group-hover:opacity-100 text-xs text-black">×</span>
            </button>
            <button
              onClick={() => minimizeWindow(win.id)}
              className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 flex items-center justify-center group"
            >
              <span className="opacity-0 group-hover:opacity-100 text-xs text-black">−</span>
            </button>
            <button
              onClick={() => toggleMaximize(win.id)}
              className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 flex items-center justify-center group"
            >
              <span className="opacity-0 group-hover:opacity-100 text-xs text-black">+</span>
            </button>
          </div>

          {/* Title */}
          <div className="flex-1 text-center">
            <span className={`text-sm font-medium ${isActive ? 'text-gray-700 dark:text-gray-200' : 'text-gray-500'}`}>
              {win.icon} {win.title}
            </span>
          </div>

          {/* Spacer for balance */}
          <div className="w-16"></div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto relative">
          {children}
        </div>

        {/* Resize handle */}
        {!win.isMaximized && (
          <div
            className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize z-10"
            onMouseDown={handleResizeMouseDown}
          >
            <svg className="w-full h-full text-gray-400" viewBox="0 0 16 16">
              <path d="M14 14L2 14M14 14L14 2M14 14L8 14M14 14L14 8" stroke="currentColor" strokeWidth="1" fill="none"/>
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}
