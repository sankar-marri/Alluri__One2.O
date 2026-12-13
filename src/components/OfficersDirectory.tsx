import React, { useState } from 'react';
import { ALL_OFFICERS } from '../data/officersData';
import { Officer } from '../types';
import { Shield, Phone, Mail, MapPin, Clock, Calendar, Search, UserCheck } from 'lucide-react';

interface OfficersDirectoryProps {
  onBookAppointment: (officer: Officer) => void;
  lang: 'en' | 'te';
}

export const OfficersDirectory: React.FC<OfficersDirectoryProps> = ({
  onBookAppointment,
  lang
}) => {
  const [levelFilter, setLevelFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredOfficers = ALL_OFFICERS.filter(officer => {
    const matchesLevel = levelFilter === 'All' || officer.level === levelFilter;
    const matchesSearch = officer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          officer.designation.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          officer.jurisdiction.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          officer.department.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesLevel && matchesSearch;
  });

  return (
    <section id="officers" className="py-16 bg-[#081122] border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold mb-3">
            <Shield className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'Phase 5 Milestone • Transparent Administration' : 'దశ 5 మైలురాయి • పారదర్శక పాలన'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {lang === 'en' ? 'District Administration & Officers Directory' : 'జిల్లా పాలనా యంత్రాంగం & అధికారుల వివరాలు'}
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            {lang === 'en'
              ? 'Connect directly with District Collectorate, ITDA Project Officers, Tahsildars, and Gram Panchayat Secretaries without intermediaries.'
              : 'కలెక్టరేట్ నుండి గ్రామ సచివాలయం వరకు అధికారులతో నేరుగా మాట్లాడండి లేదా అపాయింట్‌మెంట్ బుక్ చేసుకోండి.'}
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          {/* Level Filter Tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-slate-900 border border-slate-800">
            {['All', 'District', 'Division', 'Mandal', 'Village'].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setLevelFilter(lvl)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  levelFilter === lvl
                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search officer, mandal, or post..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>

        {/* Officers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredOfficers.map((officer) => (
            <div
              key={officer.id}
              className="p-6 rounded-3xl bg-gradient-to-b from-slate-900/90 to-slate-950 border border-slate-800 hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between group shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-800 text-amber-300 border border-slate-700">
                    {officer.level} Level
                  </span>
                  <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    {officer.jurisdiction}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors">
                  {officer.name}
                </h3>
                <p className="text-xs font-semibold text-amber-300 mt-0.5">
                  {officer.designation}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  {officer.department}
                </p>

                {/* Office Info details */}
                <div className="mt-4 pt-3 border-t border-slate-800 space-y-2 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="text-slate-400 text-[11px]">{officer.officeHours}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="text-slate-300 text-[11px]">{officer.officeLocation}</span>
                  </div>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between gap-2">
                <a
                  href={`tel:${officer.phone}`}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium flex items-center gap-1.5 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Call</span>
                </a>

                <button
                  onClick={() => onBookAppointment(officer)}
                  className="px-3.5 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500 text-amber-400 hover:text-slate-950 border border-amber-500/30 text-xs font-bold flex items-center gap-1.5 transition-all"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{lang === 'en' ? 'Book Slot' : 'అపాయింట్‌మెంట్'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
