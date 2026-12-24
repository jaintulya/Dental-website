export type TreatmentCategory =
  | 'Endodontics'
  | 'Prosthodontics'
  | 'Implants'
  | 'Cosmetic'
  | 'Orthodontics'
  | 'Preventive';

export interface TreatmentStep {
  step: string;
  title: string;
  detail: string;
}

export interface DentalTreatment {
  slug: string;
  code: string;
  name: string;
  shortName: string;
  category: TreatmentCategory;
  feeRange: string;
  duration: string;
  visits: string;
  leadDoctor: 'Dr. Nalin Deshmukh' | 'Dr. Kavya Deshmukh';
  summary: string;
  clinicalOverview: string;
  comfortProtocol: string;
  idealFor: string[];
  steps: TreatmentStep[];
  aftercare: string[];
  image: string;
  imageAlt: string;
}

export interface ClinicalCase {
  id: string;
  label: string;
  procedure: string;
  treatmentSlug: string;
  clinician: string;
  sessions: string;
  summary: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
}

export interface DoctorProfile {
  id: string;
  name: string;
  credentials: string;
  specialty: string;
  registration: string;
  experience: string;
  image: string;
  imageAlt: string;
  bio: string;
  focusAreas: string[];
}

export interface PatientStory {
  id: string;
  quote: string;
  patientName: string;
  neighborhood: string;
  treatment: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const dentistClinic = {
  brand: 'Mint & Enamel Dental Studio',
  shortBrand: 'Mint & Enamel',
  monogram: 'ME',
  established: '2019',
  tagline: 'Restorative & microscope dentistry in Navrangpura, Ahmedabad.',
  coordinates: 'Navrangpura, Ahmedabad · Class-B 134°C',
  geoLabel: '23.0365° N, 72.5611° E',
  phoneDisplay: '+91 98000 00101',
  phoneHref: 'tel:+919800000101',
  whatsappNumber: '919800000101',
  email: 'care@mintenamel.sample.in',
  addressLine1: 'Navrangpura, Ahmedabad',
  addressLine2: 'Bhopal, Madhya Pradesh 462016',
  fullAddress: 'Plot 19, E-3 Quarter, Bhopal, Madhya Pradesh 462016',
  landmark: 'Off Main E-3 Avenue, ground-floor step-free operatory entrance',
  mapQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Plot+19+E-3+Quarter+Bhopal+Madhya+Pradesh+462016',
  hours: [
    { days: 'Monday – Saturday', time: '09:30 AM – 01:30 PM, 04:30 PM – 08:00 PM' },
    { days: 'Sunday', time: 'Reserved specialist reviews only' },
  ],
  consultationFee: '₹600',
  seo: {
    title: 'Toothwright Dental Practice — Restorative & Microscope Dentistry, Bhopal',
    description:
      'Microscope endodontics, CBCT-guided implants, minimal-prep veneers, and preventive care led by Dr. Nalin Deshmukh (MDS Prosthodontics) & Dr. Kavya Deshmukh (MDS Endodontics) at Plot 19, E-3 Quarter, Bhopal.',
  },
} as const;

export const treatmentCategories: TreatmentCategory[] = [
  'Endodontics',
  'Prosthodontics',
  'Implants',
  'Cosmetic',
  'Orthodontics',
  'Preventive',
];

export const dentalTreatments: DentalTreatment[] = [
  {
    slug: 'microscope-root-canal',
    code: '01',
    name: 'Microscope Root Canal Therapy',
    shortName: 'Microscope RCT',
    category: 'Endodontics',
    feeRange: '₹5,500 – ₹9,500',
    duration: '60 – 75 min',
    visits: '1 – 2 visits',
    leadDoctor: 'Dr. Kavya Deshmukh',
    summary:
      '16x optically magnified, rubber-dam isolated endodontic therapy designed to preserve natural teeth calmly and painlessly.',
    clinicalOverview:
      'Every root canal at Toothwright Dental Practice is performed under 16x Zeiss-grade surgical magnification with electronic apex telemetry and ultrasonic irrigant activation. Strict rubber-dam isolation eliminates salivary contamination and allows most cases to finish in a single unhurried sitting.',
    comfortProtocol:
      'Buffered topical numbing gel followed by computer-regulated slow-delivery local anesthesia. Patients rest with acoustic-isolating headphones and can pause with a hand signal at any moment.',
    idealFor: [
      'Deep decay reaching the nerve with lingering hot or cold sensitivity',
      'Cracked or previously treated molars requiring precision retreatment',
      'Preserving natural tooth structure rather than premature extraction',
    ],
    steps: [
      {
        step: '01',
        title: 'Digital RVG & 3D Canal Mapping',
        detail:
          'Low-dose digital radiography maps root curvature and detects accessory canals before treatment begins.',
      },
      {
        step: '02',
        title: 'Buffered Anesthesia & Rubber-Dam Isolation',
        detail:
          'The tooth is profoundly numbed and isolated from saliva so disinfection occurs in an uncontaminated field.',
      },
      {
        step: '03',
        title: 'Microscope Disinfection & Bioceramic Seal',
        detail:
          'Flexible rotary instrumentation and ultrasonic irrigation clean the canal system, followed by a hermetic 3D bioceramic seal.',
      },
    ],
    aftercare: [
      'Avoid chewing hard or crunchy foods on the treated side until your protective ceramic crown or onlay is bonded.',
      'Mild bite tenderness for 24–48 hours is normal and settles cleanly with prescribed medication.',
      'Schedule your definitive ceramic restoration within 10–14 days for posterior molars.',
    ],
    image: '/images/cases/rct-after.jpg',
    imageAlt: 'Completed microscope root canal restoration at Toothwright Dental Practice',
  },
  {
    slug: 'dental-implants',
    code: '02',
    name: 'Guided Single & Multi-Tooth Implants',
    shortName: 'Dental Implants',
    category: 'Implants',
    feeRange: '₹28,000 – ₹48,000',
    duration: '60 – 90 min',
    visits: '2 stages',
    leadDoctor: 'Dr. Nalin Deshmukh',
    summary:
      'CBCT-planned titanium implants restored with custom-milled zirconia crowns engineered for natural chewing load.',
    clinicalOverview:
      'Dr. Nalin Deshmukh pairs prosthodontic-first digital planning with Swiss and German titanium implant systems. Using 3D CBCT bone diagnostics and a custom printed surgical guide, the fixture is placed with minimal tissue disturbance and restored with a screw-retained zirconia crown.',
    comfortProtocol:
      'Keyhole guided placement minimizes sutures and swelling in most single-tooth cases. Performed under profound local anesthesia with a structured 48-hour post-op check.',
    idealFor: [
      'Replacing a single missing molar or front tooth without grinding neighboring healthy teeth',
      'Transitioning from loose removable dentures to fixed implant-supported bridges',
      'Preserving jawbone volume and bite stability after tooth loss',
    ],
    steps: [
      {
        step: '01',
        title: 'CBCT Bone Volume & Prosthetic Blueprint',
        detail:
          'We evaluate bone density and design the final crown position first so the fixture angle is biomechanically ideal.',
      },
      {
        step: '02',
        title: 'Guided Titanium Fixture Placement',
        detail:
          'A biocompatible titanium root is placed under sterile surgical drape with documented serial-number traceability.',
      },
      {
        step: '03',
        title: 'Intraoral Scan & Custom Zirconia Crown',
        detail:
          'Following osseointegration (8–12 weeks), a digital optical scan captures your exact bite for a shade-matched ceramic crown.',
      },
    ],
    aftercare: [
      'Follow a soft, cool diet for the first 48 hours and avoid vigorous rinsing on the day of placement.',
      'Use the provided antiseptic rinse and ultra-soft brush around the healing abutment.',
      'Annual peri-implant maintenance preserves the gum seal for decades.',
    ],
    image: '/images/cases/implant-after.jpg',
    imageAlt: 'Shade-matched single-tooth dental implant crown restoration',
  },
  {
    slug: 'porcelain-veneers',
    code: '03',
    name: 'Minimal-Prep Porcelain Veneers',
    shortName: 'Porcelain Veneers',
    category: 'Cosmetic',
    feeRange: '₹14,000 – ₹22,000 / tooth',
    duration: '90 min / visit',
    visits: '2 – 3 visits',
    leadDoctor: 'Dr. Nalin Deshmukh',
    summary:
      'Hand-layered lithium disilicate ceramics proportioned to your facial geometry and natural enamel translucency.',
    clinicalOverview:
      'Instead of opaque, chalk-white blocks, Dr. Nalin Deshmukh plans veneers with a reversible chairside trial mock-up you can preview in your own mouth before enamel is touched. Ultra-thin E-max ceramics preserve tooth structure while correcting chips, spacing, and intrinsic discoloration.',
    comfortProtocol:
      'Conservative enamel-level refinement rarely needs deep anesthesia; sensitive areas are gently numbed and protected with aesthetic temporaries between appointments.',
    idealFor: [
      'Chipped, worn, or asymmetrical front tooth edges',
      'Gaps (diastema) or intrinsic staining resistant to clinical whitening',
      'Patients seeking natural enamel light-play rather than bulky full crowns',
    ],
    steps: [
      {
        step: '01',
        title: 'Studio Photography & Reversible Mock-Up',
        detail:
          'We trial the proposed tooth length and contour directly over your teeth so you approve the proportions first.',
      },
      {
        step: '02',
        title: 'Micro-Refinement & Ceramist Shade Map',
        detail:
          'Conservative 0.3–0.5 mm enamel preparation and polarized shade photography sent to our master ceramist.',
      },
      {
        step: '03',
        title: 'Isolated Adhesive Bonding',
        detail:
          'Each veneer is etched, silanated, and bonded individually under magnification for an invisible gumline margin.',
      },
    ],
    aftercare: [
      'Avoid biting directly into ice, hard shells, or fingernails.',
      'A slim protective nightguard is advised if you clench or grind during sleep.',
      'Six-monthly non-abrasive polishing preserves surface ceramic gloss.',
    ],
    image: '/images/cases/veneers-after.jpg',
    imageAlt: 'Natural minimal-prep porcelain veneers smile restoration',
  },
  {
    slug: 'zirconia-crowns-bridges',
    code: '04',
    name: 'Monolithic Zirconia Crowns & Onlays',
    shortName: 'Zirconia Crowns',
    category: 'Prosthodontics',
    feeRange: '₹8,500 – ₹15,000 / unit',
    duration: '45 – 60 min',
    visits: '2 visits',
    leadDoctor: 'Dr. Nalin Deshmukh',
    summary:
      'Metal-free CAD/CAM ceramic crowns and biomimetic ceramic onlays milled to micron marginal tolerances.',
    clinicalOverview:
      'Engineered to protect root-canal-treated or heavily fractured teeth without the dark metallic gumline of older crowns. Optical intraoral scanning replaces putty trays for tighter marginal seal and balanced chewing contacts.',
    comfortProtocol:
      'Digital optical impressions eliminate gagging; smooth provisional crowns protect chewing comfort during lab milling.',
    idealFor: [
      'Reinforcing posterior molars following root canal therapy',
      'Replacing aging metal-fused crowns showing dark grey gum margins',
      'Restoring cracked cusps with conservative bonded ceramic onlays',
    ],
    steps: [
      {
        step: '01',
        title: 'Biomimetic Core Build-Up & Optical Scan',
        detail:
          'Lost tooth structure is rebuilt with adhesive resin and captured in 3D without impression putty.',
      },
      {
        step: '02',
        title: 'CAD/CAM Milling & Shade Characterization',
        detail:
          'Multi-layered zirconia is milled to micron accuracy and hand-glazed for enamel-friendly wear.',
      },
      {
        step: '03',
        title: 'Occlusion Calibration & Resin Bonding',
        detail:
          'Bite contacts are verified with micro-thin articulating film prior to definitive cementation.',
      },
    ],
    aftercare: [
      'Floss daily around crown margins to keep surrounding gingival tissue calm and healthy.',
      'Let us know if any bite point feels slightly high for an immediate 5-minute adjustment.',
    ],
    image: '/images/studio-2.jpg',
    imageAlt: 'Prosthodontic ceramic crown planning at Toothwright Dental Practice',
  },
  {
    slug: 'clear-aligners',
    code: '05',
    name: 'Doctor-Monitored Clear Aligners',
    shortName: 'Clear Aligners',
    category: 'Orthodontics',
    feeRange: '₹65,000 – ₹1,45,000',
    duration: '6 – 14 months',
    visits: 'Monthly reviews',
    leadDoctor: 'Dr. Nalin Deshmukh',
    summary:
      'Removable 3D-planned orthodontic trays monitored in-clinic every month for predictable root and bite alignment.',
    clinicalOverview:
      'Unlike mail-order trays, every aligner protocol at Toothwright starts with a full periodontal and occlusal evaluation. You review a staged 3D tooth-movement simulation before committing, backed by monthly chairside progress checks.',
    comfortProtocol:
      'Laser-trimmed scalloped tray borders avoid cheek irritation; calibrated progressive forces keep tray transitions comfortable.',
    idealFor: [
      'Crowded lower front teeth or mild-to-moderate spacing',
      'Professionals who want discreet removable trays for meetings and meals',
      'Relapse correction after teenage orthodontic braces',
    ],
    steps: [
      {
        step: '01',
        title: '3D Intraoral Scan & Bite Simulation',
        detail:
          'A 5-minute optical scan maps your arch and previews projected alignment week by week.',
      },
      {
        step: '02',
        title: 'Composite Attachments & Tray Sequencing',
        detail:
          'Tooth-colored micro-grips guide controlled rotation while trays are worn 20–22 hours daily.',
      },
      {
        step: '03',
        title: 'Retention & Stability',
        detail:
          'Custom-fitted nocturnal retainers preserve your finished alignment long-term.',
      },
    ],
    aftercare: [
      'Remove trays before meals or hot beverages and rinse cleanly before reinserting.',
      'Wear custom night retainers as prescribed after active tooth movement finishes.',
    ],
    image: '/images/cases/braces-after.jpg',
    imageAlt: 'Aligned teeth following doctor-monitored clear aligner therapy',
  },
  {
    slug: 'in-office-whitening',
    code: '06',
    name: 'Desensitizing In-Office Whitening',
    shortName: 'Clinical Whitening',
    category: 'Cosmetic',
    feeRange: '₹9,000 – ₹13,500',
    duration: '60 min',
    visits: '1 visit',
    leadDoctor: 'Dr. Kavya Deshmukh',
    summary:
      'pH-balanced clinical whitening paired with nano-hydroxyapatite remineralization to lift stains without zingers.',
    clinicalOverview:
      'Built for patients who want noticeably brighter enamel without post-treatment sensitivity. Light-cured gingival barriers shield soft tissue completely, and a mineral remineralization serum seals enamel tubules before you leave the chair.',
    comfortProtocol:
      'Full soft-tissue barrier isolation, neutral-pH clinical gel, and immediate nano-hydroxyapatite soothing therapy.',
    idealFor: [
      'Tea, coffee, and age-related yellowing on healthy natural teeth',
      'Pre-event brightening completed cleanly in a single 60-minute session',
      'Sensitivity-prone patients who avoid harsh over-the-counter strips',
    ],
    steps: [
      {
        step: '01',
        title: 'Vita Shade Audit & Surface Polish',
        detail:
          'We log your starting shade and lift surface biofilm so brightening occurs evenly across every tooth.',
      },
      {
        step: '02',
        title: 'Three Controlled 15-Minute Cycles',
        detail:
          'Gums are sealed with a protective barrier while pH-balanced gel lifts intrinsic organic pigments.',
      },
      {
        step: '03',
        title: 'Nano-Hydroxyapatite Mineral Seal',
        detail:
          'Desensitizing mineral serum calms enamel tubules and stabilizes your brightened shade.',
      },
    ],
    aftercare: [
      'Keep to a light-colored diet (avoid turmeric, dark tea, coffee, and red wine) for 48 hours.',
      'Use the provided remineralizing paste for seven days.',
    ],
    image: '/images/cases/whitening-after.jpg',
    imageAlt: 'Brightened natural enamel after desensitizing clinical whitening',
  },
  {
    slug: 'guided-biofilm-scaling',
    code: '07',
    name: 'Guided Biofilm Scaling & Gum Care',
    shortName: 'Biofilm Scaling',
    category: 'Preventive',
    feeRange: '₹1,800 – ₹3,200',
    duration: '45 min',
    visits: '1 visit (6-monthly)',
    leadDoctor: 'Dr. Kavya Deshmukh',
    summary:
      'Warm-water piezoelectric scaling and fine air-polishing to clear tartar and stains without scraping enamel.',
    clinicalOverview:
      'Preventive maintenance anchors everything we do at Toothwright. Heated ultrasonic tips lift calculus below the gumline gently without cold-water shock, paired with full periodontal charting and oral tissue screening.',
    comfortProtocol:
      'Body-temperature water irrigation eliminates cold sensitivity; topical numbing gel is used around tender gum pockets.',
    idealFor: [
      'Routine six-monthly preventive check-ups and gum maintenance',
      'Bleeding gums, persistent halitosis, or tea and coffee staining',
      'Diabetic and expectant patients needing gentle periodontal care',
    ],
    steps: [
      {
        step: '01',
        title: 'Periodontal Charting & Cavity Audit',
        detail:
          'Every hygiene appointment opens with a tooth-by-tooth check and gum health baseline.',
      },
      {
        step: '02',
        title: 'Warm-Water Piezoelectric Scaling',
        detail:
          'Controlled ultrasonic vibrations lift tartar gently around gums and interdental contacts.',
      },
      {
        step: '03',
        title: 'Low-Abrasion Polish & Home Care Map',
        detail:
          'Fine polishing leaves enamel glassy-smooth, paired with tailored interdental brush sizing.',
      },
    ],
    aftercare: [
      'Avoid highly spiced or staining drinks for 4 hours following polishing.',
      'Maintain daily soft-bristle brushing and interdental cleaning as demonstrated chairside.',
    ],
    image: '/images/cases/cleaning-after.jpg',
    imageAlt: 'Clean enamel and calm gums after warm-water guided biofilm scaling',
  },
];

export function getTreatmentBySlug(slug: string): DentalTreatment | undefined {
  return dentalTreatments.find((item) => item.slug === slug);
}

export const sterilizationProtocol = [
  {
    step: '01',
    title: 'Enzymatic Ultrasonic Bath',
    detail:
      'Instruments undergo submerged ultrasonic cavitation in medical enzymatic fluid to dislodge microscopic bioburden before pouching.',
  },
  {
    step: '02',
    title: 'Class-B Vacuum Autoclave (134°C)',
    detail:
      'Fractionated pre-vacuum European Class-B steam sterilization penetrates hollow handpieces and endodontic files — not merely flat surfaces.',
  },
  {
    step: '03',
    title: 'Weekly Biological Spore Audit',
    detail:
      'Independent spore-strip indicator logs verify sterilization efficacy every week and remain open for any patient to inspect at reception.',
  },
  {
    step: '04',
    title: 'Chairside Sealed Pouches',
    detail:
      'Color-change chemical indicator pouches stay sealed until unsealed in front of you. Suction tips, needles, and barriers are strictly single-use.',
  },
] as const;

export const clinicalCases: ClinicalCase[] = [
  {
    id: 'veneers',
    label: 'Porcelain Veneers',
    procedure: '6 Minimal-Prep E-max Veneers',
    treatmentSlug: 'porcelain-veneers',
    clinician: 'Dr. Nalin Deshmukh',
    sessions: '2 visits · 10 days',
    summary:
      'Closed anterior spacing and rebuilt worn incisal edges while keeping natural enamel translucency and micro-texture.',
    beforeImage: '/images/cases/veneers-before.jpg',
    afterImage: '/images/cases/veneers-after.jpg',
    beforeAlt: 'Before minimal-prep porcelain veneers showing worn edges and spacing',
    afterAlt: 'After minimal-prep porcelain veneers showing balanced natural tooth proportions',
  },
  {
    id: 'implant',
    label: 'Single Implant',
    procedure: 'CBCT-Guided Titanium Implant + Zirconia Crown',
    treatmentSlug: 'dental-implants',
    clinician: 'Dr. Nalin Deshmukh',
    sessions: '2 stages · 10 weeks',
    summary:
      'Replaced a missing upper premolar with a guided titanium fixture and custom-shaded screw-retained zirconia crown.',
    beforeImage: '/images/cases/implant-before.jpg',
    afterImage: '/images/cases/implant-after.jpg',
    beforeAlt: 'Before dental implant showing a missing premolar space',
    afterAlt: 'After dental implant showing a shade-matched zirconia crown',
  },
  {
    id: 'rct',
    label: 'Microscope RCT',
    procedure: 'Single-Sitting Microscope RCT + Ceramic Onlay',
    treatmentSlug: 'microscope-root-canal',
    clinician: 'Dr. Kavya Deshmukh',
    sessions: '2 visits · 7 days',
    summary:
      'Resolved deep decay and acute pulpitis under 16x surgical magnification, sealed with a conservative bonded ceramic onlay.',
    beforeImage: '/images/cases/rct-before.jpg',
    afterImage: '/images/cases/rct-after.jpg',
    beforeAlt: 'Before microscope root canal showing deep carious breakdown',
    afterAlt: 'After microscope root canal and bonded ceramic restoration',
  },
  {
    id: 'aligners',
    label: 'Clear Aligners',
    procedure: 'Doctor-Monitored Clear Aligner Therapy',
    treatmentSlug: 'clear-aligners',
    clinician: 'Dr. Nalin Deshmukh',
    sessions: '18 trays · 9 months',
    summary:
      'Corrected anterior crowding and arch symmetry without metal brackets, stabilized with custom night retainers.',
    beforeImage: '/images/cases/braces-before.jpg',
    afterImage: '/images/cases/braces-after.jpg',
    beforeAlt: 'Before clear aligners showing crowded anterior teeth',
    afterAlt: 'After clear aligners showing aligned dental arch',
  },
  {
    id: 'whitening',
    label: 'Whitening',
    procedure: 'Desensitizing In-Office Whitening',
    treatmentSlug: 'in-office-whitening',
    clinician: 'Dr. Kavya Deshmukh',
    sessions: '1 visit · 60 min',
    summary:
      'Lifted three Vita shades of coffee staining in one sitting using neutral-pH gel and nano-hydroxyapatite enamel seal.',
    beforeImage: '/images/cases/whitening-before.jpg',
    afterImage: '/images/cases/whitening-after.jpg',
    beforeAlt: 'Before clinical whitening showing yellowed enamel',
    afterAlt: 'After clinical whitening showing naturally brighter enamel',
  },
  {
    id: 'scaling',
    label: 'Biofilm Scaling',
    procedure: 'Warm-Water Guided Biofilm Scaling',
    treatmentSlug: 'guided-biofilm-scaling',
    clinician: 'Dr. Kavya Deshmukh',
    sessions: '1 visit · 45 min',
    summary:
      'Removed heavy calculus and tea stains gently using heated piezoelectric scaling and low-abrasion polishing.',
    beforeImage: '/images/cases/cleaning-before.jpg',
    afterImage: '/images/cases/cleaning-after.jpg',
    beforeAlt: 'Before biofilm scaling showing tartar buildup and staining',
    afterAlt: 'After biofilm scaling showing clean enamel and healthy gums',
  },
];

export const foundingDoctors: DoctorProfile[] = [
  {
    id: 'dr-nalin-deshmukh',
    name: 'Dr. Nalin Deshmukh',
    credentials: 'BDS, MDS (Prosthodontics & Implantology)',
    specialty: 'Founding Prosthodontist & Implantologist',
    registration: 'MP State Dental Council · Reg. A-5142',
    experience: '13+ years specialist practice',
    image: '/images/doctor-2.jpg',
    imageAlt: 'Portrait of Dr. Nalin Deshmukh, MDS Prosthodontics, at Toothwright Dental Practice',
    bio: 'Trained in prosthodontics and digital implant rehabilitation, Dr. Nalin Deshmukh leads guided dental implants, minimal-prep porcelain veneers, and full-mouth bite reconstructions. Every consultation concludes with a printed, itemized treatment plan.',
    focusAreas: [
      'CBCT-Guided Dental Implants',
      'Minimal-Prep Porcelain Veneers',
      'Full-Mouth Occlusal Rehabilitation',
    ],
  },
  {
    id: 'dr-kavya-deshmukh',
    name: 'Dr. Kavya Deshmukh',
    credentials: 'BDS, MDS (Conservative Dentistry & Endodontics)',
    specialty: 'Founding Microscope Endodontist',
    registration: 'MP State Dental Council · Reg. A-5149',
    experience: '11+ years specialist practice',
    image: '/images/doctor-1.jpg',
    imageAlt: 'Portrait of Dr. Kavya Deshmukh, MDS Endodontics, at Toothwright Dental Practice',
    bio: 'Specializing in 16x microscope-assisted endodontics and biomimetic restorative dentistry, Dr. Kavya Deshmukh focuses on saving compromised natural teeth calmly and without discomfort. She directs Toothwright’s Class-B 134°C sterilization and patient comfort protocols.',
    focusAreas: [
      '16x Microscope Root Canal Therapy',
      'Complex Endodontic Retreatment',
      'Biomimetic Ceramic Onlays',
    ],
  },
];

export const patientStories: PatientStory[] = [
  {
    id: 'story-1',
    quote:
      'I delayed a molar root canal for nearly two years because of dental anxiety. Dr. Kavya walked me through my digital X-ray, unsealed every sterile pouch in front of me, and completed the sitting without a single sharp twinge.',
    patientName: 'Ritu Shrivastava',
    neighborhood: 'E-3 Quarter, Bhopal',
    treatment: 'Microscope Root Canal',
  },
  {
    id: 'story-2',
    quote:
      'Zero sales pitch and complete fee clarity. Dr. Nalin handed us a written ₹ milestone schedule on day one for my father’s two implants, and the final zirconia crowns feel indistinguishable from natural teeth.',
    patientName: 'Siddharth Verma',
    neighborhood: 'Shahpura, Bhopal',
    treatment: 'Guided Dental Implants',
  },
  {
    id: 'story-3',
    quote:
      'The operatory feels like a quiet architectural study rather than a noisy clinic. Previewing the reversible veneer mock-up in my own mouth before any enamel was touched made the decision effortless.',
    patientName: 'Prakash Malviya',
    neighborhood: 'Char Imli, Bhopal',
    treatment: 'Porcelain Veneers',
  },
];

export const clinicFaqs: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What is included in the ₹600 first specialist consultation?',
    answer:
      'You sit directly with Dr. Nalin Deshmukh or Dr. Kavya Deshmukh for a 30-minute unhurried evaluation. It covers a full clinical exam, digital RVG X-rays if indicated, periodontal screening, and a written treatment plan with exact ₹ fee ranges before you commit to any work.',
  },
  {
    id: 'faq-2',
    question: 'Are microscope root canals and guided implants painful?',
    answer:
      'No. We apply buffered topical gel prior to slow-delivery local anesthesia so even numbing is barely noticeable. Appointments include buffer time so you are never rushed and can pause whenever you wish.',
  },
  {
    id: 'faq-3',
    question: 'How is instrument sterilization verified at Toothwright?',
    answer:
      'Every reusable instrument passes through an enzymatic ultrasonic bath, chemical-indicator pouching, and a European Class-B pre-vacuum autoclave cycle at 134°C. Sealed pouches are opened chairside in front of you, and weekly spore-test logs are open for inspection.',
  },
  {
    id: 'faq-4',
    question: 'Do you offer evening and Saturday chair slots?',
    answer:
      'Yes. Both specialists see patients Monday through Saturday from 09:30 AM to 01:30 PM and 04:30 PM to 08:00 PM. Because we book dedicated single-patient chair blocks instead of overbooking waiting rooms, pre-booking ensures virtually zero wait.',
  },
  {
    id: 'faq-5',
    question: 'How are multi-stage treatments like implants or aligners billed?',
    answer:
      'Multi-stage treatments are billed across clear clinical milestones (diagnostic CBCT/scan, surgical placement or tray start, and final zirconia crown or retention) with itemized UPI, card, or bank receipts suitable for reimbursement.',
  },
];

export const bookingTimeSlots = [
  'Morning · 09:30 AM – 11:30 AM',
  'Midday · 11:30 AM – 01:30 PM',
  'Evening · 04:30 PM – 06:15 PM',
  'Late Evening · 06:15 PM – 08:00 PM',
] as const;

export const quickChairSessions = [
  {
    id: 'morning',
    label: 'Morning Session',
    window: '09:30 – 13:30',
    slotValue: 'Morning · 09:30 AM – 11:30 AM',
    availability: '2 chair slots open',
  },
  {
    id: 'evening',
    label: 'Evening Session',
    window: '16:30 – 20:00',
    slotValue: 'Evening · 04:30 PM – 06:15 PM',
    availability: '3 chair slots open',
  },
] as const;
