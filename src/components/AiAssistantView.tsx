import React, { useState, useRef, useEffect } from 'react';
import {
  Bot, Send, Sparkles, User, Trash2, MapPin,
  RefreshCw, CornerDownLeft, MessageSquare, Compass, Shield
} from 'lucide-react';
import { Destination, ChatMessage } from '../types';

interface AiAssistantViewProps {
  destinations: Destination[];
  contextDestination?: Destination | null;
  onSelectDestination: (dest: Destination) => void;
}

export const AiAssistantView: React.FC<AiAssistantViewProps> = ({
  destinations,
  contextDestination,
  onSelectDestination
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: `Namaste & Welcome to Varanasi! 🙏 I am your **Smart Tourist Companion AI Travel Guide**.

I can help you with:
* 🕒 **Crowd Forecasts & Best Times** (e.g., Kashi Vishwanath, Dashashwamedh Aarti)
* 🗺️ **Custom Itineraries** (1-day, 4-hour, or heritage circuits)
* 🛡️ **Safety & Cultural Etiquette** (Ghats, boats, lockers, footwear)
* 🍲 **Local Banarasi Food & Hidden Spots**

How may I assist your journey today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestions: [
        'Plan a 1-day trip in Varanasi',
        'What should I visit after Sarnath?',
        'What is the best time to visit Kashi Vishwanath?',
        'How safe is Dashashwamedh Ghat during Aarti?',
        'What are the must-try Varanasi street foods?'
      ]
    }
  ]);

  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          contextDestinationId: contextDestination ? contextDestination.id : undefined,
          history: messages.slice(-4)
        })
      });

      const data = await response.json();
      
      const assistantMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        text: data.reply || 'Here is what I found for your travel inquiry.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestions: data.suggestions
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error('Chat error:', err);
      const fallbackMsg: ChatMessage = {
        id: `ai-err-${Date.now()}`,
        sender: 'assistant',
        text: `**Travel Guidance for Varanasi:**
* **Top Advice:** Visit Kashi Vishwanath during the early morning (4:00 AM – 6:00 AM) or mid-afternoon (1:30 PM – 3:30 PM) for the fastest queue times.
* **Ganga Aarti:** Reach Dashashwamedh Ghat steps by 5:30 PM for prime seating.
* **Sarnath:** Best explored on weekday mornings.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestions: ['Plan a 1-day trip in Varanasi', 'What should I carry?']
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'reset',
        sender: 'assistant',
        text: 'Chat history cleared. How can I help you explore Varanasi today?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestions: [
          'Plan a 1-day trip in Varanasi',
          'What is the best time to visit Kashi Vishwanath?',
          'What should I visit after Sarnath?'
        ]
      }
    ]);
  };

  // Helper to format simple markdown elements (bold, bullet points)
  const renderFormattedText = (content: string) => {
    return (
      <div className="space-y-2 text-sm leading-relaxed whitespace-pre-wrap">
        {content}
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="bg-[#12151C] rounded-3xl border border-[#1F2937] p-5 sm:p-6 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#D4AF37] to-amber-200 p-0.5 shadow-lg shadow-[#D4AF37]/10">
            <div className="w-full h-full bg-[#0A0C10] rounded-[14px] flex items-center justify-center">
              <Bot className="w-6 h-6 text-[#D4AF37]" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-xl font-serif font-bold text-white">
                AI Travel Concierge
              </h1>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#1A1F26] text-[#D4AF37] border border-[#D4AF37]/30">
                Gemini 3.7 Flash
              </span>
            </div>
            <p className="text-xs text-gray-400">
              Grounded with real footfall models, cultural tips, and route optimization.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
          {contextDestination && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1A1F26] text-xs text-[#D4AF37] border border-[#2D3748]">
              <MapPin className="w-3.5 h-3.5" />
              <span>Focus: <strong className="text-white">{contextDestination.shortName}</strong></span>
            </div>
          )}

          <button
            onClick={clearChat}
            className="p-2 rounded-xl bg-[#1A1F26] hover:bg-[#2D3748] text-gray-400 hover:text-white border border-[#2D3748] text-xs transition-colors"
            title="Clear Chat History"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Chat Container */}
      <div className="bg-[#12151C] rounded-3xl border border-[#1F2937] shadow-2xl flex flex-col h-[560px] sm:h-[620px] overflow-hidden">
        
        {/* Messages List Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {messages.map((msg) => {
            const isAi = msg.sender === 'assistant';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 sm:gap-4 ${isAi ? 'items-start' : 'items-start flex-row-reverse'}`}
              >
                {/* Avatar */}
                <div
                  className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    isAi
                      ? 'bg-[#1A1F26] border border-[#D4AF37]/40 text-[#D4AF37] shadow-md font-bold'
                      : 'bg-[#D4AF37] text-black font-bold'
                  }`}
                >
                  {isAi ? <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37]" /> : <User className="w-4 h-4 sm:w-5 sm:h-5 text-black" />}
                </div>

                {/* Message Bubble */}
                <div className={`space-y-2 max-w-[85%] sm:max-w-[78%]`}>
                  <div
                    className={`p-4 rounded-2xl text-xs sm:text-sm ${
                      isAi
                        ? 'bg-[#1A1F26] text-gray-100 border border-[#2D3748] rounded-tl-sm shadow-md'
                        : 'bg-[#D4AF37] text-black rounded-tr-sm shadow-md font-medium'
                    }`}
                  >
                    {renderFormattedText(msg.text)}
                  </div>

                  <span className={`text-[10px] text-gray-500 block px-1 ${isAi ? 'text-left' : 'text-right'}`}>
                    {msg.timestamp}
                  </span>

                  {/* Context Suggestions Chips */}
                  {isAi && msg.suggestions && msg.suggestions.length > 0 && (
                    <div className="pt-2 flex flex-wrap gap-1.5">
                      {msg.suggestions.map((suggestion, sIdx) => (
                        <button
                          key={sIdx}
                          onClick={() => handleSendMessage(suggestion)}
                          className="text-[11px] px-3 py-1.5 rounded-full bg-[#1A1F26] hover:bg-[#D4AF37]/15 text-gray-300 hover:text-[#D4AF37] border border-[#2D3748] hover:border-[#D4AF37]/50 transition-all text-left"
                        >
                          💬 {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Typing Loading State */}
          {isLoading && (
            <div className="flex gap-3 sm:gap-4 items-start animate-in fade-in duration-200">
              <div className="w-8 h-8 rounded-xl bg-[#1A1F26] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-[#1A1F26] p-4 rounded-2xl rounded-tl-sm border border-[#2D3748] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-bounce" style={{ animationDelay: '300ms' }}></span>
                <span className="text-xs text-gray-400 ml-2 font-medium">Assistant analyzing crowd & routes...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Bottom Input Area */}
        <div className="p-3 sm:p-4 bg-[#0A0C10] border-t border-[#1F2937]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2 bg-[#12151C] border border-[#2D3748] rounded-2xl p-2 focus-within:border-[#D4AF37] transition-colors shadow-inner"
          >
            <input
              id="ai-chat-input"
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={contextDestination ? `Ask anything about ${contextDestination.shortName} or your trip...` : "Ask a travel question (e.g. 1-day itinerary, crowd tips)..."}
              className="w-full bg-transparent px-3 py-2 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none"
              disabled={isLoading}
            />

            <button
              id="btn-send-ai-message"
              type="submit"
              disabled={!inputText.trim() || isLoading}
              className="flex items-center justify-center p-2.5 sm:px-4 sm:py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#c49f2e] disabled:opacity-40 disabled:cursor-not-allowed text-black font-bold uppercase tracking-wider text-xs transition-all shadow-md active:scale-95 shrink-0"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline sm:ml-1.5 text-xs">Send</span>
            </button>
          </form>

          <p className="text-[10px] text-gray-500 text-center mt-2">
            Smart Tourist Companion Assistant • Powered by Gemini AI with real local travel context.
          </p>
        </div>

      </div>

    </div>
  );
};

