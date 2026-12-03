// Single source of truth for everything shown on the site.
// Update this file when your role, projects or skills change.

export const site = {
  url: 'https://portfolio-jk-xi.vercel.app',
  name: 'Jared King',
  title: 'Jared King | Data, Software & Systems',
  description:
    'Jared King builds data tools, software and systems: a 13,000-line Python analytics app, explainable machine learning, CRM portals and web apps. M.S. in MIS. U.S. Navy veteran.',
  headline: 'Data, software & systems builder',
  role: 'Enrollment Management Data Analyst',
  employer: 'Lamar University',
  location: 'Vidor, TX',
  email: 'king.jared.n@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jarednking/',
  github: 'https://github.com/King3000-data',
  resume: '/Jared_King_Resume.pdf',
};

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const heroWords = ['data pipelines', 'working software', 'predictive models', 'CRM portals', 'web apps'];

export const focusAreas = [
  {
    title: 'Data & analytics',
    body: 'Retention and enrollment reporting, SQL, Power BI and Tableau dashboards, forecasting and statistics.',
    icon: 'chart',
  },
  {
    title: 'Software engineering',
    body: 'A 13,000-line Python application with 570+ automated tests, checksummed outputs and a 15× speedup.',
    icon: 'code',
  },
  {
    title: 'Machine learning',
    body: 'Explainable logistic regression from scratch in NumPy, with cross-validation, calibration and fairness checks.',
    icon: 'spark',
  },
  {
    title: 'Systems & CRM',
    body: 'Led the technical build of a Slate CRM: requirements, portals, scheduling workflows and record identity.',
    icon: 'layers',
  },
  {
    title: 'Web development',
    body: 'React, Next.js and Tailwind CSS, from full-stack commerce apps to this site.',
    icon: 'globe',
  },
  {
    title: 'Automation',
    body: 'Python, PowerShell and Playwright to remove manual steps, plus SQL alerts that keep teams on schedule.',
    icon: 'bolt',
  },
];

export const stats = [
  { value: 3, suffix: '+', label: 'Years in analytics & reporting' },
  { value: 13000, suffix: '+', label: 'Lines of Python in Data Workbench' },
  { value: 570, suffix: '+', label: 'Automated tests behind it' },
  { value: 15, suffix: '×', label: 'Faster cleaning on 200K-row runs' },
];

export const about = {
  paragraphs: [
    "I build things with data and code. By title I'm a data analyst on Lamar University's Student Success team, but the work spans analytics, software engineering, machine learning and systems implementation.",
    "Most of that work runs through Data Workbench, a Python application I designed and built myself. It cleans and joins messy Excel and CSV files, runs SQL with DuckDB, and fits an explainable model that flags at-risk students. I also led the technical build of our Slate Student Success CRM, from stakeholder requirements to working portals.",
    'Before analytics, I served four years in the U.S. Navy as an Aviation Boatswain’s Mate (Fuels). That is where I learned to test against a spec, train a team and stay calm when the clock is running. Outside work, I write small Python games for my kids.',
  ],
  highlights: [
    'M.S. in Management Information Systems',
    'B.B.A. in MIS, Magna Cum Laude',
    'U.S. Navy veteran, 2014 to 2018',
    'Based in Southeast Texas',
  ],
};

export const experience = [
  {
    role: 'Enrollment Management Data Analyst, Student Success',
    org: 'Lamar University',
    place: 'Beaumont, TX',
    period: 'January 2024 – Present',
    current: true,
    points: [
      'Build enrollment and retention reports that combine term enrollment, degree and academic standing data to track retention and GPA trends across terms.',
      'Automate data cleaning, ID normalization and report updates with Data Workbench, a Python tool I built.',
      'Led technical development of the Slate Student Success CRM implementation, turning stakeholder requirements into portals for student search, check-in, appointment queues and advising notes.',
      'Designed scheduling workflows with calendar routing and duplicate-appointment controls, and resolved record identity issues.',
      'Wrote SQL queries, reports and automated alerts that support daily advising operations and staff follow-up.',
    ],
    tags: ['Python', 'SQL', 'Slate CRM', 'Power BI', 'Argos'],
  },
  {
    role: 'Aviation Boatswain’s Mate, Fuels (ABF), Petty Officer Third Class',
    org: 'United States Navy',
    place: 'Bremerton, WA',
    period: 'November 2014 – November 2018',
    points: [
      'Tested fuel samples for quality, including FSII additive levels, and logged results against specification limits.',
      'Ran operational tests and maintenance on fueling equipment, troubleshooting faults to keep it mission-ready.',
      'Trained sailors on fueling, safety and emergency response procedures, and helped write training guides.',
      'Coordinated with flight crews and maintenance teams during time-critical refueling, including hot refueling.',
    ],
    tags: ['Quality control', 'Training', 'Operations'],
  },
];

export const featuredProject = {
  name: 'Data Workbench',
  tagline: 'A local analytics app that replaced a pile of one-off scripts.',
  summary:
    'Built for real university retention reporting: clean, join, visualize and model Excel and CSV data in one place, with results verified against the original scripts.',
  stack: ['Python', 'pandas', 'NumPy', 'DuckDB', 'JavaScript'],
  // Add { label: 'Code', href: 'https://github.com/...' } once the public demo repo exists.
  links: [],
  pipeline: [
    { label: 'Ingest', detail: 'Excel & CSV' },
    { label: 'Clean', detail: 'Types, IDs, dates' },
    { label: 'Query', detail: 'DuckDB SQL' },
    { label: 'Model', detail: 'Logistic regression' },
    { label: 'Report', detail: 'Dashboards, Excel, PDF' },
  ],
  points: [
    'Explainable machine learning written from scratch in NumPy: regularized logistic regression with 5-fold cross-validation, AUC, calibration, leakage detection and fairness checks across groups.',
    'Automatic cleaning that detects column types from values, standardizes names, IDs, emails, phones and dates, and fills gaps from related files.',
    'DuckDB SQL, interactive charts and dashboards, forecasting, at-risk group alerts, and Excel and PDF reports.',
    'Integrated into the enrollment and retention reporting process, with SHA-256 checksums and comparison tests confirming results match the original scripts.',
  ],
  speed: { beforeSeconds: 180, afterSeconds: 12, rows: '200,000' },
  metrics: [
    { value: '13K+', label: 'lines of Python' },
    { value: '570+', label: 'automated tests' },
    { value: '5-fold', label: 'cross-validation' },
  ],
};

export const projects = [
  {
    name: 'RFM Customer Segmentation',
    kind: 'Business analysis',
    summary:
      'Segments customers by Recency, Frequency and Monetary value to find who to retain, re-engage or reward. Analysis and every visualization done in Python.',
    visual: 'rfm',
    finding: 'Three customer segments from Elbow, Silhouette and DBSCAN checks, each with its own retention play.',
    stack: ['Python', 'pandas', 'Segmentation'],
    links: [
      { label: 'Read the analysis', href: '/docs/rfm-customer-segmentation.pdf' },
      { label: 'Code', href: 'https://github.com/King3000-data/RFM-Customer-Segmentation-Model' },
    ],
  },
  {
    name: 'COVID-19 Mortality Variations',
    kind: 'Data analysis',
    summary:
      'How COVID-19 mortality varied by underlying condition and age group, cleaned in Excel and Python and visualized in Tableau.',
    visual: 'covid',
    finding: 'Age drives mortality (ANOVA F = 27.7, p < 0.001). Flu and pneumonia appear in 83% of respiratory-linked deaths, and deaths peaked in 2021.',
    stack: ['Excel', 'Python', 'Tableau'],
    links: [
      {
        label: 'Live dashboard',
        href: 'https://public.tableau.com/views/ExploringVariationsinCOVID-19MortalityAnAnalysisofUnderlyingConditionsandAgeGroups/ExploringVariationsinCOVID-19MortalityAnAnalysisofUnderlyingConditionsandAgeGroups',
      },
      { label: 'Read the analysis', href: '/docs/covid-19-mortality-analysis.pdf' },
      { label: 'Code', href: 'https://github.com/King3000-data/Exploring-Variations-in-COVID-19-Project' },
    ],
  },
  {
    name: 'U.S. Death Data, 1999–2016',
    kind: 'Data visualization',
    summary:
      'Seventeen years of U.S. mortality data explored by cause, state and trend in an interactive Tableau dashboard.',
    visual: 'deaths',
    finding: 'Heart disease (11.6M) and cancer (10.2M) dwarf every other cause, and totals rose in all four of the largest states.',
    stack: ['Tableau', 'Excel'],
    links: [
      { label: 'Live dashboard', href: 'https://public.tableau.com/shared/6GBSDRTMG' },
      { label: 'Read the analysis', href: '/docs/us-death-data-1999-2016.pdf' },
    ],
  },
  {
    name: 'Slate Student Success Portals',
    kind: 'Systems implementation',
    summary:
      'Led the technical build of a university CRM rollout: student search, check-in, appointment queues and advising notes, plus scheduling with calendar routing and duplicate-appointment controls.',
    visual: 'crm',
    finding: 'Turned advisor requirements into portals used for daily advising, with duplicate-appointment controls built in.',
    stack: ['Slate CRM', 'Liquid', 'SQL', 'JavaScript'],
    links: [],
    note: 'Internal university system, so no public link.',
  },
  {
    name: 'Multi-Store E-Commerce Platform',
    kind: 'Full-stack application',
    summary:
      'An admin dashboard and CMS that runs several storefronts, with sales and revenue charts, Stripe checkout and Clerk authentication.',
    image: '/images/project-ecommerce-store.webp',
    imageUrl: 'ecommerce-store-jk.vercel.app',
    finding: 'One admin runs many storefronts, each with auto-generated API routes, billboards, filters and Stripe webhooks.',
    stack: ['Next.js', 'React', 'Prisma', 'MySQL', 'Stripe'],
    links: [
      { label: 'Live admin', href: 'https://ecommerce-admin-project.vercel.app/' },
      { label: 'Live store', href: 'https://ecommerce-store-jk.vercel.app/' },
      { label: 'Code', href: 'https://github.com/King3000-data/ecommerce-admin' },
    ],
  },
  {
    name: 'This Portfolio',
    kind: 'Front-end',
    summary:
      'Designed and built from scratch: responsive on every screen, animated with Motion, respects reduced-motion settings and loads fast.',
    visual: 'web',
    finding: 'One content file drives every section, so updating the site never means touching components.',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Motion'],
    links: [{ label: 'Code', href: 'https://github.com/King3000-data/portfolio-jk' }],
  },
];

export const skills = [
  {
    group: 'Languages',
    items: ['Python', 'SQL', 'R', 'JavaScript', 'C++', 'HTML', 'CSS', 'Liquid', 'PowerShell'],
  },
  {
    group: 'Libraries & frameworks',
    items: ['pandas', 'NumPy', 'DuckDB', 'openpyxl', 'Playwright', 'React', 'Next.js', 'Tailwind CSS'],
  },
  {
    group: 'BI & data tools',
    items: ['Power BI', 'Tableau', 'SSRS', 'SSIS', 'SAS', 'MySQL', 'Excel & Power Query', 'Argos'],
  },
  {
    group: 'Systems',
    items: ['Slate Student Success', 'Slate Admissions', 'CRM', 'SAP S/4HANA', 'Web portals'],
  },
  {
    group: 'Analytics',
    items: [
      'ETL',
      'Data cleaning',
      'Data quality & validation',
      'Record matching',
      'Statistical analysis',
      'Predictive modeling',
      'Logistic regression',
      'Machine learning',
      'Forecasting',
      'Dashboards',
    ],
  },
  {
    group: 'Practices',
    items: ['SDLC', 'Requirements gathering', 'Stakeholder communication', 'Unit testing', 'Documentation', 'Troubleshooting'],
  },
];

export const education = [
  {
    degree: 'Master of Science, Management Information Systems',
    school: 'Lamar University',
    date: 'December 2024',
  },
  {
    degree: 'Bachelor of Business Administration, Management Information Systems',
    school: 'Lamar University',
    date: 'May 2023',
    honor: 'Magna Cum Laude',
  },
];
