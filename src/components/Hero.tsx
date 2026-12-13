import React, { useState } from 'react';
import { Search, Sparkles, ArrowRight, ShieldCheck, CheckCircle2, ChevronRight, HelpCircle, Layers, Users, Building, Globe2, Award } from 'lucide-react';
import { PROBLEM_SOLUTIONS, ProblemSolution } from '../data/problemSolutionsData';

interface HeroProps {
  onSelectSolution: (solution: ProblemSolution) => void;
  lang: 'en' | 'te';
}

export const Hero: React.FC<HeroProps> = ({ onSelectSolution, lang }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  // Filter solutions based on search input
  const filteredSolutions = searchQuery.trim() === ''
    ? []
    : PROBLEM_SOLUTIONS.filter(sol => 
        sol.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sol.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sol.queryPatterns.some(p => p.toLowerCase().includes(searchQuery.toLowerCase()))
      );

  const quickPrompts = [
    { label: lang === 'en' ? 'Annadata Sukhibhava (₹20,000)' : 'అన్నదాత సుఖీభవ (₹20,000)', query: 'annadata sukhibhava' },
    { label: lang === 'en' ? 'NTR Bharosa Pension (₹4,000)' : 'ఎన్టీఆర్ భరోసా పింఛన్ (₹4,000)', query: 'ntr bharosa' },
    { label: lang === 'en' ? 'Deepam 2.0 (3 Free Gas Cylinders)' : 'దీపం 2.0 (3 ఉచిత సిలిండర్లు)', query: 'deepam' },
    { label: lang === 'en' ? 'Thalliki Vandanam (₹15,000)' : 'తల్లికి వందనం (₹15,000)', query: 'thalliki vandanam' },
    { label: lang === 'en' ? 'Dr. NTR Vaidya Seva (₹25L)' : 'ఎన్టీఆర్ వైద్య సేవ (₹25 లక్షలు)', query: 'ntr vaidya seva' },
    { label: lang === 'en' ? 'Meekosam Grievance (1902)' : 'మీకోసం ఫిర్యాదు (1902)', query: 'meekosam' },
  ];

  return (
    <section id="problem-solver" className="relative pt-8 pb-16 overflow-hidden">
      {/* Decorative gradient glow backgrounds */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-gradient-to-b from-amber-600/15 via-emerald-600/10 to-transparent blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-40 left-10 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Badges */}
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 via-amber-400/10 to-emerald-500/20 border border-amber-500/30 text-amber-300 text-xs font-semibold backdrop-blur-sm">
              <span className="text-amber-400">🏹</span>
              <span>{lang === 'en' ? 'Alluri Sitharama Raju District • People-First Governance' : 'అల్లూరి సీతారామరాజు జిల్లా • పారదర్శక ప్రజా పాలన'}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-yellow-500/15 border border-yellow-500/30 text-yellow-300 text-xs font-bold">
              <Award className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'Andhra Pradesh 2026 • Super-Six Enabled' : 'ఆంధ్రప్రదేశ్ 2026 • సూపర్ సిక్స్ హామీలు'}</span>
            </div>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white max-w-4xl leading-[1.1]">
            <span className="block text-slate-100">
              {lang === 'en' ? 'All Problems.' : 'అన్ని సమస్యలు.'}
            </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-amber-200">
              {lang === 'en' ? 'One Solution.' : 'ఒకే పరిష్కారం.'}
            </span>
          </h1>

          <p className="text-base sm:text-xl text-slate-300 max-w-2xl font-medium leading-relaxed">
            {lang === 'en' 
              ? 'A community-built concept for making local services easier to understand. Explore service guides, save a local request, and keep its reference on this device.'
              : 'గౌరవ ముఖ్యమంత్రి శ్రీ నారా చంద్రబాబు నాయుడు గారు & ఉప ముఖ్యమంత్రి శ్రీ కె. పవన్ కళ్యాణ్ గారి నాయకత్వంలో — 22 మండలాలు, 3,000+ గ్రామాలలో సూపర్ సిక్స్ పథకాలు, భూమి రికార్డులు & మీకోసం వేదిక.'}
          </p>

          {/* Interactive "One-Search Problem Solver" Bar */}
          <div className="w-full max-w-3xl mt-6 relative z-30">
            <div className={`p-2 rounded-2xl bg-gradient-to-b from-slate-800/90 to-slate-900/95 border ${isFocused ? 'border-amber-400 shadow-glow-saffron ring-2 ring-amber-500/30' : 'border-slate-700/80 shadow-2xl'} backdrop-blur-xl transition-all duration-300`}>
              <div className="flex items-center gap-3 px-3 py-1.5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center text-slate-950 font-bold shrink-0">
                  <Search className="w-5 h-5 text-slate-950" />
                </div>
                
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  placeholder={lang === 'en' ? "What problem can we solve for you today? (e.g. annadata sukhibhava, ntr pension, deepam, gas, land...)" : "మీ సమస్యను ఇక్కడ టైప్ చేయండి (ఉదా: అన్నదాత సుఖీభవ, ఎన్టీఆర్ పింఛన్, దీపం గ్యాస్, మీభూమి...)"}
                  className="w-full bg-transparent text-white placeholder-slate-400 focus:outline-none text-sm sm:text-base font-medium"
                />

                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="text-xs text-slate-400 hover:text-white px-2 py-1 rounded bg-slate-800"
                  >
                    Clear
                  </button>
                )}

                <button 
                  onClick={() => {
                    if (filteredSolutions.length > 0) {
                      onSelectSolution(filteredSolutions[0]);
                    } else if (searchQuery) {
                      const match = PROBLEM_SOLUTIONS.find(s => s.category.toLowerCase().includes(searchQuery.toLowerCase())) || PROBLEM_SOLUTIONS[0];
                      onSelectSolution(match);
                    }
                  }}
                  className="hidden sm:flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-extrabold text-sm shadow-md transition-all shrink-0"
                >
                  <span>{lang === 'en' ? 'Get Solution' : 'పరిష్కారం'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Real-time search dropdown results */}
              {searchQuery && (
                <div className="mt-2 pt-2 border-t border-slate-700/60 max-h-80 overflow-y-auto space-y-1.5 text-left">
                  {filteredSolutions.length > 0 ? (
                    filteredSolutions.map((sol) => (
                      <div
                        key={sol.id}
                        onClick={() => {
                          onSelectSolution(sol);
                          setSearchQuery('');
                        }}
                        className="p-3 rounded-xl bg-slate-800/60 hover:bg-amber-500/10 border border-transparent hover:border-amber-500/30 cursor-pointer transition-all flex items-center justify-between group"
                      >
                        <div>
                          <div className="flex items-center gap-2 mb-0.5">
                            <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded">
                              {sol.category}
                            </span>
                            <span className="text-xs text-slate-400">SLA: {sol.sla}</span>
                          </div>
                          <p className="font-semibold text-sm text-white group-hover:text-amber-300 transition-colors">
                            {sol.title}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-amber-400 font-semibold group-hover:translate-x-1 transition-transform">
                          <span>Solve</span>
                          <ChevronRight className="w-4 h-4" />
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-4 text-center text-slate-400 text-sm">
                      <p>No exact match found for "{searchQuery}".</p>
                      <p className="text-xs text-amber-400 mt-1">Try keywords like: <em>sukhibhava, pension, deepam, certificate, land, meekosam, hospital, loan</em></p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Quick Prompts Chips */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
              <span className="text-xs text-slate-400 font-medium mr-1 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                {lang === 'en' ? 'Quick Super-Six & Solutions:' : 'త్వరిత పరిష్కారాలు:'}
              </span>
              {quickPrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    const match = PROBLEM_SOLUTIONS.find(s => s.queryPatterns.some(pattern => pattern.includes(p.query))) || PROBLEM_SOLUTIONS[0];
                    onSelectSolution(match);
                  }}
                  className="text-xs px-3 py-1.5 rounded-full bg-slate-800/80 hover:bg-amber-500/20 text-slate-300 hover:text-amber-300 border border-slate-700/80 hover:border-amber-500/30 transition-all font-medium"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* 4 Universal Tiers from Roadmap */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full max-w-5xl mt-12">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900/90 to-slate-900/40 border border-slate-800 hover:border-amber-500/40 transition-all group text-left">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Users className="w-5 h-5" />
              </div>
              <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Tier 1</p>
              <h4 className="text-sm font-bold text-white mt-0.5">{lang === 'en' ? 'For Every Citizen' : 'ప్రతి పౌరుడికి'}</h4>
              <p className="text-xs text-slate-400 mt-1">{lang === 'en' ? 'Newborn to Elderly life-cycle support' : 'జననం నుండి వృద్ధాప్యం వరకు'}</p>
            </div>

            <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900/90 to-slate-900/40 border border-slate-800 hover:border-emerald-500/40 transition-all group text-left">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Building className="w-5 h-5" />
              </div>
              <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Tier 2</p>
              <h4 className="text-sm font-bold text-white mt-0.5">{lang === 'en' ? 'For Every Village' : 'ప్రతి గ్రామానికి'}</h4>
              <p className="text-xs text-slate-400 mt-1">{lang === 'en' ? 'Gram Sabha & Palle Panduga infrastructure' : 'గ్రామ సభలు & పల్లె పండుగ అభివృద్ధి'}</p>
            </div>

            <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900/90 to-slate-900/40 border border-slate-800 hover:border-amber-500/40 transition-all group text-left">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Layers className="w-5 h-5" />
              </div>
              <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Tier 3</p>
              <h4 className="text-sm font-bold text-white mt-0.5">{lang === 'en' ? 'For Every Region' : 'ప్రతి ప్రాంతానికి'}</h4>
              <p className="text-xs text-slate-400 mt-1">{lang === 'en' ? 'District to National level services' : 'జిల్లా స్థాయి నుండి దేశం వరకు'}</p>
            </div>

            <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900/90 to-slate-900/40 border border-slate-800 hover:border-purple-500/40 transition-all group text-left">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Globe2 className="w-5 h-5" />
              </div>
              <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Tier 4</p>
              <h4 className="text-sm font-bold text-white mt-0.5">{lang === 'en' ? 'For The World' : 'ప్రపంచానికి'}</h4>
              <p className="text-xs text-slate-400 mt-1">{lang === 'en' ? 'Araku Coffee & eco-tourism outreach' : 'అరకు కాఫీ & పర్యాటక రంగం'}</p>
            </div>
          </div>

          {/* Quick Metrics Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl mt-6 p-4 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-md">
            <div className="text-center">
              <span className="text-2xl sm:text-3xl font-extrabold text-amber-400">18+</span>
              <p className="text-xs text-slate-400 mt-0.5">{lang === 'en' ? 'Integrated Modules' : 'సమీకృత మాడ్యూల్స్'}</p>
            </div>
            <div className="text-center border-l border-slate-800">
              <span className="text-2xl sm:text-3xl font-extrabold text-emerald-400">100%</span>
              <p className="text-xs text-slate-400 mt-0.5">{lang === 'en' ? 'Super-Six Reach' : 'సూపర్ సిక్స్ అమలు'}</p>
            </div>
            <div className="text-center border-l border-slate-800">
              <span className="text-2xl sm:text-3xl font-extrabold text-orange-400">14 Days</span>
              <p className="text-xs text-slate-400 mt-0.5">{lang === 'en' ? 'Meekosam SLA' : 'మీకోసం పరిష్కార గడువు'}</p>
            </div>
            <div className="text-center border-l border-slate-800">
              <span className="text-2xl sm:text-3xl font-extrabold text-teal-400">22 Mandals</span>
              <p className="text-xs text-slate-400 mt-0.5">{lang === 'en' ? 'ASR District Wide' : 'జిల్లా అంతటా విస్తరణ'}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
