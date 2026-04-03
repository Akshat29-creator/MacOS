import { useState, useRef, useEffect } from 'react';

export function AIAssistant() {
  const [messages, setMessages] = useState([
    { 
      role: 'assistant', 
      content: "Hello! I'm your AI Assistant. How can I help you today? I can:\n\n• Answer questions about the system\n• Help you navigate files\n• Provide tips and tricks\n• Just chat with you!" 
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Pattern matching for responses
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return "Hello there! 👋 Great to see you! What would you like to explore today?";
    }
    
    if (lowerMessage.includes('help')) {
      return "I'd be happy to help! Here are some things you can do:\n\n📁 **Finder**: Browse your files and folders\n💻 **Terminal**: Run commands in the terminal\n📝 **TextEdit**: Create and edit documents\n⚙️ **Settings**: Customize your experience\n🌐 **Browser**: Surf the web\n\nJust click on any app icon in the Dock to open it!";
    }
    
    if (lowerMessage.includes('file') || lowerMessage.includes('folder') || lowerMessage.includes('document')) {
      return "The file system in macOS Simulator includes:\n\n📁 **Documents** - Your personal documents\n📁 **Downloads** - Downloaded files\n📁 **Pictures** - Image files\n📁 **Music** - Audio files\n📁 **Desktop** - Desktop files\n\nDouble-click folders to navigate, and use the sidebar for quick access!";
    }
    
    if (lowerMessage.includes('terminal') || lowerMessage.includes('command')) {
      return "The Terminal app supports many commands:\n\n• `ls` - List files\n• `cd` - Change directory\n• `pwd` - Show current path\n• `cat` - View file contents\n• `mkdir` - Create folder\n• `touch` - Create file\n• `rm` - Remove files\n• `help` - Show all commands\n\nTry opening Terminal from the Dock!";
    }
    
    if (lowerMessage.includes('dark mode') || lowerMessage.includes('theme')) {
      return "You can toggle Dark Mode by:\n\n1. Click the Apple menu () in the top-left\n2. Select 'Toggle Dark Mode'\n\nOr open Settings and go to General > Appearance!\n\nDark mode reduces eye strain and looks sleek! 🌙";
    }
    
    if (lowerMessage.includes('shortcut') || lowerMessage.includes('keyboard')) {
      return "Here are useful keyboard shortcuts:\n\n⌘ + Space - Open Spotlight Search\n⌘ + Tab - Switch between apps\n⌘ + Q - Quit application\n⌘ + W - Close window\n⌘ + N - New window\n\nSpotlight lets you quickly find apps and files!";
    }
    
    if (lowerMessage.includes('spotlight')) {
      return "Spotlight is your quick search tool! 🔍\n\nPress ⌘ + Space to open it, then:\n• Type to search for apps and files\n• Use ↑↓ arrows to navigate results\n• Press Enter to open selected item\n• Press Esc to close\n\nIt's the fastest way to find anything!";
    }
    
    if (lowerMessage.includes('who are you') || lowerMessage.includes('what are you')) {
      return "I'm an AI Assistant built into macOS Simulator! 🤖\n\nI'm here to help you navigate this virtual operating system, answer questions, and make your experience smoother. While I'm not a real AI, I try my best to provide helpful information!\n\nWhat would you like to know?";
    }
    
    if (lowerMessage.includes('thank')) {
      return "You're welcome! 😊 Feel free to ask me anything else. I'm always here to help!";
    }
    
    if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye')) {
      return "Goodbye! 👋 Have a great day! Feel free to come back anytime you need help.";
    }
    
    if (lowerMessage.includes('weather')) {
      return "I don't have access to real-time weather data in this simulation, but imagine it's a beautiful sunny day in the digital world! ☀️\n\nIn a real implementation, I could connect to weather APIs to show you actual forecasts!";
    }
    
    if (lowerMessage.includes('time') || lowerMessage.includes('date')) {
      const now = new Date();
      return `The current date and time is:\n\n📅 ${now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}\n🕐 ${now.toLocaleTimeString('en-US')}`;
    }
    
    // Default response
    const defaultResponses = [
      "That's interesting! Tell me more about what you'd like to do. I can help you navigate the system or answer questions about the available apps!",
      "I'm not sure I understand completely, but I'd love to help! You can ask me about:\n• How to use apps\n• Keyboard shortcuts\n• File management\n• System settings",
      "Great question! In this macOS Simulator, you have access to several apps. Try clicking on the icons in the Dock at the bottom of the screen to explore!",
      "Hmm, let me think about that... 🤔 While I'm a simulated assistant, I recommend exploring the different apps to see what you can do. The Finder is a great place to start!",
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    
    // Add user message
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    
    // Simulate AI typing
    setIsTyping(true);
    setTimeout(() => {
      const response = generateResponse(userMessage);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
      setIsTyping(false);
    }, 800 + Math.random() * 700);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="h-full flex flex-col bg-white dark:bg-macos-dark">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-purple-500 to-pink-500 text-white">
        <div className="flex items-center space-x-2">
          <span className="text-2xl">🤖</span>
          <div>
            <h2 className="font-semibold">AI Assistant</h2>
            <p className="text-xs opacity-80">Always here to help</p>
          </div>
        </div>
        <button className="p-2 hover:bg-white/20 rounded-full transition-colors">
          ⚙️
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                message.role === 'user'
                  ? 'bg-blue-500 text-white rounded-br-md'
                  : 'bg-gray-100 dark:bg-gray-800 rounded-bl-md'
              }`}
            >
              {message.role === 'assistant' && (
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-lg">🤖</span>
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Assistant</span>
                </div>
              )}
              <div className="text-sm whitespace-pre-wrap">{message.content}</div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl rounded-bl-md px-4 py-3">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask me anything..."
            className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-full bg-white dark:bg-gray-800 outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className={`p-2 rounded-full transition-colors ${
              input.trim() && !isTyping
                ? 'bg-blue-500 text-white hover:bg-blue-600'
                : 'bg-gray-300 dark:bg-gray-700 text-gray-500 cursor-not-allowed'
            }`}
          >
            ➤
          </button>
        </div>
        <div className="mt-2 flex items-center justify-center space-x-4 text-xs text-gray-500">
          <span>Press Enter to send</span>
          <span>•</span>
          <span>AI responses are simulated</span>
        </div>
      </div>
    </div>
  );
}
