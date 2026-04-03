import React, { useState, useRef, useEffect } from 'react';
import { useOS } from '../context/OSContext';

const Window = ({ 
  window, 
  isActive, 
  isFocused, 
  onClose, 
  onMinimize, 
  onMaximize, 
  onFocus,
  onPositionChange,
  onSizeChange,
  children 
}) => {
  const { isDarkMode } = useOS();
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const windowRef = useRef(null);

  // Don't render if minimized
  if (window.isMinimized) {
    return null;
  }

  const handleMouseDown = (e) => {
    if (e.target.closest('.window-controls')) return;
    onFocus();
    setIsDragging(true);
    setDragOffset({
      x: e.clientX - window.x,
      y: e.clientY - window.y
    });
  };

  const handleResizeStart = (e) => {
    e.stopPropagation();
    setIsResizing(true);
    onFocus();
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (isDragging) {
        const newX = Math.max(0, e.clientX - dragOffset.x);
        const newY = Math.max(28, e.clientY - dragOffset.y); // Account for menu bar
        onPositionChange(newX, newY);
      }
      if (isResizing && windowRef.current) {
        const newWidth = Math.max(400, e.clientX - window.x);
        const newHeight = Math.max(300, e.clientY - window.y);
        onSizeChange(newWidth, newHeight);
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
  }, [isDragging, isResizing, dragOffset, window.x, window.y, onPositionChange, onSizeChange]);

  return (
    <div
      ref={windowRef}
      className={`absolute rounded-xl shadow-2xl overflow-hidden animate-scale-in
        ${isFocused ? 'ring-1 ring-black/10 dark:ring-white/10' : ''}
        ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}
      style={{
        left: window.x,
        top: window.y,
        width: window.width,
        height: window.height,
        zIndex: window.zIndex,
      }}
      onClick={onFocus}
    >
      {/* Title Bar */}
      <div
        className={`h-10 flex items-center justify-between px-4 cursor-default
          ${isDarkMode 
            ? 'bg-gradient-to-b from-gray-800 to-gray-900 border-b border-gray-700' 
            : 'bg-gradient-to-b from-gray-100 to-gray-200 border-b border-gray-300'
          }`}
        onMouseDown={handleMouseDown}
        onDoubleClick={onMaximize}
      >
        {/* Traffic Lights */}
        <div className="window-controls flex items-center gap-2">
          <button
            onClick={(e) => { e.stopPropagation(); onClose(); }}
            className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 flex items-center justify-center group transition-colors"
          >
            <svg className="w-2 h-2 opacity-0 group-hover:opacity-100 text-red-900" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onMinimize(); }}
            className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 flex items-center justify-center group transition-colors"
          >
            <svg className="w-2 h-2 opacity-0 group-hover:opacity-100 text-yellow-900" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 10a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onMaximize(); }}
            className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 flex items-center justify-center group transition-colors"
          >
            <svg className="w-2 h-2 opacity-0 group-hover:opacity-100 text-green-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
          </button>
        </div>

        {/* Title */}
        <div className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
          {window.title}
        </div>

        {/* Spacer */}
        <div className="w-16" />
      </div>

      {/* Content */}
      <div 
        className={`h-[calc(100%-2.5rem)] overflow-auto ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}
      >
        {children}
      </div>

      {/* Resize Handle */}
      <div
        className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize z-10"
        onMouseDown={handleResizeStart}
      >
        <svg className="w-full h-full opacity-30" viewBox="0 0 10 10">
          <path d="M10 0L10 10L0 10" stroke="currentColor" strokeWidth="1" fill="none" />
          <path d="M10 3L10 10L3 10" stroke="currentColor" strokeWidth="1" fill="none" />
          <path d="M10 6L10 10L6 10" stroke="currentColor" strokeWidth="1" fill="none" />
        </svg>
      </div>
    </div>
  );
};

export default Window;
