import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, ShieldAlert, Terminal } from 'lucide-react';
import { geminiService } from '../services/geminiService';
import Markdown from 'react-markdown';
import { motion, AnimatePresence } from 'motion/react';

interface Message {
  role: 'user' | 'model';
  content: string;
}

export const AIChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      content: "CyberScope AI v3.0 — Online and Ready\nAuthorization Status: [PENDING VERIFICATION]\nPlease provide:\n1. Scope of authorized network(s)\n2. Authorization documentation reference\n3. Engagement type (monitoring / assessment / incident response)\n4. Compliance frameworks applicable\nSystem will begin analysis upon authorization confirmation."
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    const history = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.content }]
    }));

    const response = await geminiService.chat(userMessage, history);
    setMessages(prev => [...prev, { role: 'model', content: response || 'No response received.' }]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-full bg-cyber-card border border-cyber-border rounded-lg overflow-hidden">
      <div className="p-4 border-b border-cyber-border flex items-center justify-between bg-black/20">
        <div className="flex items-center gap-2">
          <Bot className="w-5 h-5 text-cyber-blue" />
          <span className="font-mono font-bold text-sm tracking-widest uppercase">CyberScope Intelligence</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyber-green animate-pulse" />
          <span className="text-[10px] font-mono text-cyber-green uppercase">AI Core Active</span>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-cyber-border">
        <AnimatePresence initial={false}>
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[85%] flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded flex items-center justify-center shrink-0 ${
                  msg.role === 'user' ? 'bg-cyber-blue/20 text-cyber-blue' : 'bg-cyber-red/20 text-cyber-red'
                }`}>
                  {msg.role === 'user' ? <User size={16} /> : <Terminal size={16} />}
                </div>
                <div className={`p-3 rounded-lg text-sm font-sans leading-relaxed ${
                  msg.role === 'user' ? 'bg-cyber-blue/10 border border-cyber-blue/30' : 'bg-cyber-border/50 border border-cyber-border'
                }`}>
                  <div className="markdown-body prose prose-invert prose-sm max-w-none">
                    <Markdown>{msg.content}</Markdown>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded bg-cyber-red/20 text-cyber-red flex items-center justify-center animate-pulse">
                <Terminal size={16} />
              </div>
              <div className="p-3 rounded-lg bg-cyber-border/50 border border-cyber-border flex gap-1 items-center">
                <div className="w-1.5 h-1.5 bg-cyber-red rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-1.5 h-1.5 bg-cyber-red rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-1.5 h-1.5 bg-cyber-red rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-cyber-border bg-black/20">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask CyberScope AI about network security..."
            className="w-full bg-cyber-bg border border-cyber-border rounded-md py-2 pl-4 pr-12 text-sm focus:outline-none focus:border-cyber-blue transition-colors font-mono"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-cyber-blue hover:bg-cyber-blue/10 rounded-md disabled:opacity-50 transition-all"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
