import React, { useState } from 'react';
import { ALL_SERVICES } from '../data/servicesData';
import { ServiceItem } from '../types';
import { Building2, Clock, CheckCircle2, FileText, Search, ArrowRight, ShieldCheck, HeartPulse, Sprout, Briefcase, AlertCircle } from 'lucide-react';

interface ServicesExplorerProps {
  onApplyService: (service: ServiceItem) => void;
  lang: 'en' | 'te';
}

export const ServicesExplorer: React.FC<ServicesExplorerProps> = ({ onApplyService, lang }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchFilter, setSearchFilter] = useState('');

  const categories = [
    { id: 'all', label: lang === 'en' ? 'All 18 Modules' : 'అన్ని సేవలు', icon: Building2 },
    { id: 'civic', label: lang === 'en' ? 'Civic & Revenue' : 'రెవెన్యూ & సర్టిఫికేట్లు', icon: FileText },
    { id: 'welfare', label: lang === 'en' ? 'Welfare & Benefits' : 'సంక్షేమ పథకాలు', icon: ShieldCheck },
    { id: 'agriculture', label: lang === 'en' ? 'Agriculture & Forest' : 'వ్యవసాయం & అటవీ', icon: Sprout },
    { id: 'health', label: lang === 'en' ? 'Health & Emergency' : 'వైద్యం & అత్యవసరం', icon: HeartPulse },
    { id: 'employment', label: lang === 'en' ? 'Jobs & Skills' : 'ఉద్యోగాలు & నైపుణ్యం', icon: Briefcase },
    { id: 'grievance', label: lang === 'en' ? 'Grievance & Legal' : 'ఫిర్యాదులు & న్యాయం', icon: AlertCircle },
  ];

  const filteredServices = ALL_SERVICES.filter(service => {
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
    const matchesSearch = service.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
                          service.description.toLowerCase().includes(searchFilter.toLowerCase()) ||
                          (service.titleTe && service.titleTe.includes(searchFilter));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="services" className="py-16 bg-[#08101E] border-t border-b border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold mb-3">
            <Building2 className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'Phase 3 Milestone' : 'దశ 3 మైలురాయి'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {lang === 'en' ? '18 Integrated Citizen Service Modules' : '18 సమీకృత పౌర సేవా మాడ్యూల్స్'}
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            {lang === 'en'
              ? 'Browse guides to common public services. This pilot does not file official applications; confirm current requirements and apply through the responsible department.'
              : 'జనన ధ్రువీకరణ నుండి భూమి హక్కుల వరకు — పారదర్శకమైన గడువుతో ప్రభుత్వ సేవలను డిజిటల్‌గా పొందండి.'}
          </p>
        </div>

        {/* Search & Category Filter */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                      : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder={lang === 'en' ? 'Filter services...' : 'సేవలను శోధించండి...'}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="p-5 rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-slate-800 hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between group shadow-lg"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-800 text-amber-300 border border-slate-700">
                    {service.department}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      {service.fee}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-400 flex items-center gap-0.5">
                      <Clock className="w-3 h-3 text-amber-400" />
                      {service.slaDays === 0 ? 'Instant' : `${service.slaDays}d`}
                    </span>
                  </div>
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors leading-snug">
                  {service.title}
                </h3>
                {service.titleTe && (
                  <p className="text-xs text-amber-200/80 font-medium mt-0.5">{service.titleTe}</p>
                )}

                <p className="text-xs text-slate-400 mt-2.5 leading-relaxed line-clamp-2">
                  {service.description}
                </p>

                {/* Documents requirement preview */}
                <div className="mt-4 pt-3 border-t border-slate-800/80">
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1.5 flex items-center gap-1">
                    <FileText className="w-3 h-3 text-amber-400" />
                    {lang === 'en' ? 'Required Documents' : 'అవసరమైన కాగితాలు'}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {service.documents.slice(0, 2).map((doc, idx) => (
                      <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-slate-800/60 text-slate-300 border border-slate-800">
                        {doc}
                      </span>
                    ))}
                    {service.documents.length > 2 && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800/40 text-slate-400">
                        +{service.documents.length - 2} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-5 pt-3 flex items-center justify-between border-t border-slate-800/50">
                <span className="text-[11px] text-slate-400">
                  {lang === 'en' ? 'Online Application' : 'ఆన్‌లైన్ దరఖాస్తు'}
                </span>
                <button
                  onClick={() => onApplyService(service)}
                  className="px-3.5 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500 text-amber-400 hover:text-slate-950 border border-amber-500/30 hover:border-amber-500 text-xs font-bold flex items-center gap-1.5 transition-all"
                >
                  <span>{lang === 'en' ? 'Apply Now' : 'దరఖాస్తు'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
