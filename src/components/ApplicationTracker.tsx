import React, { useState, useEffect } from 'react';
import { Search, CheckCircle2, Clock, AlertTriangle, Send, FileText, UserCheck, ShieldAlert, Sparkles } from 'lucide-react';
import { GrievanceRecord } from '../types';

interface ApplicationTrackerProps {
  initialTrackingId?: string;
  lang: 'en' | 'te';
}

export const ApplicationTracker: React.FC<ApplicationTrackerProps> = ({
  initialTrackingId = '',
  lang
}) => {
  const [activeTab, setActiveTab] = useState<'track' | 'file'>('track');
  const [searchId, setSearchId] = useState(initialTrackingId);
  const [currentRecord, setCurrentRecord] = useState<GrievanceRecord | null>(null);
  const [searchNotFound, setSearchNotFound] = useState(false);

  // New Grievance Form State
  const [grievanceForm, setGrievanceForm] = useState({
    name: '',
    phone: '',
    mandal: 'Paderu',
    village: '',
    department: 'Rural Water Supply (RWS)',
    subject: '',
    description: '',
    urgency: 'Normal'
  });
  const [filingSuccess, setFilingSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (initialTrackingId) {
      setSearchId(initialTrackingId);
      handleSearch(initialTrackingId);
    }
  }, [initialTrackingId]);

  const handleSearch = (queryId: string) => {
    const idToSearch = queryId.trim();
    if (!idToSearch) return;

    // Check localStorage first
    const stored = JSON.parse(localStorage.getItem('alluri_applications') || '[]');
    const foundLocal = stored.find((item: GrievanceRecord) => 
      item.trackingNumber.toLowerCase() === idToSearch.toLowerCase() ||
      item.id.toLowerCase() === idToSearch.toLowerCase()
    );

    if (foundLocal) {
      setCurrentRecord(foundLocal);
      setSearchNotFound(false);
      return;
    }

    setSearchNotFound(true);
    setCurrentRecord(null);
  };

  const handleFileGrievance = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const trackingCode = `PILOT-${new Date().getFullYear()}-${randomCode}`;

    const newGrievance: GrievanceRecord = {
      id: trackingCode,
      trackingNumber: trackingCode,
      citizenName: grievanceForm.name,
      contactNumber: grievanceForm.phone,
      mandal: grievanceForm.mandal,
      village: grievanceForm.village || 'Tribal Habitation',
      category: grievanceForm.department,
      subject: grievanceForm.subject,
      description: grievanceForm.description,
      submissionDate: new Date().toLocaleDateString('en-GB'),
      expectedResolutionDate: 'Not provided by this pilot',
      currentStatus: 'Saved locally',
      assignedOfficer: 'Not assigned — this report is stored only in this browser',
      timeline: [
        {
          status: 'Saved to this browser pilot',
          date: new Date().toLocaleDateString('en-GB') + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          notes: 'This is a local demo record. It was not submitted to Meekosam, Prajavani, a collectorate, or any government office. No SMS was sent.'
        }
      ]
    };

    const existing = JSON.parse(localStorage.getItem('alluri_applications') || '[]');
    localStorage.setItem('alluri_applications', JSON.stringify([newGrievance, ...existing]));

    setFilingSuccess(trackingCode);
    setCurrentRecord(newGrievance);
    setSearchId(trackingCode);
    setTimeout(() => {
      setActiveTab('track');
      setFilingSuccess(null);
    }, 2500);
  };

  return (
    <section id="tracker" className="py-16 bg-[#070E1C] border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold mb-3">
            <Clock className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'Local pilot • browser-only records' : 'స్థానిక పైలట్ • బ్రౌజర్‌లో మాత్రమే రికార్డులు'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {lang === 'en' ? 'Local request tracker' : 'స్థానిక అభ్యర్థన ట్రాకర్'}
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            {lang === 'en'
              ? 'Keep a local record of an issue and track reports created in this browser. For official filing, use the relevant government service or grievance channel.'
              : 'ఏ పౌర సేవా దరఖాస్తునైనా ట్రాక్ చేయండి, లేదా నేరుగా కలెక్టరేట్ మీకోసం వేదికకు ఫిర్యాదు చేసి 14 రోజుల్లో పరిష్కారం పొందండి.'}
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex justify-center mb-8">
          <div className="p-1 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-1">
            <button
              onClick={() => setActiveTab('track')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'track'
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Search className="w-4 h-4" />
              <span>{lang === 'en' ? 'Track Application / Grievance' : 'స్థితిని ట్రాక్ చేయండి'}</span>
            </button>

            <button
              onClick={() => setActiveTab('file')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'file'
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>{lang === 'en' ? 'Create pilot report' : 'పైలట్ నివేదిక సృష్టించండి'}</span>
            </button>
          </div>
        </div>

        {/* TAB 1: TRACK APPLICATION */}
        {activeTab === 'track' && (
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Search Input Box */}
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={searchId}
                    onChange={(e) => setSearchId(e.target.value)}
                    placeholder="Enter a pilot tracking ID saved on this device"
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>
                <button
                  onClick={() => handleSearch(searchId)}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-extrabold text-sm shadow-md transition-all shrink-0"
                >
                  {lang === 'en' ? 'Track Status' : 'ట్రాక్ చేయండి'}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-slate-800/80 text-xs text-slate-400">
                <span>Tracking works for records created in this browser only.</span>
              </div>
            </div>

            {/* Not Found Alert */}
            {searchNotFound && (
              <div className="p-5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-center">
                <AlertTriangle className="w-8 h-8 mx-auto mb-2 text-rose-400" />
                <h4 className="font-bold text-base">Tracking ID not found</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Check the ID or file a pilot report on this device. Official case IDs are not available here.
                </p>
              </div>
            )}

            {/* Application Details Card */}
            {currentRecord && (
              <div className="rounded-3xl bg-gradient-to-b from-slate-900/90 to-slate-950 border border-amber-500/30 shadow-2xl overflow-hidden">
                {/* Header status bar */}
                <div className="bg-gradient-to-r from-slate-800 to-slate-900 p-5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/20">
                        {currentRecord.trackingNumber}
                      </span>
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        {currentRecord.currentStatus}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white mt-1">{currentRecord.subject}</h3>
                    <p className="text-xs text-slate-400">{currentRecord.category} • {currentRecord.village}, {currentRecord.mandal} Mandal</p>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Expected date</span>
                    <p className="text-sm font-bold text-amber-300">{currentRecord.expectedResolutionDate}</p>
                    <p className="text-[11px] text-slate-400">Filed: {currentRecord.submissionDate}</p>
                  </div>
                </div>

                {/* Progress Stepper & Timeline */}
                <div className="p-6 space-y-6">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-4 flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {lang === 'en' ? 'Record timeline' : 'రికార్డు కాలక్రమం'}
                    </h4>

                    <div className="relative pl-6 space-y-6 border-l-2 border-amber-500/30">
                      {currentRecord.timeline.map((step, idx) => (
                        <div key={idx} className="relative group">
                          {/* Dot */}
                          <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-amber-500 border-4 border-[#070E1C] shadow-glow-saffron"></div>
                          
                          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/30 transition-all">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                              <span className="font-bold text-sm text-white">{step.status}</span>
                              <span className="text-[11px] text-amber-400 font-mono">{step.date}</span>
                            </div>
                            <p className="text-xs text-slate-300 leading-relaxed">{step.notes}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Assigned Officer Details */}
                  <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                        <UserCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-semibold">Assigned Resolution Authority</span>
                        <p className="text-xs sm:text-sm font-bold text-white">{currentRecord.assignedOfficer}</p>
                      </div>
                    </div>
                    <span className="text-xs text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30">
                      Local pilot record
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: FILE NEW GRIEVANCE */}
        {activeTab === 'file' && (
          <div className="max-w-2xl mx-auto">
            {filingSuccess ? (
              <div className="p-8 rounded-3xl bg-emerald-950/40 border border-emerald-500/30 text-center animate-fadeIn">
                <CheckCircle2 className="w-12 h-12 mx-auto text-emerald-400 mb-3" />
                <h3 className="text-xl font-bold text-white">Issue report saved in this browser</h3>
                <p className="text-sm text-slate-300 mt-1">
                  Your tracking code is: <span className="font-mono font-bold text-amber-400 text-base">{filingSuccess}</span>
                </p>
                <p className="text-xs text-slate-400 mt-2">
                  This is a local pilot record. It was not submitted to a government office and no SMS was sent. You can track it here on this device.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFileGrievance} className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4 text-xs text-slate-300">
                <div className="flex items-center gap-2 pb-3 border-b border-slate-800 text-amber-400 font-bold text-sm">
                  <ShieldAlert className="w-5 h-5" />
                  <span>{lang === 'en' ? 'Local issue report form' : 'స్థానిక సమస్య నివేదిక ఫారం'}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">
                      {lang === 'en' ? 'Your Name *' : 'మీ పేరు *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={grievanceForm.name}
                      onChange={(e) => setGrievanceForm({ ...grievanceForm, name: e.target.value })}
                      placeholder="e.g. K. Somanna Dora"
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">
                      {lang === 'en' ? 'Mobile Number *' : 'మొబైల్ నంబరు *'}
                    </label>
                    <input
                      type="tel"
                      maxLength={10}
                      required
                      value={grievanceForm.phone}
                      onChange={(e) => setGrievanceForm({ ...grievanceForm, phone: e.target.value })}
                      placeholder="98XXXXXXXX"
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">
                      {lang === 'en' ? 'Mandal *' : 'మండలం *'}
                    </label>
                    <select
                      value={grievanceForm.mandal}
                      onChange={(e) => setGrievanceForm({ ...grievanceForm, mandal: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
                    >
                      <option value="Paderu">Paderu</option>
                      <option value="Araku Valley">Araku Valley</option>
                      <option value="Rampachodavaram">Rampachodavaram</option>
                      <option value="Chintapalli">Chintapalli</option>
                      <option value="Hukumpeta">Hukumpeta</option>
                      <option value="Maredumilli">Maredumilli</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">
                      {lang === 'en' ? 'Concerned Department *' : 'సంబంధిత శాఖ *'}
                    </label>
                    <select
                      value={grievanceForm.department}
                      onChange={(e) => setGrievanceForm({ ...grievanceForm, department: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
                    >
                      <option value="Rural Water Supply (RWS) & Jal Jeevan">Drinking Water & Jal Jeevan (RWS)</option>
                      <option value="Revenue & Land Administration">Revenue & Land Administration</option>
                      <option value="Panchayat Raj & Village Roads">Panchayat Raj & Palle Panduga Roads</option>
                      <option value="Electricity APEPDCL">Electricity (APEPDCL)</option>
                      <option value="Health, Medical & Family Welfare">Healthcare & Hospital Services</option>
                      <option value="Tribal Welfare & ITDA">Tribal Welfare & ITDA Programs</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    {lang === 'en' ? 'Grievance Subject *' : 'సమస్య శీర్షిక *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={grievanceForm.subject}
                    onChange={(e) => setGrievanceForm({ ...grievanceForm, subject: e.target.value })}
                    placeholder="e.g. Water borewell motor burnt out in village center"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    {lang === 'en' ? 'Detailed Description *' : 'సమస్య పూర్తి వివరాలు *'}
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={grievanceForm.description}
                    onChange={(e) => setGrievanceForm({ ...grievanceForm, description: e.target.value })}
                    placeholder="Describe the exact location, duration of the issue, and how many people are affected..."
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-extrabold text-sm shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>{lang === 'en' ? 'Save pilot report' : 'పైలట్ నివేదికను భద్రపరచండి'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
