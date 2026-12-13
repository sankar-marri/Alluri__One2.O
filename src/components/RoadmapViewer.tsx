import React, { useState } from 'react';
import { ROADMAP_PHASES } from '../data/roadmapData';
import { RoadmapPhase } from '../types';
import { Compass, CheckCircle2, Clock, Calendar, ArrowRight, Eye, Sparkles } from 'lucide-react';

interface RoadmapViewerProps {
  lang: 'en' | 'te';
}

export const RoadmapViewer: React.FC<RoadmapViewerProps> = ({ lang }) => {
  const [showPosterModal, setShowPosterModal] = useState(false);

  return (
    <section id="roadmap" className="py-16 bg-[#060D18] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'Official Project Roadmap • 36 Weeks' : 'అధికారిక ప్రాజెక్ట్ రోడ్‌మ్యాప్ • 36 వారాలు'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {lang === 'en' ? 'Alluri One Execution Timeline (Phases 0–9)' : 'అల్లూరి వన్ ప్రాజెక్ట్ దశలు & కార్యాచరణ'}
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            {lang === 'en'
              ? 'A structured 9-phase masterplan transforming public service delivery across Alluri Sitharama Raju District.'
              : 'అల్లూరి సీతారామరాజు జిల్లాలో సమగ్ర డిజిటల్ విప్లవానికి 9 దశల ప్రణాళిక.'}
          </p>

          <div className="mt-5">
            <button
              onClick={() => setShowPosterModal(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-extrabold text-xs shadow-glow-saffron transition-all"
            >
              <Eye className="w-4 h-4" />
              <span>{lang === 'en' ? 'View Original 16:9 Infographic Poster' : 'అసలైన ఇన్ఫోగ్రాఫిక్ పోస్టర్ చూడండి'}</span>
            </button>
          </div>
        </div>

        {/* 10 Phases Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ROADMAP_PHASES.map((phase) => (
            <div
              key={phase.phaseNumber}
              className={`p-6 rounded-3xl border transition-all duration-300 flex flex-col justify-between ${
                phase.status === 'Completed'
                  ? 'bg-slate-900/80 border-emerald-500/40 shadow-lg shadow-emerald-500/5'
                  : phase.status === 'In Progress'
                  ? 'bg-gradient-to-b from-slate-900 to-amber-950/40 border-amber-500/50 shadow-glow-saffron ring-1 ring-amber-500/30'
                  : 'bg-slate-950/60 border-slate-800/80 opacity-80'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 font-extrabold text-xs flex items-center justify-center border border-amber-500/30">
                      P{phase.phaseNumber}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      {phase.weeks}
                    </span>
                  </div>

                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                      phase.status === 'Completed'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : phase.status === 'In Progress'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {phase.status}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white mb-1.5">{phase.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">{phase.summary}</p>

                {/* Deliverables */}
                <div className="space-y-1.5 pt-3 border-t border-slate-800/60">
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">Key Deliverables:</p>
                  {phase.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                        phase.status === 'Completed' ? 'text-emerald-400' : 'text-amber-400'
                      }`} />
                      <span className="line-clamp-2">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full-screen Infographic Poster Modal */}
      {showPosterModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn" onClick={() => setShowPosterModal(false)}>
          <div className="relative max-w-6xl w-full max-h-[92vh] overflow-hidden rounded-3xl border border-amber-500/40 shadow-2xl bg-black flex flex-col" onClick={e => e.stopPropagation()}>
            <div className="bg-slate-900 px-5 py-3 border-b border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                Alluri One Official Presentation Poster
              </span>
              <button
                onClick={() => setShowPosterModal(false)}
                className="px-3 py-1 rounded-lg bg-slate-800 text-white text-xs font-bold hover:bg-slate-700"
              >
                Close (ESC)
              </button>
            </div>
            <div className="p-2 overflow-auto flex items-center justify-center bg-black">
              <img
                src="/alluri_one_roadmap.png"
                alt="Alluri One Project Roadmap Infographic"
                className="max-h-[80vh] w-auto rounded-xl object-contain shadow-2xl"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
