import React from 'react';
import { Shield, PhoneCall, Heart, Globe, ArrowUp, Award } from 'lucide-react';

export const Footer: React.FC<{ lang: 'en' | 'te' }> = ({ lang }) => {
  return (
    <footer className="bg-[#040810] border-t border-slate-800 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: Identity */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500 flex items-center justify-center font-bold text-slate-950 text-xl shadow-md">
                🏹
              </div>
              <span className="text-xl font-extrabold text-white tracking-wider">ALLURI ONE</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Integrated. Inclusive. Intelligent.
              <br />
              All Problems, One Solution.
              <br />
              Inspired by Alluri Sitarama Raju — Dedicated to every citizen from village to world.
            </p>
            <div className="pt-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-300 font-semibold text-[11px]">
                <Award className="w-3.5 h-3.5" />
                Community pilot
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-2">
            <h4 className="font-bold text-white uppercase tracking-wider text-xs">Citizen Portals</h4>
            <ul className="space-y-1.5 text-slate-400 text-xs">
              <li><a href="#services" className="hover:text-amber-400">18 Citizen Service Modules</a></li>
              <li><a href="#schemes" className="hover:text-amber-400">Super-Six Welfare Schemes</a></li>
              <li><a href="#schemes" className="hover:text-amber-400">Annadata Sukhibhava (₹20,000)</a></li>
              <li><a href="#schemes" className="hover:text-amber-400">NTR Bharosa Pension (₹4,000)</a></li>
              <li><a href="#schemes" className="hover:text-amber-400">Deepam 2.0 (3 Free Cylinders)</a></li>
              <li><a href="#tracker" className="hover:text-amber-400">Meekosam Public Grievance (1902)</a></li>
              <li><a href="#officers" className="hover:text-amber-400">District Officers Directory</a></li>
            </ul>
          </div>

          {/* Col 3: Government Helplines */}
          <div className="space-y-2">
            <h4 className="font-bold text-white uppercase tracking-wider text-xs">Emergency & Helplines</h4>
            <div className="space-y-1.5 text-xs text-slate-300">
              <p><span className="text-amber-400 font-mono font-bold">1902</span> — Meekosam CM Citizen Helpline</p>
              <p><span className="text-rose-400 font-mono font-bold">108</span> — Free Emergency Ambulance</p>
              <p><span className="text-blue-400 font-mono font-bold">100 / 112</span> — Police Emergency Response</p>
              <p><span className="text-pink-400 font-mono font-bold">181</span> — Women in Distress Helpline</p>
              <p><span className="text-yellow-400 font-mono font-bold">14400</span> — Anti-Corruption Bureau (ACB)</p>
            </div>
          </div>

          {/* Col 4: Technology & Standards */}
          <div className="space-y-2">
            <h4 className="font-bold text-white uppercase tracking-wider text-xs">Pilot status</h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Independent prototype, not a government service. Forms save in this browser only; no government office receives submissions. No SMS or OTP is sent.
            </p>
            <div className="pt-2">
              <span className="inline-block px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[10px] text-emerald-400 font-semibold">
                Do not enter Aadhaar or sensitive documents
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} ALLURI ONE • Independent community pilot</p>
          <div className="flex items-center gap-4">
            <a href="#problem-solver" className="hover:text-amber-400 flex items-center gap-1">
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
