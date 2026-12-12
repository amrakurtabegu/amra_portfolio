export type Motif =
  | 'web' | 'nlp' | 'globe' | 'chip' | 'db' | 'dash' | 'image' | 'hospital'
  | 'filters' | 'sensor' | 'lock' | 'turing' | 'game' | 'health'

export type ProjectCategory = 'AI & Vision' | 'Web & Backend' | 'Databases' | 'Embedded' | 'Desktop (C#)' | 'Data'

export interface Project {
  id: string
  title: string
  tech: string[]
  description: string
  /** Real repository URL, or null when the exact URL has not been supplied. */
  repo: string | null
  motif: Motif
  categories: ProjectCategory[]
  featured?: boolean
}

const GH = 'https://github.com/amrakurtabegu'

export const PROJECTS: Project[] = [
  {
    id: 'earthquake',
    title: '3D Earthquake Risk Analysis Platform',
    tech: ['Python', 'FastAPI', 'Three.js', 'MapLibre GL JS', 'GIS', 'GeoJSON'],
    description:
      'An interactive 3D web platform for earthquake risk visualization and geographical analysis using GIS data and 3D simulations.',
    repo: `${GH}/3D_Earthquake`,
    motif: 'globe',
    categories: ['Web & Backend', 'Data'],
    featured: true,
  },
  {
    id: 'text-analyzer',
    title: 'Smart Text Analyzer',
    tech: ['Python', 'Flask', 'Azure AI Language', 'NLP', 'HTML', 'CSS', 'JavaScript'],
    description:
      'A cloud-based intelligent text analysis application using Azure AI Language services. Provides sentiment analysis, language detection, key phrase extraction, and named entity recognition.',
    repo: `${GH}/Smart-Text-Analyzer`,
    motif: 'nlp',
    categories: ['AI & Vision', 'Web & Backend'],
  },
  {
    id: 'bag-classification',
    title: 'Bag Image Classification & Data Mining',
    tech: ['Python', 'Data Mining', 'Machine Learning', 'Web Scraping', 'kNN', 'Logistic Regression', 'Naive Bayes'],
    description:
      'An image classification project for e-commerce bag images using web scraping, data mining, feature extraction, and machine learning algorithms.',
    repo: `${GH}/BagImageClassification-Data-Mining`,
    motif: 'image',
    categories: ['AI & Vision', 'Data'],
  },
  {
    id: 'embedded',
    title: 'Embedded System Examples',
    tech: ['C', 'STM32', 'STM32CubeIDE', 'HAL'],
    description:
      'Embedded programming examples and hardware driver implementations for STM32 microcontrollers, including GPIO, UART, ADC, and timer peripherals.',
    repo: `${GH}/Embedded-System-Examples`,
    motif: 'chip',
    categories: ['Embedded'],
  },
  {
    id: 'mezuniyet',
    title: 'Mezuniyet Otomasyonu',
    tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    description:
      'A graduation management and automation system designed to digitize university graduation processes, student records, and administrative workflows.',
    repo: `${GH}/mezuniyet-otomasyonu`,
    motif: 'web',
    categories: ['Web & Backend', 'Databases'],
  },
  {
    id: 'eczane',
    title: 'Eczane Otomasyonu',
    tech: ['Oracle SQL', 'PL/SQL', 'Database Design'],
    description:
      'A pharmacy management and automation system with relational database architecture, medication and prescription tracking, stored procedures, functions, and triggers.',
    repo: `${GH}/Eczane-Otomasyonu-PLSQL`,
    motif: 'db',
    categories: ['Databases'],
  },
  {
    id: 'telecom',
    title: 'Telecom Analytics Dashboard',
    tech: ['Python', 'Streamlit', 'Data Analytics'],
    description: 'An interactive analytics dashboard designed to explore and visualize telecommunications data.',
    repo: `${GH}/telecom-analytics-dashboard`,
    motif: 'dash',
    categories: ['Data', 'Web & Backend'],
  },
  {
    id: 'hospital',
    title: 'Hospital Management System',
    tech: ['C#', '.NET', 'Windows Forms', 'ADO.NET', 'SQL'],
    description: 'A desktop hospital management application supporting patient records, clinic management, and user authorization.',
    repo: `${GH}/HospitalManagementSystem_CSharp`,
    motif: 'hospital',
    categories: ['Desktop (C#)', 'Databases'],
  },
  {
    id: 'image-processing',
    title: 'Image Processing App',
    tech: ['C#', '.NET', 'Digital Image Processing'],
    description: 'A digital image processing application implementing arithmetic operations, spatial filters, and pixel transformation algorithms.',
    repo: `${GH}/ImageProcessing_App_CSharp`,
    motif: 'filters',
    categories: ['AI & Vision', 'Desktop (C#)'],
  },
  {
    id: 'arduino',
    title: 'Arduino Height Measurement System',
    tech: ['Arduino', 'C++', 'Embedded Systems'],
    description: 'An embedded measurement system developed using Arduino.',
    repo: `${GH}/Arduino-height-measurement-system`,
    motif: 'sensor',
    categories: ['Embedded'],
  },
  {
    id: 'decrypto',
    title: 'Decrypto',
    tech: ['C#'],
    description: 'A C# software development project.',
    repo: `${GH}/Decrypto`,
    motif: 'lock',
    categories: ['Desktop (C#)'],
  },
  {
    id: 'turing',
    title: 'Turing Lab',
    tech: ['Python', 'Computer Science', 'Turing Machine Simulation'],
    description: 'A Python-based Turing Machine simulation project.',
    repo: `${GH}/turinglab-amrakurtabegu`,
    motif: 'turing',
    categories: ['Data'],
  },
  {
    id: 'math-game',
    title: 'Math Game',
    tech: ['C#'],
    description: 'A math game developed in C#.',
    repo: null,
    motif: 'game',
    categories: ['Desktop (C#)'],
  },
  {
    id: 'memory-game',
    title: 'Memory Game',
    tech: ['C#', 'Windows Forms'],
    description: 'A memory game built with C# Windows Forms.',
    repo: null,
    motif: 'game',
    categories: ['Desktop (C#)'],
  },
  {
    id: 'health-analytics',
    title: 'Large-Scale Health Data Analytics',
    tech: ['Python', 'Jupyter Notebook'],
    description: 'A health data analytics project written in Python using Jupyter Notebook.',
    repo: null,
    motif: 'health',
    categories: ['Data', 'AI & Vision'],
  },
]

export const CATEGORIES: ('All' | ProjectCategory)[] = [
  'All', 'AI & Vision', 'Web & Backend', 'Databases', 'Embedded', 'Desktop (C#)', 'Data',
]

export const SKILL_GROUPS = [
  {
    id: 'lang',
    title: 'Programming Languages',
    color: '#7aa2ff',
    items: ['Python', 'C#', 'SQL', 'PL/SQL', 'Java', 'JavaScript', 'HTML', 'CSS', 'Assembly'],
  },
  {
    id: 'ai',
    title: 'AI & Computer Vision',
    color: '#a78bfa',
    items: ['Artificial Intelligence', 'Deep Learning', 'Computer Vision', 'YOLO', 'OpenCV', 'Image Processing', 'Machine Learning'],
  },
  {
    id: 'backend',
    title: 'Backend & Development',
    color: '#22d3ee',
    items: ['FastAPI', 'Flask', 'Streamlit', 'PHP', 'React', 'REST APIs'],
  },
  {
    id: 'db',
    title: 'Databases',
    color: '#60a5fa',
    items: ['Oracle', 'MySQL', 'MariaDB', 'Relational Database Design'],
  },
  {
    id: 'embedded',
    title: 'Embedded Systems',
    color: '#c4b5fd',
    items: ['STM32', 'Arduino', 'C', 'GPIO', 'UART', 'ADC', 'Timers', 'STM32CubeIDE', 'HAL Drivers'],
  },
  {
    id: 'tools',
    title: 'Tools',
    color: '#67e8f9',
    items: ['Git', 'GitHub', 'VS Code', 'Visual Studio', 'Oracle SQL Developer'],
  },
]

export const EXPERIENCE = [
  {
    company: 'ONE Albania',
    role: 'Database & Software Intern',
    period: 'August 2026',
    points: [
      'Designed relational database structures and SQL queries for operational data management.',
      'Automated data analysis, filtering, and reporting workflows using Python.',
      'Worked on improving data organization and operational efficiency.',
    ],
  },
  {
    company: 'Albtelecom',
    role: 'Web Development Intern',
    period: 'Summer 2025',
    points: [
      'Participated in web interface optimization.',
      'Worked on UX/UI improvements.',
      'Contributed to interactive web interface development.',
    ],
  },
  {
    company: 'Logistics Company',
    role: 'Remote Data Management',
    period: '2025 – Present',
    points: [
      'Managed vehicle fleet data.',
      'Organized operational documents.',
      'Maintained logistics records in spreadsheets and database environments.',
    ],
  },
  {
    company: 'Celular SIDI',
    role: 'Technical Service & Hardware Assistant',
    period: '2021 – 2022',
    points: [
      'Diagnosed hardware problems.',
      'Replaced hardware components.',
      'Performed device formatting and software troubleshooting.',
    ],
  },
]

export const CERTIFICATIONS = [
  { title: 'PL/SQL & Oracle Database Programming', issuer: 'BTK Akademi', date: 'January 2026' },
  { title: 'Talent Coders Training and Certificate', issuer: '', date: 'March 2025' },
  {
    title: 'International Technology and Innovation Student Symposium',
    issuer: 'Participation Certificate',
    date: 'December 2023',
  },
  { title: 'European Informatics Passport', issuer: '', date: 'January 2022' },
]

export const LANGUAGES = [
  { name: 'Albanian', level: 'Native', hello: 'Përshëndetje', lang: 'sq', rtl: false },
  { name: 'Turkish', level: 'Advanced', hello: 'Merhaba', lang: 'tr', rtl: false },
  { name: 'English', level: 'Advanced', hello: 'Hello', lang: 'en', rtl: false },
  { name: 'Italian', level: 'Beginner', hello: 'Ciao', lang: 'it', rtl: false },
  { name: 'Arabic', level: 'Beginner', hello: 'مرحبا', lang: 'ar', rtl: true },
]
