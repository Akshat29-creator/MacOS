# macOS Simulator

A web-based macOS-inspired operating system simulation built with React, Tailwind CSS, and Vite.

## 🖥️ Features

### Core System
- **Desktop Environment** - Beautiful gradient wallpaper with desktop icons
- **Menu Bar** - Top status bar with time, battery, WiFi, and system controls
- **Dock** - Animated app launcher with bounce effects
- **Window Management** - Drag, resize, minimize, maximize, and close windows
- **Z-Index Layering** - Proper window stacking and focus management

### Applications
1. **Finder** - File explorer with grid/list views, sidebar navigation
2. **Terminal** - Command-line interface with bash-like commands
3. **TextEdit** - Rich text editor with word count and formatting
4. **Settings** - System preferences (display, sound, network, about)
5. **Browser** - Web browser simulation
6. **AI Assistant** - Interactive chatbot helper

### Advanced Features
- **Spotlight Search** - Quick app/file finder (⌘+Space)
- **Dark/Light Mode** - Full theming system with persistence
- **Keyboard Shortcuts** - Cmd+Space, Cmd+N, Escape, etc.
- **Persistent State** - localStorage for theme and file system
- **Smooth Animations** - Window open/close, dock bounce, transitions

## 📁 Project Structure

```
macos-sim/
├── public/                 # Static assets
├── src/
│   ├── apps/              # Application components
│   │   ├── AIAssistant.jsx    # AI chatbot
│   │   ├── Browser.jsx        # Web browser
│   │   ├── Finder.jsx         # File explorer
│   │   ├── Settings.jsx       # System settings
│   │   ├── Terminal.jsx       # Command terminal
│   │   └── TextEdit.jsx       # Text editor
│   ├── components/        # Reusable UI components
│   │   ├── Dock.jsx           # Bottom app dock
│   │   ├── MenuBar.jsx        # Top menu bar
│   │   ├── Spotlight.jsx      # Search overlay
│   │   └── Window.jsx         # Window container
│   ├── context/           # React Context
│   │   └── OSContext.jsx      # Global state management
│   ├── hooks/             # Custom hooks (future)
│   ├── utils/             # Utility functions (future)
│   ├── assets/            # Images, icons (future)
│   ├── App.jsx            # Main application component
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles + Tailwind
├── index.html             # HTML template
├── package.json           # Dependencies
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind configuration
└── postcss.config.js      # PostCSS configuration
```

## 🏗️ Architecture

### State Management (OSContext)
The entire OS state is managed through a React Context provider:

```javascript
{
  // Theme
  darkMode: boolean,
  
  // Windows
  windows: Array<Window>,
  activeWindowId: string | null,
  minimizedWindows: Array<string>,
  
  // File System
  fileSystem: FileSystemNode,
  
  // System Status
  currentTime: Date,
  batteryLevel: number,
  wifiConnected: boolean,
  
  // Spotlight
  spotlightOpen: boolean,
  spotlightQuery: string
}
```

### Window Management
- Each window has: id, appId, position, size, zIndex, isMinimized, isMaximized
- Z-index counter ensures proper layering
- Drag and resize handled with mouse events
- Focus switching updates z-index dynamically

### File System Simulation
Tree-based structure mimicking real file systems:
```javascript
{
  name: 'root',
  type: 'folder',
  children: [
    { name: 'Documents', type: 'folder', children: [...] },
    { name: 'file.txt', type: 'file', content: '...' }
  ]
}
```

### Component Hierarchy
```
App
├── OSProvider (Context)
│   └── Desktop
│       ├── MenuBar
│       ├── Window[] (dynamic)
│       │   └── App Content
│       ├── Spotlight
│       └── Dock
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
cd macos-sim
npm install
```

### Development

```bash
npm run dev
```

Opens at `http://localhost:3000`

### Production Build

```bash
npm run build
npm run preview
```

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| ⌘ + Space | Open Spotlight Search |
| ⌘ + N | New Finder window |
| Escape | Close Spotlight |
| Enter | Execute/Open selected item |
| ↑ ↓ | Navigate search results |

## 🎨 Design Decisions

### Why React + Tailwind?
- **Component-based**: Perfect for modular OS architecture
- **State management**: React Context handles global OS state elegantly
- **Styling**: Tailwind enables rapid UI development with consistent design
- **Performance**: Virtual DOM optimizes re-renders for window management

### Glass Morphism
Used backdrop-filter blur effects to recreate the macOS frosted glass aesthetic without copyrighted assets.

### Original Assets
All icons use emoji/unicode characters to avoid copyright issues while maintaining visual clarity.

### Theme System
CSS custom properties via Tailwind's @theme directive enable seamless dark/light mode switching.

## 📝 Terminal Commands

The Terminal app supports these commands:

```
help          - Show available commands
clear         - Clear terminal screen
ls            - List directory contents
cd <dir>      - Change directory
pwd           - Print working directory
cat <file>    - Display file contents
mkdir <name>  - Create directory
touch <name>  - Create empty file
rm <name>     - Remove file/directory
whoami        - Display current user
date          - Show current date/time
echo <text>   - Display text
history       - Show command history
```

## 🔮 Future Enhancements

- [ ] App Switcher (⌘+Tab)
- [ ] Split-screen multitasking
- [ ] Notifications system
- [ ] Calendar/Reminders apps
- [ ] Real-time collaboration features
- [ ] Plugin system for custom apps
- [ ] Mobile responsive mode
- [ ] Accessibility improvements

## 📄 License

MIT License - Feel free to use this project for learning or as a base for your own creations!

## 🙏 Credits

Built with:
- React 19
- Tailwind CSS 4
- Vite 5
- PostCSS

Inspired by macOS but not affiliated with Apple Inc.
