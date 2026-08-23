'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import {
  Bot,
  Send,
  User,
  Sparkles,
  Compass,
  Utensils,
  MapPin,
  RefreshCw,
  Lightbulb,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { getAIAssistantResponse, ChatMessage } from '@/lib/gemini-client';
import { placesData } from '@/data/places';
import { foodData } from '@/data/food';
import { useLanguage } from '@/context/LanguageContext';

export default function AIAssistantPage() {
  const { language } = useLanguage();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-init',
      sender: 'assistant',
      text:
        language === 'hi'
          ? 'नमस्ते! मैं आपका भोपाल स्मार्ट टूरिज्म एआई सहायक हूँ।\n\nआप मुझसे भोपाल के पर्यटन स्थलों, यूनेस्को धरोहरों, समय, प्रवेश शुल्क, 2-दिवसीय यात्रा कार्यक्रम या प्रसिद्ध खान-पान (जैसे पोहा-जलेबी और कबाब) के बारे में कुछ भी पूछ सकते हैं!'
          : 'Namaste! I am your AI Bhopal Travel Companion.\n\nAsk me anything about sightseeing in the City of Lakes, UNESCO Sanchi & Bhimbetka, customized multi-day itineraries, street food locations, or local safety advice!',
      timestamp: 'Just now',
      suggestedPlaces: ['upper-lake', 'sanchi-stupa', 'tribal-museum'],
      suggestedFood: ['poha-jalebi', 'bhopali-gosht-korma'],
    },
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const sampleQuestions = [
    'Bhopal me 2 din ke liye kya dekhu?',
    'Family ke saath kaha ja sakte hain?',
    'Best local food kya try karu?',
    'Bhopal ke hidden gems batao.',
    'Sanchi Stupa kab jana chahiye?',
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  /**
   * TODO: Connect real Google Gemini API here
   * To connect Google Gemini:
   * 1. Send POST request to `/api/chat` (Server Route)
   * 2. Call `ai.models.generateContent({ model: 'gemini-2.0-flash', contents: query })`
   * 3. Never expose GEMINI_API_KEY directly in this client file.
   */
  const handleSend = async (queryToSend?: string) => {
    const text = (queryToSend || inputQuery).trim();
    if (!text || isTyping) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setIsTyping(true);

    try {
      const botResponse = await getAIAssistantResponse(text, language);
      setMessages((prev) => [...prev, botResponse]);
    } catch {
      // Fallback
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="py-8 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="mb-6 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 text-xs font-semibold mb-3">
          <Sparkles size={14} className="text-amber-500" />
          <span>Gemini AI Travel Assistant</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Bhopal Smart Concierge
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Instant answers on attractions, timings, culinary secrets, and transit guides.
        </p>
      </div>

      {/* Main Chat Container */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 shadow-xl overflow-hidden flex flex-col h-[640px]">
        {/* Chat Header */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-teal-600 text-white flex items-center justify-center shadow-md shadow-teal-600/20">
              <Bot size={22} />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                  Bhopal AI Assistant
                </h3>
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Online • Multilingual (Hindi & English)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setMessages([
                {
                  id: 'msg-reset',
                  sender: 'assistant',
                  text: 'Chat reset. How can I help you explore Bhopal today?',
                  timestamp: 'Just now',
                },
              ])
            }
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            title="Clear Chat"
          >
            <RefreshCw size={16} />
          </button>
        </div>

        {/* Message Thread */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
          {messages.map((msg) => {
            const isBot = msg.sender === 'assistant';
            return (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${isBot ? 'justify-start' : 'justify-end'}`}
              >
                {isBot && (
                  <div className="w-8 h-8 rounded-xl bg-teal-500 text-slate-950 flex items-center justify-center shrink-0 mt-1 shadow-xs">
                    <Bot size={18} />
                  </div>
                )}

                <div className="max-w-[85%] sm:max-w-[75%] space-y-2">
                  <div
                    className={`p-4 rounded-3xl text-xs sm:text-sm leading-relaxed whitespace-pre-line shadow-xs ${
                      isBot
                        ? 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-tl-sm'
                        : 'bg-teal-600 text-white rounded-tr-sm'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {/* Suggested Places Chips */}
                  {msg.suggestedPlaces && msg.suggestedPlaces.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {msg.suggestedPlaces.map((slug) => {
                        const p = placesData.find((item) => item.slug === slug);
                        if (!p) return null;
                        return (
                          <Link
                            key={slug}
                            href={`/explore/${slug}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 text-[11px] font-semibold hover:bg-teal-100 transition"
                          >
                            <MapPin size={11} />
                            <span>{p.name.split('(')[0]}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}

                  {/* Suggested Food Chips */}
                  {msg.suggestedFood && msg.suggestedFood.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {msg.suggestedFood.map((foodId) => {
                        const f = foodData.find((item) => item.id === foodId);
                        if (!f) return null;
                        return (
                          <Link
                            key={foodId}
                            href="/food"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-[11px] font-semibold hover:bg-amber-100 transition"
                          >
                            <Utensils size={11} />
                            <span>{f.name.split('(')[0]}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}

                  <span className="text-[10px] text-slate-400 block px-1">
                    {msg.timestamp}
                  </span>
                </div>

                {!isBot && (
                  <div className="w-8 h-8 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center shrink-0 mt-1 shadow-xs">
                    <User size={16} />
                  </div>
                )}
              </div>
            );
          })}

          {isTyping && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-teal-500 text-slate-950 flex items-center justify-center shrink-0">
                <Bot size={18} />
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-teal-500 animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-teal-500 animate-bounce [animation-delay:0.2s]" />
                <span className="w-2 h-2 rounded-full bg-teal-500 animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Sample Questions Bar */}
        <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1 text-[11px] font-bold text-slate-400 shrink-0">
            <Lightbulb size={12} className="text-amber-500" />
            <span>Try:</span>
          </div>
          {sampleQuestions.map((q, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSend(q)}
              className="px-3 py-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 text-xs hover:border-teal-500 transition whitespace-nowrap shrink-0"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-3 sm:p-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 bg-white dark:bg-slate-900"
        >
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            placeholder="Ask about places, food, timings, 2-day itineraries in Hindi/English..."
            className="flex-1 px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          />

          <button
            type="submit"
            disabled={!inputQuery.trim() || isTyping}
            className="p-3 rounded-2xl bg-teal-600 hover:bg-teal-700 disabled:opacity-40 text-white font-bold transition shadow-sm active:scale-95 shrink-0"
            aria-label="Send query"
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}
