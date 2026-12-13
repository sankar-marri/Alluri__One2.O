import React from 'react';
import { X, ShieldAlert } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'en' | 'te';
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-[#0D1829] border border-amber-500/30 rounded-3xl w-full max-w-md p-6 shadow-2xl" onClick={(event) => event.stopPropagation()}>
        <div className="flex justify-between items-start">
          <ShieldAlert className="w-8 h-8 text-amber-400" />
          <button onClick={onClose} aria-label="Close" className="p-2 rounded-lg bg-slate-800 text-white"><X className="w-5 h-5" /></button>
        </div>
        <h2 className="mt-4 text-xl font-bold text-white">Account sign-in is not enabled</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">This pilot has no identity provider or OTP service. Do not enter Aadhaar numbers, passwords, or verification codes. Use the local forms without signing in.</p>
      </div>
    </div>
  );
};
