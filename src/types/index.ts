export interface ServiceItem {
  id: string;
  title: string;
  titleTe?: string;
  category: 'civic' | 'welfare' | 'employment' | 'grievance' | 'agriculture' | 'health';
  description: string;
  department: string;
  slaDays: number;
  fee: string;
  documents: string[];
  popular?: boolean;
  onlineLink?: string;
}

export interface Scheme {
  id: string;
  name: string;
  nameTe?: string;
  category: 'farmers' | 'women' | 'students' | 'seniors' | 'youth' | 'health';
  benefitAmount: string;
  description: string;
  eligibility: string[];
  documentsRequired: string[];
  applicationDeadline?: string;
  status: 'Open' | 'Ongoing' | 'Upcoming';
}

export interface Officer {
  id: string;
  name: string;
  designation: string;
  department: string;
  jurisdiction: string; // e.g. Araku Valley Mandal, Paderu Division
  level: 'Village' | 'Mandal' | 'Division' | 'District';
  phone: string;
  email: string;
  officeHours: string;
  officeLocation: string;
}

export interface GrievanceRecord {
  id: string;
  trackingNumber: string;
  citizenName: string;
  contactNumber: string;
  mandal: string;
  village: string;
  category: string;
  subject: string;
  description: string;
  submissionDate: string;
  expectedResolutionDate: string;
  currentStatus: 'Saved locally' | 'Received' | 'Assigned to Officer' | 'Field Inspection' | 'In Progress' | 'Resolved';
  assignedOfficer: string;
  timeline: {
    status: string;
    date: string;
    notes: string;
  }[];
}

export interface RoadmapPhase {
  phaseNumber: number;
  title: string;
  weeks: string;
  status: 'Completed' | 'In Progress' | 'Upcoming';
  icon: string;
  summary: string;
  deliverables: string[];
}
