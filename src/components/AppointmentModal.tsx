import React, { useState } from 'react';
import { Officer } from '../types';
import { X, Calendar, Clock, UserCheck, CheckCircle2 } from 'lucide-react';

interface AppointmentModalProps {
  officer: Officer | null;
  onClose: () => void;
  lang: 'en' | 'te';
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  officer,
  onClose,
  lang
}) => {
  if (!officer) return null;

  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [timeSlot, setTimeSlot] = useState('11:00 AM - 11:30 AM');
  const [citizenName, setCitizenName] = useState('');
  const [phone, setPhone] = useState('');
  const [agenda, setAgenda] = useState('');
  const [booked, setBooked] = useState(false);
  const [bookingId, setBookingId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{10}$/.test(phone.replace(/\D/g, ''))) return;
    const id = `APPT-${Date.now().toString(36).toUpperCase()}`;
    const booking = { id, officer: officer.name, date, timeSlot, citizenName, phone, agenda, savedAt: new Date().toISOString() };
    const existing = JSON.parse(localStorage.getItem('alluri_appointments') || '[]');
    localStorage.setItem('alluri_appointments', JSON.stringify([booking, ...existing]));
    setBookingId(id);
    setBooked(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-[#0D1829] border border-amber-500/30 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-700 to-indigo-800 p-5 text-white flex justify-between items-start">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider bg-black/30 px-2 py-0.5 rounded text-blue-200">
              Appointment request • local pilot
            </span>
            <h3 className="text-lg font-bold text-white mt-1">{officer.name}</h3>
            <p className="text-xs text-blue-100">{officer.designation} • {officer.jurisdiction}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-black/30 hover:bg-black/50 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        {booked ? (
          <div className="p-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h4 className="text-lg font-bold text-white">Request saved on this device</h4>
            <p className="text-xs text-slate-300">
              Your request for <span className="font-semibold text-amber-300">{officer.name}</span> on <span className="font-mono text-emerald-400">{date} at {timeSlot}</span> is saved locally. The office has not received or confirmed it.
            </p>
            <p className="text-[11px] text-slate-400">
              No SMS was sent. Reference: <span className="font-mono">{bookingId}</span>
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs text-slate-300">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Your Full Name *</label>
                <input
                  type="text"
                  required
                  min={new Date().toISOString().slice(0, 10)}
                  value={citizenName}
                  onChange={(e) => setCitizenName(e.target.value)}
                  placeholder="Citizen Name"
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Mobile Number *</label>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  pattern="[0-9]{10}"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98XXXXXXXX"
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-amber-500 font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Preferred Date *</label>
                <input
                  type="date"
                  required
                  min={new Date().toISOString().slice(0, 10)}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Available Slot *</label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
                >
                  <option value="10:30 AM - 11:00 AM">10:30 AM - 11:00 AM</option>
                  <option value="11:00 AM - 11:30 AM">11:00 AM - 11:30 AM</option>
                  <option value="11:30 AM - 12:00 PM">11:30 AM - 12:00 PM</option>
                  <option value="02:30 PM - 03:00 PM">02:30 PM - 03:00 PM</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Purpose / Matter for Discussion *</label>
              <textarea
                rows={3}
                required
                value={agenda}
                onChange={(e) => setAgenda(e.target.value)}
                placeholder="Briefly state the subject, relevant application number or issue..."
                className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold shadow-md"
              >
                Confirm Appointment
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
