import React, { useState } from 'react';
import { Bot, X, Send, Sparkles, Volume2, Mic, CheckCircle2, ChevronDown, User } from 'lucide-react';
import { PROBLEM_SOLUTIONS, ProblemSolution } from '../data/problemSolutionsData';

interface AlluriMitraAIProps {
  onSelectSolution: (sol: ProblemSolution) => void;
  lang: 'en' | 'te';
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  time: string;
  suggestedAction?: {
    text: string;
    onClick: () => void;
  };
}

export const AlluriMitraAI: React.FC<AlluriMitraAIProps> = ({ onSelectSolution, lang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'bot',
      text: lang === 'en'
        ? 'Namaskaram! 🙏 I am Alluri Mitra, your intelligent public services assistant for Andhra Pradesh. How can I assist you today with Annadata Sukhibhava, NTR Bharosa Pension, Deepam 2.0 free cylinders, Thalliki Vandanam, or Meekosam grievances?'
        : 'నమస్కారం! 🙏 నేను మీ అల్లూరి మిత్రను. అన్నదాత సుఖీభవ, ఎన్టీఆర్ భరోసా పింఛను, దీపం 2.0 ఉచిత గ్యాస్ సిలిండర్లు, తల్లికి వందనం లేదా మీకోసం సమస్యల పరిష్కారంలో మీకు ఎలా సహాయపడగలను?',
      time: 'Just now'
    }
  ]);
  const [isListening, setIsListening] = useState(false);

  const handleSend = (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // AI matching logic
    setTimeout(() => {
      const match = PROBLEM_SOLUTIONS.find(s =>
        s.queryPatterns.some(p => query.toLowerCase().includes(p.toLowerCase())) ||
        s.title.toLowerCase().includes(query.toLowerCase()) ||
        s.category.toLowerCase().includes(query.toLowerCase())
      );

      let botResponse = '';
      if (match) {
        botResponse = `Here is general guidance for "${match.title}". This information is not verified against a live government service.\n\n• Documents listed in this guide: ${match.requiredDocs.slice(0, 2).join(', ')}.\n• Check current requirements, fees, timelines, and the correct office with the relevant department before applying.`;
      } else {
        botResponse = `I could not find a matching topic for "${query}". This assistant is a simple project guide, not an official service. For current requirements or to submit a real request, contact the relevant government department or Grama/Ward Sachivalayam.`;
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: botResponse,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedAction: match ? {
          text: `View Step-by-Step Guide for ${match.title}`,
          onClick: () => onSelectSolution(match)
        } : undefined
      };

      setMessages(prev => [...prev, botMsg]);
    }, 600);
  };

  const sampleQuestions = [
    'How to get Annadata Sukhibhava ₹20,000?',
    'NTR Bharosa pension ₹4,000 eligibility?',
    'Deepam 2.0 free 3 gas cylinders?',
    'Thalliki Vandanam ₹15,000 school grant?'
  ];

  return (
    <>
      {/* Floating Launcher Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 p-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-slate-950 font-black shadow-glow-saffron hover:scale-105 active:scale-95 transition-all flex items-center gap-2.5 border border-amber-300/40"
      >
        <div className="w-8 h-8 rounded-xl bg-slate-950 text-amber-400 flex items-center justify-center font-bold">
          <Bot className="w-5 h-5 text-amber-400" />
        </div>
        <div className="text-left hidden sm:block pr-1">
          <p className="text-[10px] text-slate-950 uppercase tracking-widest font-extrabold leading-none">AI Mitra</p>
          <p className="text-xs font-black text-slate-950">Ask Any Problem</p>
        </div>
      </button>

      {/* Floating Chat Drawer */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[95vw] sm:w-[420px] h-[550px] max-h-[85vh] rounded-3xl bg-[#091120] border border-amber-500/40 shadow-2xl flex flex-col overflow-hidden animate-fadeIn backdrop-blur-xl">
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-amber-600 via-amber-700 to-amber-800 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-black/30 border border-amber-400/30 flex items-center justify-center">
                <Bot className="w-6 h-6 text-amber-300" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-extrabold text-sm text-white">Alluri Mitra AI</h4>
                  <span className="text-[9px] bg-emerald-500 text-slate-950 font-bold px-1.5 py-0.2 rounded-full uppercase">
                    Phase 8
                  </span>
                </div>
                <p className="text-[11px] text-amber-200">
                  {lang === 'en' ? 'AP Citizen Guidance Agent • 2026' : 'ఆంధ్రప్రదేశ్ పౌర సహాయక ఏజెంట్ • 2026'}
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg bg-black/20 hover:bg-black/40 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-2 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'bot' && (
                  <div className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 mt-1">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}

                <div className={`max-w-[82%] p-3 rounded-2xl ${
                  m.sender === 'user'
                    ? 'bg-amber-500 text-slate-950 font-medium rounded-tr-sm'
                    : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-sm whitespace-pre-line'
                }`}>
                  <p className="leading-relaxed">{m.text}</p>
                  
                  {m.suggestedAction && (
                    <button
                      onClick={m.suggestedAction.onClick}
                      className="mt-2.5 w-full py-1.5 px-2.5 rounded-lg bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/40 text-[11px] font-bold transition-all text-left flex items-center justify-between"
                    >
                      <span>{m.suggestedAction.text}</span>
                      <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  )}

                  <span className={`text-[9px] block text-right mt-1 ${
                    m.sender === 'user' ? 'text-slate-800' : 'text-slate-500'
                  }`}>
                    {m.time}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Quick suggestions pills */}
          <div className="px-3 py-2 bg-slate-950/80 border-t border-slate-900 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
            {sampleQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                className="text-[10px] whitespace-nowrap px-2.5 py-1 rounded-full bg-slate-900 text-slate-300 hover:text-amber-300 border border-slate-800 hover:border-amber-500/30 transition-all shrink-0"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Footer */}
          <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2">
            <button
              onClick={() => {
                setIsListening(!isListening);
                if (!isListening) {
                  setInput('How to get Annadata Sukhibhava farmer money?');
                }
              }}
              title="Voice Input (Telugu / English)"
              className={`p-2 rounded-xl border transition-all ${
                isListening
                  ? 'bg-rose-500 text-white border-rose-400 animate-pulse'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-amber-400'
              }`}
            >
              <Mic className="w-4 h-4" />
            </button>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={lang === 'en' ? 'Ask anything in Telugu or English...' : 'మీ సమస్యను తెలుగు లేదా ఆంగ్లంలో అడగండి...'}
              className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />

            <button
              onClick={() => handleSend()}
              className="p-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
