export const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Safety', href: '#safety' },
  { label: 'Languages', href: '#languages' },
];

export const HERO_STATS = [
  { label: 'AI Powered', icon: 'Brain' },
  { label: 'Symptom Analysis', icon: 'Activity' },
  { label: 'Medicine Scanner', icon: 'Scan' },
  { label: '24/7 Care', icon: 'Shield' },
  { label: 'Health Records', icon: 'FileText' },
];

export const PROBLEM_CARDS = [
  {
    stat: '68%',
    headline: 'Indians live without easy access to a qualified doctor',
    body: 'Rural India faces a severe shortage of medical professionals, leaving millions without timely care.',
    icon: 'MapPin',
  },
  {
    stat: '1 in 3',
    headline: 'Elderly patients give inaccurate symptom descriptions via text',
    body: 'Language barriers and low health literacy prevent effective communication with healthcare providers.',
    icon: 'Users',
  },
  {
    stat: '\u20b985,000 Cr',
    headline: 'Lost annually to wrong self-medication in India',
    body: 'Without proper guidance, people rely on unverified remedies, worsening conditions and increasing costs.',
    icon: 'Pill',
  },
  {
    stat: '84%',
    headline: 'Of health content shared on WhatsApp is unverified',
    body: 'Misinformation spreads rapidly, leading to dangerous health decisions and preventable complications.',
    icon: 'MessageCircleWarning',
  },
];

export const FEATURES = [
  {
    title: 'AI Symptom Checker',
    description: 'Describe your symptoms in plain language. Our AI maps them to possible conditions with confidence scores.',
    bullets: [
      { icon: 'Activity', text: 'Body diagram for visual symptom selection' },
      { icon: 'MessageSquare', text: 'Natural language conversation flow' },
      { icon: 'Brain', text: 'Confidence-scored differential diagnosis' },
    ],
    image: 'symptom-checker',
    reverse: false,
  },
  {
    title: 'Medicine Scanner',
    description: 'Point your camera at any medicine strip to instantly get dosage, side effects, and interaction warnings.',
    bullets: [
      { icon: 'Scan', text: 'OCR reads medicine names automatically' },
      { icon: 'AlertTriangle', text: 'Drug interaction checking with your profile' },
      { icon: 'Clock', text: 'Set refill reminders' },
    ],
    image: 'medicine-scanner',
    reverse: true,
  },
  {
    title: 'Emergency Triage',
    description: 'When seconds matter, our rule-based system detects emergencies and guides you to immediate help.',
    bullets: [
      { icon: 'Siren', text: '23 defined emergency patterns detected instantly' },
      { icon: 'Phone', text: 'One-tap 108 ambulance calling' },
      { icon: 'MapPin', text: 'Nearest hospital locator with directions' },
    ],
    image: 'emergency',
    reverse: false,
  },
  {
    title: 'Voice Assistant',
    description: 'Speak in your language. Our NLP understands colloquial phrases and maps them to medical terms.',
    bullets: [
      { icon: 'Mic', text: '5 Indian languages supported' },
      { icon: 'Languages', text: 'Colloquial to medical term mapping' },
      { icon: 'AudioWaveform', text: 'Real-time speech recognition' },
    ],
    image: 'voice',
    reverse: true,
  },
  {
    title: 'Health Records',
    description: 'Track vitals, lab reports, and medications in one secure, encrypted dashboard.',
    bullets: [
      { icon: 'TrendingUp', text: 'Visual trend charts for all vitals' },
      { icon: 'FileText', text: 'Lab report storage with range indicators' },
      { icon: 'Lock', text: 'AES-256 encryption for all data' },
    ],
    image: 'health-records',
    reverse: false,
  },
  {
    title: 'Fact Checker',
    description: 'Paste any health claim from WhatsApp. We verify it against trusted medical sources.',
    bullets: [
      { icon: 'Search', text: 'Cross-reference with WHO, ICMR, NIH' },
      { icon: 'CheckCircle', text: 'Clear verdict: Verified / Misleading / Partial' },
      { icon: 'Share2', text: 'Share corrections with sources' },
    ],
    image: 'fact-check',
    reverse: true,
  },
];

export const SEVERITY_LEVELS = [
  { emoji: '\u{1F642}', label: 'Mild', description: 'Manageable at home' },
  { emoji: '\u{1F610}', label: 'Moderate', description: 'Discomfort noticeable' },
  { emoji: '\u{1F623}', label: 'Severe', description: 'Hard to bear daily tasks' },
  { emoji: '\u{1F62D}', label: 'Extreme', description: 'Unbearable, seek help now' },
];

export const SAFETY_FEATURES = [
  'Rule-based emergency detection \u2014 100% reliability, not AI',
  'AES-256 encrypted health records',
  'HIPAA-aligned data handling',
  'AI confidence score on every output',
  'Zero data sold to third parties',
  'Every output includes doctor consultation disclaimer',
];

export const LANGUAGES = [
  { code: 'te', name: 'Telugu', text: '\u0C2E\u0C40 \u0C2D\u0C3E\u0C37\u0C32\u0C4B \u0C06\u0C30\u0C4B\u0C17\u0C4D\u0C2F \u0C2E\u0C3E\u0C30\u0C4D\u0C17\u0C26\u0C30\u0C4D\u0C36\u0C15\u0C24\u0C4D\u0C35\u0C02' },
  { code: 'hi', name: 'Hindi', text: '\u0905\u092A\u0928\u0940 \u092D\u093E\u0937\u093E \u092E\u0947\u0902 \u0938\u094D\u0935\u093E\u0938\u094D\u0925\u094D\u092F \u0938\u0939\u093E\u092F\u0924\u093E' },
  { code: 'ta', name: 'Tamil', text: '\u0B89\u0B99\u0BCD\u0B95\u0BB3\u0BCD \u0BAE\u0BCA\u0BB4\u0BBF\u0BAF\u0BBF\u0BB2\u0BCD \u0B9A\u0BC1\u0B95\u0BBE\u0BA4\u0BBE\u0BB0 \u0BB5\u0B9F\u0BBF\u0B95\u0BBE\u0B9F\u0BCD\u0B9F\u0BB2\u0BCD' },
  { code: 'kn', name: 'Kannada', text: '\u0CA8\u0CBF\u0CAE\u0CCD\u0CAE \u0CAD\u0CBE\u0CB7\u0CC6\u0CAF\u0CB2\u0CCD\u0CB2\u0CBF \u0C86\u0CB0\u0CCB\u0C97\u0CCD\u0CAF \u0CAE\u0CBE\u0CB0\u0CCD\u0C97\u0CA6\u0CB0\u0CCD\u0CB6\u0CA8' },
  { code: 'en', name: 'English', text: 'Healthcare guidance in your language' },
];

export const OFFLINE_FEATURES = [
  'Core symptom checker offline',
  'Medicine database cached locally',
  'Emergency numbers always available',
  'Health records accessible anytime',
  'Queued data syncs automatically',
];

export const FAMILY_MEMBERS = [
  { name: 'Nanna', relation: 'Grandfather', age: 72, status: 'Last check 2 days ago', image: '/images/avatar-grandfather.jpg', alert: 'BP high', alertColor: 'red' },
  { name: 'Amma', relation: 'Mother', age: 52, status: 'Medication in 3 hours', image: '/images/avatar-mother.jpg', alert: 'All good', alertColor: 'green' },
  { name: 'Arjun', relation: 'Son', age: 8, status: 'Vaccination due next week', image: '/images/avatar-child.jpg', alert: 'Vaccine due', alertColor: 'amber' },
  { name: 'You', relation: 'Primary', age: 35, status: 'All vitals normal', image: '/images/avatar-father.jpg', alert: 'All good', alertColor: 'green' },
];

export const TESTIMONIALS = [
  {
    quote: 'I was in my village with no network. samaramAI told me to call 108 immediately. That was the right call.',
    name: 'Ravi K.',
    location: 'Kurnool, Andhra Pradesh',
    image: '/images/avatar-ravi.jpg',
  },
  {
    quote: 'My father doesn\'t speak English. The Telugu voice helped him describe exactly what he felt.',
    name: 'Priya M.',
    location: 'Chennai',
    image: '/images/avatar-priya.jpg',
  },
  {
    quote: 'I stopped trusting WhatsApp forwards after using the Fact Check feature.',
    name: 'Arjun S.',
    location: 'Bengaluru',
    image: '/images/avatar-arjun.jpg',
  },
];

export const IMPACT_STATS = [
  { value: '150k', label: 'Users', suffix: '+' },
  { value: '2.5M', label: 'Checks', suffix: '' },
  { value: '86', label: 'Accuracy', suffix: '%' },
];

export const MODULE_CARDS = [
  { title: 'Symptom Checker', icon: 'Activity', description: 'AI-powered symptom analysis', href: '/symptom-checker' },
  { title: 'Medicine Scanner', icon: 'Scan', description: 'Scan & identify medicines', href: '/medicine-scanner' },
  { title: 'Emergency', icon: 'Siren', description: 'Emergency triage & 108', href: '/emergency' },
  { title: 'Voice Assistant', icon: 'Mic', description: 'Speak in your language', href: '/voice' },
  { title: 'Health Records', icon: 'FileText', description: 'Track vitals & reports', href: '/health-records' },
];

export const FOOTER_LINKS = {
  product: [
    { label: 'Symptom Checker', href: '/symptom-checker' },
    { label: 'Medicine Scanner', href: '/medicine-scanner' },
    { label: 'Emergency', href: '/emergency' },
    { label: 'Voice Assistant', href: '/voice' },
  ],
  company: [
    { label: 'About', href: '#' },
    { label: 'Safety', href: '#safety' },
    { label: 'Languages', href: '#languages' },
    { label: 'Emergency', href: '/emergency' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'HIPAA Compliance', href: '#' },
  ],
};

/* ========================================
   ANATOMICAL BODY REGIONS — 18 ZONES
   Realistic bezier-curve paths for
   SVG viewBox "0 0 200 480"
   ======================================== */

export const BODY_REGIONS_FRONT = [
  {
    id: 'head',
    name: 'Head & Face',
    conditions: 14,
    d: 'M85,38 C85,18 90,8 100,5 C110,8 115,18 115,38 C115,52 112,58 100,62 C88,58 85,52 85,38 Z',
  },
  {
    id: 'throat',
    name: 'Throat & Neck',
    conditions: 8,
    d: 'M92,62 C92,62 100,66 108,62 L110,82 C110,82 100,86 90,82 Z',
  },
  {
    id: 'chest-left',
    name: 'Chest (Left)',
    conditions: 12,
    d: 'M60,95 C60,90 80,84 100,88 L100,145 C100,145 70,148 60,140 Z',
  },
  {
    id: 'chest-right',
    name: 'Chest (Right)',
    conditions: 10,
    d: 'M100,88 C120,84 140,90 140,95 L140,140 C130,148 100,145 100,145 Z',
  },
  {
    id: 'upper-abdomen',
    name: 'Upper Abdomen',
    conditions: 15,
    d: 'M68,148 C68,148 100,143 132,148 L130,190 C130,190 100,194 70,190 Z',
  },
  {
    id: 'lower-abdomen',
    name: 'Lower Abdomen',
    conditions: 11,
    d: 'M70,192 C70,192 100,196 130,192 L128,238 C128,238 100,244 72,238 Z',
  },
  {
    id: 'left-arm',
    name: 'Left Shoulder & Arm',
    conditions: 7,
    d: 'M60,88 C48,86 38,90 35,98 L28,180 C28,180 22,210 24,230 C26,240 30,242 34,238 L42,200 L55,148 Z',
  },
  {
    id: 'right-arm',
    name: 'Right Shoulder & Arm',
    conditions: 7,
    d: 'M140,88 C152,86 162,90 165,98 L172,180 C172,180 178,210 176,230 C174,240 170,242 166,238 L158,200 L145,148 Z',
  },
  {
    id: 'left-leg',
    name: 'Left Leg',
    conditions: 9,
    d: 'M74,240 C74,240 90,246 100,242 L98,320 C98,320 96,370 94,410 C94,420 90,430 86,432 C82,432 78,425 78,415 L80,370 L78,320 Z',
  },
  {
    id: 'right-leg',
    name: 'Right Leg',
    conditions: 9,
    d: 'M100,242 C110,246 126,240 126,240 L122,320 L120,370 L122,415 C122,425 118,432 114,432 C110,430 106,420 106,410 L104,370 L102,320 Z',
  },
];

export const BODY_REGIONS_BACK = [
  {
    id: 'back-head',
    name: 'Back of Head',
    conditions: 6,
    d: 'M85,38 C85,18 90,8 100,5 C110,8 115,18 115,38 C115,52 112,58 100,62 C88,58 85,52 85,38 Z',
  },
  {
    id: 'neck-back',
    name: 'Neck (Back)',
    conditions: 5,
    d: 'M92,62 C92,62 100,66 108,62 L110,82 C110,82 100,86 90,82 Z',
  },
  {
    id: 'upper-back',
    name: 'Upper Back',
    conditions: 11,
    d: 'M58,88 C58,88 100,82 142,88 L140,155 C140,155 100,160 60,155 Z',
  },
  {
    id: 'lower-back',
    name: 'Lower Back',
    conditions: 16,
    d: 'M62,157 C62,157 100,162 138,157 L135,230 C135,230 100,236 65,230 Z',
  },
  {
    id: 'left-hip',
    name: 'Left Hip & Glute',
    conditions: 6,
    d: 'M65,232 C65,232 82,238 100,234 L98,270 C98,270 78,275 68,268 Z',
  },
  {
    id: 'right-hip',
    name: 'Right Hip & Glute',
    conditions: 6,
    d: 'M100,234 C118,238 135,232 135,232 L132,268 C122,275 102,270 102,270 Z',
  },
  {
    id: 'left-calf',
    name: 'Left Calf & Knee',
    conditions: 5,
    d: 'M70,270 C70,270 88,276 98,272 L96,380 C96,380 88,425 86,432 C82,432 78,425 78,415 L76,370 Z',
  },
  {
    id: 'right-calf',
    name: 'Right Calf & Knee',
    conditions: 5,
    d: 'M102,272 C112,276 130,270 130,270 L124,370 L122,415 C122,425 118,432 114,432 C112,425 104,380 104,380 Z',
  },
];

export const SYMPTOM_QUESTIONS = [
  {
    id: 'duration',
    question: 'How long have you had this discomfort?',
    options: ['Less than 24 hours', '1-3 days', 'More than 3 days', 'Came and went several times'],
  },
  {
    id: 'severity',
    question: 'How would you rate the severity?',
    options: ['Mild \u2014 barely noticeable', 'Moderate \u2014 affects some activities', 'Severe \u2014 hard to focus', 'Extreme \u2014 unbearable'],
  },
  {
    id: 'associated',
    question: 'Are you experiencing any of these?',
    options: ['Shortness of breath', 'Nausea or vomiting', 'Fever or chills', 'None of these'],
    multi: true,
  },
  {
    id: 'triggers',
    question: 'What makes it worse?',
    options: ['Physical activity', 'Eating or drinking', 'Lying down', 'Nothing specific'],
  },
  {
    id: 'medications',
    question: 'Are you currently taking any medications?',
    options: ['Yes, for this condition', 'Yes, for other conditions', 'No medications', 'Not sure'],
  },
];

export const SAMPLE_RESULTS = {
  likely: { name: 'Gastroesophageal Reflux (GERD)', confidence: 82 },
  possible: [
    { name: 'Muscle Strain', confidence: 61 },
    { name: 'Costochondritis', confidence: 44 },
  ],
  urgency: 'Low \u2014 See a doctor this week',
  steps: [
    'Avoid spicy or heavy meals today',
    'Note if pain worsens after eating',
    'Book a doctor consultation',
  ],
};

export const MEDICINE_SAMPLE = {
  name: 'Metformin 500mg',
  manufacturer: 'Sun Pharma',
  expiry: '08/2026',
  dosage: '500mg twice daily with meals',
  sideEffects: ['Nausea, stomach upset (common)', 'Lactic acidosis (rare, serious)'],
  contraindications: ['Alcohol', 'IV contrast dye'],
  interactions: 'No conflicts found with your profile',
};
