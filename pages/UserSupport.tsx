import React, { useState, useEffect, useRef } from 'react';
import { useSpeech } from '../hooks/useSpeech';
import { processVoiceQuery } from '../services/geminiService';
import { createTicket, createQueryLog } from '../services/localStorageDb';
import { LanguageCode, TicketStatus } from '../types';

interface Message {
  id: string;
  role: 'user' | 'ai';
  text: string;
  isVoice?: boolean;
}

export const UserSupport: React.FC = () => {
  const [language, setLanguage] = useState<LanguageCode>('en-US');
  const { 
    isListening, 
    transcript, 
    startListening, 
    stopListening, 
    speak, 
    isSpeaking, 
    supported,
    error 
  } = useSpeech(language);
  
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'ai', text: 'Hello! I am your AI support assistant. You can speak or type your query below.' }
  ]);
  const [processing, setProcessing] = useState(false);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (transcript && !isListening) {
      handleUserQuery(transcript);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transcript, isListening]);

  const handleUserQuery = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', text, isVoice: !inputText };
    setMessages(prev => [...prev, userMsg]);
    setProcessing(true);

    try {
      const aiResponse = await processVoiceQuery(text, language);
      
      createQueryLog({
        query: text,
        response: aiResponse.text,
        confidenceScore: aiResponse.confidence,
        timestamp: Date.now(),
        language
      });

      let responseText = aiResponse.text;
      
      if (aiResponse.action === 'create_ticket') {
        createTicket({
          userId: 'guest-session',
          queryText: text,
          language,
          status: TicketStatus.OPEN,
          responseSummary: aiResponse.text
        });
        responseText += " (A support ticket has been created automatically.)";
      }

      const aiMsg: Message = { id: (Date.now() + 1).toString(), role: 'ai', text: responseText };
      setMessages(prev => [...prev, aiMsg]);
      
      speak(aiResponse.text);

    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'ai', text: "I'm sorry, I encountered an error. Please try again." }]);
    } finally {
      setProcessing(false);
    }
  };

  const handleManualSend = () => {
    if (inputText.trim() && !processing) {
      handleUserQuery(inputText);
      setInputText('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleManualSend();
    }
  };

  if (!supported) {
    return (
      <div className="text-center p-10 text-red-600 bg-red-50 rounded-2xl border-2 border-red-100 shadow-xl">
        Your browser does not support the Web Speech API. Please use Chrome or Safari.
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto flex flex-col h-[calc(100vh-14rem)] perspective-1000">
      
      {/* 3D Header Control */}
      <div className="flex items-center justify-between mb-6 bg-white/60 backdrop-blur-sm p-4 rounded-2xl shadow-sm border border-white">
        <h2 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
          <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
          Live Support
        </h2>
        <select 
          value={language}
          onChange={(e) => setLanguage(e.target.value as LanguageCode)}
          className="bg-white border-2 border-slate-200 text-slate-700 font-bold text-sm rounded-xl focus:ring-blue-500 focus:border-blue-500 block p-2.5 shadow-sm transition-all hover:border-blue-400 outline-none cursor-pointer"
        >
          <option value="en-US">English (US)</option>
          <option value="hi-IN">Hindi (हिंदी)</option>
          <option value="te-IN">Telugu (తెలుగు)</option>
        </select>
      </div>

      {/* Chat Area - Glass Container */}
      <div className="flex-grow bg-white/80 backdrop-blur-md border border-white/60 rounded-[2rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] overflow-hidden flex flex-col relative">
        <div className="flex-grow overflow-y-auto p-6 space-y-6 bg-slate-50/30">
          {messages.map((msg, idx) => (
            <div 
              key={msg.id} 
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-pop-in`}
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div 
                  className={`max-w-[85%] px-6 py-4 text-sm font-medium leading-relaxed shadow-lg relative ${
                    msg.role === 'user' 
                      ? 'bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl rounded-tr-sm' 
                      : 'bg-white text-slate-700 border border-slate-100 rounded-2xl rounded-tl-sm'
                  }`}
                  style={{ 
                    boxShadow: msg.role === 'user' 
                      ? '0 10px 20px -5px rgba(37,99,235,0.4)' 
                      : '0 10px 20px -5px rgba(0,0,0,0.05)' 
                  }}
                >
                  {msg.text}
                </div>
                <span className="text-[10px] text-slate-400 mt-1 px-1 font-bold">
                  {msg.role === 'ai' ? 'AI ASSISTANT' : 'YOU'}
                </span>
              </div>
            </div>
          ))}
          {processing && (
            <div className="flex justify-start animate-pop-in">
              <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-sm px-5 py-4 shadow-lg flex items-center gap-2">
                <span className="text-xs font-bold text-slate-400 mr-2">THINKING</span>
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce delay-75"></div>
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce delay-150"></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Floating Control Bar */}
        <div className="p-4 bg-white/90 border-t border-slate-100 flex flex-col gap-3 relative z-10">
           {error && (
            <div className="bg-red-50 text-red-700 px-4 py-3 rounded-xl text-sm border-l-4 border-red-500 flex items-center justify-between font-medium shadow-sm animate-pop-in">
              <span className="flex items-center gap-2">
                ⚠️ {error}
              </span>
            </div>
          )}

          <div className="flex items-end gap-3">
            {/* The Big 3D Mic Button */}
            <button
              onClick={isListening ? stopListening : startListening}
              disabled={processing || isSpeaking}
              className={`
                relative w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300
                ${isListening 
                  ? 'bg-red-500 text-white animate-pulse-ring shadow-[0_10px_30px_rgba(239,68,68,0.5)] scale-110' 
                  : 'bg-gradient-to-b from-blue-400 to-blue-600 text-white hover:scale-105 shadow-[0_10px_20px_rgba(37,99,235,0.4)]'
                }
                disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none
                border-b-4 ${isListening ? 'border-red-700' : 'border-blue-800'} active:border-b-0 active:translate-y-1
              `}
              title="Toggle Microphone"
            >
              {isListening ? (
                <div className="w-6 h-6 bg-white rounded-sm animate-pulse"></div>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              )}
            </button>

            <div className="flex-grow relative group">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isListening || processing}
                placeholder={isListening ? "Listening..." : "Type your message..."}
                className="w-full pl-5 pr-12 py-4 bg-slate-100 border-2 border-transparent rounded-2xl focus:bg-white focus:border-blue-400 focus:ring-4 focus:ring-blue-100 outline-none transition-all disabled:opacity-60 font-medium shadow-inner"
              />
              <button
                onClick={handleManualSend}
                disabled={!inputText.trim() || processing}
                className={`
                  absolute right-2 top-2 bottom-2 aspect-square rounded-xl flex items-center justify-center transition-all duration-200
                  ${!inputText.trim() || processing
                    ? 'text-slate-300'
                    : 'bg-blue-600 text-white shadow-md hover:bg-blue-700 hover:scale-105'
                  }
                `}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};