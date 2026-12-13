import React, { useEffect, useState } from 'react';
import { ServiceItem } from '../types';
import { X, CheckCircle2, FileText, Send, Sparkles, AlertCircle } from 'lucide-react';

interface ServiceApplyModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onSuccess: (applicationId: string) => void;
  lang: 'en' | 'te';
}

export const ServiceApplyModal: React.FC<ServiceApplyModalProps> = ({
  service,
  onClose,
  onSuccess,
  lang
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    mandal: 'Araku Valley',
    village: '',
    remarks: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setFormData({ fullName: '', phone: '', mandal: 'Araku Valley', village: '', remarks: '' });
    setError('');
    setSubmitting(false);
  }, [service?.id]);

  if (!service) return null;

  const mandals = [
    'Araku Valley', 'Paderu', 'Rampachodavaram', 'Chintapalli', 
    'Ananthagiri', 'Hukumpeta', 'Dumbriguda', 'G.Madugula', 
    'Koyyuru', 'Maredumilli', 'Addateegala', 'Devipatnam'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!service) return;
    if (!formData.fullName.trim() || !formData.phone.trim()) {
      setError('Enter your name and mobile number.');
      return;
    }
    if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      setError('Enter a valid 10-digit mobile number.');
      return;
    }

    setSubmitting(true);
    setError('');

      // This browser-only pilot stores submissions on this device.
      setTimeout(() => {
      const randomNum = Math.floor(100000 + Math.random() * 900000);
      const prefix = service.category === 'civic' ? 'ASR-REV' : service.category === 'agriculture' ? 'ASR-AGR' : 'ASR-WEL';
      const appId = `${prefix}-${new Date().getFullYear()}-${randomNum}`;

      // Store in localStorage for tracker
      const newApp = {
        id: appId,
        trackingNumber: appId,
        citizenName: formData.fullName,
        contactNumber: formData.phone,
        mandal: formData.mandal,
        village: formData.village || 'Main Village',
        category: service.title,
        subject: `Application for ${service.title}`,
        description: formData.remarks || `Local pilot request for ${service.title}.`,
        submissionDate: new Date().toLocaleDateString('en-GB'),
        expectedResolutionDate: 'Not estimated by this pilot',
        currentStatus: 'Saved locally' as const,
        assignedOfficer: 'Not assigned — stored only in this browser',
        timeline: [
          {
            status: 'Saved locally',
            date: new Date().toLocaleDateString('en-GB') + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        notes: 'Saved in this browser pilot. No government office has received this request.'
          }
        ]
      };

      const existing = JSON.parse(localStorage.getItem('alluri_applications') || '[]');
      localStorage.setItem('alluri_applications', JSON.stringify([newApp, ...existing]));

      setSubmitting(false);
      onSuccess(appId);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-[#0D1829] border border-amber-500/30 rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl shadow-amber-500/10 flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-600 to-amber-700 p-5 text-white flex justify-between items-start">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider bg-black/30 px-2 py-0.5 rounded text-amber-200">
              {service.department}
            </span>
            <h3 className="text-lg font-bold text-white mt-1">{service.title}</h3>
            {service.titleTe && <p className="text-xs text-amber-100">{service.titleTe}</p>}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-black/30 hover:bg-black/50 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 text-xs text-slate-300">
          {error && (
            <div className="p-3 rounded-lg bg-rose-500/20 border border-rose-500/30 text-rose-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">
                Full name *
              </label>
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="e.g. Alluri Venkata Raju"
                className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">
                {lang === 'en' ? 'Aadhaar Number (12 digits) *' : 'ఆధార్ నంబరు (12 అంకెలు) *'}
              </label>
              <p className="rounded-lg border border-sky-500/20 bg-sky-500/5 p-3 text-sky-200 sm:col-span-2">This pilot does not collect Aadhaar or identity documents. Do not enter sensitive personal information.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">
                Mobile number (kept on this device; no SMS updates) *
              </label>
              <input
                type="tel"
                maxLength={10}
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="98XXXXXXXX"
                className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">
                {lang === 'en' ? 'Mandal *' : 'మండలం *'}
              </label>
              <select
                value={formData.mandal}
                onChange={(e) => setFormData({ ...formData, mandal: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
              >
                {mandals.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              {lang === 'en' ? 'Village / Habitation Landmark' : 'గ్రామం / నివాస ప్రాంతం'}
            </label>
            <input
              type="text"
              value={formData.village}
              onChange={(e) => setFormData({ ...formData, village: e.target.value })}
              placeholder="e.g. Sunkarametta, Near Primary School"
              className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              {lang === 'en' ? 'Additional Details / Remarks' : 'అదనపు వివరాలు'}
            </label>
            <textarea
              rows={2}
              value={formData.remarks}
              onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
              placeholder={lang === 'en' ? 'Purpose of certificate or specific instructions...' : 'ధ్రువీకరణ పత్రం ఉద్దేశం లేదా ఇతర సమాచారం...'}
              className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Indicative fee and timing; verify before submitting an official application. */}
          <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-between">
            <span className="text-amber-300 font-semibold">
              Indicative processing time: {service.slaDays} working days (verify with the service office)
            </span>
            <span className="text-emerald-400 font-bold bg-emerald-500/20 px-2 py-0.5 rounded">
              Listed fee: {service.fee} (verify before applying)
            </span>
          </div>

          {/* Submit Buttons */}
          <div className="pt-3 border-t border-slate-800 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
            >
              {lang === 'en' ? 'Cancel' : 'రద్దు'}
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold flex items-center gap-2 shadow-md shadow-amber-500/20 disabled:opacity-50"
            >
              {submitting ? (
                <span>{lang === 'en' ? 'Saving...' : 'భద్రపరుస్తోంది...'}</span>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>{lang === 'en' ? 'Save local request' : 'స్థానిక అభ్యర్థనను భద్రపరచండి'}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
