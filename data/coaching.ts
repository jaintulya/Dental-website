export interface CoachingCourse {
  slug: string;
  title: string;
  track: 'JEE Engineering' | 'NEET Medical' | 'Foundation 9–10' | 'Repeaters Batch';
  targetClass: string;
  batchCap: string;
  schedule: string;
  annualFeeInr: number;
  summary: string;
  modules: string[];
  weeklyRhythm: string;
  image: string;
  imageAlt: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  subject: string;
  experience: string;
  qualificationNote: string;
  approach: string;
  image: string;
  imageAlt: string;
}

export const COACHING_DATA = {
  brand: 'Aura Academy',
  neighborhood: 'Navrangpura',
  city: 'Ahmedabad',
  address: '3rd Floor, Scholar Square, Near Swastik Cross Roads, Navrangpura, Ahmedabad',
  phoneDisplay: '+91 98000 00108',
  phoneHref: 'tel:+919800000108',
  whatsappNumber: '919800000108',
  email: 'admissions@auraacademy.in',
  hours: 'Academic Desk: Mon to Sat, 8:30 AM – 7:30 PM · Sunday Mock Tests Only',

  courses: [
    {
      slug: 'two-year-jee-pinnacle',
      title: 'Two-Year JEE Main & Advanced Track',
      track: 'JEE Engineering',
      targetClass: 'Entering Class 11 (Science)',
      batchCap: 'Max 34 Students',
      schedule: 'Mon / Wed / Fri / Sat · Evening 4:15 PM – 7:45 PM',
      annualFeeInr: 118000,
      summary:
        'Concept-first derivations in Physics, Calculus-integrated Mathematics, and Physical/Organic Chemistry paired with NCERT board alignment.',
      modules: [
        'Mechanics, Electrodynamics & Optics problem labs (220+ hours/yr)',
        'Every 14-day cumulative NTA-pattern computer-based test',
        'Dedicated afternoon doubt-clearing booths staffed by subject leads',
      ],
      weeklyRhythm: '14 hrs instruction + 4 hrs supervised problem-solving clinic weekly.',
      image: '/assets/coaching/hero.jpg',
      imageAlt: 'University lecture seminar classroom at Aura Academy',
    },
    {
      slug: 'two-year-neet-medical-core',
      title: 'Two-Year NEET UG Medical Intensive',
      track: 'NEET Medical',
      targetClass: 'Entering Class 11 & 12 (PCB)',
      batchCap: 'Max 36 Students',
      schedule: 'Tue / Thu / Sat + Sunday Morning Practice · 4:00 PM – 7:30 PM',
      annualFeeInr: 112000,
      summary:
        'Line-by-line NCERT Biology mastery combined with conceptual Physics numerical drills so medical aspirants build speed without rote panic.',
      modules: [
        'NCERT diagram & assertion-reason daily assertion drills',
        'High-yield Physics formula & timed OMR accuracy sprints',
        'Monthly parent mentorship review sharing test-by-test topic graphs',
      ],
      weeklyRhythm: '15 hrs core classes + weekly 720-mark simulated OMR evaluation.',
      image: '/assets/coaching/classroom.jpg',
      imageAlt: 'Bright collaborative seminar classroom with educator',
    },
    {
      slug: 'junior-olympiad-foundation',
      title: 'Classes 9 & 10 Science Foundation',
      track: 'Foundation 9–10',
      targetClass: 'Class 9 & 10 (CBSE / ICSE / GSEB)',
      batchCap: 'Max 28 Students',
      schedule: 'Sat Morning & Two Weekday After-School Slots',
      annualFeeInr: 58000,
      summary:
        'Builds genuine intuition in algebra, coordinate reasoning, mechanics, and scientific reading early without overwhelming school board exams.',
      modules: [
        'Board syllabus mastery + Stage-1 Olympiad curiosity modules',
        'Visual lab demonstrations rather than formula cramming',
        'Study habit & time-management workshops',
      ],
      weeklyRhythm: '6 hrs guided instruction + monthly checkpoint diagnostics.',
      image: '/assets/coaching/library-study.jpg',
      imageAlt: 'Student study desk with notebooks and structured study material',
    },
    {
      slug: 'one-year-repeaters-ranker',
      title: 'One-Year Dropper / Rank Improvement Batch',
      track: 'Repeaters Batch',
      targetClass: 'Class 12 Pass Students',
      batchCap: 'Max 30 Students',
      schedule: 'Morning Batch: Mon to Sat, 8:30 AM – 1:15 PM',
      annualFeeInr: 96000,
      summary:
        'Diagnostic error-log remediation targeting speed bottlenecks, negative-marking discipline, and full syllabus testing from Month 3 onward.',
      modules: [
        'Personal error-tracker spreadsheet auditing careless vs concept gaps',
        '42 full-syllabus mock papers before January attempt',
        'Afternoon silent supervised reading hall access included',
      ],
      weeklyRhythm: '24 hrs morning lectures + 10 hrs quiet study library access.',
      image: '/assets/coaching/mentorship.jpg',
      imageAlt: 'Mentor guiding students closely at campus study table',
    },
  ] as CoachingCourse[],

  faculty: [
    {
      id: 'siddharth',
      name: 'Prof. Siddharth Parikh',
      subject: 'Physics Lead (Mechanics & Electromagnetism)',
      experience: '14 Years Teaching Experience',
      qualificationNote: 'M.Tech Mechanical Engineering · Senior Academic Head',
      approach:
        'Demystifies intimidating rotational and wave mechanics using free-body visual reasoning before touching equations.',
      image: '/assets/coaching/classroom.jpg',
      imageAlt: 'Physics mentor explaining concepts to students',
    },
    {
      id: 'namrata',
      name: 'Dr. Namrata Dave',
      subject: 'Biology & Organic Chemistry Lead',
      experience: '11 Years Teaching Experience',
      qualificationNote: 'PhD Life Sciences · Former Curriculum Designer',
      approach:
        'Maps NCERT concepts visually via active recall flowcharts so medical students retain complex mechanisms under time pressure.',
      image: '/assets/coaching/mentorship.jpg',
      imageAlt: 'Faculty member reviewing test performance with student',
    },
    {
      id: 'kushal',
      name: 'Prof. Kushal Shukla',
      subject: 'Mathematics Lead (Calculus & Coordinate)',
      experience: '12 Years Teaching Experience',
      qualificationNote: 'M.Sc Applied Mathematics · Curriculum Author',
      approach:
        'Trains students to sketch functions mentally and choose faster algebraic paths under strict competitive timer conditions.',
      image: '/assets/coaching/library-study.jpg',
      imageAlt: 'Structured mathematics problem-solving study desk',
    },
  ] as FacultyMember[],

  studentStories: [
    {
      id: 'st1',
      student: 'Aryan V. · JEE Track Student',
      batch: 'Two-Year JEE Track',
      outcome: 'Improved accuracy in Physics from 48% to 84% over 9 months of bi-weekly error audits.',
      quote:
        'Because batch sizes stay under 35 students, teachers actually noticed the exact algebraic slip I kept making in Electrostatics.',
    },
    {
      id: 'st2',
      student: 'Tanvi D. · NEET Batch & Parent Note',
      batch: 'NEET Medical Intensive',
      outcome: 'Reduced mock test negative marks by 60% through structured OMR pacing drills.',
      quote:
        'Every two weeks my parents received an honest breakdown of which Biology chapters were strong and which needed evening clinic help.',
    },
    {
      id: 'st3',
      student: 'Pratham K. · Class 10 Foundation',
      batch: 'Class 10 Foundation',
      outcome: 'Scored consistently across school finals while building calm problem-solving confidence.',
      quote:
        'They never threw random 12th-grade formulas at us — every weekend class made school science way easier to understand.',
    },
  ],
};
