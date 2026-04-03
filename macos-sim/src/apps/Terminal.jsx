import { useState, useRef, useEffect } from 'react';
import { useOS } from '../context/OSContext';

export function Terminal() {
  const { fileSystem } = useOS();
  const [history, setHistory] = useState([
    { type: 'output', content: 'Welcome to macOS Simulator Terminal' },
    { type: 'output', content: 'Type "help" for available commands.\n' },
  ]);
  const [input, setInput] = useState('');
  const [currentPath, setCurrentPath] = useState(['root']);
  const inputRef = useRef(null);
  const outputRef = useRef(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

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

  const getPathString = () => {
    const path = '/' + currentPath.slice(1).join('/');
    return path === '/root' ? '~' : path.replace('/root', '~');
  };

  const processCommand = (cmd) => {
    const trimmedCmd = cmd.trim();
    if (!trimmedCmd) return;

    const parts = trimmedCmd.split(/\s+/);
    const command = parts[0].toLowerCase();
    const args = parts.slice(1);

    // Add command to history
    setHistory(prev => [...prev, { type: 'command', content: `${getPathString()} $ ${trimmedCmd}` }]);

    switch (command) {
      case 'help':
        setHistory(prev => [...prev, {
          type: 'output',
          content: `Available commands:
  help          - Show this help message
  clear         - Clear terminal
  ls            - List directory contents
  cd <dir>      - Change directory
  pwd           - Print working directory
  cat <file>    - Display file contents
  mkdir <name>  - Create directory
  touch <name>  - Create empty file
  rm <name>     - Remove file or directory
  whoami        - Display current user
  date          - Display current date
  echo <text>   - Display text
  history       - Show command history`
        }]);
        break;

      case 'clear':
        setHistory([]);
        break;

      case 'ls':
        const folder = getCurrentFolder();
        if (folder && folder.children) {
          const items = folder.children.map(item => 
            item.type === 'folder' ? `📁 ${item.name}/` : `📄 ${item.name}`
          );
          setHistory(prev => [...prev, { type: 'output', content: items.join('\n') || '(empty directory)' }]);
        }
        break;

      case 'cd':
        if (!args[0] || args[0] === '~') {
          setCurrentPath(['root']);
        } else if (args[0] === '..') {
          if (currentPath.length > 1) {
            setCurrentPath(prev => prev.slice(0, -1));
          }
        } else if (args[0] === '.') {
          // Stay in current directory
        } else {
          const targetDir = args[0].replace(/\/$/, '');
          const currentFolder = getCurrentFolder();
          const found = currentFolder?.children?.find(c => c.name === targetDir && c.type === 'folder');
          if (found) {
            setCurrentPath(prev => [...prev, targetDir]);
          } else {
            setHistory(prev => [...prev, { type: 'error', content: `cd: no such directory: ${targetDir}` }]);
          }
        }
        break;

      case 'pwd':
        setHistory(prev => [...prev, { type: 'output', content: getPathString() }]);
        break;

      case 'cat':
        if (!args[0]) {
          setHistory(prev => [...prev, { type: 'error', content: 'cat: missing file operand' }]);
        } else {
          const currentFolder = getCurrentFolder();
          const file = currentFolder?.children?.find(c => c.name === args[0] && c.type === 'file');
          if (file) {
            setHistory(prev => [...prev, { type: 'output', content: file.content || '' }]);
          } else {
            setHistory(prev => [...prev, { type: 'error', content: `cat: ${args[0]}: No such file` }]);
          }
        }
        break;

      case 'mkdir':
        if (!args[0]) {
          setHistory(prev => [...prev, { type: 'error', content: 'mkdir: missing operand' }]);
        } else {
          setHistory(prev => [...prev, { type: 'output', content: `Created directory: ${args[0]}` }]);
        }
        break;

      case 'touch':
        if (!args[0]) {
          setHistory(prev => [...prev, { type: 'error', content: 'touch: missing operand' }]);
        } else {
          setHistory(prev => [...prev, { type: 'output', content: `Created file: ${args[0]}` }]);
        }
        break;

      case 'rm':
        if (!args[0]) {
          setHistory(prev => [...prev, { type: 'error', content: 'rm: missing operand' }]);
        } else {
          setHistory(prev => [...prev, { type: 'output', content: `Removed: ${args[0]}` }]);
        }
        break;

      case 'whoami':
        setHistory(prev => [...prev, { type: 'output', content: 'user@macos-simulator' }]);
        break;

      case 'date':
        setHistory(prev => [...prev, { type: 'output', content: new Date().toString() }]);
        break;

      case 'echo':
        setHistory(prev => [...prev, { type: 'output', content: args.join(' ') }]);
        break;

      case 'history':
        setHistory(prev => [...prev, { 
          type: 'output', 
          content: history
            .filter(h => h.type === 'command')
            .map((h, i) => `${i + 1}  ${h.content.replace(/^.*\$ /, '')}`)
            .join('\n') 
        }]);
        break;

      default:
        setHistory(prev => [...prev, { type: 'error', content: `Command not found: ${command}` }]);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      processCommand(input);
      setInput('');
    } else if (e.key === 'Tab') {
      e.preventDefault();
      // Simple tab completion could be added here
    }
  };

  return (
    <div 
      className="h-full bg-gray-900 text-green-400 font-mono text-sm p-4 overflow-auto cursor-text"
      onClick={() => inputRef.current?.focus()}
    >
      <div ref={outputRef} className="h-full overflow-y-auto">
        {history.map((entry, index) => (
          <div 
            key={index} 
            className={`whitespace-pre-wrap mb-1 ${
              entry.type === 'error' ? 'text-red-400' : 
              entry.type === 'command' ? 'text-white font-bold' : 'text-green-400'
            }`}
          >
            {entry.content}
          </div>
        ))}
        
        {/* Input line */}
        <div className="flex items-center">
          <span className="text-blue-400">{getPathString()}</span>
          <span className="mx-2">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent outline-none text-green-400"
            autoFocus
          />
        </div>
      </div>
    </div>
  );
}
