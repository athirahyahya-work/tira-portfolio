export const profile = {
  name: 'Siti Norathirah',
  fullName: 'Siti Norathirah Binti Yahya',
  headline: 'Thoughtful systems. Reliable software.',
  eyebrow: 'BACKEND ENGINEERING & TECHNICAL LEADERSHIP',
  introduction:
    'I’m Siti Norathirah, a software developer and technical lead with 13+ years of experience turning business requirements into web applications, APIs and database systems.',
  role: 'Team Lead, Web Solution Engineering (AI)',
  location: 'Malaysia',
  email: 'sitinorathirahyahya@gmail.com',
  // Add your real profile URLs before publishing.
  linkedin: '',
  github: '',
}

export const architecture = [
  { label: 'Web application', value: 'React.js', className: 'small' },
  { label: 'Mobile application', value: 'API integration', className: 'small' },
  { label: 'Business rules & application services', value: 'Laravel REST API', className: 'wide featured' },
  { label: 'Application data', value: 'PostgreSQL', className: 'small' },
  { label: 'Caching', value: 'Redis', className: 'small' },
]

export const skills = [
  { group: 'Backend engineering', items: ['PHP', 'Laravel', 'REST APIs', 'Authentication', 'Queues & scheduled jobs', 'OpenAPI / Swagger'] },
  { group: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'Flutter familiarity'] },
  { group: 'Databases & data', items: ['PostgreSQL', 'MySQL', 'SQL optimisation', 'Schema design', 'Indexing & triggers', 'Audit trails'] },
  { group: 'Cloud & delivery', items: ['AWS', 'Docker', 'Kubernetes / EKS', 'Argo CD', 'GitHub Actions', 'GitLab CI/CD', 'Linux'] },
  { group: 'Monitoring & tools', items: ['Redis', 'Elasticsearch', 'Kibana', 'Git', 'PuTTY'] },
  { group: 'AI-assisted development', items: ['GitHub Copilot', 'Claude Code', 'ChatGPT'] },
]

export const projects = [
  {
    name: 'i-Neighbour V2',
    type: 'Web application',
    summary: 'i-Neighbour V2 is a web application for residential property teams to manage units, user access and visitor workflows.',
    contribution: 'My work covered web and backend development, REST API integration and relational database systems.',
    stack: ['PHP 8.4', 'Laravel 12', 'REST APIs', 'PostgreSQL', 'Redis'],
    showBackendArchitecture: true,
    screenshots: [
      {
        file: 'i-neighbour-v2/property-overview.png',
        title: 'Property overview',
        alt: 'Occupancy summary and colour-coded unit grid for a residential block',
        description: 'Check block occupancy at a glance and browse units by floor.',
      },
      {
        file: 'i-neighbour-v2/access-permissions.png',
        title: 'Role permissions',
        alt: 'Permission matrix with modules in rows and permitted actions in columns',
        description: 'Review which modules and actions a staff role can access.',
      },
      {
        file: 'i-neighbour-v2/bulk-user-import.png',
        title: 'Bulk user import',
        alt: 'User import form with template selection, invitation settings and Excel field guidance',
        description: 'Choose a spreadsheet template, set invitation preferences and upload multiple user records at once.',
      },
      {
        file: 'i-neighbour-v2/visitor-flow.png',
        title: 'Visitor flow builder',
        alt: 'Visitor workflow with registration, check-in and check-out steps',
        description: 'Configure the steps visitors follow from registration through check-out.',
      },
    ],
  },
  {
    name: 'Power BI Reporting',
    type: 'Business intelligence',
    summary: 'An interactive Power BI report covering online shopping activity and monthly quality assurance and quality control (QA/QC) performance.',
    stack: ['Power BI Desktop', 'KPI cards', 'Slicers', 'Data visualisation'],
    screenshots: [
      {
        file: 'power-bi/employee-shopping.png',
        title: 'Employee online shopping',
        alt: 'Charts showing products handled by region and employee counts by age and salary group',
        description: 'Compare the number of products handled across regions and see how employees are distributed by age and salary group.',
      },
      {
        file: 'power-bi/online-shopping.png',
        title: 'Online shopping analysis',
        alt: 'Power BI dashboard with product and location filters, payment totals, a price comparison chart and a location map',
        description: 'Filter by product or location to compare original and discounted prices, review payment totals and see the most-purchased products.',
      },
      {
        file: 'power-bi/qaqc-scorecard.png',
        title: 'QA/QC training scorecard',
        alt: 'Monthly QA/QC scorecard with target and achievement columns and colour-coded results',
        description: 'Filter by project and month, then compare targets with actual results for audits, closure timeliness, equipment rejection rates and other quality measures.',
      },
      {
        file: 'power-bi/quality-metrics.png',
        title: 'Monthly QA/QC performance',
        alt: 'Power BI column charts showing overdue nonconformance report closure and welding performance by month',
        description: 'Track overdue nonconformance report (NCR) closures and welding performance over time.',
      },
    ],
  },
]

export const experience = [
  {
    role: 'Team Lead, Web Solution Engineering (AI)',
    company: 'TimeTec Community Sdn. Bhd.',
    period: 'May 2020 – Present',
    details: [
      'Lead the design and development of Laravel backend services, REST APIs and OpenAPI/Swagger documentation.',
      'Translate business requirements into database schemas and system designs aligned with product and performance goals.',
      'Use AI-assisted tools including GitHub Copilot, Claude and ChatGPT to support development and coding consistency.',
    ],
  },
  {
    role: 'Senior Web Developer',
    company: 'RITES Sdn. Bhd.',
    period: 'Apr 2018 – Apr 2020',
    details: [
      'Designed backend systems in PHP (Laravel) and .NET (C#), including REST APIs and MySQL schemas.',
      'Turned stakeholder requirements into technical designs, led code reviews and mentored junior developers.',
      'Coordinated releases and resolved production issues to support system reliability and performance.',
    ],
  },
  {
    role: 'Senior Mobile Developer (iOS)',
    company: 'TimeTec Sdn. Bhd.',
    period: '2017 – Apr 2018',
    details: [
      'Designed, developed and maintained Swift iOS applications from feature concept through App Store release.',
      'Managed the Apple Developer account and streamlined weekly release processes.',
      'Worked with product and QA teams to prioritise features and improve engagement and retention.',
    ],
  },
  {
    role: 'Web Developer (Junior to Senior)',
    company: 'TimeTec Sdn. Bhd.',
    period: '2013 – 2017',
    details: [
      'Built and maintained PHP web applications, adding features and adapting systems to changing business needs.',
      'Worked with product owners to refine specifications, resolve bugs and improve maintainability through refactoring and documentation.',
    ],
  },
  {
    role: 'Software Development Intern',
    company: 'PayGate Co.',
    period: '2012 – 2013',
    details: [
      'Designed user interfaces and integrated Magento with the company payment system.',
      'Supported requirement changes and implementation tasks with the development team.',
    ],
  },
]

export const certifications = [
  {
    label: 'Data Science Foundation — PeopleCert (2026)',
    href: 'https://www.peoplecert.org/public-profile?ed=XCHu3ZqUTNJ92Iew7dy234UfjyKprLmx',
  },
  {
    label: 'Data Science Analyst — PeopleCert (2026)',
    href: 'https://www.peoplecert.org/public-profile?ed=XCHu3ZqUTNJ92Iew7dy234UfjyKprLmx',
  },
  { label: 'Accelerate App Development by Using GitHub Copilot (2026)' },
  { label: 'Python Programming Fundamentals — MASET (2026)' },
  { label: 'Microsoft Power BI: Data Visualization and Analytics — MASET (2026)' },
  { label: 'Programming in C# — I-World Technology (2018)' },
  { label: 'Cloud Security and Data Privacy — mfQ Asia (2017)' },
  { label: 'ISO 27001 ISMS Awareness Training — mfQ Asia (2017)' },
  { label: 'Best Employee Award — TimeTec Community Sdn. Bhd. (2025)' },
]
