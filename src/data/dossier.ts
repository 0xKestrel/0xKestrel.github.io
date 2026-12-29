/* ==========================================================================
   0xKestrel.github.io — Level 1 Dossier Data (Single-File Maintenance)
   Edit entries below to add qualifications, projects, skills, or activities.
   No layout or component code changes required.
   ========================================================================== */

export interface QuickLink {
  label: string;
  href: string;
  external?: boolean;
  /** Set to false to hide a planned slot (e.g. LinkedIn) until ready */
  enabled?: boolean;
}

export interface EducationEntry {
  credential: string;
  institutionOrBoard: string;
  period: string;
  headlineMetric: string;
  breakdown?: string[];
  /** Subtle tint key for organic pulse blocks */
  tint: 'mineral' | 'sage' | 'vellum';
}

export interface ProjectEntry {
  title: string;
  year: string;
  status?: string;
  flagship?: boolean;
  stack: string[];
  summary: string;
  highlights?: string[];
  repoUrl?: string;
  /** Future Level 2 Technical Brief slug */
  briefSlug?: string;
}

export interface CapabilityGroup {
  category: string;
  items: {
    name: string;
    context?: string;
  }[];
}

export interface ActivityEntry {
  /** Shown on the LEFT so readers scan the type of experience first */
  category: string;
  title: string;
  /** Shown on the RIGHT as year */
  period: string;
  roleOrLocation?: string;
  /** Verified award or credential badge */
  credential?: string;
  /** Single crisp, CV-grade line (no application essays) */
  summary: string;
  highlights?: string[];
  /** Marks dual-entry items (e.g. NASA Space Apps) that bridge to deeper levels */
  dualEntry?: boolean;
}

export const dossierData = {
  identity: {
    handle: '0xKestrel',
    githubUrl: 'https://github.com/0xKestrel',
    displayName: 'Pradyuman Yadav',
    role: 'C++ & Python Systems Builder · Bathinda, India',
    tagline:
      'Incoming CS undergraduate (Fall 2027) building from-scratch systems software in modern C++20/23 and local-first AI tooling in Python.',
    email: 'pradyuman098+github@gmail.com',
    emailSubject: 'Hello from 0xKestrel.github.io',
  },

  /**
   * Quick links in the masthead.
   * Enable LinkedIn when ready by setting enabled: true and adding your URL.
   */
  quickLinks: [
    {
      label: 'GitHub',
      href: 'https://github.com/0xKestrel',
      external: true,
      enabled: true,
    },
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/your-handle',
      external: true,
      enabled: false, // Modular slot: flip to true when ready
    },
  ] satisfies QuickLink[],

  /**
   * 01 // Education & Standardized Testing
   */
  education: [
    {
      credential: 'Standardized Testing',
      institutionOrBoard: 'International CS Admissions',
      period: 'Nov – Dec 2026',
      headlineMetric: 'SAT 1350 · IELTS 7.0',
      breakdown: [
        'SAT Math: 750 / 800',
        'SAT English: 600 / 800',
        'IELTS Academic: Band 7.0',
      ],
      tint: 'mineral',
    },
    {
      credential: 'Senior Secondary (Class 12)',
      institutionOrBoard: 'Police Public School, Bathinda',
      period: '2024 – 2026',
      headlineMetric: '78.8% · JEE Main 94.14 %ile',
      breakdown: [
        'JEE Physics: 98.41 %ile',
        'JEE Mathematics: 94.88 %ile',
      ],
      tint: 'sage',
    },
    {
      credential: 'Secondary (Class 10)',
      institutionOrBoard: "St. Joseph's Convent School, Bathinda",
      period: 'Class 10 Board · 2024',
      headlineMetric: '87.8% (CBSE)',
      breakdown: [
        'Core Sciences & Mathematics',
        'NCC Cert "A" (Grade A) · MUN Delegate',
      ],
      tint: 'vellum',
    },
  ] satisfies EducationEntry[],
  /**
   * 02 // Technical Projects
   */
  featuredProjectsCount: 5,
  projects: [
    {
      title: 'Archibald — Local-First Reel Archivist',
      year: '2026',
      status: 'In Progress (v0.2)',
      flagship: true,
      stack: ['Python 3.12', 'SQLite', 'FFmpeg', 'faster-whisper', 'Ollama', 'Pydantic'],
      summary:
        ' ',
      highlights: [
        '  ',
      ],
      repoUrl: 'https://github.com/0xKestrel/Archibald',
    },
    {
      title: 'Crew Health Companion',
      year: 'Nov 2026',
      status: 'Galactic Problem Solver',
      flagship: true,
      stack: ['HTML / JS', 'Python', 'SQLite', 'NASA Space Apps'],
      summary:
        ' ',
      highlights: [
        '  ',
      ],
      repoUrl: 'https://github.com/0xKestrel/CrewHeath',
    },
    {
      title: 'Sliding Window Log Rate Limiter',
      year: '2025–2026',
      status: 'Completed',
      flagship: false,
      stack: ['C++20', 'STL', 'Unit Testing'],
      summary:
        ' ',
      highlights: [
        '  ',
      ],
      repoUrl: 'https://github.com/0xKestrel/LearningCpp/tree/main/projects/Sliding_Window_Rate_Limiter',
    },
    {
      title: 'MarkCLI — Manual-Memory Note Vault',
      year: '2025',
      status: 'Completed',
      flagship: false,
      stack: ['C++23', 'Manual Memory', 'File I/O'],
      summary:
        ' ',
      repoUrl: 'https://github.com/0xKestrel/LearningCpp/tree/main/projects/Markdown_Note_Taking_CLI',
    },
    {
      title: 'Matrix & Physics Simulation Engine',
      year: '2026',
      status: 'Phase 1 (Matrix Core)',
      flagship: false,
      stack: ['C++20/23', 'Linear Algebra', 'Const Correctness'],
      summary:
        ' ',
      repoUrl: 'https://github.com/0xKestrel/LearningCpp/tree/phase1-matrix/projects/Matrix_Physics_Engine',
    },
    {
      title: 'LearningCpp & Systems Architecture',
      year: 'Ongoing',
      status: 'Public Log',
      flagship: false,
      stack: ['C++', 'Linux', 'VirtualBox', 'BIOS'],
      summary:
        ' ',
      repoUrl: 'https://github.com/0xKestrel/LearningCpp',
    },
  ] satisfies ProjectEntry[],

  /**
   * 03 // Capability Matrix
   */

  capabilities: [
    {
      category: 'Programming',
      items: [
        { name: 'C++ (C++20 / C++23)', context: 'STL, manual heap allocation, operator overloading' },
        { name: 'Python 3.12+ & SQL', context: 'Local pipelines, deterministic validation' },
        { name: 'HTML / CSS / JS', context: 'Static web & hackathon prototypes' },
      ],
    },
    {
      category: 'Local AI & Media',
      items: [
        { name: 'Ollama & faster-whisper', context: 'Local LLMs & int8 CPU inference' },
        { name: 'SQLite & Pydantic', context: 'Checkpointed state & schema validation' },
        { name: 'FFmpeg & OpenCV', context: 'Media processing & frame inspection' },
      ],
    },
    {
      category: 'Systems & Hardware',
      items: [
        { name: 'Linux & Windows 11', context: 'Dual-boot, VirtualBox, PowerShell, CLI' },
        { name: 'Git & GCC / MinGW', context: 'Branching, versioning, build toolchains' },
        { name: 'Hardware Diagnostics', context: 'PC assembly, BIOS tuning, upgrades' },
      ],
    },
    {
      category: 'Leadership & Craft',
      items: [
        { name: 'Analytical Research', context: 'Policy briefs & technical writing' },
        { name: 'Public Speaking', context: 'MUN Security Council & parliamentary debate' },
        { name: 'Field Coordination', context: 'NCC expedition & 2-Day hackathons' },
      ],
    },
  ] satisfies CapabilityGroup[],

  /**
   * 04 // Leadership & Extracurriculars (Concise, CV-grade entries)
   * Left-to-right scan: Category (Left) -> Name, Role & 1-line Summary (Center) -> Year (Right).
   */
  featuredActivitiesCount: 5,
  activities: [
    {
      category: 'Hackathon',
      title: 'NASA Space Apps Challenge',
      period: '2026',
      roleOrLocation: 'Team of 3 · Chandigarh University',
      credential: 'Galactic Problem Solver',
      summary:
        ' ',
      dualEntry: true,
    },
    {
      category: 'MUN',
      title: 'SXMUN — Salvage 8th Edition',
      period: '2024',
      roleOrLocation: 'Delegate, Trinidad & Tobago (UNSC)',
      summary:
        ' ',
    },
    {
      category: 'MUN',
      title: 'Solaris SDG Summit',
      period: '2023',
      roleOrLocation: 'Delegate, Malaysia (UNGA)',
      summary:
        ' ',
    },
    {
      category: 'Debate',
      title: 'Solaris SDG Summit — The Great Debate',
      period: '2023',
      roleOrLocation: 'Participant',
      summary:
        ' ',
    },
    {
      category: 'NCC',
      title: 'All India Trekking Expedition',
      period: '2023',
      roleOrLocation: 'Cadet · Uttarakhand',
      credential: "Cert 'A' · Grade 'A'",
      summary:
        ' ',
    },
] satisfies ActivityEntry[],
      

};
