export interface InternshipTrack {
  id: string
  code: string
  title: string
  department: 'Web & Mobile' | 'AI & Data' | 'UI / UX'
  duration: string
  mode: 'Remote' | 'Hybrid (Remote / On-site)'
  stipend: string
  openings: string
  eligibility: string
  summary: string
  skills: string[]
  deliverables: string[]
}

export const internshipPolicy = {
  coordinatorName: 'InnoCapsule Engineering & Internship Cell',
  coordinatorEmail: 'info@innocapsule.in',
  feePolicy: '₹0 (100% Free — Zero registration, training, or placement fees)',
  certification: 'Verifiable Internship Completion Certificate & College Academic Credit Support',
  lastUpdated: '2026-12-19',
}

export const internshipTracks: InternshipTrack[] = [
  {
    id: 'fullstack-web',
    code: 'IC-INT-01',
    title: 'Full-Stack Web Development Intern',
    department: 'Web & Mobile',
    duration: '8 – 12 Weeks',
    mode: 'Hybrid (Remote / On-site)',
    stipend: 'Merit / Performance-Based',
    openings: 'Open for Batch 2026–27',
    eligibility: 'B.Tech / B.E. / Diploma / BCA / MCA (CSE, IT, AI & DS)',
    summary:
      'Build production-grade web interfaces, RESTful backend services, authentication flows, and relational database schemas for live SaaS and booking platforms.',
    skills: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL / MySQL', 'REST APIs', 'Git & GitHub'],
    deliverables: [
      'Responsive component modules built with React & Tailwind CSS',
      'Database-backed API endpoints with input validation and auth',
      'Clean Git pull requests, technical documentation, and final demo',
    ],
  },
  {
    id: 'ai-ml-engineering',
    code: 'IC-INT-02',
    title: 'AI & Machine Learning Intern',
    department: 'AI & Data',
    duration: '8 – 16 Weeks',
    mode: 'Hybrid (Remote / On-site)',
    stipend: 'Merit / Performance-Based',
    openings: 'Open for Batch 2026–27',
    eligibility: 'B.Tech / B.E. / M.Tech / MCA (CSE, AI & ML, Data Science)',
    summary:
      'Design and evaluate practical machine learning pipelines, NLP/LLM workflows, computer vision models, and automated AI agent integrations for client systems.',
    skills: ['Python', 'TensorFlow / PyTorch', 'Scikit-learn', 'OpenCV', 'NLP / Generative AI', 'FastAPI'],
    deliverables: [
      'Data preprocessing, feature engineering, and model evaluation reports',
      'Python inference API wrapped with FastAPI for web integration',
      'Agentic or RAG workflow prototype with documented benchmarks',
    ],
  },
  {
    id: 'flutter-mobile',
    code: 'IC-INT-03',
    title: 'Flutter Mobile App Development Intern',
    department: 'Web & Mobile',
    duration: '6 – 12 Weeks',
    mode: 'Hybrid (Remote / On-site)',
    stipend: 'Merit / Performance-Based',
    openings: 'Open for Batch 2026–27',
    eligibility: 'B.Tech / B.E. / Diploma / BCA (CSE, IT, ECE)',
    summary:
      'Develop cross-platform Android and iOS mobile applications with clean state management, Firebase real-time sync, and responsive native-feel UI screens.',
    skills: ['Flutter', 'Dart', 'Firebase / Firestore', 'REST APIs', 'Material UI', 'Git'],
    deliverables: [
      'Cross-platform mobile screens with smooth navigation and validation',
      'Cloud Firestore or REST API integration with offline-safe state handling',
      'APK test build and technical walkthrough presentation',
    ],
  },
  {
    id: 'frontend-uiux',
    code: 'IC-INT-04',
    title: 'Frontend & UI/UX Engineering Intern',
    department: 'UI / UX',
    duration: '4 – 8 Weeks',
    mode: 'Remote',
    stipend: 'Merit / Performance-Based',
    openings: 'Open for Batch 2026–27',
    eligibility: 'B.Tech / Diploma / BCA / B.Sc CS / Design Students',
    summary:
      'Craft accessible, high-contrast user interfaces, design systems, and interactive web layouts with strong attention to typography, responsiveness, and Core Web Vitals.',
    skills: ['HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript / React', 'Figma', 'Accessibility (WCAG)'],
    deliverables: [
      'Reusable UI design tokens and responsive multi-breakpoint layouts',
      'SEO-friendly semantic HTML and WCAG-compliant interactive controls',
      'Performance-optimized interactive prototype or production PR',
    ],
  },
]

export const internshipStages = [
  {
    step: '01',
    title: 'Application & Screening',
    description:
      'Submit your academic details, preferred track, and GitHub or project portfolio. Shortlisted applicants attend a brief technical evaluation.',
  },
  {
    step: '02',
    title: 'Onboarding & Mentorship',
    description:
      'Selected interns receive an official Offer / Onboarding Letter, sprint roadmap, and direct mentor assignment from InnoCapsule engineers.',
  },
  {
    step: '03',
    title: 'Live Project Execution',
    description:
      'Work on real software modules using Git workflows, weekly code reviews, milestone check-ins, and structured engineering documentation.',
  },
  {
    step: '04',
    title: 'Evaluation & Certification',
    description:
      'Present your completed project in a final review to earn a verifiable Internship Completion Certificate and academic logbook endorsement.',
  },
]
