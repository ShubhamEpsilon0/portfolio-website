'use client';

import React, { useState, useEffect, useRef } from 'react';

const SAMPLE_QUESTIONS = [
  "What are your core technical skills?",
  "Tell me about your experience at Tally.",
  "What was your role in the ASU Autograder project?",
  "How can I reach out for a collaboration?"
];

const MOCK_RESPONSES: Record<string, string> = {
  "What are your core technical skills?": "I specialize in Systems Programming (C++, Linux Kernel), Backend development (Node.js, Python, PostgreSQL), and modern Frontend (React, Next.js). Check out my 'Technical Skills' sidebar for a full breakdown!",
  "Tell me about your experience at Tally.": "As a lead developer at Tally, I worked on Tally Edge, an API gateway serving millions of users. I also led internal training for 60+ engineers and mentored dozens of interns.",
  "What was your role in the ASU Autograder project?": "I built a customizable autograder for kernel module projects at ASU, which significantly reduced the manual workload for graders across multiple semesters.",
  "How can I reach out for a collaboration?": "The best way is via email at nigamshubham14@gmail.com. You can also find my LinkedIn and GitHub links in the footer!"
};

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'ai' | 'user'; content: string }[]>([
    { role: 'ai', content: "Hi! I'm Shubham's AI assistant. Ask me anything about his work, skills, or experience!" }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    setMessages(prev => [...prev, { role: 'user', content: text }]);
    setInputValue('');
    setIsTyping(true);

    // Mock AI response transition
    setTimeout(() => {
      const response = MOCK_RESPONSES[text] || "That's a great question! While I'm a dummy UI right now, eventually I'll be connected to a RAG system to give you detailed answers about Shubham's projects.";
      setMessages(prev => [...prev, { role: 'ai', content: response }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100] font-sans">
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`cursor-pointer w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 ${
          isOpen ? 'bg-[#ff5555] rotate-90' : 'bg-[#bd93f9] hover:bg-[#ff79c6]'
        }`}
        title="Ask AI Assistant"
      >
        {isOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path><path d="M5 3v4"></path><path d="M19 17v4"></path><path d="M3 5h4"></path><path d="M17 19h4"></path></svg>
        )}
      </button>

      {/* Chat Modal */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-[400px] max-w-[calc(100vw-4rem)] bg-[#282a36] border border-[rgba(189,147,249,0.3)] rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-300 backdrop-blur-xl">
          {/* Header */}
          <div className="p-4 bg-[rgba(189,147,249,0.1)] border-b border-[rgba(255,255,255,0.05)] flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#50fa7b] rounded-full animate-pulse"></span>
              <span className="text-[#f8f8f2] font-semibold text-sm">Portfolio Assistant</span>
            </div>
            <span className="text-[#6272a4] text-xs font-mono uppercase tracking-widest">Live Response</span>
          </div>

          {/* Message List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[400px] min-h-[300px] scrollbar-thin scrollbar-thumb-[#bd93f9]">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-[#bd93f9] text-[#282a36] rounded-br-none' 
                    : 'bg-[#44475a] text-[#f8f8f2] rounded-bl-none'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-[#44475a] p-3 rounded-2xl rounded-bl-none flex gap-1">
                  <span className="w-1.5 h-1.5 bg-[#6272a4] rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-[#6272a4] rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 bg-[#6272a4] rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          <div className="px-4 pb-2 flex flex-wrap gap-2">
            {SAMPLE_QUESTIONS.map(q => (
              <button
                key={q}
                onClick={() => handleSend(q)}
                className="cursor-pointer text-[11px] px-3 py-1.5 bg-[rgba(139,233,253,0.1)] text-[#8be9fd] border border-[rgba(139,233,253,0.2)] rounded-lg hover:bg-[rgba(139,233,253,0.2)] transition-colors text-left"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-[rgba(255,255,255,0.05)] flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend(inputValue)}
              placeholder="Type your question..."
              className="flex-1 bg-[#1e1f29] border border-[rgba(255,255,255,0.05)] rounded-xl px-4 py-2 text-sm text-[#f8f8f2] focus:outline-none focus:border-[#bd93f9] transition-colors"
            />
            <button
              onClick={() => handleSend(inputValue)}
              className="cursor-pointer bg-[#bd93f9] text-[#282a36] p-2 rounded-xl hover:bg-[#ff79c6] transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIAssistant;
