// Single source of truth for everything shown on the site.
// Update this file when your role, projects or skills change.

export const site = {
  url: 'https://portfolio-jk-xi.vercel.app',
  name: 'Jared King',
  title: 'Jared King | Data, Software & Systems',
  description:
    'Jared King is a data analyst who writes software: a Python analytics app with 540+ tests and results verified against the original scripts, explainable machine learning, CRM portals and web apps. M.S. in MIS. U.S. Navy veteran.',
  headline: 'Data, software & systems builder',
  role: 'Enrollment Management Data Analyst',
  employer: 'Lamar University',
  location: 'Vidor, TX',
  email: 'king.jared.n@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jarednking/',
  github: 'https://github.com/King3000-data',
  resume: '/Jared_King_Resume.pdf',
  // What Jared is looking for: remote roles on two tracks, so a recruiter can see the fit at a glance.
  openTo: {
    where: 'Remote',
    tracks: [
      { label: 'Data', roles: ['Data Analyst', 'Analytics Engineer'] },
      { label: 'Software', roles: ['Software Engineer', 'Python Developer'] },
    ],
  },
};

// Top navigation on every page: Projects, Experience and About are their own pages; Contact is on every page's end.
export const nav = [
  { href: '/projects', label: 'Projects' },
  { href: '/experience', label: 'Experience' },
  { href: '/about', label: 'About' },
  { href: '/#contact', label: 'Contact' },
];

export const focusAreas = [
  {
    title: 'Data & analytics',
    body: 'Retention and enrollment reporting, SQL, dashboards, forecasting and statistics.',
    icon: 'chart',
  },
  {
    title: 'Software engineering',
    body: 'Python tools built like products: automated tests, checksummed outputs and results verified against the old process.',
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
    body: 'Python tools that take the manual steps out of cleaning and report updates, plus SQL alerts that keep advising staff on schedule.',
    icon: 'bolt',
  },
];

// Verified results first; experience last. Line counts stay on the project page, not in headlines.
export const stats = [
  { value: 15, suffix: '×', label: 'Faster data cleaning: 200K-row runs went from 3 minutes to 12 seconds' },
  { value: 540, suffix: '+', label: 'Automated tests, with outputs checksum-verified against the original scripts' },
  { value: 3, suffix: '', label: 'Years in analytics, reporting & automation' },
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
    short: '2024 – now',
    current: true,
    summary:
      'Retention and enrollment reporting for Student Success. I built the Python tool the reports run on and led the technical build of our Slate CRM portals.',
    points: [
      'Build enrollment and retention reports that combine term enrollment, degree and academic standing data to track retention and GPA trends across terms.',
      'Automate data cleaning, ID normalization and report updates with Data Workbench, a Python tool I built.',
      'Led technical development of the Slate Student Success CRM implementation, turning stakeholder requirements into portals for student search, check-in, appointment queues and advising notes.',
      'Designed scheduling workflows with calendar routing and duplicate-appointment controls, and resolved record identity issues.',
      'Wrote SQL queries, reports and automated alerts that support daily advising operations and staff follow-up.',
    ],
    tags: ['Python', 'SQL', 'Slate CRM', 'Data cleaning'],
  },
  {
    role: 'Aviation Boatswain’s Mate, Fuels (ABF), Petty Officer Third Class',
    org: 'United States Navy',
    place: 'Bremerton, WA',
    period: 'November 2014 – November 2018',
    short: '2014 – 2018',
    summary:
      'Aviation fuels: tested fuel against spec, kept fueling equipment mission-ready and trained sailors on safety and emergency procedures.',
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
  slug: 'data-workbench',
  page: '/projects/data-workbench',
  category: 'data',
  oneLine: 'A Python app that replaced a pile of one-off reporting scripts: cleaning, SQL, charts and an explainable risk model, all in one place.',
  kind: 'Analytics app',
  tagline: 'A local analytics app that replaced a pile of one-off scripts.',
  summary:
    'Built for real university retention reporting: clean, join, visualize and model Excel and CSV data in one place, with results verified against the original scripts.',
  stack: ['Python', 'pandas', 'NumPy', 'DuckDB', 'JavaScript'],
  // Public edition with sample data only; no real student records.
  // The full app, running only on its built-in made-up samples (uploads off). Free hosting sleeps when idle.
  app: {
    href: 'https://data-workbench-demo.onrender.com',
    // Pinged once when the demo scrolls into view so the sleeping host is awake by the time someone clicks.
    wake: 'https://data-workbench-demo.onrender.com/healthz',
    note: 'Made-up sample data only. May take a minute to wake up.' },
  links: [
    { label: 'Open the full app', href: 'https://data-workbench-demo.onrender.com' },
    { label: 'View the code', href: 'https://github.com/King3000-data/data-workbench' },
  ],
  pipeline: [
    // `step` is the demo tab each pipeline step opens (0 Predict, 1 Risk list, 2 Analyze, 3 Clean).
    { label: 'Ingest', detail: 'Excel & CSV', step: 3 },
    { label: 'Clean', detail: 'Types, IDs, dates', step: 3 },
    { label: 'Analyze', detail: 'DuckDB SQL, charts, forecasts', step: 2 },
    { label: 'Model', detail: 'Logistic regression', step: 0 },
    { label: 'Report', detail: 'Risk lists, Excel, PDF', step: 1 },
  ],
  points: [
    'Explainable machine learning written from scratch in NumPy: regularized logistic regression with 5-fold cross-validation, AUC, calibration, leakage detection and fairness checks across groups.',
    'Automatic cleaning that detects column types from values, standardizes names, IDs, emails, phones and dates, and fills gaps from related files.',
    'DuckDB SQL, interactive charts and dashboards, forecasting, at-risk group alerts, and Excel and PDF reports.',
    'Integrated into the enrollment and retention reporting process, with SHA-256 checksums and comparison tests confirming results match the original scripts.',
  ],
  speed: { beforeSeconds: 180, afterSeconds: 12, rows: '200,000' },
  // The case study in four beats, using only facts from the resume.
  story: [
    { title: 'The problem', body: 'Retention reporting depended on separate one-off scripts for cleaning, joining and modeling, and a 200,000-row cleaning run took over 3 minutes.' },
    { title: 'What I built', body: 'One local app, 13,000+ lines of Python: it detects column types, standardizes IDs, names and dates, runs DuckDB SQL and fits an explainable logistic regression written from scratch in NumPy.' },
    { title: 'How I proved it', body: 'SHA-256 checksums and comparison tests confirmed the app’s output matches the original scripts. 540+ automated tests keep it that way.' },
    { title: 'The result', body: 'The same 200,000-row run takes about 12 seconds, and the enrollment and retention reporting process now runs on the app.' },
  ],
  metrics: [
    { value: '7', label: 'industries in the demo' },
    { value: '5-fold', label: 'cross-validation' },
    { value: 'Verified', label: 'against the old scripts' },
  ],
};

export const projects = [
  {
    name: 'RFM Customer Segmentation',
    slug: 'rfm',
    page: '/projects/rfm',
    oneLine: 'Groups 4,320 customers by how recently, how often and how much they buy, then checks the groups against 90 days of data the model never saw.',
    category: 'data',
    kind: 'Machine learning',
    summary:
      'Clusters 4,320 customers from 540K transactions with RFM features and K-Means, names each segment with an action, and validates them on 90 days of unseen data.',
    visual: 'rfm',
    finding: '16% of customers (Champions) drive 64% of revenue. On unseen data, 93% of them bought again within 90 days, vs 38% of lapsed customers.',
    stats: [
      { value: 4320, label: 'customers clustered' },
      { value: 64, suffix: '%', label: 'of revenue from 16% of customers' },
      { value: 93, suffix: '%', label: 'of Champions bought again (lapsed: 38%)' },
    ],
    stack: ['Python', 'pandas', 'scikit-learn', 'K-Means'],
    links: [
      { label: 'Explore the model', href: '/projects/rfm' },
      { label: 'Report (PDF)', href: '/docs/rfm-customer-segmentation.pdf' },
      { label: 'Code', href: 'https://github.com/King3000-data/RFM-Customer-Segmentation-Model' },
    ],
  },
  {
    name: 'COVID-19 Mortality Variations',
    slug: 'covid',
    page: '/projects/covid',
    oneLine: 'Tests how U.S. COVID-19 death rates differed by age, year and contributing condition across 1.09 million deaths.',
    category: 'data',
    kind: 'Statistics',
    summary:
      'Tests three hypotheses on 1.09M U.S. COVID-19 deaths from 2020 to 2022: age, year and contributing conditions.',
    visual: 'covid',
    finding: 'People 85 and older died of COVID-19 at about 1,170 times the rate of people under 25, and 75% of deaths were people 65 and older.',
    stats: [
      { value: 1.09, decimals: 2, suffix: 'M', label: 'U.S. deaths, 2020 to 2022' },
      { value: 1170, prefix: '≈', suffix: '×', label: 'death rate at 85+ vs under 25' },
      { value: 75, suffix: '%', label: 'of deaths were people 65 and older' },
    ],
    stack: ['Python', 'SciPy', 'pandas', 'matplotlib'],
    links: [
      { label: 'Explore the results', href: '/projects/covid' },
      { label: 'Report (PDF)', href: '/docs/covid-mortality-report.pdf' },
      { label: 'Code', href: 'https://github.com/King3000-data/Exploring-Variations-in-COVID-19-Project' },
    ],
  },
  {
    name: 'Slate Student Success Portals',
    slug: 'slate',
    page: '/projects/slate',
    oneLine: 'Advising portals for a university CRM rollout: student search, check-in, appointment queues and advising notes.',
    category: 'systems',
    kind: 'CRM implementation',
    summary:
      'Led the technical build of a university CRM rollout: student search, check-in, appointment queues and advising notes, plus scheduling with calendar routing and duplicate-appointment controls.',
    visual: 'crm',
    finding: 'Turned stakeholder requirements into portals for student search, check-in, appointment queues and advising notes, with duplicate-appointment controls built in.',
    // No stat tiles: the work is internal, and the summary already names the four tools.
    stats: [],
    stack: ['Slate CRM', 'Liquid', 'SQL', 'JavaScript'],
    links: [],
    note: 'Internal university system, so no public link.',
  },
  {
    name: 'Vantrel: Multi-Store Commerce',
    slug: 'vantrel',
    page: '/projects/vantrel',
    oneLine: 'A deployed storefront and admin dashboard that share one API, with Stripe test checkout and an admin you can open without signing in.',
    category: 'web',
    kind: 'Full-stack app',
    summary:
      'A storefront plus an admin dashboard and CMS, with sales and revenue charts, Stripe checkout and Clerk sign-in. The admin can run multiple stores; the live demo runs one.',
    gallery: 'vantrel',
    finding: 'Two deployed apps working together: every product, price and photo is managed in the admin and served to the store through a public REST API. Visitors can check out with a Stripe test card and explore the admin without signing in.',
    stats: [
      { value: 2, label: 'deployed apps sharing one REST API' },
      { value: 11, label: 'products managed in the admin and served to the store' },
    ],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Prisma', 'PostgreSQL', 'Stripe', 'Clerk', 'Cloudinary'],
    links: [
      { label: 'Live store', href: 'https://ecommerce-store-jk.vercel.app' },
      { label: 'Admin demo', href: 'https://ecommerce-admin-project.vercel.app/ff8d9174-4e15-4d9b-8086-a43bff3ebabc' },
      { label: 'Code', href: 'https://github.com/King3000-data/ecommerce-admin' },
    ],
    // Same wording as the Credits section in both repos' READMEs.
    credit:
      'The core store, category and product structure started from a popular full-stack Next.js course. The multi-store fixes, security hardening, Postgres migration, demo seeding, 2026 upgrade, analytics dashboard, redesign, search, filters, cart, wishlist and CI are my own work.',
  },
];

// Grouped the way hiring teams scan a resume: languages first, then data, analytics, BI,
// web, systems, automation and ways of working. Every skill appears exactly once.
export const skills = [
  { group: 'Languages', items: ['Python', 'SQL', 'R', 'JavaScript', 'C++', 'Liquid'] },
  {
    group: 'Data engineering',
    items: ['DuckDB', 'MySQL', 'ETL', 'SSIS', 'Data cleaning', 'Data quality & validation', 'Record matching'],
  },
  {
    group: 'Analytics & ML',
    items: ['pandas', 'NumPy', 'Statistical analysis', 'Predictive modeling', 'Logistic regression', 'Machine learning', 'Forecasting'],
  },
  {
    group: 'BI & reporting',
    items: ['Power BI', 'Tableau', 'SSRS', 'SAS', 'Argos', 'Excel & Power Query', 'Dashboards'],
  },
  { group: 'Web development', items: ['React', 'Next.js', 'Tailwind CSS', 'HTML', 'CSS'] },
  { group: 'Systems & CRM', items: ['Slate Student Success', 'Slate Admissions', 'CRM', 'SAP S/4HANA', 'Web portals'] },
  { group: 'Automation', items: ['PowerShell', 'Playwright', 'openpyxl'] },
  {
    group: 'Practices',
    items: ['SDLC', 'Requirements gathering', 'Stakeholder communication', 'Unit testing', 'Documentation', 'Troubleshooting'],
  },
];

// Degrees, newest first. Only graduation months are on the resume, so only those are shown.
export const education = [
  {
    degree: 'Master of Science, Management Information Systems',
    short: 'M.S. in Management Information Systems',
    school: 'Lamar University',
    date: 'December 2024',
  },
  {
    degree: 'Bachelor of Business Administration, Management Information Systems',
    short: 'B.B.A. in MIS',
    school: 'Lamar University',
    date: 'May 2023',
    honor: 'Magna Cum Laude',
  },
];

// Each project belongs to exactly one category, so the filters never overlap.
// `tone` picks the category's color on cards and filters.
export const projectCategories = [
  { id: 'data', label: 'Data & ML', blurb: 'Analytics apps, statistics and predictive models.', tone: 'cyan' },
  { id: 'web', label: 'Web apps', blurb: 'Full-stack and front-end sites people can use.', tone: 'violet' },
  { id: 'systems', label: 'CRM & systems', blurb: 'Business systems built for real staff and students.', tone: 'amber' },
];

// Where each skill shows up on this site. Keys in `proofSources` are the places;
// `skillProof` pairs a skill with those places and one line on how it was used.
export const proofSources = {
  lamar: { label: 'Lamar University', kind: 'Current role', href: '/experience' },
  navy: { label: 'U.S. Navy', kind: 'Military service', href: '/experience' },
  'data-workbench': { label: 'Data Workbench', kind: 'Featured build', href: '/projects/data-workbench' },
  rfm: { label: 'RFM Customer Segmentation', kind: 'Project page', href: '/projects/rfm' },
  covid: { label: 'COVID-19 Mortality Variations', kind: 'Project page', href: '/projects/covid' },
  slate: { label: 'Slate Student Success Portals', kind: 'Systems project', href: '/projects/slate' },
  vantrel: { label: 'Vantrel', kind: 'Full-stack project', href: '/projects/vantrel' },
  portfolio: { label: 'This site', kind: 'Front-end code', href: 'https://github.com/King3000-data/portfolio-jk' },
};

export const skillProof = {
  Python: [
    ['data-workbench', '13,000+ lines, 540+ automated tests and checksum-verified results'],
    ['lamar', 'Automates cleaning, ID normalization and report updates'],
    ['rfm', 'Feature engineering and K-Means with scikit-learn'],
    ['covid', 'Rank-based hypothesis tests with SciPy'],
  ],
  SQL: [
    ['lamar', 'Queries, reports and automated alerts for daily advising'],
    ['data-workbench', 'DuckDB SQL over cleaned Excel and CSV files'],
    ['slate', 'Queries behind the portals and queues'],
  ],
  JavaScript: [
    ['portfolio', 'Every component on this site'],
    ['data-workbench', 'Interactive charts and dashboards'],
    ['slate', 'Front-end behavior in the portals'],
  ],
  HTML: [
    ['portfolio', 'Semantic, accessible markup'],
    ['vantrel', 'Storefront and admin pages'],
  ],
  CSS: [
    ['portfolio', 'Theme tokens for light and dark mode'],
    ['vantrel', 'Responsive layouts across both apps'],
  ],
  Liquid: [['slate', 'Templates for the portal pages']],
  pandas: [
    ['data-workbench', 'Cleaning, joining and type detection'],
    ['rfm', 'Rolled 540K transactions up into customer features'],
    ['covid', 'Reshaped 1.09M deaths by state, age and year'],
  ],
  NumPy: [['data-workbench', 'Logistic regression written from scratch']],
  DuckDB: [['data-workbench', 'The in-app SQL engine']],
  openpyxl: [['data-workbench', 'Formatted Excel report output']],
  React: [
    ['vantrel', 'Store and admin interfaces'],
    ['portfolio', 'Interactive sections like this one'],
  ],
  'Next.js': [
    ['vantrel', 'Two deployed apps sharing a REST API'],
    ['portfolio', 'App Router, static pages and image optimization'],
  ],
  'Tailwind CSS': [
    ['vantrel', 'Styling for the store and admin'],
    ['portfolio', 'Design system for this site'],
  ],
  'Excel & Power Query': [['data-workbench', 'Reads messy Excel files and writes Excel reports']],
  'Slate Student Success': [
    ['lamar', 'Led the technical build of the CRM'],
    ['slate', 'Search, check-in, queues and advising notes'],
  ],
  CRM: [
    ['slate', 'Record identity and duplicate-appointment controls'],
  ],
  'Web portals': [['slate', 'Search, check-in, queue and notes portals for advisors']],
  ETL: [['data-workbench', 'Ingest, clean, join and export in one pipeline']],
  'Data cleaning': [
    ['data-workbench', 'Automatic type detection and standardization'],
    ['lamar', 'ID normalization for reporting'],
  ],
  'Data quality & validation': [
    ['data-workbench', 'SHA-256 checksums and comparison tests'],
    ['navy', 'Fuel samples tested against specification limits'],
  ],
  'Record matching': [
    ['lamar', 'Resolved record identity issues in the CRM'],
    ['data-workbench', 'Fills gaps from related files'],
  ],
  'Statistical analysis': [
    ['covid', "Page's L, Friedman and Wilcoxon tests"],
    ['rfm', 'Silhouette and Davies-Bouldin model selection'],
  ],
  'Predictive modeling': [['data-workbench', 'Flags at-risk students']],
  'Logistic regression': [['data-workbench', 'Regularized, cross-validated and calibrated']],
  'Machine learning': [
    ['data-workbench', 'Explainable model with fairness checks'],
    ['rfm', 'Clustering checked on 90 days of unseen data'],
  ],
  Forecasting: [['data-workbench', 'Forecasting built into the app']],
  Dashboards: [['data-workbench', 'Interactive dashboards']],
  SDLC: [
    ['data-workbench', 'Designed, built, tested and shipped solo'],
    ['slate', 'From requirements to working portals'],
  ],
  'Requirements gathering': [['slate', 'Turned advisor requirements into portals']],
  'Stakeholder communication': [
    ['lamar', 'Stakeholder requirements for the CRM rollout'],
    ['navy', 'Coordinated flight crews and maintenance teams'],
  ],
  'Unit testing': [['data-workbench', '540+ automated tests']],
  Documentation: [['navy', 'Helped write training guides']],
  Troubleshooting: [
    ['navy', 'Diagnosed faults on fueling equipment'],
    ['lamar', 'Resolved record identity issues'],
  ],
};

// Tags elsewhere on the site that open a skill under a different name.
export const skillAliases = { 'Slate CRM': 'Slate Student Success' };
