import { ServiceItem } from '../types';

export const ALL_SERVICES: ServiceItem[] = [
  // 1. Civic & Revenue (Modules 1-3)
  {
    id: 'srv-income-cert',
    title: 'Integrated Income Certificate',
    titleTe: 'ఆదాయ ధ్రువీకరణ పత్రం',
    category: 'civic',
    description: 'Official revenue certification of household income for scholarships, fee reimbursement, and government welfare benefits under the new administration.',
    department: 'Revenue & Disaster Management',
    slaDays: 7,
    fee: '₹35',
    documents: ['Aadhaar Card', 'Ration Card / Rice Card', 'Salary Slip / IT Return / Self Affidavit', 'Passport Photo'],
    popular: true
  },
  {
    id: 'srv-caste-cert',
    title: 'Community, Nativity & Date of Birth Certificate',
    titleTe: 'కుల, నివాస ధ్రువీకరణ పత్రం',
    category: 'civic',
    description: 'Integrated SC/ST/BC/EWS certificate essential for education admissions, reservations, and state subsidies.',
    department: 'Revenue Department & Tribal Welfare',
    slaDays: 15,
    fee: '₹35',
    documents: ['Aadhaar Card', 'School Leaving Certificate (TC)', 'Parents Caste Certificate / 1-B Namuna', 'Local VRO Enquiry Report'],
    popular: true
  },
  {
    id: 'srv-residence-cert',
    title: 'Residence / Domicile Certificate',
    titleTe: 'నివాస ధ్రువీకరణ పత్రం',
    category: 'civic',
    description: 'Proof of permanent or temporary residence in Alluri Sitharama Raju district or Andhra Pradesh.',
    department: 'Revenue Department',
    slaDays: 7,
    fee: '₹35',
    documents: ['Aadhaar Card', 'Electricity Bill / Property Tax Receipt', 'Study Certificates (for students)'],
    popular: false
  },
  {
    id: 'srv-land-records',
    title: 'MeeBhoomi Land Title Records (Adangal / 1-B & Resurvey Corrections)',
    titleTe: 'మీభూమి భూమి రికార్డులు (అడంగల్ / 1-బి)',
    category: 'civic',
    description: 'Download verified ROR 1-B, Pahani/Adangal, digital Pattadar Passbook, and apply for land survey dispute corrections without delays.',
    department: 'Survey, Settlements & Land Records',
    slaDays: 3,
    fee: '₹25',
    documents: ['Survey Number or Khata Number', 'Pattadar Aadhaar Card', 'Sale Deed / Registered Document'],
    popular: true
  },
  {
    id: 'srv-birth-death',
    title: 'Birth & Death Registration & Certificates',
    titleTe: 'జనన & మరణ ధ్రువీకరణ పత్రాలు',
    category: 'civic',
    description: 'Register newborns, request non-availability certificates, or download digitally verified QR certificates.',
    department: 'Panchayat Raj & Health Administration',
    slaDays: 5,
    fee: '₹30',
    documents: ['Hospital Discharge Summary', 'Parents Aadhaar Cards', 'Gram Panchayat Intimation Form'],
    popular: true
  },
  {
    id: 'srv-encumbrance',
    title: 'Encumbrance Certificate (EC) & Market Valuation',
    titleTe: 'భూమి రుణభార ధ్రువీకరణ పత్రం (EC)',
    category: 'civic',
    description: 'Search property transaction history, registered mortgages, and government guideline market values.',
    department: 'Registration & Stamps Department',
    slaDays: 1,
    fee: '₹40',
    documents: ['Document Number / Year or Survey Number', 'Boundaries Details'],
    popular: false
  },

  // 2. Welfare & Govt Schemes (Modules 4-6)
  {
    id: 'srv-ration-card',
    title: 'Smart Rice Card / Food Security & Deepam 2.0 Gas Cylinder Link',
    titleTe: 'బియ్యం కార్డు & దీపం 2.0 గ్యాస్ సిలిండర్ సేవలు',
    category: 'welfare',
    description: 'Add new family members, split cards, update biometric credentials, or link LPG connection for 3 free gas cylinders.',
    department: 'Civil Supplies & Consumer Affairs',
    slaDays: 14,
    fee: '₹0 (Free)',
    documents: ['Aadhaar Cards of all members', 'Electricity Bill (<300 units)', 'Income Certificate', 'LPG Consumer Number'],
    popular: true
  },
  {
    id: 'srv-ntr-pension',
    title: 'NTR Bharosa Social Security Pension (₹4,000 - ₹15,000)',
    titleTe: 'ఎన్టీఆర్ భరోసా సామాజిక పింఛను',
    category: 'welfare',
    description: 'Enhanced doorstep monthly financial pension: ₹4,000/mo for Senior Citizens, Widows, Weavers; ₹6,000/mo for Disabled persons; ₹15,000/mo for fully disabled.',
    department: 'Society for Elimination of Rural Poverty (SERP)',
    slaDays: 21,
    fee: '₹0 (Free)',
    documents: ['Aadhaar Card', 'Age Proof / Voter ID', 'SADAREM Disability Certificate (for PwD)', 'Bank Account Passbook'],
    popular: true
  },
  {
    id: 'srv-thalliki-vandanam-app',
    title: 'Thalliki Vandanam Student Financial Aid (₹15,000/child)',
    titleTe: 'తల్లికి వందనం దరఖాస్తు',
    category: 'welfare',
    description: 'Annual ₹15,000 grant per school-going child credited directly into mothers bank account.',
    department: 'School Education & Backward Classes Welfare',
    slaDays: 15,
    fee: '₹0 (Free)',
    documents: ['Mother & Student Aadhaar Cards', 'School Enrolment Number / Bonafide', 'White Ration Card', 'Bank Passbook'],
    popular: true
  },

  // 3. Agriculture & Forest Rights (Modules 7-9)
  {
    id: 'srv-annadata-sukhibhava',
    title: 'Annadata Sukhibhava Agricultural Support (₹20,000/yr)',
    titleTe: 'అన్నదాత సుఖీభవ - పీఎం కిసాన్ సాయం',
    category: 'agriculture',
    description: 'Annual financial input support of ₹20,000 (State ₹14,000 + PM-Kisan ₹6,000) for every cultivating farmer, tenant, and RoFR forest cultivator.',
    department: 'Department of Agriculture & Cooperation',
    slaDays: 14,
    fee: '₹0 (Free)',
    documents: ['Pattadar Passbook / RoFR Title', 'Aadhaar Card', 'Bank Passbook linked with NPCI/Aadhaar', 'CCRC Agreement (for tenants)'],
    popular: true
  },
  {
    id: 'srv-rofr-patta',
    title: 'Tribal Forest Rights Title (RoFR Patta) & Palle Panduga Development',
    titleTe: 'అటవీ హక్కుల పత్రం (RoFR పట్టా)',
    category: 'agriculture',
    description: 'Expedited recognition of forest land cultivation titles for Scheduled Tribes and traditional forest dwellers in Alluri district.',
    department: 'Integrated Tribal Development Agency (ITDA) & Forest Dept',
    slaDays: 30,
    fee: '₹0 (Free)',
    documents: ['Tribal Caste Certificate', 'Gram Sabha Resolution', 'VSS Survey GPS Coordinates', 'Ancestral possession proof'],
    popular: true
  },
  {
    id: 'srv-crop-insurance',
    title: 'Crop Insurance & e-Crop Resurvey Verification',
    titleTe: 'పంట బీమా & ఈ-పంట నమోదు',
    category: 'agriculture',
    description: 'Register crop details at Rythu Seva Kendram for automated crop damage compensation and MSP market intervention.',
    department: 'Agriculture Department & APGIC',
    slaDays: 7,
    fee: '₹0 (Free)',
    documents: ['e-Crop VAA Booking Receipt', 'Khata / Survey Number', 'Crop photo with geo-tag'],
    popular: false
  },

  // 4. Healthcare & Emergency (Modules 10-12)
  {
    id: 'srv-ntr-vaidya-seva',
    title: 'Dr. NTR Vaidya Seva Cashless Health Card (₹25 Lakhs)',
    titleTe: 'డాక్టర్ ఎన్టీఆర్ వైద్య సేవ నగదు రహిత చికిత్స',
    category: 'health',
    description: 'Cashless super-specialty treatment up to ₹25,00,000 for critical ailments across 3,250+ empaneled hospitals in AP, Hyderabad, Chennai, and Bengaluru.',
    department: 'Health, Medical & Family Welfare',
    slaDays: 7,
    fee: '₹0 (Free)',
    documents: ['Aadhaar Card', 'Rice Card / Low Income Certificate', 'Doctor Medical Referral slip'],
    popular: true
  },
  {
    id: 'srv-feeder-ambulance',
    title: 'Agency Tribal Feeder Ambulance & 108 Emergency Dispatch',
    titleTe: 'గిరిజన బైక్ అంబులెన్స్ & 108 అత్యవసర సేవలు',
    category: 'health',
    description: 'Dedicated 4x4 off-road and bike ambulance services for remote hill hamlets in Araku, Paderu, Chintapalli, and Rampachodavaram.',
    department: 'Emergency Medical Services (108/104)',
    slaDays: 0,
    fee: '₹0 (Free)',
    documents: ['Patient Location / Village Landmark', 'Phone contact'],
    popular: true
  },
  {
    id: 'srv-telemedicine',
    title: 'Sanjeevani Village Teleconsultation & Free Medicines',
    titleTe: 'సంజీవని ఉచిత టెలిమెడిసిన్ & ఉచిత మందులు',
    category: 'health',
    description: 'Video consult with specialist MD/MS doctors directly from your Village Health Clinic or smartphone with free doorstep medicine delivery.',
    department: 'National Health Mission (NHM)',
    slaDays: 1,
    fee: '₹0 (Free)',
    documents: ['Previous prescriptions (if any)', 'Aadhaar / ABHA ID'],
    popular: false
  },

  // 5. Employment & Skills (Modules 13-15)
  {
    id: 'srv-yuva-galam-jobs',
    title: 'Yuva Galam Employment Exchange & Mega DSC 2026 Alert',
    titleTe: 'యువగళం నిరుద్యోగ భృతి & మెగా డీఎస్సీ 2026',
    category: 'employment',
    description: 'Register for ₹3,000 monthly youth allowance, 16,347+ Mega DSC teacher recruitment notifications, and free high-tech skill training.',
    department: 'Skill Development & Entrepreneurship',
    slaDays: 3,
    fee: '₹0 (Free)',
    documents: ['10th/Inter/Degree Certificate', 'Aadhaar Card', 'Employment Registration'],
    popular: true
  },
  {
    id: 'srv-apssdc-training',
    title: 'APSSDC Advanced IT, Drone & Hospitality Skill Academy',
    titleTe: 'యువత నైపుణ్యాభివృద్ధి & ఐటీ శిక్షణ',
    category: 'employment',
    description: 'Free residential vocational, AI, drone piloting, and Araku coffee processing courses with assured industrial placements.',
    department: 'Andhra Pradesh State Skill Development Corporation (APSSDC)',
    slaDays: 5,
    fee: '₹0 (Free)',
    documents: ['Educational Qualifications', 'Aadhaar Card', 'Bank Account'],
    popular: true
  },
  {
    id: 'srv-msme-tribal-loans',
    title: 'TRICOR Tribal Entrepreneurship Loans & Subsidies',
    titleTe: 'గిరిజన వ్యాపార రుణాలు & 50% సబ్సిడీ',
    category: 'employment',
    description: 'Subsidized commercial loans up to ₹10 Lakhs with 35-50% state capital subsidy for eco-resorts, organic farming, transport, and retail shops.',
    department: 'TRICOR & Scheduled Tribes Finance Corporation',
    slaDays: 21,
    fee: '₹0 (Free)',
    documents: ['Detailed Project Report (DPR)', 'Caste & Income Certificate', 'Aadhaar & PAN', 'Bank Passbook'],
    popular: false
  },

  // 6. Grievance & Citizen Support (Modules 16-18)
  {
    id: 'srv-meekosam-grievance',
    title: 'Meekosam / Prajavedika Citizen Grievance Portal (1902)',
    titleTe: 'మీకోసం / ప్రజావేదిక ప్రజా సమస్యల పరిష్కార వేదిక',
    category: 'grievance',
    description: 'Direct citizen grievance filing addressed to Honble CM, District Collector, Joint Collector, and Department heads with mandatory 14-day SLA resolution.',
    department: 'Chief Ministers Public Grievance Cell & ASR District Collectorate',
    slaDays: 14,
    fee: '₹0 (Free)',
    documents: ['Aadhaar Card', 'Supporting Photos/Documents of Grievance', 'Previous application copy (if any)'],
    popular: true
  },
  {
    id: 'srv-corruption-helpline',
    title: '14400 Anti-Corruption & Vigilance Helpline',
    titleTe: '14400 అవినీతి నిరోధక హెల్ప్‌లైన్',
    category: 'grievance',
    description: 'Zero-tolerance confidential reporting of bribe demands, fund embezzlement, or officer absenteeism with video/audio evidence upload.',
    department: 'Anti-Corruption Bureau (ACB)',
    slaDays: 7,
    fee: '₹0 (Free)',
    documents: ['Audio/Video Evidence (optional)', 'Officer / Department name'],
    popular: false
  },
  {
    id: 'srv-legal-aid',
    title: 'Free District Legal Services (DLSA) & Gram Sabhas',
    titleTe: 'ఉచిత న్యాయ సహాయం & గ్రామ సభలు',
    category: 'grievance',
    description: 'Free advocate appointment, mediation, and legal counseling for tribal citizens, women, laborers, and land dispute resolution.',
    department: 'District Legal Services Authority',
    slaDays: 5,
    fee: '₹0 (Free)',
    documents: ['Aadhaar Card', 'Dispute details', 'Income Certificate (<₹3 Lakhs)'],
    popular: false
  }
];
