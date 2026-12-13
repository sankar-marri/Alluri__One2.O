import React, { useState } from 'react';
import { Shield, PhoneCall, Globe, User, Search, MapPin, Menu, X, ArrowRight, HeartHandshake, Sparkles } from 'lucide-react';

interface NavbarProps {
  onSearchClick: () => void;
  onOpenAuth: () => void;
  lang: 'en' | 'te';
  setLang: (lang: 'en' | 'te') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onSearchClick, onOpenAuth, lang, setLang }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#070D18]/90 border-b border-amber-500/20">
      {/* Top Govt Leadership & Emergency Bar */}
      <div className="bg-gradient-to-r from-amber-700 via-amber-600 to-amber-800 text-white text-xs px-4 py-1.5 flex flex-wrap justify-between items-center gap-2">
        <div className="flex items-center gap-3">
          <span className="font-semibold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            {lang === 'en' 
              ? 'Independent community pilot • Not a government portal' 
              : 'ఆంధ్రప్రదేశ్ ప్రభుత్వం • గౌరవ ముఖ్యమంత్రి శ్రీ నారా చంద్రబాబు నాయుడు గారు'}
          </span>
          <span className="hidden md:inline text-amber-200">|</span>
          <span className="hidden md:inline text-amber-100 font-medium">
            {lang === 'en' 
              ? 'Local browser storage • No government integration' 
              : 'ఉప ముఖ్యమంత్రి శ్రీ కె. పవన్ కళ్యాణ్ గారు (పంచాయతీరాజ్ & గ్రామీణాభివృద్ధి)'}
          </span>
        </div>

        <div className="flex items-center gap-4 text-xs font-semibold">
          <div className="flex items-center gap-2">
            <PhoneCall className="w-3.5 h-3.5 text-amber-200" />
            <span className="text-amber-100">Helplines:</span>
            <span className="bg-black/30 px-1.5 py-0.5 rounded text-amber-300">1902 (Meekosam)</span>
            <span className="bg-black/30 px-1.5 py-0.5 rounded text-rose-300">108 (Medical)</span>
            <span className="bg-black/30 px-1.5 py-0.5 rounded text-yellow-300">14400 (ACB)</span>
          </div>

          <div className="border-l border-amber-400/40 pl-3 flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-amber-200" />
            <button
              onClick={() => setLang(lang === 'en' ? 'te' : 'en')}
              className="bg-black/40 hover:bg-black/60 px-2 py-0.5 rounded text-xs font-bold transition-all text-amber-100 hover:text-white"
            >
              {lang === 'en' ? 'తెలుగు' : 'English'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & District Badge */}
          <a href="#" className="flex items-center gap-3.5 group">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 flex items-center justify-center shadow-lg shadow-amber-500/30 border border-amber-400/40 transform group-hover:scale-105 transition-all">
              <span className="text-white font-extrabold text-2xl tracking-tight">🏹</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-300 to-amber-100">
                  ALLURI ONE
                </span>
                <span className="px-2 py-0.5 text-[10px] font-bold tracking-widest bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full uppercase">
                  2026 GOVT
                </span>
              </div>
              <p className="text-[11px] font-medium text-amber-300/80 tracking-wide">
                {lang === 'en' ? 'Alluri Sitharama Raju District • All Problems, One Solution' : 'అల్లూరి సీతారామరాజు జిల్లా • అన్ని సమస్యలకు ఒకే పరిష్కారం'}
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            <a href="#problem-solver" className="text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors flex items-center gap-1">
              <Search className="w-4 h-4 text-amber-400" />
              {lang === 'en' ? 'One-Search Solver' : 'సమస్య శోధన'}
            </a>
            <a href="#services" className="text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors">
              {lang === 'en' ? '18 Modules' : '18 రకాల సేవలు'}
            </a>
            <a href="#schemes" className="text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors">
              {lang === 'en' ? 'Super-Six Schemes' : 'సూపర్ సిక్స్ పథకాలు'}
            </a>
            <a href="#tracker" className="text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors">
              {lang === 'en' ? 'Track & Meekosam' : 'దరఖాస్తు & మీకోసం'}
            </a>
            <a href="#officers" className="text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors">
              {lang === 'en' ? 'Officers Directory' : 'అధికారుల వివరాలు'}
            </a>
            <a href="#roadmap" className="text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors">
              {lang === 'en' ? 'Roadmap' : 'రోడ్‌మ్యాప్'}
            </a>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onSearchClick}
              className="p-2.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-amber-300 border border-slate-700/60 transition-all flex items-center gap-2 text-xs font-medium"
              title="Quick Search"
            >
              <Search className="w-4 h-4 text-amber-400" />
              <span className="hidden xl:inline">{lang === 'en' ? 'Search Problems...' : 'శోధించండి...'}</span>
              <kbd className="hidden xl:inline text-[10px] bg-slate-900 px-1.5 py-0.5 rounded text-slate-400 border border-slate-700">⌘K</kbd>
            </button>

            <button
              onClick={onOpenAuth}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold text-xs shadow-md shadow-amber-500/20 transition-all flex items-center gap-2"
            >
              <User className="w-4 h-4" />
              <span>{lang === 'en' ? 'Citizen Login' : 'పౌరుల లాగిన్'}</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-800 text-slate-200 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0a1222] border-b border-amber-500/20 px-4 pt-3 pb-6 space-y-3">
          <a
            href="#problem-solver"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-amber-300 bg-amber-500/10 border border-amber-500/20"
          >
            🔍 {lang === 'en' ? 'One-Search Problem Solver' : 'సమస్య శోధన'}
          </a>
          <a
            href="#services"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:bg-slate-800"
          >
            🏛️ {lang === 'en' ? '18 Citizen Service Modules' : '18 పౌర సేవలు'}
          </a>
          <a
            href="#schemes"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:bg-slate-800"
          >
            🎁 {lang === 'en' ? 'Super-Six Schemes & Benefits' : 'సూపర్ సిక్స్ పథకాలు'}
          </a>
          <a
            href="#tracker"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:bg-slate-800"
          >
            📍 {lang === 'en' ? 'Track Application & Meekosam' : 'దరఖాస్తు & మీకోసం ఫిర్యాదు'}
          </a>
          <a
            href="#officers"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:bg-slate-800"
          >
            👮 {lang === 'en' ? 'District Officers Directory' : 'అధికారుల వివరాలు'}
          </a>
          <a
            href="#roadmap"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:bg-slate-800"
          >
            🗺️ {lang === 'en' ? 'Alluri One 9-Phase Roadmap' : 'ప్రాజెక్ట్ రోడ్‌మ్యాప్'}
          </a>

          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth();
              }}
              className="w-full py-2.5 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold text-sm shadow-md"
            >
              {lang === 'en' ? 'Citizen Login / Register' : 'పౌరుల లాగిన్ / నమోదు'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
