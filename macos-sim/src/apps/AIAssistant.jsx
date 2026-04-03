import React, { useState, useRef, useEffect } from 'react';
import { useOS } from '../context/OSContext';

const AIAssistant = () => {
  const { isDarkMode } = useOS();
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! I\'m your AI assistant. How can I help you today?' }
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
    const responses = {
      hello: "Hi there! 👋 How can I assist you?",
      hi: "Hello! What can I do for you today?",
      help: "I can help you with:\n• Answering questions\n• Providing information\n• Assisting with tasks\n• Just chatting!\n\nWhat would you like to know?",
      'how are you': "I'm doing great, thank you for asking! 😊 How about you?",
      weather: "I don't have access to real-time weather data, but I hope it's sunny where you are! ☀️",
      time: `The current time is ${new Date().toLocaleTimeString()}. 🕐`,
      date: `Today is ${new Date().toLocaleDateString()}. 📅`,
      thanks: "You're welcome! Is there anything else I can help you with?",
      bye: "Goodbye! Have a great day! 👋",
      name: "I'm your AI Assistant, here to help you navigate this macOS simulation!",
      creator: "This macOS Simulator was created as a demonstration of modern web technologies using React and Tailwind CSS.",
      default: "That's interesting! Tell me more about that. I'm here to listen and help however I can."
    };

    const lowerMessage = userMessage.toLowerCase();
    
    for (const [key, response] of Object.entries(responses)) {
      if (lowerMessage.includes(key) && key !== 'default') {
        return response;
      }
    }
    
    return responses.default;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsTyping(true);

    // Simulate AI thinking delay
    setTimeout(() => {
      const response = generateResponse(userMessage);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
      setIsTyping(false);
    }, 800 + Math.random() * 500);
  };

  return (
    <div className={`h-full flex flex-col ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      {/* Header */}
      <div className={`px-4 py-3 border-b ${isDarkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-gray-50'}`}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center text-white text-sm">
            🤖
          </div>
          <div>
            <div className="font-medium text-sm">AI Assistant</div>
            <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              {isTyping ? 'Typing...' : 'Online'}
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm
                ${message.role === 'user'
                  ? 'bg-blue-500 text-white rounded-br-md'
                  : isDarkMode 
                    ? 'bg-gray-800 text-white rounded-bl-md'
                    : 'bg-gray-100 text-gray-900 rounded-bl-md'
                }`}
            >
              <div className="whitespace-pre-wrap">{message.content}</div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className={`px-4 py-2 rounded-2xl rounded-bl-md ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-gray-400 animate-pulse" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 rounded-full bg-gray-400 animate-pulse" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 rounded-full bg-gray-400 animate-pulse" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className={`p-4 border-t ${isDarkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-gray-50'}`}>
        <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${isDarkMode ? 'bg-gray-700' : 'bg-white border border-gray-300'}`}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 bg-transparent outline-none text-sm"
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className={`p-2 rounded-full transition-colors ${input.trim() && !isTyping ? 'bg-blue-500 text-white hover:bg-blue-600' : 'opacity-50 cursor-not-allowed'}`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
};

export default AIAssistant;
