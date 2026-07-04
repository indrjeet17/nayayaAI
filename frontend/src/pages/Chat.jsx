import React, { useState, useEffect, useRef } from 'react';
import { useChat } from '../context/ChatContext';
import { useNotification } from '../context/NotificationContext';
import { 
  FiSend, FiPlus, FiMessageSquare, FiCopy, FiRefreshCw, 
  FiSquare, FiMic, FiUser, FiActivity, FiVolume2 
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/ui/Button';

// A lightweight Markdown-to-HTML parser for mock legal data rendering
const renderMarkdown = (text) => {
  if (!text) return '';
  
  // Format bold text
  let formatted = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  
  // Format lists (ordered / unordered)
  const lines = formatted.split('\n');
  const renderedLines = lines.map((line) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('- ')) {
      return `<li class="ml-4 list-disc my-1 text-xs sm:text-sm">${trimmed.substring(2)}</li>`;
    }
    if (/^\d+\.\s/.test(trimmed)) {
      const match = trimmed.match(/^(\d+)\.\s(.*)/);
      return `<li class="ml-4 list-decimal my-1 text-xs sm:text-sm">${match[2]}</li>`;
    }
    if (trimmed.startsWith('### ')) {
      return `<h4 class="text-sm font-bold text-slate-900 dark:text-white mt-4 mb-2">${trimmed.substring(4)}</h4>`;
    }
    if (trimmed.startsWith('## ')) {
      return `<h3 class="text-base font-bold text-slate-900 dark:text-white mt-5 mb-2">${trimmed.substring(3)}</h3>`;
    }
    return line ? `<p class="my-1.5 leading-relaxed text-xs sm:text-sm">${line}</p>` : '';
  });

  return renderedLines.join('');
};

export const Chat = () => {
  const { 
    threads, activeThreadId, activeMessages, isTyping, 
    selectThread, createNewChat, sendMessage, stopGeneration, regenerateResponse 
  } = useChat();
  const { showToast } = useNotification();

  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const chatEndRef = useRef(null);

  const suggestedPrompts = [
    'How do I file an RTI?',
    'Remedies for property encroachment',
    'Tenant eviction notice steps',
    'Customer liability for banking fraud'
  ];

  // Auto Scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeMessages, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendMessage(inputText);
    setInputText('');
  };

  const handleSuggest = (promptText) => {
    sendMessage(promptText);
  };

  const handleCopy = (content) => {
    navigator.clipboard.writeText(content);
    showToast('Response copied to clipboard', 'success');
  };

  const handleVoiceInput = () => {
    setIsRecording(true);
    showToast('Listening... Speak your legal query.', 'info');
    setTimeout(() => {
      setIsRecording(false);
      setInputText('How do I file a consumer complaint for a defective mobile phone?');
      showToast('Voice transcribed successfully', 'success');
    }, 2500);
  };

  return (
    <div className="flex h-[calc(100vh-100px)] gap-4 select-none relative">
      
      {/* 1. Sidebar Threads (hidden on mobile, responsive absolute on medium) */}
      <aside className="hidden md:flex flex-col w-64 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 p-4 shrink-0 overflow-y-auto shadow-premium dark:shadow-premium-dark">
        <Button 
          variant="primary" 
          onClick={createNewChat} 
          className="w-full justify-start py-2.5 mb-4 text-xs font-semibold"
          icon={FiPlus}
        >
          New Chat Consultation
        </Button>

        <div className="space-y-1 flex-1 overflow-y-auto">
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">History</h3>
          {threads.map((t) => {
            const isActive = t.id === activeThreadId;
            return (
              <button
                key={t.id}
                onClick={() => selectThread(t.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-primary/10 text-primary border border-primary/20 dark:bg-primary/20 dark:text-blue-350 dark:border-primary/30'
                    : 'text-slate-500 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <FiMessageSquare className={`h-4 w-4 shrink-0 ${isActive ? 'text-primary' : 'text-slate-400'}`} />
                <div className="flex-1 truncate">
                  <p className="font-semibold truncate">{t.title}</p>
                  <span className="text-[9px] text-slate-400 font-medium block mt-0.5">{t.timestamp}</span>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* 2. Main Chat View */}
      <section className="flex-grow flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 shadow-premium dark:shadow-premium-dark overflow-hidden relative">
        
        {/* Messages list */}
        <div className="flex-grow overflow-y-auto p-4 sm:p-6 space-y-6">
          {activeMessages.length > 0 ? (
            <AnimatePresence>
              {activeMessages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex gap-4 max-w-3xl ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
                  >
                    {/* Avatar */}
                    <div className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${
                      isUser 
                        ? 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300' 
                        : 'bg-gradient-to-tr from-primary to-secondary text-white font-bold'
                    }`}>
                      {isUser ? <FiUser className="h-4 w-4" /> : 'AI'}
                    </div>

                    {/* Content Speech Bubble */}
                    <div className="space-y-2">
                      <div className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed border ${
                        isUser 
                          ? 'bg-slate-50 border-slate-200/60 dark:bg-slate-850 dark:border-slate-800 rounded-tr-none text-slate-800 dark:text-slate-100' 
                          : 'bg-white border-transparent dark:bg-transparent rounded-tl-none text-slate-850 dark:text-slate-200'
                      }`}>
                        {isUser ? (
                          <p>{msg.content}</p>
                        ) : (
                          <div 
                            className="prose dark:prose-invert max-w-none"
                            dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.content) }}
                          />
                        )}
                      </div>

                      {/* Action buttons (only for AI responses) */}
                      {!isUser && msg.content && (
                        <div className="flex items-center gap-1 pl-1 text-[10px] text-slate-400 font-medium select-none">
                          <button
                            onClick={() => handleCopy(msg.content)}
                            className="flex items-center gap-1 p-1 hover:text-slate-700 dark:hover:text-white rounded transition-colors"
                            title="Copy response"
                          >
                            <FiCopy className="h-3.5 w-3.5" />
                            <span>Copy</span>
                          </button>
                          {msg.id === activeMessages[activeMessages.length - 1].id && (
                            <button
                              onClick={regenerateResponse}
                              className="flex items-center gap-1 p-1 hover:text-slate-700 dark:hover:text-white rounded transition-colors ml-2"
                              title="Regenerate response"
                            >
                              <FiRefreshCw className="h-3.5 w-3.5" />
                              <span>Regenerate</span>
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          ) : (
            // Suggested Prompts Landing
            <div className="h-full flex flex-col items-center justify-center text-center p-6">
              <span className="h-14 w-14 rounded-2xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white text-2xl font-bold shadow-lg mb-6">
                Δ
              </span>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">NyayaAI Legal Assistant</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mt-2 leading-relaxed">
                Describe your dispute, contract question, or grievance. Our AI will guide you through relevant statutes and forms.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg w-full">
                {suggestedPrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSuggest(prompt)}
                    className="p-3 text-left rounded-xl bg-slate-50 dark:bg-slate-850 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/40 dark:border-slate-850 text-xs text-slate-700 dark:text-slate-350 transition-colors font-medium"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Typing/Thinking Indicator */}
          {isTyping && (
            <div className="flex gap-4 items-start max-w-xl">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-primary to-secondary text-white font-bold flex items-center justify-center shrink-0">
                AI
              </div>
              <div className="bg-slate-50 dark:bg-slate-850/40 p-4 border border-slate-100 dark:border-slate-850 rounded-2xl rounded-tl-none flex items-center gap-1.5 py-3">
                <span className="h-2 w-2 rounded-full bg-slate-400 dark:bg-slate-600 animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="h-2 w-2 rounded-full bg-slate-400 dark:bg-slate-600 animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="h-2 w-2 rounded-full bg-slate-400 dark:bg-slate-600 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/60">
          <form onSubmit={handleSend} className="relative flex items-center gap-2 max-w-3xl mx-auto">
            {/* Input field */}
            <input
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask a legal question... (e.g. How to draft an FIR for theft?)"
              className="w-full pl-4 pr-24 py-3 rounded-2xl bg-white dark:bg-slate-850 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-750 outline-none focus:border-primary text-xs sm:text-sm font-sans transition-colors"
            />
            
            {/* Action buttons inside bar */}
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
              {/* Voice button */}
              <button
                type="button"
                onClick={handleVoiceInput}
                className={`p-2 rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ${
                  isRecording ? 'text-red-500 animate-pulse bg-red-50 dark:bg-red-950/20' : ''
                }`}
                title="Voice Input"
              >
                <FiMic className="h-4 w-4" />
              </button>

              {/* Stop Generation Button */}
              {isTyping ? (
                <button
                  type="button"
                  onClick={stopGeneration}
                  className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  title="Stop generating"
                >
                  <FiSquare className="h-4 w-4 text-red-500 fill-red-500" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  className="p-2 rounded-xl bg-primary text-white hover:bg-primary-dark transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <FiSend className="h-4 w-4" />
                </button>
              )}
            </div>
          </form>
          <p className="text-[10px] text-slate-400 text-center mt-2 select-none">
            NyayaAI may occasionally summarize statutes. Please cross-reference drafts with qualified counsel.
          </p>
        </div>

      </section>

    </div>
  );
};

export default Chat;
