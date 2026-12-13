import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProblemSolverModal } from './components/ProblemSolverModal';
import { ServicesExplorer } from './components/ServicesExplorer';
import { ServiceApplyModal } from './components/ServiceApplyModal';
import { SchemesEligibilityChecker } from './components/SchemesEligibilityChecker';
import { ApplicationTracker } from './components/ApplicationTracker';
import { OfficersDirectory } from './components/OfficersDirectory';
import { AppointmentModal } from './components/AppointmentModal';
import { RoadmapViewer } from './components/RoadmapViewer';
import { AlluriMitraAI } from './components/AlluriMitraAI';
import { AuthModal } from './components/AuthModal';
import { Footer } from './components/Footer';

import { ProblemSolution, PROBLEM_SOLUTIONS } from './data/problemSolutionsData';
import { ServiceItem } from './types';
import { Scheme } from './types';
import { Officer } from './types';
import { CheckCircle2 } from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<'en' | 'te'>('en');

  // Modals state
  const [activeSolution, setActiveSolution] = useState<ProblemSolution | null>(null);
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [activeOfficer, setActiveOfficer] = useState<Officer | null>(null);
  const [authOpen, setAuthOpen] = useState(false);

  // Application Tracking linkage
  const [trackingIdToView, setTrackingIdToView] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  const handleApplySuccess = (appId: string) => {
    setActiveService(null);
    setTrackingIdToView(appId);
    showToast(`Saved in this browser pilot. Tracking ID: ${appId}`);

    // Smooth scroll down to tracker section
    const trackerEl = document.getElementById('tracker');
    if (trackerEl) {
      trackerEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleActionClick = (url: string) => {
    if (url.startsWith('#')) {
      const el = document.querySelector(url);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#050B14] text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-black">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-24 right-6 z-50 p-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow-2xl flex items-center gap-3 border border-emerald-400/30 animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 text-emerald-200 shrink-0" />
          <p className="text-xs font-bold">{toastMessage}</p>
        </div>
      )}

      {/* Navigation */}
      <Navbar
        onSearchClick={() => setActiveSolution(PROBLEM_SOLUTIONS[0])}
        onOpenAuth={() => setAuthOpen(true)}
        lang={lang}
        setLang={setLang}
      />

      {/* Main Content */}
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5">
          <div role="status" className="rounded-xl border border-sky-400/25 bg-sky-400/10 px-4 py-3 text-sm text-sky-100">
            <strong>Community pilot:</strong> This independent prototype is not an Andhra Pradesh government service. Demo records stay in this browser; submissions, appointments, SMS and official status updates are not sent to government systems.
          </div>
        </div>
        {/* Hero Section with One-Search Problem Solver */}
        <Hero
          onSelectSolution={(sol) => setActiveSolution(sol)}
          lang={lang}
        />

        {/* 18 Citizen Service Modules */}
        <ServicesExplorer
          onApplyService={(service) => setActiveService(service)}
          lang={lang}
        />

        {/* Government Schemes & Eligibility Checker */}
        <SchemesEligibilityChecker
          onSelectScheme={(scheme) => {
            // Find related service or open tracker
            const match = PROBLEM_SOLUTIONS.find(p => p.category.toLowerCase().includes(scheme.category)) || PROBLEM_SOLUTIONS[1];
            setActiveSolution(match);
          }}
          lang={lang}
        />

        {/* Live Application & Spandana Grievance Tracker */}
        <ApplicationTracker
          initialTrackingId={trackingIdToView}
          lang={lang}
        />

        {/* Officers & Administration Directory */}
        <OfficersDirectory
          onBookAppointment={(officer) => setActiveOfficer(officer)}
          lang={lang}
        />

        {/* Official 10-Phase Roadmap (Phase 0 to 9) */}
        <RoadmapViewer lang={lang} />
      </main>

      {/* Footer */}
      <Footer lang={lang} />

      {/* Alluri Mitra AI Floating Assistant */}
      <AlluriMitraAI
        onSelectSolution={(sol) => setActiveSolution(sol)}
        lang={lang}
      />

      {/* Modals */}
      <ProblemSolverModal
        solution={activeSolution}
        onClose={() => setActiveSolution(null)}
        onActionClick={handleActionClick}
        lang={lang}
      />

      <ServiceApplyModal
        service={activeService}
        onClose={() => setActiveService(null)}
        onSuccess={handleApplySuccess}
        lang={lang}
      />

      <AppointmentModal
        officer={activeOfficer}
        onClose={() => setActiveOfficer(null)}
        lang={lang}
      />

      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        lang={lang}
      />
    </div>
  );
}
