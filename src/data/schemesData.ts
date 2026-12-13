import { Scheme } from '../types';

export const ALL_SCHEMES: Scheme[] = [
  {
    id: 'sch-annadata-sukhibhava',
    name: 'Annadata Sukhibhava - PM Kisan (₹20,000/yr)',
    nameTe: 'అన్నదాత సుఖీభవ - పీఎం కిసాన్',
    category: 'farmers',
    benefitAmount: '₹20,000 / year',
    description: 'Direct agricultural financial assistance to every farmer family (₹14,000 State Government + ₹6,000 PM-Kisan) in three installments. Covers all landholders, tenant cultivators, and tribal RoFR title holders.',
    eligibility: [
      'Farmer cultivating agricultural land in Andhra Pradesh',
      'Or Scheduled Tribe cultivator holding RoFR forest title in Agency areas',
      'Or registered tenant farmer with valid CCRC agreement',
      'Active Aadhaar-NPCI linked bank account with e-Crop registration'
    ],
    documentsRequired: ['Aadhaar Card', 'Pattadar Passbook / RoFR Title', 'Bank Passbook (NPCI seeded)', 'e-Crop Enrollment Receipt'],
    status: 'Open'
  },
  {
    id: 'sch-ntr-bharosa-pension',
    name: 'NTR Bharosa Social Security Pension (₹4,000 - ₹15,000/mo)',
    nameTe: 'ఎన్టీఆర్ భరోసా సామాజిక పింఛను',
    category: 'seniors',
    benefitAmount: '₹4,000 - ₹15,000 / month',
    description: 'Enhanced doorstep monthly pension distributed on the 1st of every month via Grama/Ward Sachivalayams. Old Age, Widows, Weavers, Toddy Tappers receive ₹4,000/mo; Persons with Disabilities receive ₹6,000/mo; Fully disabled receive ₹15,000/mo.',
    eligibility: [
      'Age 60 years and above for Old Age Pension (OAP)',
      'Widows (no age bar, with spouse death certificate)',
      'Disabled persons with SADAREM certificate: ₹6,000 (40-79%), ₹15,000 (80%+ / Bedridden)',
      'White Ration Card / BPL household'
    ],
    documentsRequired: ['Aadhaar Card', 'Voter ID / Age Proof', 'SADAREM Disability Certificate (for PwD)', 'Death Certificate of husband (for widows)'],
    status: 'Open'
  },
  {
    id: 'sch-thalliki-vandanam',
    name: 'Thalliki Vandanam (₹15,000 per school child)',
    nameTe: 'తల్లికి వందనం పథకం',
    category: 'students',
    benefitAmount: '₹15,000 / child / year',
    description: 'Financial support of ₹15,000 annually per school-going child (Class 1 to 12 / Intermediate) credited directly to the mothers account to ensure 100% literacy and zero dropouts.',
    eligibility: [
      'Child enrolled in recognized Government, Aided, or Private school/college in AP',
      'Applicable for EVERY eligible school-going child in the family without capping',
      'Student maintaining minimum 75% attendance',
      'Mothers Aadhaar-linked bank account'
    ],
    documentsRequired: ['Student & Mother Aadhaar Cards', 'School/Junior College Bonafide Certificate', 'Mothers Bank Account Passbook', 'White Ration Card'],
    status: 'Open'
  },
  {
    id: 'sch-deepam-two',
    name: 'Deepam 2.0 (3 Free Cooking Gas Cylinders/yr)',
    nameTe: 'దీపం 2.0 (ఏడాదికి 3 ఉచిత గ్యాస్ సిలిండర్లు)',
    category: 'women',
    benefitAmount: '3 Free LPG Cylinders / year',
    description: 'Flagship Super-Six welfare guarantee providing 3 free domestic cooking gas refills every year for every eligible BPL and white ration card holding family across Andhra Pradesh.',
    eligibility: [
      'Active domestic LPG gas connection in the name of a woman household member',
      'Holding valid White Ration Card / Rice Card in Andhra Pradesh',
      'Gas connection linked with Aadhaar and active bank account for DBT subsidy credit'
    ],
    documentsRequired: ['LPG Gas Consumer Number (HP/Indane/Bharat Gas)', 'Aadhaar Card of connection holder', 'White Ration Card', 'Linked Bank Passbook'],
    status: 'Open'
  },
  {
    id: 'sch-aadabidda-nidhi',
    name: 'Aadabidda Nidhi - Stree Shakti (₹1,500/mo)',
    nameTe: 'ఆడబిడ్డ నిధి - స్త్రీ శక్తి',
    category: 'women',
    benefitAmount: '₹1,500 / month (₹18,000/yr)',
    description: 'Monthly direct financial allowance for women aged 18 to 59 years across Andhra Pradesh to foster financial independence, self-reliance, and micro-entrepreneurship.',
    eligibility: [
      'Woman resident of Andhra Pradesh aged 18 to 59 years',
      'BPL / White Ration Card family',
      'Not a permanent government employee or income tax payer',
      'Aadhaar-linked active bank account'
    ],
    documentsRequired: ['Aadhaar Card with DOB proof', 'White Ration Card', 'Bank Account Passbook (NPCI linked)'],
    status: 'Open'
  },
  {
    id: 'sch-yuva-galam',
    name: 'Yuva Galam - Skill Development & Youth Allowance',
    nameTe: 'యువగళం - నిరుద్యోగ భృతి & నైపుణ్యాభివృద్ధి',
    category: 'youth',
    benefitAmount: '₹3,000 / month + Free IT/Skill Training',
    description: 'Monthly financial assistance of ₹3,000 for educated unemployed youth, bundled with world-class skill certification, Mega DSC teacher recruitment, and industrial placement opportunities.',
    eligibility: [
      'Unemployed youth aged 21 to 35 years',
      'Minimum qualification: Diploma / Polytechnic / Graduation / Post-Graduation',
      'Registered on AP Employment Exchange / APSSDC portal',
      'Enrolled in skill upgrading or competitive examination preparation'
    ],
    documentsRequired: ['Degree / Diploma Certificate', 'Aadhaar Card', 'Employment Exchange Card', 'Bank Account'],
    status: 'Open'
  },
  {
    id: 'sch-ntr-vaidya-seva',
    name: 'Dr. NTR Vaidya Seva (Cashless Health up to ₹25 Lakhs)',
    nameTe: 'డాక్టర్ ఎన్టీఆర్ వైద్య సేవ',
    category: 'health',
    benefitAmount: 'Up to ₹25,00,000 Free Treatment',
    description: 'Universal cashless medical and surgical coverage for critical illnesses, heart surgeries, cancer care, kidney ailments, and transplants across 3,250+ network hospitals in AP and major metro cities.',
    eligibility: [
      'Every citizen holding White Ration Card / Health Card',
      'Family annual income below ₹5,00,000',
      'Covers 3,257+ listed medical and surgical procedures with zero out-of-pocket expense'
    ],
    documentsRequired: ['Health Card / Rice Card', 'Aadhaar Card', 'Hospital Doctor Diagnostic Referral'],
    status: 'Ongoing'
  },
  {
    id: 'sch-matsyakara-vikasam',
    name: 'Matsyakara Vikasam (Fishermen Relief & Diesel Subsidy)',
    nameTe: 'మత్స్యకార వికాసం',
    category: 'farmers',
    benefitAmount: '₹10,000 during ban period + ₹9/L subsidy',
    description: 'Direct financial assistance during the annual fishing ban period, subsidized diesel for mechanized boats, and accident insurance of ₹10 Lakhs.',
    eligibility: [
      'Registered traditional or mechanized fisherfolk',
      'Holds valid biometric Matsyakara identity card',
      'Operates in riverine, reservoir, or coastal waters'
    ],
    documentsRequired: ['Fisheries Department ID', 'Boat Registration copy', 'Aadhaar Card', 'Bank details'],
    status: 'Open'
  }
];
