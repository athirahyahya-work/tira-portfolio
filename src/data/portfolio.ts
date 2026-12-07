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
    company: 'TimeTec',
    period: 'Add employment dates',
    details: [
      'Translate business requirements into technical designs and implementation tasks.',
      'Coordinate development activities and review implementations.',
      'Support application development, integration and technical problem-solving.',
    ],
  },
  {
    role: 'Earlier software development experience',
    company: 'Previous organisations',
    period: 'Career started August 2013',
    details: [
      'Built experience across web and backend application development.',
      'Worked with APIs, relational databases, integrations and application maintenance.',
    ],
  },
]

export const certifications = [
  'PeopleCert Data Science Foundation — Passed',
  'PeopleCert Data Science Analyst — Passed',
  'Best Employee 2025 recognition',
]
