import { RoadmapPhase } from '../types';

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phaseNumber: 0,
    title: 'Planning & Preparation',
    weeks: 'Weeks 1–2',
    status: 'Completed',
    icon: 'ClipboardCheck',
    summary: 'Comprehensive scoping of district needs, stakeholder consultation with tribal leaders, mandal officers, and citizen advisory groups.',
    deliverables: [
      'Comprehensive District Needs Assessment (ASR District)',
      '18-Module Functional Specifications & Architecture Document',
      'API Integration Maps with AP MeeSeva, MeeBhoomi & CFMS',
      'Multilingual Design System & Offline-First Strategy'
    ]
  },
  {
    phaseNumber: 1,
    title: 'Core Infrastructure',
    weeks: 'Weeks 3–4',
    status: 'Completed',
    icon: 'Server',
    summary: 'Robust, highly scalable cloud foundation with PostgreSQL, edge caching, and zero-trust security compliance.',
    deliverables: [
      'High-availability PostgreSQL & Redis distributed cache',
      'Next.js 14 / Vite React enterprise frontend scaffolding',
      'Automated CI/CD pipelines & data residency compliance',
      'SMS & WhatsApp notification gateway configuration'
    ]
  },
  {
    phaseNumber: 2,
    title: 'User Management',
    weeks: 'Weeks 5–6',
    status: 'Completed',
    icon: 'Users',
    summary: 'Secure Aadhaar / OTP digital citizen identity with 3-tier Role Based Access Control (Citizen, Officer, Admin).',
    deliverables: [
      'Citizen Single Sign-On (SSO) with Aadhaar & Mobile OTP',
      'Officer dashboard login with digital signature support',
      'Gram Sachivalayam operator kiosk mode',
      'Encrypted family profile & document digital locker'
    ]
  },
  {
    phaseNumber: 3,
    title: 'Citizen Services (Modules 1–6)',
    weeks: 'Weeks 7–12',
    status: 'In Progress',
    icon: 'Building2',
    summary: 'Direct digital application, verification, and issuance for essential civic, revenue, and vital registration certificates.',
    deliverables: [
      'Integrated Income, Caste & Nativity certificate engine',
      'Live MeeBhoomi Land Adangal / 1-B title lookup',
      'Birth & Death registrations with automated QR verification',
      'Encumbrance Certificate & property registration valuation'
    ]
  },
  {
    phaseNumber: 4,
    title: 'Govt Schemes & Benefits',
    weeks: 'Weeks 13–16',
    status: 'In Progress',
    icon: 'Gift',
    summary: 'Smart scheme discovery engine, eligibility calculators, and transparent Direct Benefit Transfer (DBT) monitoring.',
    deliverables: [
      'Interactive citizen eligibility questionnaire',
      'Rythu Bharosa, Vidya Deevena & Cheyutha direct modules',
      'Aadhaar payment bridge (APBS) bank credit tracker',
      'Beneficiary audit log & grievance linkage'
    ]
  },
  {
    phaseNumber: 5,
    title: 'Administration & Officials',
    weeks: 'Weeks 17–20',
    status: 'Upcoming',
    icon: 'Shield',
    summary: 'Complete directory of 500+ district, division, mandal, and village officials with appointment booking & office hours.',
    deliverables: [
      'Interactive hierarchy search (Panchayat -> Mandal -> District)',
      'Direct contact cards, location maps & duty hours',
      'Collectorate Citizen Spandana appointment booking slot',
      'Staff accountability & attendance tracking integration'
    ]
  },
  {
    phaseNumber: 6,
    title: 'Jobs & Opportunities',
    weeks: 'Weeks 21–24',
    status: 'Upcoming',
    icon: 'Briefcase',
    summary: 'Unified youth employment exchange, APSSDC skill certifications, local entrepreneurship subsidies, and tribal artisan marketing.',
    deliverables: [
      'Grama/Ward Sachivalayam vacancy alerts & applications',
      'APSSDC free vocational & IT batch registration',
      'Araku Coffee & organic produce seller marketplace link',
      'Stand-Up India & TRICOR tribal business loan guidance'
    ]
  },
  {
    phaseNumber: 7,
    title: 'Grievance & Support',
    weeks: 'Weeks 25–28',
    status: 'Upcoming',
    icon: 'CheckCircle2',
    summary: 'Unified Spandana grievance ticketing with automatic officer assignment, 14-day SLA countdown, and escalation matrix.',
    deliverables: [
      'One-click grievance filing with photo/GPS attachment',
      'Real-time SMS status updates & officer resolution notes',
      'Anti-Corruption 14400 confidential whistleblower portal',
      'District Collector monthly grievance review dashboard'
    ]
  },
  {
    phaseNumber: 8,
    title: 'Advanced AI Features',
    weeks: 'Weeks 29–32',
    status: 'Upcoming',
    icon: 'Bot',
    summary: '“Alluri Mitra” multilingual AI assistant with voice input, colloquial Telugu understanding, and smart problem resolution.',
    deliverables: [
      'Conversational AI capable of guiding non-literate citizens',
      'Natural voice input & Telugu audio output (text-to-speech)',
      'Automated document completeness scanner (OCR pre-check)',
      'Predictive grievance analytics for Mandal administrators'
    ]
  },
  {
    phaseNumber: 9,
    title: 'Launch & Scale',
    weeks: 'Weeks 33–36',
    status: 'Upcoming',
    icon: 'Rocket',
    summary: 'Statewide district launch, 22 Mandal awareness drives, Village Kiosk deployment, and national digital governance awards.',
    deliverables: [
      'Full deployment across all 22 Mandals of ASR District',
      'Village Volunteer training & mobile tablet offline kit',
      'CERT-In security audit and performance stress testing',
      'Public release of Open API for citizen developers'
    ]
  }
];
