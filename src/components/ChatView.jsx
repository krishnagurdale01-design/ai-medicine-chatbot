import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Plus, Trash2, MessageSquare, History, AlertCircle, Bot, User, Sparkles } from 'lucide-react';
import { getBotResponse } from '../utils/chatEngine';

export default function ChatView({ user }) {
  const [sessions, setSessions] = useState([]);
  const [currentSessionId, setCurrentSessionId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const messagesEndRef = useRef(null);

  // Recommendations chips
  const suggestedQueries = [
    "What are the side effects of Medica-Paracetamol?",
    "Warnings for Medica-Ibuprofen",
    "Composition of Medica-Amoxicillin",
    "How to take Medica-Omeprazole?"
  ];

  // Load chat sessions from localStorage on mount
  useEffect(() => {
    const savedSessions = localStorage.getItem('medica_chat_sessions');
    if (savedSessions) {
      try {
        const parsed = JSON.parse(savedSessions);
        setSessions(parsed);
        if (parsed.length > 0) {
          // Load the latest session
          setCurrentSessionId(parsed[0].id);
          setMessages(parsed[0].messages);
        } else {
          startNewSession();
        }
      } catch (e) {
        console.error("Error loading chat sessions", e);
        startNewSession();
      }
    } else {
      startNewSession();
    }
  }, []);

  // Scroll to bottom whenever messages list updates
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const startNewSession = () => {
    const newId = Date.now().toString();
    const newSession = {
      id: newId,
      title: 'New Consultation',
      timestamp: new Date().toISOString(),
      messages: [
        {
          id: 'welcome',
          sender: 'bot',
          text: "Welcome to Medica AI Medical Assistant. I can provide composition, usage, warning, and side-effect details from the Medica product catalog. What product or chemical formulation can I assist you with today?",
          timestamp: new Date().toISOString()
        }
      ]
    };
    
    // Update local state
    setMessages(newSession.messages);
    setCurrentSessionId(newId);
  };

  const handleSelectSession = (sessionId) => {
    const session = sessions.find(s => s.id === sessionId);
    if (session) {
      setCurrentSessionId(sessionId);
      setMessages(session.messages);
    }
  };

  const handleDeleteSession = (sessionId, e) => {
    e.stopPropagation();
    const updatedSessions = sessions.filter(s => s.id !== sessionId);
    setSessions(updatedSessions);
    localStorage.setItem('medica_chat_sessions', JSON.stringify(updatedSessions));

    if (currentSessionId === sessionId) {
      if (updatedSessions.length > 0) {
        setCurrentSessionId(updatedSessions[0].id);
        setMessages(updatedSessions[0].messages);
      } else {
        startNewSession();
      }
    }
  };

  const handleSendMessage = (textToSend) => {
    if (!textToSend.trim()) return;

    const userMessage = {
      id: Date.now().toString() + '-user',
      sender: 'user',
      text: textToSend.trim(),
      timestamp: new Date().toISOString()
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInputValue('');
    setIsTyping(true);

    // Simulate typing latency
    setTimeout(() => {
      const response = getBotResponse(textToSend);
      const botMessage = {
        id: Date.now().toString() + '-bot',
        sender: 'bot',
        text: response.text,
        timestamp: new Date().toISOString()
      };

      const finalMessages = [...newMessages, botMessage];
      setMessages(finalMessages);
      setIsTyping(false);

      // Save to sessions
      let updatedSessions = [...sessions];
      const sessionIndex = updatedSessions.findIndex(s => s.id === currentSessionId);

      if (sessionIndex !== -1) {
        // Update existing session
        updatedSessions[sessionIndex].messages = finalMessages;
        // If it was named "New Consultation", update the name to the first query
        if (updatedSessions[sessionIndex].title === 'New Consultation') {
          updatedSessions[sessionIndex].title = textToSend.substring(0, 30) + (textToSend.length > 30 ? '...' : '');
        }
      } else {
        // Create new session entry
        const newSessionEntry = {
          id: currentSessionId,
          title: textToSend.substring(0, 30) + (textToSend.length > 30 ? '...' : ''),
          timestamp: new Date().toISOString(),
          messages: finalMessages
        };
        updatedSessions = [newSessionEntry, ...updatedSessions];
      }

      setSessions(updatedSessions);
      localStorage.setItem('medica_chat_sessions', JSON.stringify(updatedSessions));
    }, 1200);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  return (
    <div className="flex h-[calc(100vh-8.5rem)] md:h-[calc(100vh-4.5rem)] gap-4 py-4 relative overflow-hidden">
      
      {/* Search History Panel (Left sidebar) */}
      <aside className={`
        absolute inset-y-4 left-0 z-10 w-64 md:w-72 bg-white border border-slate-200 rounded-2xl p-4 flex flex-col transition-all duration-300 shadow-lg md:shadow-none md:relative md:translate-x-0
        ${showHistory ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100">
          <h3 className="font-extrabold text-sm text-slate-700 flex items-center space-x-2">
            <History className="h-4 w-4 text-medical-600" />
            <span>Search & Chat History</span>
          </h3>
          <button 
            onClick={() => setShowHistory(false)}
            className="text-xs text-slate-400 hover:text-slate-600 md:hidden font-bold"
          >
            Close
          </button>
        </div>

        {/* Start New Chat Button */}
        <button
          onClick={() => {
            startNewSession();
            setShowHistory(false);
          }}
          className="flex items-center justify-center space-x-2 rounded-xl bg-medical-50 border border-medical-100 hover:bg-medical-100/70 p-3 text-sm font-bold text-medical-700 w-full mb-4 transition-all duration-200"
        >
          <Plus className="h-4 w-4" />
          <span>New Consultation</span>
        </button>

        {/* Sessions List */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {sessions.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs">
              No recent inquiries.
            </div>
          ) : (
            sessions.map((session) => {
              const isSelected = session.id === currentSessionId;
              return (
                <button
                  key={session.id}
                  onClick={() => {
                    handleSelectSession(session.id);
                    setShowHistory(false);
                  }}
                  className={`
                    flex w-full items-center justify-between rounded-xl p-3 text-left transition-all duration-200 group border
                    ${isSelected 
                      ? 'bg-slate-50 border-slate-200 text-slate-800 shadow-sm' 
                      : 'border-transparent text-slate-500 hover:bg-slate-50/50 hover:text-slate-700'}
                  `}
                >
                  <div className="flex items-center space-x-2.5 min-w-0 flex-1">
                    <MessageSquare className={`h-4 w-4 shrink-0 ${isSelected ? 'text-medical-600' : 'text-slate-400'}`} />
                    <span className="text-xs font-bold truncate">{session.title}</span>
                  </div>
                  <button
                    onClick={(e) => handleDeleteSession(session.id, e)}
                    className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-500 p-1 rounded-lg transition-all"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </button>
              );
            })
          )}
        </div>
      </aside>

      {/* Main Chat Interface */}
      <main className="flex-1 bg-white border border-slate-200 rounded-2xl flex flex-col overflow-hidden shadow-sm relative">
        {/* Chat Header */}
        <header className="flex h-16 items-center justify-between border-b border-slate-100 px-6 bg-gradient-to-r from-white to-medical-50/20">
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-medical-100 text-medical-600 border border-medical-200/50 font-bold">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-sm text-slate-800 flex items-center space-x-1.5 leading-none">
                <span>AI Health Assistant</span>
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              </h2>
              <span className="text-[10px] text-slate-400 font-medium">Medica Product Consultant</span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="md:hidden flex items-center space-x-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              <History className="h-3.5 w-3.5" />
              <span>History</span>
            </button>
          </div>
        </header>

        {/* Message Log */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          <AnimatePresence initial={false}>
            {messages.map((msg) => {
              const isBot = msg.sender === 'bot';
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`flex gap-3 max-w-[85%] md:max-w-[75%] ${isBot ? 'flex-row' : 'flex-row-reverse'}`}>
                    {/* Avatar */}
                    <div className={`
                      flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-xs font-bold
                      ${isBot 
                        ? 'bg-medical-50 border-medical-200 text-medical-700' 
                        : 'bg-slate-100 border-slate-200 text-slate-700'}
                    `}>
                      {isBot ? <Bot className="h-4.5 w-4.5" /> : <User className="h-4.5 w-4.5" />}
                    </div>

                    {/* Bubble */}
                    <div className="space-y-1">
                      <div className={`
                        rounded-2xl px-4 py-3 text-xs md:text-sm shadow-sm leading-relaxed whitespace-pre-wrap
                        ${isBot 
                          ? 'bg-slate-50 border border-slate-100 text-slate-800' 
                          : 'bg-medical-600 text-white font-medium'}
                      `}>
                        {/* Custom formatting for bold text */}
                        {msg.text.split('\n').map((line, idx) => {
                          // Simple markdown parser for bolding **text** and bullet points
                          let formattedLine = line;
                          const boldRegex = /\*\*(.*?)\*\*/g;
                          
                          // Check if it's a bullet point
                          const isBullet = line.startsWith('* ') || line.startsWith('- ');
                          if (isBullet) {
                            formattedLine = line.substring(2);
                          }

                          const content = [];
                          let lastIndex = 0;
                          let match;
                          while ((match = boldRegex.exec(formattedLine)) !== null) {
                            if (match.index > lastIndex) {
                              content.push(formattedLine.substring(lastIndex, match.index));
                            }
                            content.push(<strong key={match.index} className="font-extrabold text-medical-800">{match[1]}</strong>);
                            lastIndex = boldRegex.lastIndex;
                          }
                          if (lastIndex < formattedLine.length) {
                            content.push(formattedLine.substring(lastIndex));
                          }

                          return (
                            <div key={idx} className={isBullet ? 'pl-4 relative before:absolute before:left-1 before:top-2 before:h-1.5 before:w-1.5 before:rounded-full before:bg-medical-500 my-1' : 'my-1'}>
                              {content.length > 0 ? content : formattedLine}
                            </div>
                          );
                        })}
                      </div>

                      {/* Disclaimer underneath every bot response */}
                      {isBot && (
                        <div className="flex items-center space-x-1 px-1 pt-1 text-[10px] text-slate-400 font-semibold italic">
                          <AlertCircle className="h-3 w-3 text-amber-500 shrink-0" />
                          <span>This information is for educational purposes only and is not medical advice.</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex justify-start">
              <div className="flex gap-3 max-w-[75%]">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border bg-medical-50 border-medical-200 text-medical-700 text-xs">
                  <Bot className="h-4.5 w-4.5" />
                </div>
                <div className="rounded-2xl px-4 py-3 bg-slate-50 border border-slate-100 flex items-center space-x-1.5 shadow-sm">
                  <span className="h-2 w-2 rounded-full bg-medical-500 animate-bounce [animation-delay:-0.3s]" />
                  <span className="h-2 w-2 rounded-full bg-medical-500 animate-bounce [animation-delay:-0.15s]" />
                  <span className="h-2 w-2 rounded-full bg-medical-500 animate-bounce" />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggestion Chips */}
        {messages.length === 1 && (
          <div className="px-6 py-2 border-t border-slate-100 flex flex-wrap gap-2 bg-slate-50/20">
            {suggestedQueries.map((query, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(query)}
                className="rounded-full bg-white border border-slate-200 hover:border-medical-300 hover:bg-medical-50/30 px-3.5 py-1.5 text-xs font-semibold text-slate-600 transition-all shadow-sm"
              >
                {query}
              </button>
            ))}
          </div>
        )}

        {/* Input Bar */}
        <footer className="p-4 border-t border-slate-100 bg-white">
          <form onSubmit={handleFormSubmit} className="flex gap-3">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about composition, usage, warnings or side effects..."
              className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-xs md:text-sm outline-none focus:border-medical-500 focus:ring-2 focus:ring-medical-500/10 transition-all placeholder:text-slate-400"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              className="rounded-xl bg-gradient-to-r from-medical-600 to-medical-700 px-5 text-white hover:from-medical-700 hover:to-medical-800 shadow-md shadow-medical-500/10 active:scale-[0.97] transition-all disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center"
            >
              <Send className="h-4.5 w-4.5" />
            </button>
          </form>
        </footer>
      </main>
    </div>
  );
}
