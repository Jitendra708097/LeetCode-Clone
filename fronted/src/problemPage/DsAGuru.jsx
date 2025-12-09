
import  { useState, useRef, useEffect } from 'react';
// import { streamChatResponse } from '../services/geminiService';
import { ICONS } from './constants';
import axiosClient from '../utils/axiosClient';

const AIChat = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };


  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = { author: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setError(null);
    
    const aiMessage = { author: 'ai', content: '' };
    setMessages(prev => [...prev, aiMessage]);

    await streamChatResponse(
      messages,
      input,
      (chunk) => {
        setMessages(prev => {
          const lastMessage = prev[prev.length - 1];
          if (lastMessage && lastMessage.author === 'ai') {
              const updatedLastMessage = { ...lastMessage, content: lastMessage.content + chunk };
              return [...prev.slice(0, -1), updatedLastMessage];
          }
          return prev;
        });
      },
      (err) => {
        setError(err);
        setMessages(prev => {
          const lastMessage = prev[prev.length - 1];
          if (lastMessage && lastMessage.author === 'ai') {
              const updatedLastMessage = { ...lastMessage, content: `Error: ${err}` };
              return [...prev.slice(0, -1), updatedLastMessage];
          }
          return prev;
        });
      }
    );

    setIsLoading(false);
  };
  
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full p-4 bg-[#0d1117]">
      <div className="flex-grow overflow-y-auto mb-4 space-y-4 pr-2">
        {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
                <div className="text-center">
                    <h2 className="text-lg font-semibold">AI Assistant</h2>
                    <p className="text-sm">Ask for hints, code explanations, or test cases.</p>
                </div>
            </div>
        )}
        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.author === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xl lg:max-w-2xl px-4 py-2 rounded-lg ${msg.author === 'user' ? 'bg-blue-800 text-white' : 'bg-gray-700 text-gray-200'}`}>
              <p className="whitespace-pre-wrap">{msg.content}</p>
            </div>
          </div>
        ))}
        {error && <div className="text-red-400 text-center text-sm">{error}</div>}
        <div ref={messagesEndRef} />
      </div>
      <div className="flex-shrink-0 relative">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask AI for help..."
          className="w-full p-3 pr-12 bg-[#161b22] border border-gray-700 rounded-lg text-sm text-gray-300 resize-none outline-none focus:ring-1 focus:ring-blue-500 transition"
          rows={2}
          disabled={isLoading}
        />
        <button
          onClick={handleSend}
          disabled={isLoading || !input.trim()}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition"
        >
          {isLoading ? (
            <div className="w-5 h-5">{ICONS.SPINNER}</div>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d="M8 15a.5.5 0 0 0 .5-.5V2.707l3.146 3.147a.5.5 0 0 0 .708-.708l-4-4a.5.5 0 0 0-.708 0l-4 4a.5.5 0 1 0 .708.708L7.5 2.707V14.5a.5.5 0 0 0 .5.5z"/>
            </svg>
          )}
        </button>
      </div>
    </div>
  );
};

export default AIChat;