export type HeroTrackId = 'jee-advanced' | 'neet-ug' | 'foundation';
export type CourseTrack = 'JEE Main & Adv' | 'NEET UG' | 'Class 9–10 Foundation';
export type ResultExam = 'JEE Adv' | 'JEE Main' | 'NEET UG';
export type ResultYear = '2025' | '2024' | '2023';

export interface HeroTopperRow {
  rankLabel: string;
  studentName: string;
  scoreOrPercentile: string;
  batchCode: string;
  year: ResultYear;
}

export interface HeroLiveTrack {
  id: HeroTrackId;
  label: string;
  shortLabel: string;
  examFocus: string;
  nextBatchCode: string;
  nextBatchStart: string;
  seatsOpen: number;
  seatsCap: number;
  targetCourseTitle: string;
  toppers: HeroTopperRow[];
}

export interface CoachingCourse {
  slug: string;
  code: string;
  title: string;
  track: CourseTrack;
  targetClass: string;
  duration: string;
  batchCap: number;
  annualFeeInr: number;
  monthlyEmiInr: number;
  maxScholarshipPct: number;
  schedule: string;
  testFrequency: string;
  summary: string;
  weeklyRhythm: string;
  modules: string[];
  image: string;
  imageAlt: string;
}

export interface ScholarshipBracket {
  band: string;
  scoreRange: string;
  tuitionWaiver: string;
  applicableTracks: string;
  note: string;
}

export interface CoachingResult {
  id: string;
  studentName: string;
  exam: ResultExam;
  year: ResultYear;
  rankOrPercentile: string;
  scoreDetail: string;
  program: string;
  batchCode: string;
  hometown: string;
  studyNote: string;
}

export interface UpcomingBatch {
  id: string;
  batchCode: string;
  courseSlug: string;
  courseTitle: string;
  track: CourseTrack;
  targetClass: string;
  startDate: string;
  shift: string;
  seatsRemaining: number;
  seatsTotal: number;
}

export interface FacultyMember {
  id: string;
  name: string;
  role: string;
  department: string;
  credentials: string;
  experienceYears: number;
  specialization: string;
  mentorshipNote: string;
  isDirector?: boolean;
}

export interface SyllabusHighlight {
  track: string;
  code: string;
  target: string;
  hours: string;
  tests: string;
  corePillars: string[];
  courseSlug: string;
}

export const COACHING_DATA = {
  brand: {
    name: 'Rankhaus Academy',
    shortName: 'Rankhaus',
    monogram: 'RH',
    tagline: 'Small-Batch JEE, NEET & Olympiad Academy, Ahmedabad',
    established: '2016',
    address:
      'Academic Block, SG Highway, Ahmedabad, Gujarat 380054',
    shortAddress: 'SG Highway, Ahmedabad',
    phoneDisplay: '+91 98000 00108',
    phoneHref: 'tel:+919800000108',
    whatsappNumber: '919800000108',
    email: 'admissions@rankhaus.sample.in',
    deskHours: 'Mon–Sat · 08:00 AM – 07:30 PM · Sun (S96-SAT) 09:00 AM – 02:00 PM',
    announcementBar:
      '2026–27 ADMISSION CYCLE OPEN · BATCH CAP STRICTLY 36 STUDENTS',
    satSchedule: 'S96-SAT EVERY SUNDAY · 10:00 AM (ONLINE & KOTA CAMPUS)',
  },

  metrics: [
    { label: 'STRICT BATCH CAP', value: '36', unit: 'Students / Hall' },
    { label: 'MAX S96-SAT WAIVER', value: '90%', unit: 'Tuition Merit Grant' },
    { label: 'AVG. HOD TENURE', value: '17 Yrs', unit: 'IIT · ISI · MD Faculty' },
    { label: 'DOUBT TURNAROUND', value: 'Same Day', unit: 'Dedicated HOD Desk' },
  ],

  heroTracks: [
    {
      id: 'jee-advanced',
      label: 'JEE Advanced',
      shortLabel: 'JEE Adv',
      examFocus: 'IIT-JEE (Main + Advanced) · 2-Yr & 1-Yr Classroom',
      nextBatchCode: 'S96-JA-26B',
      nextBatchStart: '18 May 2026',
      seatsOpen: 7,
      seatsCap: 36,
      targetCourseTitle: 'Sankhya JEE Integrated (Class 11–12)',
      toppers: [
        {
          rankLabel: 'AIR 47',
          studentName: 'Aarav Kulkarni',
          scoreOrPercentile: '294 / 360',
          batchCode: 'JA-25A',
          year: '2025',
        },
        {
          rankLabel: 'AIR 118',
          studentName: 'Rohan Deshmukh',
          scoreOrPercentile: '276 / 360',
          batchCode: 'JA-25A',
          year: '2025',
        },
        {
          rankLabel: 'AIR 184',
          studentName: 'Ananya Tiwari',
          scoreOrPercentile: '268 / 360',
          batchCode: 'JA-24B',
          year: '2024',
        },
        {
          rankLabel: 'AIR 263',
          studentName: 'Siddharth Nair',
          scoreOrPercentile: '259 / 360',
          batchCode: 'JA-23A',
          year: '2023',
        },
      ],
    },
    {
      id: 'neet-ug',
      label: 'NEET UG',
      shortLabel: 'NEET UG',
      examFocus: 'AIIMS & Govt. Medical Colleges · NCERT-Deep Track',
      nextBatchCode: 'S96-MD-26A',
      nextBatchStart: '25 May 2026',
      seatsOpen: 9,
      seatsCap: 36,
      targetCourseTitle: 'Sankhya NEET-UG Two-Year Intensive',
      toppers: [
        {
          rankLabel: 'AIR 62',
          studentName: 'Meera Rathore',
          scoreOrPercentile: '710 / 720',
          batchCode: 'MD-25A',
          year: '2025',
        },
        {
          rankLabel: 'AIR 149',
          studentName: 'Kabir Chaudhary',
          scoreOrPercentile: '705 / 720',
          batchCode: 'MD-25B',
          year: '2025',
        },
        {
          rankLabel: 'AIR 214',
          studentName: 'Prerna Joshi',
          scoreOrPercentile: '700 / 720',
          batchCode: 'MD-24A',
          year: '2024',
        },
        {
          rankLabel: 'AIR 308',
          studentName: 'Devansh Mittal',
          scoreOrPercentile: '695 / 720',
          batchCode: 'MD-23A',
          year: '2023',
        },
      ],
    },
    {
      id: 'foundation',
      label: 'Class 9–10 Foundation',
      shortLabel: 'Foundation',
      examFocus: 'IOQM · NSEJS · Early JEE/NEET Quantitative Rigor',
      nextBatchCode: 'S96-FN-26A',
      nextBatchStart: '01 Jun 2026',
      seatsOpen: 11,
      seatsCap: 36,
      targetCourseTitle: 'Junior Olympiad & STEM Foundation (Class 9–10)',
      toppers: [
        {
          rankLabel: 'INMO Qual.',
          studentName: 'Vihaan Saxena',
          scoreOrPercentile: 'IOQM 58 / 100',
          batchCode: 'FN-25A',
          year: '2025',
        },
        {
          rankLabel: 'NSEJS Top 1%',
          studentName: 'Diya Agarwal',
          scoreOrPercentile: '184 / 216',
          batchCode: 'FN-25A',
          year: '2025',
        },
        {
          rankLabel: '99.78 %ile',
          studentName: 'Harshvardhan Rao',
          scoreOrPercentile: 'JEE Main Early',
          batchCode: 'FN-24A',
          year: '2024',
        },
        {
          rankLabel: 'INJSO Stage 2',
          studentName: 'Tanvi Bhardwaj',
          scoreOrPercentile: 'National Merit',
          batchCode: 'FN-23A',
          year: '2023',
        },
      ],
    },
  ] satisfies HeroLiveTrack[],

  courses: [
    {
      slug: 'jee-integrated-two-year',
      code: 'S96-JEE-201',
      title: 'Sankhya JEE Integrated (Class 11–12)',
      track: 'JEE Main & Adv',
      targetClass: 'Class 11 Moving',
      duration: '24 Months (2 Academic Years)',
      batchCap: 36,
      annualFeeInr: 148000,
      monthlyEmiInr: 12333,
      maxScholarshipPct: 90,
      schedule: 'Mon–Fri · 08:30 AM – 01:15 PM + Daily Doubt Desk',
      testFrequency: 'Weekly Part Test + Bi-Weekly Full CBT (NTA + IIT Pattern)',
      summary:
        'Flagship two-year classroom program engineered for IIT-JEE Main & Advanced. Taught directly by IIT Kanpur, ISI, and IIT Roorkee department heads with strictly 36 students per lecture hall.',
      weeklyRhythm:
        '18 hours of core concept lectures, 6 hours of supervised problem-solving sheets (DPP + Rank Booster Archives), Sunday CBT test, and Monday morning error-sheet review with your assigned HOD mentor.',
      modules: [
        'Physics: Mechanics, Electrodynamics, Optics & Modern Physics by Prof. Arvind Maheshwari (M.Tech IIT Kanpur)',
        'Mathematics: Calculus, Coordinate Geometry, Algebra & Combinatorics by Dr. Shweta Garg (PhD ISI)',
        'Chemistry: Physical, Organic Mechanisms & Inorganic Coordination by Prof. Rajeev Saxena (Ex-IIT Roorkee)',
        'Bi-Weekly Computer-Based Test (CBT) Lab with item-level time & accuracy telemetry',
        'Printed 18-booklet Sankhya Problem Archive + Board Exam Alignment Workshops',
      ],
      image: '/assets/coaching/classroom.jpg',
      imageAlt:
        'Small-batch JEE lecture hall at Sankhya 96 Institute in Kota with 36-seat layout',
    },
    {
      slug: 'jee-dropper-rank-accelerator',
      code: 'S96-JEE-102',
      title: 'JEE Main & Advanced Dropper Intensive',
      track: 'JEE Main & Adv',
      targetClass: 'Class 12 Passed / Repeater',
      duration: '11 Months (May – April)',
      batchCap: 36,
      annualFeeInr: 132000,
      monthlyEmiInr: 11000,
      maxScholarshipPct: 90,
      schedule: 'Mon–Sat · 02:00 PM – 07:00 PM + Morning Library Slot',
      testFrequency: 'Twice-Weekly Speed Drills + 28 Full-Length CBT Mocks',
      summary:
        'High-intensity 11-month rank-conversion program for Class 12 graduates targeting Top-1000 JEE Advanced and 99.5+ JEE Main percentile through diagnostic error elimination.',
      weeklyRhythm:
        'Fast-track conceptual closure in 26 weeks followed by 18 weeks of full-syllabus simulated CBT papers, 1-on-1 negative-marking audits, and targeted weak-chapter sprints.',
      modules: [
        'Diagnostic Entry Audit mapping exact Class 11–12 conceptual gaps in Week 1',
        'Daily 45-problem graded sheet (Level 1 Main → Level 3 IIT Advanced multi-concept)',
        '28 Full-Length CBT Tests across JEE Main Session 1, Session 2, and JEE Advanced Paper 1 & 2',
        'Dedicated Silent Reading Room seat (07:00 AM – 09:00 PM) at Academic Block C-14',
        'Bi-weekly parent & student progress dossier sent via academic ledger',
      ],
      image: '/assets/coaching/library-study.jpg',
      imageAlt:
        'Focused silent study hall for JEE dropper aspirants at Sankhya 96 Institute',
    },
    {
      slug: 'neet-ug-two-year-intensive',
      code: 'S96-NEET-201',
      title: 'Sankhya NEET-UG Two-Year Intensive',
      track: 'NEET UG',
      targetClass: 'Class 11 Moving',
      duration: '24 Months (2 Academic Years)',
      batchCap: 36,
      annualFeeInr: 138000,
      monthlyEmiInr: 11500,
      maxScholarshipPct: 90,
      schedule: 'Mon–Fri · 08:30 AM – 01:00 PM + Daily NCERT Doubt Desk',
      testFrequency: 'Weekly 720-Mark OMR Test + NCERT Line-by-Line Audits',
      summary:
        'Structured medical entrance track combining line-by-line NCERT mastery in Biology & Chemistry with high-speed Physics problem solving for 680+ NEET UG scores.',
      weeklyRhythm:
        '16 hours of classroom instruction, 4 hours of diagram/assertion-reason labs led by Dr. Nidhi Khandelwal (MD), and weekly 180-question OMR testing under strict exam-hall invigilation.',
      modules: [
        'Botany & Zoology: Complete NCERT word-for-word mastery & clinical case correlation by Dr. Nidhi Khandelwal (MD)',
        'NEET Physics: Formula-to-intuition numerical drills designed to eliminate calculation bottlenecks',
        'Organic, Inorganic & Physical Chemistry: Reaction-map decks and rapid revision tables',
        '42 Full-Scale 720-Mark OMR Mock Tests with bubbling-speed & accuracy analysis',
        'Small-batch 36-student cap ensuring every student’s OMR error log is reviewed weekly',
      ],
      image: '/assets/coaching/mentorship.jpg',
      imageAlt:
        'Faculty mentor reviewing NEET UG OMR error sheets with students in Kota',
    },
    {
      slug: 'neet-ug-repeater-target',
      code: 'S96-NEET-102',
      title: 'NEET-UG Target 680+ Repeater Batch',
      track: 'NEET UG',
      targetClass: 'Class 12 Passed / Medical Aspirant',
      duration: '11 Months (May – May)',
      batchCap: 36,
      annualFeeInr: 124000,
      monthlyEmiInr: 10333,
      maxScholarshipPct: 90,
      schedule: 'Mon–Sat · 02:00 PM – 06:45 PM + Evening Doubt Counter',
      testFrequency: 'Weekly Part-Syllabus OMR + 35 Full-Syllabus Grand Tests',
      summary:
        'Focused one-year medical batch built for students scoring 520–630 who need disciplined Physics accuracy, zero-silly-mistake Biology retention, and weekly OMR stamina.',
      weeklyRhythm:
        'Complete syllabus cycle finished by January, followed by 3 full revision passes and 35 timed OMR Grand Tests with same-evening answer-key clinics.',
      modules: [
        'High-yield Physics numerical bootcamp tailored specifically for NEET time pressure',
        'Assertion-Reason, Statement-Based & Diagram-Matching NCERT Drill Bank (6,500+ Qs)',
        'Physical & Organic Chemistry mechanism capsules with weekly speed quizzes',
        'Individual Mistake-Register tracking conceptual vs. misreading errors',
        'Direct faculty mentorship from MD & IIT-trained subject heads',
      ],
      image: '/assets/coaching/hero.jpg',
      imageAlt:
        'Sankhya 96 Institute academic campus study session for NEET repeaters',
    },
    {
      slug: 'foundation-olympiad-9-10',
      code: 'S96-FND-091',
      title: 'Junior Olympiad & STEM Foundation (Class 9–10)',
      track: 'Class 9–10 Foundation',
      targetClass: 'Class 9 & Class 10',
      duration: '12 Months per Academic Year',
      batchCap: 36,
      annualFeeInr: 72000,
      monthlyEmiInr: 6000,
      maxScholarshipPct: 90,
      schedule: 'Tue, Thu, Sat · 04:15 PM – 07:00 PM (School-Synced)',
      testFrequency: 'Bi-Weekly Conceptual Olympiad & School-Board Assessment',
      summary:
        'Early quantitative & scientific reasoning track preparing Class 9–10 students for IOQM, NSEJS, and future IIT-JEE / NEET rigor without rote pressure.',
      weeklyRhythm:
        'Three after-school studio sessions per week combining first-principles Mathematics proofs, experimental Physics intuition, and school-board excellence.',
      modules: [
        'Number Theory, Euclidean Geometry & Combinatorics for IOQM / RMO preparation',
        'Foundational Mechanics, Electricity, Atomic Structure & Cell Biology for NSEJS',
        'School Board (CBSE / ICSE) mastery integrated seamlessly into weekend worksheets',
        'Small 36-student peer cohort mentored by Dr. Shweta Garg (PhD ISI)',
        'Quarterly parent academic review with long-term JEE/NEET stream aptitude guidance',
      ],
      image: '/assets/coaching/classroom.jpg',
      imageAlt:
        'Class 9 and 10 Olympiad foundation batch inside Sankhya 96 classroom',
    },
  ] satisfies CoachingCourse[],

  scholarshipBrackets: [
    {
      band: 'TIER I · MERIT FELLOW',
      scoreRange: '92% – 100% in S96-SAT',
      tuitionWaiver: '90% Waiver',
      applicableTracks: 'JEE · NEET · Foundation',
      note: 'Includes priority library desk & study archive waiver',
    },
    {
      band: 'TIER II · DISTINCTION',
      scoreRange: '82% – 91% in S96-SAT',
      tuitionWaiver: '65% Waiver',
      applicableTracks: 'JEE · NEET · Foundation',
      note: 'Applicable across all 2026–27 Kota classroom tracks',
    },
    {
      band: 'TIER III · SCHOLARS',
      scoreRange: '70% – 81% in S96-SAT',
      tuitionWaiver: '40% Waiver',
      applicableTracks: 'JEE · NEET · Foundation',
      note: 'Stackable with 0% monthly EMI installment ledger',
    },
    {
      band: 'TIER IV · EARLY MERIT',
      scoreRange: '55% – 69% in S96-SAT',
      tuitionWaiver: '20% Waiver',
      applicableTracks: 'JEE · NEET · Foundation',
      note: 'Guaranteed diagnostic academic report for every examinee',
    },
  ] satisfies ScholarshipBracket[],

  results: [
    {
      id: 'res-2025-ja-1',
      studentName: 'Aarav Kulkarni',
      exam: 'JEE Adv',
      year: '2025',
      rankOrPercentile: 'AIR 47',
      scoreDetail: '294 / 360 Marks',
      program: '2-Yr JEE Integrated',
      batchCode: 'S96-JA-25A',
      hometown: 'Pune, MH',
      studyNote: 'Completed all 42 CBT audits; top-10 institute score in Rotational Mechanics.',
    },
    {
      id: 'res-2025-ja-2',
      studentName: 'Rohan Deshmukh',
      exam: 'JEE Adv',
      year: '2025',
      rankOrPercentile: 'AIR 118',
      scoreDetail: '276 / 360 Marks',
      program: '2-Yr JEE Integrated',
      batchCode: 'S96-JA-25A',
      hometown: 'Nagpur, MH',
      studyNote: 'Improved from 64% accuracy to 89% via weekly Monday error-sheet clinics.',
    },
    {
      id: 'res-2025-jm-1',
      studentName: 'Ishaan Verma',
      exam: 'JEE Main',
      year: '2025',
      rankOrPercentile: '99.96 %ile',
      scoreDetail: '290 / 300 Marks',
      program: 'JEE Dropper Intensive',
      batchCode: 'S96-JD-25B',
      hometown: 'Jaipur, RJ',
      studyNote: '100 percentile in Physics under Prof. Arvind Maheshwari’s afternoon batch.',
    },
    {
      id: 'res-2025-nt-1',
      studentName: 'Meera Rathore',
      exam: 'NEET UG',
      year: '2025',
      rankOrPercentile: 'AIR 62',
      scoreDetail: '710 / 720 Marks',
      program: '2-Yr NEET Intensive',
      batchCode: 'S96-MD-25A',
      hometown: 'Udaipur, RJ',
      studyNote: '360 / 360 in Biology using Dr. Nidhi Khandelwal’s NCERT line-audit ledger.',
    },
    {
      id: 'res-2025-nt-2',
      studentName: 'Kabir Chaudhary',
      exam: 'NEET UG',
      year: '2025',
      rankOrPercentile: 'AIR 149',
      scoreDetail: '705 / 720 Marks',
      program: 'NEET Target 680+ Repeater',
      batchCode: 'S96-MD-25B',
      hometown: 'Kota, RJ',
      studyNote: 'Jumped +118 marks in one year by eliminating Physics calculation errors.',
    },
    {
      id: 'res-2024-ja-1',
      studentName: 'Ananya Tiwari',
      exam: 'JEE Adv',
      year: '2024',
      rankOrPercentile: 'AIR 184',
      scoreDetail: '268 / 360 Marks',
      program: '2-Yr JEE Integrated',
      batchCode: 'S96-JA-24B',
      hometown: 'Lucknow, UP',
      studyNote: 'Started in Class 10 Foundation; cleared IOQM before joining JEE Integrated.',
    },
    {
      id: 'res-2024-jm-1',
      studentName: 'Pranav Menon',
      exam: 'JEE Main',
      year: '2024',
      rankOrPercentile: '99.91 %ile',
      scoreDetail: '281 / 300 Marks',
      program: '2-Yr JEE Integrated',
      batchCode: 'S96-JA-24A',
      hometown: 'Indore, MP',
      studyNote: 'Zero missed Sunday CBT tests across 22 consecutive months.',
    },
    {
      id: 'res-2024-nt-1',
      studentName: 'Prerna Joshi',
      exam: 'NEET UG',
      year: '2024',
      rankOrPercentile: 'AIR 214',
      scoreDetail: '700 / 720 Marks',
      program: '2-Yr NEET Intensive',
      batchCode: 'S96-MD-24A',
      hometown: 'Bhopal, MP',
      studyNote: 'Maintained 94%+ accuracy across 35 full-length OMR Grand Tests.',
    },
    {
      id: 'res-2023-ja-1',
      studentName: 'Siddharth Nair',
      exam: 'JEE Adv',
      year: '2023',
      rankOrPercentile: 'AIR 263',
      scoreDetail: '259 / 360 Marks',
      program: 'JEE Dropper Intensive',
      batchCode: 'S96-JA-23A',
      hometown: 'Surat, GJ',
      studyNote: 'Converted a 96.4 %ile first attempt into an IIT Bombay Aerospace admit.',
    },
    {
      id: 'res-2023-jm-1',
      studentName: 'Ritika Bansal',
      exam: 'JEE Main',
      year: '2023',
      rankOrPercentile: '99.84 %ile',
      scoreDetail: '272 / 300 Marks',
      program: '2-Yr JEE Integrated',
      batchCode: 'S96-JM-23A',
      hometown: 'Ajmer, RJ',
      studyNote: '99.94 percentile in Mathematics mentored by Dr. Shweta Garg.',
    },
    {
      id: 'res-2023-nt-1',
      studentName: 'Devansh Mittal',
      exam: 'NEET UG',
      year: '2023',
      rankOrPercentile: 'AIR 308',
      scoreDetail: '695 / 720 Marks',
      program: 'NEET Target 680+ Repeater',
      batchCode: 'S96-MD-23A',
      hometown: 'Gwalior, MP',
      studyNote: 'Scored 175 / 180 in NEET Chemistry under Prof. Rajeev Saxena.',
    },
  ] satisfies CoachingResult[],

  upcomingBatches: [
    {
      id: 'bat-ja-26b',
      batchCode: 'S96-JA-26B',
      courseSlug: 'jee-integrated-two-year',
      courseTitle: 'Sankhya JEE Integrated (Class 11–12)',
      track: 'JEE Main & Adv',
      targetClass: 'Class 11 Moving',
      startDate: '18 May 2026',
      shift: 'Morning · 08:30 AM – 01:15 PM',
      seatsRemaining: 7,
      seatsTotal: 36,
    },
    {
      id: 'bat-jd-26a',
      batchCode: 'S96-JD-26A',
      courseSlug: 'jee-dropper-rank-accelerator',
      courseTitle: 'JEE Main & Advanced Dropper Intensive',
      track: 'JEE Main & Adv',
      targetClass: 'Class 12 Passed',
      startDate: '22 May 2026',
      shift: 'Afternoon · 02:00 PM – 07:00 PM',
      seatsRemaining: 5,
      seatsTotal: 36,
    },
    {
      id: 'bat-md-26a',
      batchCode: 'S96-MD-26A',
      courseSlug: 'neet-ug-two-year-intensive',
      courseTitle: 'Sankhya NEET-UG Two-Year Intensive',
      track: 'NEET UG',
      targetClass: 'Class 11 Moving',
      startDate: '25 May 2026',
      shift: 'Morning · 08:30 AM – 01:00 PM',
      seatsRemaining: 9,
      seatsTotal: 36,
    },
    {
      id: 'bat-mr-26a',
      batchCode: 'S96-MR-26A',
      courseSlug: 'neet-ug-repeater-target',
      courseTitle: 'NEET-UG Target 680+ Repeater Batch',
      track: 'NEET UG',
      targetClass: 'Class 12 Passed',
      startDate: '28 May 2026',
      shift: 'Afternoon · 02:00 PM – 06:45 PM',
      seatsRemaining: 6,
      seatsTotal: 36,
    },
    {
      id: 'bat-fn-26a',
      batchCode: 'S96-FN-26A',
      courseSlug: 'foundation-olympiad-9-10',
      courseTitle: 'Junior Olympiad & STEM Foundation (Class 9–10)',
      track: 'Class 9–10 Foundation',
      targetClass: 'Class 9 & 10',
      startDate: '01 Jun 2026',
      shift: 'Evening · 04:15 PM – 07:00 PM',
      seatsRemaining: 11,
      seatsTotal: 36,
    },
  ] satisfies UpcomingBatch[],

  faculty: [
    {
      id: 'fac-arvind',
      name: 'Prof. Arvind Maheshwari',
      role: 'Academic Director & Head of Physics',
      department: 'PHYSICS',
      credentials: 'M.Tech, IIT Kanpur',
      experienceYears: 19,
      specialization: 'Electrodynamics, Rotational Mechanics & Olympiad Physics',
      mentorshipNote:
        'Teaches every Class 11 & Dropper JEE batch personally. Authors the Sankhya 96 Graded Physics Archive and conducts Monday error-sheet audits.',
      isDirector: true,
    },
    {
      id: 'fac-shweta',
      name: 'Dr. Shweta Garg',
      role: 'Head of Mathematics',
      department: 'MATHEMATICS',
      credentials: 'PhD, Indian Statistical Institute (ISI)',
      experienceYears: 15,
      specialization: 'Calculus, Combinatorics, Coordinate Geometry & IOQM',
      mentorshipNote:
        'Leads the JEE Advanced Mathematics & Junior Olympiad wing, focusing on proof-first intuition rather than formula memorization.',
    },
    {
      id: 'fac-rajeev',
      name: 'Prof. Rajeev Saxena',
      role: 'Head of Chemistry',
      department: 'CHEMISTRY',
      credentials: 'Ex-IIT Roorkee',
      experienceYears: 18,
      specialization: 'Organic Reaction Mechanisms, Thermodynamics & Coordination',
      mentorshipNote:
        'Known across Kota for structured reaction-map frameworks that turn Organic & Inorganic Chemistry into reliable 95%+ scoring sections.',
    },
    {
      id: 'fac-nidhi',
      name: 'Dr. Nidhi Khandelwal',
      role: 'Head of Biology',
      department: 'BIOLOGY',
      credentials: 'MD, Medical Sciences',
      experienceYears: 14,
      specialization: 'Human Physiology, Genetics & NCERT Line-by-Line Diagnostics',
      mentorshipNote:
        'Designs the 720-mark weekly NEET OMR architecture and personally reviews assertion-reason logs for every 36-student medical batch.',
    },
  ] satisfies FacultyMember[],

  academicPillars: [
    {
      index: '01',
      title: 'Strict 36-Seat Lecture Hall Cap',
      metric: '36 MAX / HALL',
      description:
        'No 250-student factory auditoriums. Every student sits within 6 rows of the board and is known by name, test score, and weak chapter to their subject HOD.',
    },
    {
      index: '02',
      title: 'Same-Day HOD Doubt Desk',
      metric: '01:30 – 06:30 PM',
      description:
        'Unresolved doubts compound into exam anxiety. Dedicated subject desks at Academic Block C-14 clear daily practice problems before students leave campus.',
    },
    {
      index: '03',
      title: 'Monday Error-Sheet Forensics',
      metric: 'WEEKLY CBT / OMR',
      description:
        'Every Sunday test is followed by a Monday classification audit: Conceptual Gap, Calculation Slip, or Misread Condition — shared bi-weekly with parents.',
    },
  ],

  syllabusHighlights: [
    {
      track: 'JEE Main & Advanced (2026–27)',
      code: 'SYL-JEE-26',
      target: 'Class 11, 12 & Dropper',
      hours: '640+ Classroom Hrs',
      tests: '42 CBT + 18 Part Tests',
      corePillars: [
        'Physics: Irodov-graded Mechanics, Electromagnetism, Optics & Modern Physics',
        'Maths: Rigorous Calculus, Vectors/3D, Matrices & Advanced Algebra',
        'Chemistry: Physical Equilibrium, Organic Mechanisms & Block Chemistry',
      ],
      courseSlug: 'jee-integrated-two-year',
    },
    {
      track: 'NEET UG Medical (2026–27)',
      code: 'SYL-NEET-26',
      target: 'Class 11, 12 & Repeater',
      hours: '610+ Classroom Hrs',
      tests: '42 OMR Grand Tests',
      corePillars: [
        'Biology: 100% NCERT Line-by-Line Mastery + Clinical Assertion-Reason Bank',
        'Physics: High-Speed Numerical Drills tailored for 180-min NEET pacing',
        'Chemistry: NCERT Exemplar + Reaction-Map Revision Decks',
      ],
      courseSlug: 'neet-ug-two-year-intensive',
    },
    {
      track: 'Class 9–10 Olympiad Foundation',
      code: 'SYL-FND-26',
      target: 'Class 9 & Class 10',
      hours: '260+ Studio Hrs',
      tests: '24 Olympiad + Board Tests',
      corePillars: [
        'Mathematics: Number Theory, Geometry & Combinatorics (IOQM Track)',
        'Science: First-Principles Physics, Chemistry & Cell Biology (NSEJS Track)',
        'School Board Sync: Full CBSE / ICSE syllabus alignment without overload',
      ],
      courseSlug: 'foundation-olympiad-9-10',
    },
  ] satisfies SyllabusHighlight[],
} as const;
