import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, Loader2, Sparkles } from 'lucide-react';
import { generateWeddingAdvice } from '../services/geminiService';
import { ChatMessage, ChatRole } from '../types';

export const WeddingAI: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: ChatRole.MODEL,
      text: "Namaste! I am your Wedding Bells Assistant. Ask me about Indian wedding traditions, compatibility tips, or planning advice!",
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      role: ChatRole.USER,
      text: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const responseText = await generateWeddingAdvice(userMessage.text);

    const botMessage: ChatMessage = {
      role: ChatRole.MODEL,
      text: responseText,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, botMessage]);
    setIsLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <section id="consultant" className="py-20 bg-gradient-to-br from-wb-green to-[#133932] text-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          <div className="lg:w-1/2">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-wb-gold/20 rounded-full text-wb-saffron text-sm font-semibold mb-6 border border-wb-gold/30">
              <Sparkles size={16} />
              <span>Powered by Gemini AI</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-serif font-bold mb-6">Need Wedding Advice?</h2>
            <p className="text-gray-200 text-lg mb-8 leading-relaxed">
              Not sure about the "Roka" ceremony? Need tips for your first meeting? Our AI consultant is here to guide you through the nuances of Indian weddings and relationships.
            </p>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-wb-gold rounded-full"></div>
                Instant answers about traditions
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-wb-gold rounded-full"></div>
                Relationship conversation starters
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-wb-gold rounded-full"></div>
                Etiquette for family meetings
              </li>
            </ul>
          </div>

          <div className="lg:w-1/2 w-full max-w-lg">
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-wb-gold/20 h-[500px] flex flex-col">
              {/* Chat Header */}
              <div className="bg-wb-cream p-4 border-b border-gray-100 flex items-center gap-3">
                <div className="w-10 h-10 bg-wb-green rounded-full flex items-center justify-center text-white">
                  <Bot size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-sm">Wedding Assistant</h3>
                  <p className="text-xs text-green-600 flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    Online
                  </p>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                {messages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === ChatRole.USER ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${
                      msg.role === ChatRole.USER 
                        ? 'bg-wb-green text-white rounded-br-none' 
                        : 'bg-white text-gray-700 border border-gray-200 rounded-bl-none shadow-sm'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white p-3 rounded-2xl rounded-bl-none shadow-sm border border-gray-200 flex items-center gap-2 text-gray-500 text-sm">
                      <Loader2 size={16} className="animate-spin" />
                      <span>Thinking...</span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-4 bg-white border-t border-gray-100">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask about traditions..."
                    className="flex-1 px-4 py-3 bg-gray-100 text-gray-800 rounded-full focus:outline-none focus:ring-2 focus:ring-wb-green/50 transition-all text-sm"
                  />
                  <button
                    onClick={handleSend}
                    disabled={isLoading || !input.trim()}
                    className="p-3 bg-wb-gold text-white rounded-full hover:bg-yellow-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                  >
                    <Send size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};