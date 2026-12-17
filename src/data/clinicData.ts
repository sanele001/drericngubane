export type PageId = 'home' | 'about' | 'services' | 'contact';
export type ServiceCategory = 'all' | 'xray' | 'ultrasound' | 'gp';

export interface ServiceDetail {
  id: Exclude<ServiceCategory, 'all'>;
  title: string;
  shortDesc: string;
  lead: string;
  capabilities: string[];
  preparation: string;
  turnaround: string;
}

export const CLINIC_INFO = {
  name: 'Dr Eric D Ngubane & Partners',
  subtitle: 'Xray, Ultrasound and GP Services',
  tagline: 'Healthy People. Healthier Community.',
  phone: '(031) 465 1234',
  phoneHref: 'tel:+27314651234',
  email: 'info@ngubanemedical.co.za',
  addressLine1: '123 Medical Centre Drive,',
  addressLine2: 'Durban, 4001',
  fullAddress: '123 Medical Centre Drive, Durban, 4001',
  hours: [
    { days: 'Monday – Friday', time: '08:00 – 17:00' },
    { days: 'Saturday', time: '08:00 – 13:00' },
    { days: 'Sunday & Public Holidays', time: 'Closed' },
  ],
};

export const WHY_CHOOSE_US = [
  'Experienced and compassionate care',
  'State-of-the-art imaging services',
  'Convenient and efficient service',
  'A holistic approach to your health',
];

export const SERVICES_DATA: ServiceDetail[] = [
  {
    id: 'xray',
    title: 'Xray Services',
    shortDesc: 'Fast, accurate and reliable radiological imaging.',
    lead: 'Our digital radiography suite delivers high-resolution diagnostic imaging with minimal radiation exposure, supporting rapid clinical decisions for GP consultations and external specialist referrals.',
    capabilities: [
      'Chest and respiratory radiography',
      'Musculoskeletal, joint, and spine imaging',
      'Orthopaedic and trauma assessment X-rays',
      'Abdominal and sinus radiographic views',
      'Digital image review and structured radiology reporting',
    ],
    preparation: 'Most routine X-rays require no prior preparation. Please bring any previous imaging or referral notes and remove metallic jewellery from the area being examined.',
    turnaround: 'Digital studies reviewed promptly during your visit.',
  },
  {
    id: 'ultrasound',
    title: 'Ultrasound Services',
    shortDesc: 'Advanced ultrasound for precise diagnosis.',
    lead: 'Safe, non-invasive high-frequency sonography performed with modern diagnostic equipment for clear soft-tissue, abdominal, pelvic, and obstetric imaging.',
    capabilities: [
      'Obstetric and pregnancy monitoring scans',
      'Abdominal (liver, gallbladder, pancreas, spleen) scans',
      'Renal, bladder, and pelvic ultrasound examinations',
      'Thyroid, neck, and soft-tissue diagnostic imaging',
      'Vascular and Doppler flow assessments',
    ],
    preparation: 'Abdominal scans typically require 6 hours of fasting, while pelvic and early obstetric scans may require a comfortably full bladder. Contact reception before your visit for exact instructions.',
    turnaround: 'Same-day clinical findings shared with your physician.',
  },
  {
    id: 'gp',
    title: 'GP Services',
    shortDesc: 'Expert general practitioner care for you and your family.',
    lead: 'Comprehensive primary healthcare for adults, children, and seniors, seamlessly integrated with on-site X-ray and ultrasound diagnostics under one roof.',
    capabilities: [
      'Acute illness consultations and clinical examinations',
      'Chronic condition care (hypertension, diabetes, asthma)',
      'Paediatric health checks and family medicine',
      'Preventive wellness screenings and blood pressure monitoring',
      'Medical assessments, prescriptions, and specialist referrals',
    ],
    preparation: 'Bring your identification, medical aid card (if applicable), and a list of any chronic medications you are currently taking.',
    turnaround: 'Integrated consultations with direct on-site imaging coordination.',
  },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Integrated Diagnostics Under One Roof',
    description:
      'Patients benefit from GP consultations alongside on-site X-ray and ultrasound facilities, eliminating extra travel between separate diagnostic centres.',
  },
  {
    title: 'Patient-Centred Clinical Standards',
    description:
      'Every consultation and diagnostic examination is carried out with clarity, dignity, and respect for your time and wellbeing.',
  },
  {
    title: 'Serving Durban & Surrounding Communities',
    description:
      'Conveniently located on Medical Centre Drive in Durban, providing reliable, accessible care for individuals and families across the community.',
  },
];
