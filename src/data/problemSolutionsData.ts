export interface ProblemSolution {
  id: string;
  queryPatterns: string[];
  title: string;
  category: 'Farmers' | 'Students' | 'Women' | 'Civic & Land' | 'Healthcare' | 'Jobs & Business' | 'Emergency & Grievance';
  summary: string;
  steps: string[];
  requiredDocs: string[];
  sla: string;
  actionUrl: string;
  actionText: string;
  concernedOfficer: string;
}

export const PROBLEM_SOLUTIONS: ProblemSolution[] = [
  {
    id: 'prob-annadata-sukhibhava',
    queryPatterns: ['farmer money', 'annadata sukhibhava', 'pm kisan money not credited', 'farmer subsidy', 'fertilizer support', 'crop money', 'seed subsidy', '20000 farmer'],
    title: 'Farmer Support: Annadata Sukhibhava - PM Kisan (₹20,000/yr)',
    category: 'Farmers',
    summary: 'Direct input financial grant of ₹20,000 annually per farmer family under the Chandrababu Naidu administration. Covers landowners, RoFR tribal forest title holders, and tenant farmers.',
    steps: [
      'Check if your land records (Pattadar Passbook or RoFR Patta) are seeded in MeeBhoomi portal.',
      'Ensure your bank account is active and linked with NPCI / Aadhaar payment bridge (APBS).',
      'Visit your local Rythu Seva Kendram (RSK) and verify that your crop is enrolled in e-Panta (e-Crop).',
      'If your application shows verification pending, submit your CCRC tenant agreement or RoFR document to the Village Agriculture Assistant (VAA).'
    ],
    requiredDocs: ['Pattadar Passbook / RoFR Title', 'Aadhaar Card', 'Bank Passbook with IFSC (NPCI seeded)', 'e-Crop Enrollment Receipt'],
    sla: '14 Working Days for Verification',
    actionUrl: '#schemes',
    actionText: 'Check Annadata Sukhibhava Eligibility',
    concernedOfficer: 'Village Agriculture Assistant (VAA) & Mandal Agricultural Officer'
  },
  {
    id: 'prob-ntr-pension',
    queryPatterns: ['pension', 'ntr bharosa', 'old age pension', 'widow pension', 'pension not received', 'disabled pension', 'handicapped money', '4000 pension'],
    title: 'Apply or Resolve Issues with NTR Bharosa Pension (₹4,000 - ₹15,000/mo)',
    category: 'Emergency & Grievance',
    summary: 'Enhanced doorstep social security pension distributed on 1st of every month. ₹4,000 for Senior Citizens & Widows; ₹6,000 for PwD; ₹15,000 for fully disabled/bedridden.',
    steps: [
      'Confirm age criteria (60+ years for Old Age Pension; no age limit for widows with husband death certificate).',
      'For disability pensions, obtain an official SADAREM medical board certificate showing 40%+ disability.',
      'Submit application at your nearest Grama/Ward Sachivalayam Welfare & Education Assistant desk.',
      'Panchayat Secretary and MPDO verify biometric details and submit approval for direct doorstep disbursement.'
    ],
    requiredDocs: ['Aadhaar Card', 'Voter ID / Age Proof', 'White Ration Card', 'SADAREM Certificate (for PwD)'],
    sla: 'Approval within 21 Days',
    actionUrl: '#schemes',
    actionText: 'View NTR Bharosa Details',
    concernedOfficer: 'Welfare & Education Assistant & MPDO'
  },
  {
    id: 'prob-deepam-gas',
    queryPatterns: ['gas cylinder', 'deepam', 'free cylinder', 'lpg gas subsidy', 'free gas', 'deepam 2.0'],
    title: 'Avail 3 Free LPG Cooking Gas Refills under Deepam 2.0',
    category: 'Women',
    summary: 'Flagship Super-Six welfare guarantee providing 3 free domestic gas cylinder refills every year for every eligible BPL and white ration card holding family in Andhra Pradesh.',
    steps: [
      'Ensure your domestic LPG gas connection (Indane, Bharat Gas, or HP Gas) is in the name of an adult woman household member.',
      'Verify that your LPG Consumer Number is linked with your Aadhaar and White Ration Card.',
      'Book your regular cylinder refill through the gas agency / IVRS / WhatsApp booking.',
      'The complete refill subsidy amount is credited directly to your bank account within 48 hours of cylinder delivery.'
    ],
    requiredDocs: ['LPG Gas Connection Consumer Book', 'Aadhaar Card of Consumer', 'White Ration Card / Rice Card', 'Active Bank Passbook'],
    sla: 'Instant Booking / Subsidy DBT in 48 Hours',
    actionUrl: '#schemes',
    actionText: 'Check Deepam 2.0 Status',
    concernedOfficer: 'District Civil Supplies Officer (DCSO) & Gas Agency'
  },
  {
    id: 'prob-thalliki-vandanam',
    queryPatterns: ['thalliki vandanam', 'school money', '15000 school', 'child education aid', 'student fees', 'ammavodi'],
    title: 'Thalliki Vandanam: ₹15,000 Financial Grant Per School-Going Child',
    category: 'Students',
    summary: 'Annual assistance of ₹15,000 per school-going child (Class 1 to Intermediate/12th) credited directly to mothers bank account without child-count restriction.',
    steps: [
      'Ensure child is enrolled in a recognized government, aided, or private school in AP.',
      'Verify that the student maintains a minimum of 75% classroom attendance.',
      'Check that the mothers Aadhaar number is seeded and mapped with an active bank account (NPCI status: Active).',
      'View beneficiary verification list at your local Grama Sachivalayam notice board.'
    ],
    requiredDocs: ['Child & Mother Aadhaar Cards', 'School Enrolment Number / Bonafide', 'Mothers Bank Account Passbook', 'White Ration Card'],
    sla: 'Annual Direct DBT Disbursement',
    actionUrl: '#schemes',
    actionText: 'Check Thalliki Vandanam Details',
    concernedOfficer: 'Mandal Educational Officer (MEO) & Headmaster'
  },
  {
    id: 'prob-ntr-vaidya-seva',
    queryPatterns: ['hospital bill', 'free surgery', 'ntr vaidya seva', 'aarogyasri', 'health card', 'heart operation', 'cancer treatment', 'emergency hospital'],
    title: 'Dr. NTR Vaidya Seva: 100% Cashless Medical Care up to ₹25 Lakhs',
    category: 'Healthcare',
    summary: 'Universal cashless healthcare for 3,257+ medical treatments, surgeries, and critical illnesses across 3,250+ network hospitals in AP, Hyderabad, Chennai, and Bengaluru.',
    steps: [
      'Visit any empaneled government or private hospital (Area Hospital Paderu, KGH Visakhapatnam, etc.).',
      'Approach the "Aarogya Mithra" desk at the hospital entrance and present your Health Card, Rice Card, or Aadhaar.',
      'The hospital initiates online pre-authorization with the state health trust within 2 hours.',
      'All diagnostics, medicines, surgery, ICU care, and post-operative follow-up are 100% free of charge.'
    ],
    requiredDocs: ['Health Card / Rice Card', 'Patient Aadhaar Card', 'Doctor Diagnostic Referral'],
    sla: 'Immediate on Admission (2 Hours Pre-Auth)',
    actionUrl: '#services',
    actionText: 'Find Network Hospitals',
    concernedOfficer: 'District Coordinator, Dr. NTR Vaidya Seva Trust & DM&HO'
  },
  {
    id: 'prob-meekosam-grievance',
    queryPatterns: ['complaint', 'file grievance', 'road repair', 'street light not working', 'water problem', 'officer not responding', 'bribe complaint', 'spandana', 'meekosam', 'prajavedika'],
    title: 'Meekosam / Prajavedika: Direct Public Grievance with 14-Day SLA',
    category: 'Emergency & Grievance',
    summary: 'Direct citizen grievance filing reviewed by Honble CM, District Collector Sri A.S. Dinesh Kumar IAS, and Mandal Officers.',
    steps: [
      'Click "File a Grievance" on Alluri One or dial 1902 toll-free.',
      'Enter your mobile number and select your Village & Mandal.',
      'Select the department (e.g. Roads & Buildings, Panchayat Raj, Water RWS, Electricity, Revenue).',
      'Provide issue details and attach photos or GPS location.',
      'Receive instant SMS tracking ID with exact assigned officer details and mandatory 14-day SLA deadline.'
    ],
    requiredDocs: ['Aadhaar Card', 'Photo of Issue / Location Landmark'],
    sla: 'Strict 14 Working Days Resolution SLA',
    actionUrl: '#tracker',
    actionText: 'File a New Grievance',
    concernedOfficer: 'District Collector Sri A.S. Dinesh Kumar IAS & Concerned Department Officer'
  },
  {
    id: 'prob-income',
    queryPatterns: ['income certificate', 'caste income', 'scholarship income', 'need income certificate', 'fees reimbursement proof', 'how to get income cert'],
    title: 'How to Get an Integrated Income Certificate',
    category: 'Civic & Land',
    summary: 'Required for all government fee reimbursements, welfare schemes, and college scholarships. Issued under statutory authority of Tahsildar.',
    steps: [
      'Verify that all family members Aadhaar numbers are updated with correct details.',
      'Gather latest salary slip or village VRO income inquiry declaration.',
      'Submit the application online through Alluri One or your nearest Grama Sachivalayam.',
      'VRO conducts field inquiry within 3 working days.',
      'Download digitally signed certificate from your citizen dashboard.'
    ],
    requiredDocs: ['Aadhaar Card', 'Ration Card / Rice Card', 'Salary Slip / Self-Declaration', 'Passport Photo'],
    sla: '7 Working Days',
    actionUrl: '#services',
    actionText: 'Apply for Income Certificate',
    concernedOfficer: 'Tahsildar / Village Revenue Officer (VRO)'
  },
  {
    id: 'prob-land-record',
    queryPatterns: ['land record', 'meebhoomi', 'adangal', '1b namuna', 'land dispute', 'pattadar passbook', 'survey number land', 'resurvey dispute'],
    title: 'Download Land Records (Adangal / 1-B) & Resurvey Correction',
    category: 'Civic & Land',
    summary: 'Access verified ownership records, survey numbers, extent in acres, and khata details directly from the state land registry.',
    steps: [
      'Select your District (Alluri Sitharama Raju), Mandal, and Revenue Village.',
      'Enter either your Survey Number, Khata Number, or Pattadar Aadhaar Number.',
      'View and download the digitally signed ROR 1-B or Pahani / Adangal.',
      'For land boundary or survey disputes, register a special resurvey re-verification ticket.'
    ],
    requiredDocs: ['Survey / Sub-division Number', 'Khata Number', 'Registered Sale Deed / Passbook'],
    sla: 'Instant Download / 15 Days for Corrections',
    actionUrl: '#services',
    actionText: 'Search Land Records',
    concernedOfficer: 'Tahsildar & Mandal Surveyor'
  },
  {
    id: 'prob-yuva-galam-jobs',
    queryPatterns: ['jobs', 'mega dsc', 'sachivalayam notification', 'unemployed', 'youth skill', 'government vacancy', 'free computer training', 'job mela', 'yuva galam'],
    title: 'Yuva Galam: ₹3,000 Youth Allowance, Mega DSC & Skill Jobs',
    category: 'Jobs & Business',
    summary: 'Access certified APSSDC training, Mega DSC 2026 teacher recruitments, campus drives, and ₹3,000 monthly youth allowance.',
    steps: [
      'Register on the Alluri One Youth Employment Exchange.',
      'Browse open batches for IT, Mobile repair, Tourism, Drone piloting, or Coffee processing.',
      'Apply for 16,347+ Mega DSC teacher recruitment notifications and youth fellowships.',
      'Participate in monthly Mega Job Melas organized at ITDA Paderu & Rampachodavaram.'
    ],
    requiredDocs: ['Aadhaar Card', '10th / Inter / Degree Certificate', 'Resume'],
    sla: 'Immediate Registration / Batches every month',
    actionUrl: '#services',
    actionText: 'Browse Youth Opportunities',
    concernedOfficer: 'District Skill Development Officer (DSDO) & ITDA Youth Cell'
  }
];
