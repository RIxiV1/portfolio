import { Github, Linkedin } from 'lucide-react'
import { Medium } from '@/components/ui/medium-icon'

type SiteProject = {
  title: string
  year: string
  slug: string
  status?: string
  hidden?: boolean
  builtBecause?: string
  description: string
  tech: string[]
  href: string
  liveUrl?: string
  image?: string
  imagePosition?: string
  caseStudy?: {
    tagline: string
    problem: string
    approach: string
    decisions: { title: string; body: string }[]
    outcome: string
  }
}

const allProjects: SiteProject[] = [
  {
    title: 'InfoBlend',
    year: '2026',
    slug: 'infoblend',
    status: 'LIVE',
    builtBecause:
      'I was reading with four extensions open and got tired of it, so I built one that summarizes and defines without demanding API keys.',
    description:
      'A Manifest V3 browser extension for in-page definitions, translations, and summaries executed client-side.',
    tech: ['JavaScript', 'Manifest V3', 'Shadow DOM'],
    href: 'https://github.com/RIxiV1/InfoBlend',
    liveUrl: 'https://addons.mozilla.org/en-US/firefox/addon/infoblend/',
    image: '/projects/infoblend-live.png',
    imagePosition: 'center',
    caseStudy: {
      tagline:
        'A reading toolkit that defines, translates, and summarizes client-side without breaking website styles or requiring an API key.',
      problem:
        'I was reading with four extensions open and got tired of it, so I built one. Half of the existing extensions injected global CSS that broke websites, and the rest refused to work at all unless you gave them an API key right away.',
      approach:
        "So I combined them into one extension. If you don't provide a key, it uses a free tier for translation and runs extractive summarization offline. Figuring out Manifest V3 service workers and Shadow DOM isolation took work, but it keeps the extension completely isolated from host page styles.",
      decisions: [
        {
          title: 'Making it work for free',
          body: "It's annoying when extensions are dead weight until you add a key. InfoBlend works fine out of the box with offline fallbacks.",
        },
        {
          title: 'Shadow DOM isolation',
          body: 'At first, host website stylesheets bled into the extension UI. I used Shadow DOM to completely wall off InfoBlend from the rest of the page.',
        },
        {
          title: 'Deleting bloat',
          body: 'I prototyped a full "chat with the page" feature, but it was sluggish and bloated. I scrapped it to keep the core reading flow instant.',
        },
      ],
      outcome:
        'Published on Firefox Add-ons, supporting 17 languages with zero page layout interference.',
    },
  },
  {
    title: 'Digital Clinic',
    year: '2026',
    slug: 'digital-clinic',
    status: 'LIVE',
    hidden: true,
    builtBecause:
      'Lab blood reports are confusing and terrifying to read. I built a tool that translates biomarker jargon into plain English.',
    description:
      'Client-side lab report interpreter using multi-strategy PDF parsing and OCR fallback to explain medical results.',
    tech: ['React', 'TypeScript', 'Tesseract OCR', 'Tailwind'],
    href: 'https://github.com/RIxiV1/DIGITAL-CLINIC',
    liveUrl: 'https://digital-clinic-formen.vercel.app/',
    image: '/projects/digital-clinic.png',
    imagePosition: 'center',
    caseStudy: {
      tagline:
        'Turns dense blood and hormone lab reports into clear, panic-free English right in the browser.',
      problem:
        'Medical lab reports are full of cryptic ranges and clinical jargon that leave patients panicking and Googling symptoms unnecessarily.',
      approach:
        'Built a browser-based parser that extracts biomarker tables directly from PDFs and scanned images using client-side OCR, scoring values against clinical reference standards without uploading patient data to external servers.',
      decisions: [
        {
          title: 'Client-side processing',
          body: 'Healthcare data is sensitive. Running OCR and parsing directly in the browser ensures patient lab files never leave their machine.',
        },
        {
          title: 'Dual OCR & text parser',
          body: 'Different labs export PDFs differently. If digital text extraction fails on scanned receipts, it falls back to OCR automatically.',
        },
        {
          title: 'Plain English explanations',
          body: 'Instead of just showing red flags, the app explains what each marker actually means in simple terms.',
        },
      ],
      outcome:
        'Live on the web, parsing multi-page hormone and metabolic reports in seconds with zero backend storage requirements.',
    },
  },
  {
    title: 'Caliber',
    year: '2026',
    slug: 'caliber',
    status: 'LIVE',
    builtBecause:
      'I wanted to see if an LLM could screen resumes consistently without hallucinating arbitrary hiring decisions.',
    description:
      'An AI resume screener that scores CVs against job descriptions with structured rubric reasoning.',
    tech: ['React', 'TypeScript', 'Supabase', 'Gemini'],
    href: 'https://github.com/RIxiV1/Caliber',
    liveUrl: 'https://caliberio.lovable.app',
    image: '/projects/caliber.png',
    caseStudy: {
      tagline:
        'Upload a resume and a job description, get a score and some reasoning back. Built to see if an LLM could actually do a recruiter’s first pass reliably.',
      problem:
        'The first pass of reading a resume is mostly checking qualifications, experience, and domain skills. I wanted to see if LLMs could evaluate candidates with structured rubrics rather than generic vibe checks.',
      approach:
        'Rebuilt from scratch with React and Supabase. It extracts text from PDFs, evaluates key criteria against the JD via Gemini, and stores candidate scorecards behind Postgres Row-Level Security.',
      decisions: [
        {
          title: 'Dropping n8n webhooks',
          body: 'The original prototype relied on third-party webhooks that expired. Rebuilding with custom serverless functions made it fast and reliable.',
        },
        {
          title: 'Database isolation',
          body: 'Implemented Row Level Security in Postgres so candidate resumes and scores are strictly protected.',
        },
        {
          title: 'Benchmarking consistency',
          body: 'Evaluated against a test set of 12 labeled CVs to fine-tune the prompt rubric, achieving high agreement with human screening.',
        },
      ],
      outcome:
        'Live app with a candidate dashboard, rubric scoring, and structured feedback.',
    },
  },
  {
    title: 'SubSentry',
    year: '2025',
    slug: 'subsentry',
    status: 'LIVE',
    builtBecause:
      'I wanted a subscription tracker that respects privacy instead of asking for raw bank credentials.',
    description:
      'A clean subscription tracker and budget management app with PostgreSQL Row-Level Security.',
    tech: ['React', 'TypeScript', 'Supabase', 'PostgreSQL'],
    href: 'https://github.com/RIxiV1/SubSentry',
    liveUrl: 'https://ssubsentry.lovable.app',
    image: '/projects/subsentry.png',
    caseStudy: {
      tagline:
        'A subscription tracker that never asks for your bank login and makes expense tracking feel stress-free.',
      problem:
        'Every finance app demands bank credentials to scrape transactions. I wanted a simple tool for people who prefer manually logging subscriptions without handing over account access.',
      approach:
        'Built with React and Supabase, locking down user data with PostgreSQL RLS and keeping the UI fast on mobile.',
      decisions: [
        {
          title: 'Zero bank integration',
          body: 'Strictly offline/manual inputs to ensure zero financial credential exposure.',
        },
        {
          title: 'Data isolation with RLS',
          body: "Every user row is locked down at the database level so one user can't read another user's data.",
        },
        {
          title: 'Cancel feedback',
          body: 'Added small confirmation feedback when canceling subscriptions so tracking expenses feels less like a chore.',
        },
      ],
      outcome:
        "Live on the web, tracking recurring subscriptions manually without touching anyone's bank account.",
    },
  },
]

export const siteConfig = {
  name: 'Shaik Mohammed Suhaib',
  role: 'I build stuff',
  focus: 'Web, AI, and figuring things out',
  location: 'Chennai, India',
  email: 'shaiksuhaib360@gmail.com',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://shaiksuhaibdev.vercel.app',
  status: 'Open to internships & job opportunities',

  resumeUrl: '/Shaik_Mohammed_Suhaib_Resume.pdf',

  bio: [
    "I'm an IT student in Chennai. I mostly build things because something annoyed me and I wanted it to stop.",
    'I learn by making things. Usually I break them, spend a few hours figuring out why, and then fix them. I like messing with Linux, web dev, and AI.',
    "I don't know everything, but I'm pretty good at figuring it out.",
  ],

  socials: [
    {
      icon: Github,
      href: 'https://github.com/RIxiV1',
      label: 'GitHub',
      handle: '@RIxiV1',
    },
    {
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/shaiksuhaib',
      label: 'LinkedIn',
      handle: 'in/shaiksuhaib',
    },
    {
      icon: Medium,
      href: 'https://medium.com/@shaiksuhaib360',
      label: 'Medium',
      handle: '@shaiksuhaib360',
    },
  ],

  navLinks: [
    { name: 'Overview', href: '/' },
    { name: 'Projects', href: '/projects' },
    { name: 'Journey', href: '/journey' },
    { name: 'Stack', href: '/stack' },
    { name: 'Contact', href: '/contact' },
  ],

  stackCategories: [
    {
      name: 'Languages & Core',
      description: 'Languages I use day to day.',
      items: [
        {
          name: 'TypeScript',
          role: 'Typed React components, API routes, and config',
        },
        {
          name: 'JavaScript (ES6+)',
          role: 'Browser extensions, DOM scripting, and tooling',
        },
        {
          name: 'Python',
          role: 'Scripting, automation, and AI experiments',
        },
        {
          name: 'Bash / Shell',
          role: 'Linux scripts, server setup, and quick automation',
        },
        {
          name: 'SQL (PostgreSQL)',
          role: 'Queries, schemas, and Row-Level Security',
        },
      ],
    },
    {
      name: 'Frontend & Frameworks',
      description: 'Frameworks and styling for the web.',
      items: [
        { name: 'React', role: 'Components and client state' },
        {
          name: 'Next.js 16 (App Router)',
          role: 'App Router, server components, static generation',
        },
        {
          name: 'Tailwind CSS',
          role: 'Layout, responsive styling, dark/light themes',
        },
        {
          name: 'Motion (Framer)',
          role: 'Page transitions and scroll animations',
        },
        {
          name: 'Web Extensions (Manifest V3)',
          role: 'Shadow DOM isolation and background service workers',
        },
      ],
    },
    {
      name: 'Backend & Infrastructure',
      description: 'Databases, auth, and backend tooling.',
      items: [
        {
          name: 'Supabase',
          role: 'Auth, Edge functions, and Postgres hosting',
        },
        {
          name: 'PostgreSQL & RLS',
          role: 'Row-level data isolation in Postgres',
        },
        { name: 'Node.js', role: 'Backend APIs and serverless routes' },
        {
          name: 'MongoDB',
          role: 'Document storage for log parsing experiments',
        },
      ],
    },
    {
      name: 'AI & Machine Learning Tooling',
      description: 'LLM APIs, local models, and OCR.',
      items: [
        {
          name: 'Gemini API',
          role: 'Structured rubric evaluation, resume scoring, extraction',
        },
        {
          name: 'Ollama & Local LLMs',
          role: 'Running models locally for testing and offline parsing',
        },
        {
          name: 'Tesseract.js OCR',
          role: 'Browser-based optical character recognition for scanned PDFs',
        },
        {
          name: 'LangChain / n8n',
          role: 'Prompt workflows and webhook automation',
        },
      ],
    },
    {
      name: 'System & Workflow',
      description: 'OS, version control, and daily tools.',
      items: [
        {
          name: 'Linux / Arch',
          role: 'Daily OS for dev work and tinkering',
        },
        {
          name: 'Git & GitHub',
          role: 'Version control and hosting project repos',
        },
        { name: 'Figma', role: 'Quick wireframes and UI mockups' },
        {
          name: 'Postman & Insomnia',
          role: 'API testing and payload debugging',
        },
      ],
    },
  ],

  projects: allProjects.filter((p) => !p.hidden),

  experience: [
    {
      role: 'Product & Development Intern',
      org: 'ForMen Digital Clinic — Remote',
      period: 'Mar 2026 — Jul 2026',
      description:
        "Worked on a tool that parses men's health blood reports and explains the numbers in plain English so patients aren't left guessing.",
      actions: [
        'Figured out what patients actually struggled with before writing code',
        'Helped write the PRD to scope the first version',
        'Designed the upload flow and result breakdown UI',
        'Built the PDF parsing and OCR flow in the browser',
        'Tested against messy real-world lab PDFs and fixed edge cases',
      ],
    },
    {
      role: 'Certificate Program — Product Management & Agentic AI',
      org: 'IIT Patna × Masai (Vishlesan i-Hub Foundation)',
      period: 'Apr 2025 — Oct 2025',
      description:
        'A six-month program where we researched an idea and shipped an MVP. I spent most of my time setting up AI agent workflows with n8n and LLMs.',
    },
    {
      role: 'NPTEL Elite Certification — Big Data Computing',
      org: 'SWAYAM–NPTEL · IIT Kanpur',
      period: 'Completed Oct 2025',
      description:
        'A course where I learned the basics of distributed processing and how large-scale data systems actually work.',
    },
  ] as Array<{
    role: string
    org: string
    period: string
    description: string
    actions?: string[]
  }>,

  education: {
    degree: 'B.Tech, Information Technology',
    school: 'Vel Tech High Tech Engineering College, Chennai',
    period: 'Jun 2024 — May 2028 (Expected)',
  },

  metadata: {
    description:
      'My personal site. I build stuff, try to figure things out, and occasionally write code that works.',
  },
}
