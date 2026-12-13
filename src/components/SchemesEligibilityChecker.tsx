import React, { useState } from 'react';
import { ALL_SCHEMES } from '../data/schemesData';
import { Scheme } from '../types';
import { Gift, CheckCircle, Calculator, Sparkles, Filter, ChevronRight, FileCheck, Coins } from 'lucide-react';

interface SchemesEligibilityCheckerProps {
  onSelectScheme: (scheme: Scheme) => void;
  lang: 'en' | 'te';
}

export const SchemesEligibilityChecker: React.FC<SchemesEligibilityCheckerProps> = ({
  onSelectScheme,
  lang
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [profileType, setProfileType] = useState<string>('all');
  const [incomeRange, setIncomeRange] = useState<string>('low');

  const categories = [
    { id: 'all', label: lang === 'en' ? 'All Schemes' : 'అన్ని పథకాలు' },
    { id: 'farmers', label: lang === 'en' ? 'Farmers & Tribal Cultivators' : 'రైతులు & గిరిజనులు' },
    { id: 'students', label: lang === 'en' ? 'Students & Education' : 'విద్యార్థులు' },
    { id: 'women', label: lang === 'en' ? 'Women Empowerment' : 'మహిళా సాధికారత' },
    { id: 'seniors', label: lang === 'en' ? 'Seniors & Pensioners' : 'వృద్ధులు & దివ్యాంగులు' },
    { id: 'youth', label: lang === 'en' ? 'Youth & Transport' : 'యువత & డ్రైవర్లు' },
  ];

  const filteredSchemes = ALL_SCHEMES.filter(scheme => {
    if (selectedCategory !== 'all' && scheme.category !== selectedCategory) {
      return false;
    }
    return true;
  });

  return (
    <section id="schemes" className="py-16 bg-[#060D1A] relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold mb-3">
            <Gift className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'Phase 4 Milestone • Direct Benefit Transfer' : 'దశ 4 మైలురాయి • ప్రత్యక్ష నగదు బదిలీ'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {lang === 'en' ? 'Government Schemes & Direct Benefits' : 'ప్రభుత్వ సంక్షేమ పథకాలు & ప్రయోజనాలు'}
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            {lang === 'en'
              ? 'Find what welfare support your family is entitled to — 100% transparent, zero middlemen, credited directly to beneficiary bank accounts.'
              : 'మీ కుటుంబానికి ఏ పథకం వర్తిస్తుందో తెలుసుకోండి — మధ్యవర్తులు లేకుండా నేరుగా లబ్ధిదారుల ఖాతాల్లోకే నగదు జమ.'}
          </p>
        </div>

        {/* Interactive Eligibility Finder Box */}
        <div className="p-6 rounded-3xl bg-gradient-to-r from-amber-950/40 via-slate-900/90 to-emerald-950/40 border border-amber-500/30 shadow-2xl mb-12">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm mb-1">
                <Calculator className="w-4 h-4" />
                <span>{lang === 'en' ? 'Instant Scheme Eligibility Calculator' : 'పథకాల అర్హత తనిఖీ కాలిక్యులేటర్'}</span>
              </div>
              <h3 className="text-xl font-bold text-white">
                {lang === 'en' ? 'Select your household profile to discover eligible benefits' : 'మీ కుటుంబ వివరాలను ఎంచుకుని లబ్ధిని తనిఖీ చేయండి'}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {lang === 'en' ? 'Filter schemes tailored specifically for your stage of life.' : 'మీ వయస్సు, వృత్తి మరియు ఆదాయానికి అనుగుణమైన పథకాలను కనుగొనండి.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full lg:w-auto">
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  {lang === 'en' ? 'Your Primary Occupation' : 'ప్రధాన వృత్తి'}
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-amber-500/40 text-xs font-semibold text-amber-300 focus:outline-none"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  {lang === 'en' ? 'Annual Household Income' : 'వార్షిక కుటుంబ ఆదాయం'}
                </label>
                <select
                  value={incomeRange}
                  onChange={(e) => setIncomeRange(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-slate-200 focus:outline-none"
                >
                  <option value="low">&lt; ₹2,50,000 (BPL / White Card)</option>
                  <option value="mid">₹2,50,000 - ₹5,00,000</option>
                  <option value="high">&gt; ₹5,00,000</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Schemes Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Schemes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSchemes.map((scheme) => (
            <div
              key={scheme.id}
              className="p-6 rounded-3xl bg-gradient-to-b from-slate-900/90 to-slate-950 border border-slate-800 hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between group shadow-xl"
            >
              <div>
                {/* Benefit Pill & Category */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-800 text-amber-300 border border-slate-700">
                    {scheme.category}
                  </span>
                  <span className="text-[10px] font-bold text-emerald-300 bg-emerald-500/20 px-2 py-0.5 rounded-full border border-emerald-500/30">
                    {scheme.status}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                  {scheme.name}
                </h3>
                {scheme.nameTe && (
                  <p className="text-xs text-amber-200/80 font-medium mt-0.5">{scheme.nameTe}</p>
                )}

                {/* Benefit amount callout */}
                <div className="my-3.5 p-3 rounded-xl bg-gradient-to-r from-amber-500/10 to-emerald-500/10 border border-amber-500/20 flex items-center gap-2.5">
                  <Coins className="w-5 h-5 text-amber-400 shrink-0" />
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold">Benefit Entitlement</span>
                    <p className="text-sm font-extrabold text-amber-300">{scheme.benefitAmount}</p>
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {scheme.description}
                </p>

                {/* Eligibility Highlights */}
                <div className="space-y-1.5 pt-3 border-t border-slate-800/80">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    {lang === 'en' ? 'Key Eligibility:' : 'అర్హత నిబంధనలు:'}
                  </p>
                  {scheme.eligibility.slice(0, 2).map((el, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{el}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between">
                <span className="text-xs text-slate-400">Direct DBT Credit</span>
                <button
                  onClick={() => onSelectScheme(scheme)}
                  className="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/30 text-xs font-bold flex items-center gap-1.5 transition-all"
                >
                  <span>{lang === 'en' ? 'Check & Apply' : 'వివరాలు & దరఖాస్తు'}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
