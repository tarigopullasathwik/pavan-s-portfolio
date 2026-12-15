import { assets } from './assets'

/**
 * SITE CONTENT
 * ------------------------------------------------------------------
 * Edit your name, introduction, contact details and navigation here.
 * Items marked PLACEHOLDER must be replaced before publishing.
 */

export const siteConfig = {
  name: 'Pavan',
  fullName: 'Pavan Kumar Vinjamara',
  initials: 'PKV',
  role: 'BIM Civil Engineering | Structural Design | Revit',
  roleParts: ['BIM Engineering', 'Structural Design', 'Revit Modelling'],
  portfolioLabel: 'Portfolio — 2026',
  availability: 'Fresher — Open to BIM / Civil Engineering opportunities',

  // SEO
  seo: {
    // PLACEHOLDER: replace with your live domain.
    url: 'https://pavan.example.com',
    title: 'Pavan Kumar Vinjamara — BIM Civil Engineering Portfolio',
    description:
      'Portfolio of Pavan Kumar Vinjamara, third-year Civil Engineering student in Hyderabad. BIM Modeling, Structural Design, Revit, Tekla, Civil 3D, Navisworks, Dynamo, Point Cloud and 4D / 5D simulation.',
    keywords: [
      'Pavan',
      'structural engineering',
      'Autodesk Revit',
      'BIM',
      'Building Information Modeling',
      'civil engineering portfolio',
      'structural detailing',
      'construction documentation',
    ],
  },

  hero: {
    eyebrow: 'BIM Civil Portfolio · Hyderabad, Telangana',
    headline: 'Pavan Kumar',
    // Shown on the portrait frame as a small caption.
    captionName: 'Pavan Kumar Vinjamara',
    captionRole: 'BIM · Structural Design · Revit · Civil 3D',
    intro:
      'I am Pavan Kumar, a third-year Civil Engineering student interested in BIM, structural design and modern construction technologies. I turn ideas into coordinated models, clear drawings and buildable documentation — from framing and rebar modelling to clash detection and 4D / 5D simulation.',
    secondaryNote: 'BIM Modeling · 3D Coordination · Clash Detection · Point Cloud',
    floatingLabels: [
      { label: 'Structural Design', position: 'top-left' },
      { label: 'BIM Modeling', position: 'top-right' },
      { label: 'Revit', position: 'mid-left' },
      { label: 'Digital Construction', position: 'bottom-right' },
    ] as const,
  },

  marquee: [
    'Autodesk Revit',
    'BIM Modeling',
    'Structural Modelling',
    'Rebar Modelling',
    'Tekla Structures',
    'Autodesk Civil 3D',
    'Navisworks',
    'Dynamo Workflow',
    'Point Cloud Modelling',
    '4D & 5D Simulation',
    'Clash Detection',
    'Bluebeam Revu',
  ],

  about: {
    eyebrow: 'About',
    title: 'BIM clarity, built into every model.',
    lead:
      'I am Pavan Kumar Vinjamara, a third-year Civil Engineering student interested in BIM, structural design, and modern construction technologies. I am eager to learn new skills, gain practical experience, and grow as a professional in the civil engineering industry.',
    paragraphs: [
      'My core competencies are BIM Modeling (Architectural, Structural, and MEP), 3D Coordination and Clash Detection, Construction Documentation, Quantity Takeoff and BOQ, Structural Detailing and Data Management, and Project Planning and Scheduling.',
      'My portfolio covers Structural Modelling, Rebar Modelling, Architectural Modelling, a G+11 Multi-storey Residential Building, Hospital 4D and 5D Simulation, Scheduling, Point Cloud Modelling, Tekla, Dynamo Workflow and Civil 3D. I care about clean models, readable drawings and details that respect how things are actually constructed.',
    ],
    // PLACEHOLDER FACTS: replace or add verified details as they become available.
    facts: [
      { label: 'Academic background', value: 'Third-year Civil Engineering student' },
      { label: 'Professional focus', value: 'BIM Modeling, Structural Design & Coordination' },
      { label: 'Location & status', value: 'Hyderabad, Telangana · Fresher — Entry-Level BIM / Civil Engineer' },
    ],
    interests: [
      'BIM Modeling — Arch. · Structural · MEP',
      '3D Coordination & Clash Detection',
      'Construction Documentation',
      'Quantity Takeoff & BOQ',
      'Structural Detailing',
      'Project Planning & Scheduling',
      'Point Cloud Modelling',
    ],
    philosophy: {
      quote:
        'Good engineering is not only about carrying load. It is about making every decision clear, coordinated and buildable.',
      note: 'Career objective — see below.',
    },
    aspirations:
      'To begin my career as a BIM / Civil Engineering professional where I can apply my civil engineering knowledge and BIM software skills while continuing to develop practical expertise in model coordination, detailing, and construction documentation.' /* Career Objective from PDF */ ,
    imageCaption: 'Placeholder photograph · replace with your own working photo',
  },

  skills: {
    eyebrow: 'Expertise',
    title: 'Four disciplines. One coordinated model.',
    intro:
      'My capabilities are grouped below exactly as I work: model the structure, understand the engineering, document it clearly, then communicate it visually.',
  },

  projectsSection: {
    eyebrow: 'Selected work',
    title: 'My BIM projects — KIA, G+11, Hospital & more.',
    intro:
      'These are my real Revit / BIM projects from my BIM Civil Portfolio PDF — structural modelling, rebar detailing, a G+11 residential tower, hospital 4D/5D simulation, point cloud, Tekla, Dynamo and Civil 3D. Click any card to see the full case study with my PDF slides.',
    disclosure:
      'Project slides below are pages from Pavan’s PDF portfolio (pavan’s.pdf).',
  },

  bimSection: {
    eyebrow: 'BIM / Revit',
    title: 'From model to documentation.',
    intro:
      'A visual walkthrough of how a structural model develops: framing, foundations, reinforcement, plans, sections and coordination. Use the filters to explore each type of output.',
    disclosure:
      'No authentic Revit screenshots have been supplied yet. Concept visuals, reference photos and concept drawings are labelled clearly below. Replace them in src/data/bim.ts with your own captures.',
  },

  gallerySection: {
    eyebrow: 'Engineering gallery',
    title: 'The built world, observed.',
    intro:
      'A curated reference gallery of bridges, buildings, construction sites and structural details. These are inspirational photographs — not Pavan’s projects.',
    disclosure:
      'Reference photography only. None of these images represent Pavan’s personal work.',
  },

  journeySection: {
    eyebrow: 'Education & journey',
    title: 'A record that grows with verified facts.',
    intro:
      'Education, certifications, internships, workshops, achievements and experience belong here. No entries are invented. Each slot stays clearly marked as a placeholder until you add real details.',
    emptyNote:
      'Intentionally no claims yet. Add your own verified entries in src/data/journey.ts.',
  },

  personalSection: {
    eyebrow: 'Personal profile',
    title: 'The process behind the model.',
    intro:
      'Sketching an idea, testing a layout, reading the model, refining the drawing. I enjoy the quiet craft of engineering: the repeated small decisions that make a structure understandable.',
    note:
      'Working photographs below are placeholders. Replace them with your own studio, sketching and site photos.',
  },

  contact: {
    eyebrow: 'Contact',
    title: 'Let’s build something clear and enduring.',
    statement: 'Engineering structures. Creating possibilities. Building the future.',
    intro:
      'For graduate roles, internships, project collaboration or a conversation about structural engineering and BIM, send a message below.',
    // Contact details from Pavan's PDF portfolio.
    email: 'vinjamarapavankumar@gmail.com',
    linkedinLabel: 'linkedin.com/in/pavankumarvinjamara',
    linkedinUrl: 'https://www.linkedin.com/in/pavankumarvinjamara',
    phone: '+91 99632 60915',
    phoneHref: 'tel:+919963260915',
    phoneNote: 'Telangana, Hyderabad',
  },

  footer: {
    note: 'Structural engineering portfolio',
    builtWith: 'React · Vite · TypeScript · Tailwind CSS',
  },
} as const

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'BIM / Revit', href: '#bim' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
] as const

export type NavLink = (typeof navLinks)[number]

export const resumeHref = assets.resume
