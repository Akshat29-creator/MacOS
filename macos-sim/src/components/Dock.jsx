import { useOS } from '../context/OSContext';

export function Dock() {
  const { availableApps, openWindow, minimizedWindows, activeWindowId } = useOS();

  const handleAppClick = (appId) => {
    openWindow(appId);
  };

  return (
    <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50">
      <div className="glass rounded-2xl px-3 py-2 flex items-end space-x-2 backdrop-blur-xl">
        {availableApps.map((app) => {
          const isOpen = minimizedWindows.some(id => id) || true; // Simplified check
          const isActive = activeWindowId !== null;
          
          return (
            <div key={app.id} className="relative group">
              {/* Tooltip */}
              <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap pointer-events-none">
                {app.name}
              </div>
              
              {/* App Icon */}
              <button
                onClick={() => handleAppClick(app.id)}
                className="dock-icon w-14 h-14 flex items-center justify-center text-3xl rounded-xl hover:scale-125 transition-transform duration-200 cursor-pointer shadow-lg"
                style={{
                  background: `linear-gradient(135deg, ${getGradientForApp(app.id)})`,
                }}
              >
                {app.icon}
              </button>
              
              {/* Active indicator */}
              {isOpen && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-gray-400 dark:bg-gray-300 rounded-full"></div>
              )}
            </div>
          );
        })}
        
        {/* Separator */}
        <div className="w-px h-12 bg-gray-400/30 mx-2"></div>
        
        {/* Trash icon */}
        <div className="relative group">
          <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap pointer-events-none">
            Trash
          </div>
          <button className="dock-icon w-14 h-14 flex items-center justify-center text-3xl rounded-xl hover:scale-125 transition-transform duration-200 cursor-pointer shadow-lg"
            style={{
              background: 'linear-gradient(135deg, #e0e0e0, #bdbdbd)',
            }}
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
}

function getGradientForApp(appId) {
  const gradients = {
    finder: '#64b5f6, #1976d2',
    terminal: '#4caf50, #2e7d32',
    textedit: '#ffca28, #f57c00',
    settings: '#9e9e9e, #616161',
    browser: '#4fc3f7, #0288d1',
    assistant: '#ce93d8, #7b1fa2',
  };
  return gradients[appId] || '#9e9e9e, #616161';
}
