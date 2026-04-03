import React, { useState, useRef, useEffect } from 'react';
import { useOS } from '../context/OSContext';

const Terminal = () => {
  const { isDarkMode } = useOS();
  const [history, setHistory] = useState([
    { type: 'output', content: 'Welcome to macOS Simulator Terminal' },
    { type: 'output', content: 'Type "help" for available commands.\n' },
  ]);
  const [input, setInput] = useState('');
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (cmd) => {
    const trimmedCmd = cmd.trim();
    const parts = trimmedCmd.split(' ');
    const command = parts[0].toLowerCase();
    const args = parts.slice(1);

    let output = '';

    switch (command) {
      case 'help':
        output = `Available commands:
  help     - Show this help message
  clear    - Clear terminal
  ls       - List directory contents
  pwd      - Print working directory
  whoami   - Display current user
  date     - Display current date/time
  echo     - Print text
  uname    - System information
  neofetch - System info with style`;
        break;
      case 'clear':
        setHistory([]);
        return;
      case 'ls':
        output = 'Documents  Downloads  Desktop  Pictures  Music  Videos  README.txt';
        break;
      case 'pwd':
        output = '/Users/macuser';
        break;
      case 'whoami':
        output = 'macuser';
        break;
      case 'date':
        output = new Date().toString();
        break;
      case 'echo':
        output = args.join(' ');
        break;
      case 'uname':
        output = 'Darwin macos-sim 23.0.0';
        break;
      case 'neofetch':
        output = `
        ██████╗  █████╗  ██████╗██╗  ██╗
        ██╔══██╗██╔══██╗██╔════╝██║  ██║
        ██████╔╝███████║██║     ███████║
        ██╔══██╗██╔══██║██║     ██╔══██║
        ██║  ██║██║  ██║╚██████╗██║  ██║
        ╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝
        
        OS: macOS Simulator
        Kernel: 23.0.0
        Shell: bash 5.2
        Theme: ${isDarkMode ? 'Dark' : 'Light'}
        CPU: Virtual Core i9
        Memory: 16GB
        `;
        break;
      case '':
        output = '';
        break;
      default:
        output = `Command not found: ${command}. Type "help" for available commands.`;
    }

    setHistory(prev => [
      ...prev,
      { type: 'input', content: trimmedCmd },
      ...(output ? [{ type: 'output', content: output }] : [])
    ]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      executeCommand(input);
      setInput('');
    }
  };

  return (
    <div 
      ref={containerRef}
      className={`h-full p-4 font-mono text-sm overflow-auto ${isDarkMode ? 'bg-black text-green-400' : 'bg-gray-900 text-green-400'}`}
      onClick={() => inputRef.current?.focus()}
    >
      {history.map((item, index) => (
        <div key={index} className="mb-1">
          {item.type === 'input' ? (
            <div className="flex items-center">
              <span className="text-blue-400 mr-2">➜</span>
              <span className="text-cyan-400 mr-2">~</span>
              <span>{item.content}</span>
            </div>
          ) : (
            <div className="whitespace-pre-wrap">{item.content}</div>
          )}
        </div>
      ))}
      
      <div className="flex items-center">
        <span className="text-blue-400 mr-2">➜</span>
        <span className="text-cyan-400 mr-2">~</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent outline-none text-green-400"
          autoFocus
          spellCheck={false}
        />
      </div>
    </div>
  );
};

export default Terminal;
