import React from 'react';
import { ProblemSolution } from '../data/problemSolutionsData';
import { X, CheckCircle, Clock, FileText, UserCheck, ArrowRight, ExternalLink } from 'lucide-react';

interface ProblemSolverModalProps {
  solution: ProblemSolution | null;
  onClose: () => void;
  onActionClick: (url: string) => void;
  lang: 'en' | 'te';
}

export const ProblemSolverModal: React.FC<ProblemSolverModalProps> = ({
  solution,
  onClose,
  onActionClick,
  lang
}) => {
  if (!solution) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-[#0D1829] border border-amber-500/30 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl shadow-amber-500/10 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-600 to-amber-800 p-5 text-white flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider bg-black/30 px-2.5 py-0.5 rounded-full text-amber-200 border border-amber-300/30">
                {solution.category}
              </span>
              <span className="text-xs text-amber-100 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> SLA: {solution.sla}
              </span>
            </div>
            <h3 className="text-xl font-bold leading-tight text-white">{solution.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-black/30 hover:bg-black/50 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-200 text-sm">
          {/* Summary */}
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-slate-200">
            <p className="text-sm leading-relaxed">{solution.summary}</p>
          </div>

          {/* Step-by-Step Resolution */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              {lang === 'en' ? 'Step-by-Step Resolution Process' : 'పరిష్కార మార్గాలు & విధానం'}
            </h4>
            <div className="space-y-2.5">
              {solution.steps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-slate-900/60 border border-slate-800">
                  <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 font-bold text-xs flex items-center justify-center shrink-0 border border-amber-500/30">
                    {idx + 1}
                  </span>
                  <p className="text-slate-300 text-sm leading-snug">{step}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Required Documents */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2 flex items-center gap-2">
              <FileText className="w-4 h-4 text-amber-400" />
              {lang === 'en' ? 'Required Documents' : 'అవసరమైన ధ్రువపత్రాలు'}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {solution.requiredDocs.map((doc, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs p-2 rounded-md bg-slate-900/40 border border-slate-800 text-slate-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                  <span>{doc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Concerned Officer */}
          <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <UserCheck className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] text-slate-400">{lang === 'en' ? 'Responsible Authority' : 'సంబంధిత అధికారి'}</p>
                <p className="font-semibold text-xs text-white">{solution.concernedOfficer}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white transition-colors"
          >
            {lang === 'en' ? 'Close' : 'ముగించు'}
          </button>

          <button
            onClick={() => {
              onClose();
              onActionClick(solution.actionUrl);
            }}
            className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all"
          >
            <span>{solution.actionText}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
