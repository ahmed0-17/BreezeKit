export const OTHER_ROLE = 'other';

export const ROLE_GROUPS = [
  { label: 'Software & Data', keys: ['software', 'frontend', 'backend', 'fullstack', 'aiml', 'datascientist', 'dataanalyst', 'devops', 'mobile', 'qa', 'security'] },
  { label: 'Product & Design', keys: ['pm', 'projectmanager', 'ux', 'graphic', 'ba'] },
  { label: 'Business & Creative', keys: ['marketing', 'writer', 'sales', 'hr', 'finance', 'support'] },
];

export const ROLES = {
  software: {
    label: 'Software Engineer',
    tech: true,
    value: 'reliable, well-tested software',
    keywords: ['Data structures', 'Algorithms', 'OOP|object-oriented', 'Git', 'GitHub|GitLab', 'REST API|RESTful|APIs', 'SQL', 'Python', 'Java', 'JavaScript|TypeScript', 'C++|C#', 'Docker', 'CI/CD', 'Unit testing|unit tests|Jest|pytest', 'Agile|Scrum', 'System design', 'Linux', 'AWS|Azure|GCP|cloud', 'Debugging', 'Code review', 'Microservices', 'Design patterns', 'PostgreSQL|MySQL|MongoDB|database'],
  },
  frontend: {
    label: 'Frontend Developer',
    tech: true,
    value: 'fast, accessible web interfaces',
    keywords: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React|reactjs|react.js', 'Next.js|nextjs', 'Tailwind|Tailwind CSS', 'Responsive design|responsive', 'Redux|Zustand|state management', 'REST API|GraphQL|API integration', 'Git', 'Accessibility|WCAG|a11y', 'Performance optimization|Lighthouse|Core Web Vitals', 'Jest|Vitest|Testing Library|Cypress|Playwright', 'Vite|Webpack', 'Figma', 'Vue|Vue.js', 'Angular', 'SEO', 'Component library|Design system', 'Cross-browser', 'Sass|SCSS'],
  },
  backend: {
    label: 'Backend Developer',
    tech: true,
    value: 'scalable, secure backend systems',
    keywords: ['Node.js|nodejs', 'Express', 'Python', 'Django|Flask|FastAPI', 'Java|Spring Boot', 'REST API|RESTful', 'GraphQL', 'SQL', 'PostgreSQL|MySQL', 'MongoDB|NoSQL', 'Redis|caching', 'Docker', 'Kubernetes', 'Microservices', 'Authentication|JWT|OAuth', 'CI/CD', 'AWS|Azure|GCP', 'Kafka|RabbitMQ|message queue', 'Unit testing|integration testing', 'Git', 'System design|scalability', 'Database design|schema', 'Linux', 'OpenAPI|Swagger|API design'],
  },
  fullstack: {
    label: 'Full-Stack Developer',
    tech: true,
    value: 'complete web products from database to UI',
    keywords: ['React|reactjs|react.js', 'Node.js|nodejs', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'REST API', 'SQL', 'MongoDB|PostgreSQL', 'Next.js|nextjs', 'Express', 'Docker', 'Git', 'CI/CD', 'AWS|Vercel|Azure|cloud', 'Authentication|JWT', 'Testing|Jest', 'Responsive design', 'GraphQL', 'Tailwind', 'Agile', 'Deployment|deployed', 'Redux|state management'],
  },
  aiml: {
    label: 'AI / Machine Learning Engineer',
    tech: true,
    value: 'production-ready AI systems',
    keywords: ['Python', 'Machine learning', 'Deep learning', 'PyTorch', 'TensorFlow|Keras', 'scikit-learn|sklearn', 'NLP|natural language processing', 'LLM|LLMs|large language models', 'RAG|retrieval-augmented', 'Transformers|Hugging Face', 'Computer vision|OpenCV', 'Pandas', 'NumPy', 'MLOps|model deployment|model serving', 'Fine-tuning|finetuning', 'Prompt engineering', 'Vector database|embeddings|FAISS|Pinecone', 'Docker', 'AWS|GCP|Azure', 'SQL', 'Git', 'FastAPI|Flask|REST API', 'Evaluation|precision|recall|F1', 'Feature engineering', 'Statistics'],
  },
  datascientist: {
    label: 'Data Scientist',
    tech: true,
    value: 'models that turn data into decisions',
    keywords: ['Python', 'R', 'SQL', 'Machine learning', 'Statistics', 'Pandas', 'NumPy', 'scikit-learn|sklearn', 'Data visualization|Matplotlib|Seaborn|Plotly', 'Tableau|Power BI', 'A/B testing|experimentation', 'Hypothesis testing', 'Feature engineering', 'Regression|classification|clustering', 'Deep learning', 'Jupyter', 'Spark|PySpark', 'ETL|data pipeline', 'Predictive modeling|predictive modelling', 'NLP', 'Git', 'AWS|GCP|Azure', 'Stakeholder'],
  },
  dataanalyst: {
    label: 'Data Analyst',
    tech: false,
    value: 'insights that drive business decisions',
    keywords: ['SQL', 'Excel', 'Power BI', 'Tableau', 'Python', 'Data visualization|dashboard', 'Data cleaning|data wrangling', 'Statistics', 'Pandas', 'Google Analytics', 'ETL', 'KPI|KPIs|metrics', 'A/B testing', 'Reporting', 'Pivot tables|VLOOKUP|Power Query', 'Looker|Looker Studio|Data Studio', 'Stakeholder', 'Business intelligence', 'Data modeling|data modelling', 'Insights', 'Forecasting', 'VBA|macros'],
  },
  devops: {
    label: 'DevOps / Cloud Engineer',
    tech: true,
    value: 'automated, reliable cloud infrastructure',
    keywords: ['Docker', 'Kubernetes|K8s', 'CI/CD', 'Jenkins|GitHub Actions|GitLab CI', 'Terraform', 'Ansible', 'AWS', 'Azure', 'GCP|Google Cloud', 'Linux', 'Bash|Shell scripting', 'Python', 'Monitoring|Prometheus|Grafana', 'Infrastructure as code|IaC', 'Git', 'Networking', 'Nginx', 'Logging|ELK|Datadog', 'DevSecOps|security', 'Helm', 'SRE|reliability|uptime', 'Cloud architecture'],
  },
  mobile: {
    label: 'Mobile App Developer',
    tech: true,
    value: 'smooth, reliable mobile apps',
    keywords: ['Flutter|Dart', 'React Native', 'Kotlin', 'Swift|SwiftUI', 'Android', 'iOS', 'Firebase', 'REST API', 'State management|Provider|Bloc|Redux', 'Play Store|App Store', 'Git', 'UI/UX|Material Design', 'SQLite|Room|Core Data', 'Push notifications', 'CI/CD', 'Unit testing', 'MVVM|MVC|clean architecture', 'Jetpack Compose', 'Performance optimization', 'Offline-first', 'Authentication', 'Analytics'],
  },
  qa: {
    label: 'QA / Test Engineer',
    tech: true,
    value: 'high-quality releases with fewer bugs',
    keywords: ['Test cases|test plans', 'Manual testing', 'Automation testing|test automation', 'Selenium', 'Cypress|Playwright', 'Postman|API testing', 'JIRA|bug tracking', 'Regression testing', 'Agile|Scrum', 'SDLC|STLC', 'Test strategy', 'CI/CD', 'Performance testing|JMeter|load testing', 'SQL', 'Python|Java|JavaScript', 'BDD|Cucumber', 'Bug reports|defect', 'Smoke testing|sanity testing', 'UAT|user acceptance', 'Appium|mobile testing', 'Test coverage', 'Git'],
  },
  security: {
    label: 'Cybersecurity Analyst',
    tech: true,
    value: 'secure systems and fast incident response',
    keywords: ['SIEM|Splunk', 'Incident response', 'Vulnerability assessment|vulnerability management', 'Penetration testing|pentest', 'Threat detection|threat hunting', 'Network security|firewall', 'OWASP', 'NIST|ISO 27001', 'SOC', 'Linux', 'Wireshark', 'Nmap', 'Malware analysis', 'IAM|identity and access', 'Risk assessment', 'Compliance', 'Python', 'Cloud security', 'Encryption|cryptography', 'Security+|CISSP|CEH', 'Log analysis', 'Burp Suite'],
  },
  pm: {
    label: 'Product Manager',
    tech: false,
    value: 'products customers love and use',
    keywords: ['Roadmap', 'Product strategy', 'User research|customer interviews', 'Stakeholder', 'Agile|Scrum', 'PRD|product requirements', 'Prioritization|RICE|MoSCoW', 'KPIs|OKRs|metrics', 'A/B testing|experimentation', 'Go-to-market|GTM', 'JIRA|Linear|Asana', 'Wireframes|Figma', 'Data-driven|analytics', 'Product launch', 'User stories', 'Backlog', 'Customer feedback', 'SQL', 'Cross-functional', 'MVP', 'Retention|conversion|engagement', 'Market research|competitive analysis'],
  },
  projectmanager: {
    label: 'Project Manager',
    tech: false,
    value: 'projects delivered on time and on budget',
    keywords: ['Project planning|project plan', 'Stakeholder management|stakeholder', 'Risk management|risk', 'Budget|budgeting', 'Agile|Scrum|Kanban', 'PMP|PRINCE2', 'Timeline|schedule', 'Resource allocation|resource planning', 'JIRA|MS Project|Asana|Trello', 'Deliverables|milestones', 'Cross-functional', 'Scope', 'Status reports|reporting', 'Change management', 'Vendor management', 'Quality assurance', 'Gantt', 'Team leadership|led a team', 'Process improvement', 'KPIs', 'Waterfall'],
  },
  ux: {
    label: 'UI/UX Designer',
    tech: false,
    value: 'intuitive, user-centered product experiences',
    keywords: ['Figma', 'User research', 'Wireframes|wireframing', 'Prototyping|prototype', 'Usability testing', 'User flows|user journeys', 'Design system', 'Information architecture', 'Personas', 'Interaction design', 'Accessibility|WCAG', 'Adobe XD|Sketch', 'Responsive design|mobile-first', 'A/B testing', 'Visual design', 'Design thinking', 'Case study|case studies', 'Stakeholder', 'HTML|CSS', 'Journey mapping', 'Heuristic evaluation', 'Portfolio'],
  },
  graphic: {
    label: 'Graphic Designer',
    tech: false,
    value: 'brand visuals that get noticed',
    keywords: ['Photoshop', 'Illustrator', 'InDesign', 'Figma', 'Branding|brand identity', 'Typography', 'Layout', 'Logo design|logo', 'Color theory|colour', 'Print design|print', 'Social media graphics|social media', 'Canva', 'After Effects|motion graphics', 'Packaging', 'Visual identity', 'Portfolio', 'Creative direction', 'Adobe Creative Suite|Adobe Creative Cloud', 'Mockups', 'Illustration', 'Photo editing|retouching', 'Brand guidelines'],
  },
  ba: {
    label: 'Business Analyst',
    tech: false,
    value: 'clear requirements and better processes',
    keywords: ['Requirements gathering|requirements', 'BRD|FRD|SRS', 'User stories', 'Stakeholder', 'Process mapping|process modeling|BPMN', 'Gap analysis', 'SQL', 'Excel', 'JIRA|Confluence', 'Agile|Scrum', 'UAT|user acceptance testing', 'Wireframes', 'Use cases', 'Data analysis', 'Power BI|Tableau', 'Business case', 'Process improvement', 'KPIs', 'Documentation', 'Workflow', 'Cost-benefit analysis', 'Visio|Lucidchart'],
  },
  marketing: {
    label: 'Digital Marketing Specialist',
    tech: false,
    value: 'campaigns that grow revenue',
    keywords: ['SEO', 'SEM|Google Ads|PPC', 'Social media marketing|social media', 'Content marketing|content strategy', 'Email marketing', 'Google Analytics|GA4', 'Meta Ads|Facebook Ads', 'Conversion rate|CRO', 'Campaign', 'Lead generation', 'ROI|ROAS|KPIs', 'A/B testing', 'Marketing automation|HubSpot|Mailchimp', 'Keyword research', 'Copywriting', 'Brand awareness', 'Audience growth|engagement', 'CRM', 'Analytics', 'Funnel', 'Influencer', 'LinkedIn Ads'],
  },
  writer: {
    label: 'Content Writer / Copywriter',
    tech: false,
    value: 'clear, search-friendly content that converts',
    keywords: ['SEO', 'Copywriting', 'Content strategy', 'Editing|proofreading', 'Blog posts|blog', 'Keyword research', 'WordPress|CMS', 'Research', 'Brand voice|tone of voice', 'Editorial calendar', 'Social media', 'Newsletter|email newsletters', 'Storytelling', 'Long-form', 'Technical writing', 'Grammarly|Hemingway', 'Google Analytics', 'Landing pages', 'Case studies', 'Content marketing', 'Portfolio|writing samples'],
  },
  sales: {
    label: 'Sales / Business Development',
    tech: false,
    value: 'revenue growth and lasting client relationships',
    keywords: ['Lead generation|prospecting', 'CRM|Salesforce|HubSpot', 'Pipeline', 'Quota|target', 'Revenue|sales growth', 'Cold calling|outreach', 'Negotiation', 'Closing deals|closed deals', 'B2B', 'Account management', 'Upselling|cross-selling', 'Client relationships|relationship building', 'Presentations|demos|product demo', 'Market research', 'Forecasting', 'Customer retention', 'Sales strategy', 'Territory', 'KPIs', 'SaaS', 'Business development', 'Proposals'],
  },
  hr: {
    label: 'HR / Recruiter',
    tech: false,
    value: 'hiring great people and building strong teams',
    keywords: ['Recruitment|recruiting|talent acquisition', 'Sourcing', 'Interviewing|interviews', 'Onboarding', 'Employee engagement', 'HRIS|ATS', 'Performance management', 'Payroll', 'Labor law|labour law|employment law', 'Employee relations', 'Compensation and benefits|C&B', 'Training and development|L&D', 'Policy|policies', 'Job descriptions|job postings', 'Retention|turnover', 'Diversity|inclusion|DEI', 'Workforce planning', 'Offer letters', 'Exit interviews', 'HR analytics', 'Compliance', 'LinkedIn Recruiter'],
  },
  finance: {
    label: 'Accountant / Finance Analyst',
    tech: false,
    value: 'accurate financial reporting and cost savings',
    keywords: ['Financial reporting', 'Budgeting|forecasting', 'Reconciliation', 'GAAP|IFRS', 'Excel|Advanced Excel', 'QuickBooks|SAP|Xero|Tally', 'Accounts payable|accounts receivable|AP/AR', 'Financial analysis', 'Variance analysis', 'Month-end close|month end', 'Taxation|tax', 'Audit|auditing', 'Financial modeling|financial modelling', 'Cash flow', 'Bookkeeping', 'Payroll', 'Compliance', 'ACCA|CPA|CFA', 'Cost reduction|cost savings', 'P&L|profit and loss', 'Balance sheet', 'ERP'],
  },
  support: {
    label: 'Customer Support Specialist',
    tech: false,
    value: 'fast resolutions and happy customers',
    keywords: ['Customer service|customer support', 'CSAT|customer satisfaction', 'Zendesk|Freshdesk|Intercom|ticketing', 'Troubleshooting', 'Resolution time|first response', 'Live chat|email support|phone support', 'Escalation', 'CRM', 'Communication', 'Empathy', 'Knowledge base|documentation', 'SLA', 'Onboarding', 'Product knowledge', 'Retention|churn', 'NPS', 'Multitasking', 'Quality assurance', 'Technical support', 'De-escalation|conflict resolution'],
  },
};

export function roleLabel(key, custom) {
  if (key === OTHER_ROLE) return (custom || '').trim();
  return ROLES[key]?.label || '';
}

export function parseKeyword(entry) {
  const parts = entry.split('|').map((s) => s.trim()).filter(Boolean);
  return { label: parts[0], variants: parts };
}

export function roleKeywords(key) {
  const role = ROLES[key];
  return role ? role.keywords.map(parseKeyword) : [];
}

export const LEVELS = [
  { value: 'student', label: 'Student / Fresher', sub: 'Little or no experience' },
  { value: 'junior', label: 'Junior', sub: '1–3 years' },
  { value: 'mid', label: 'Mid-level', sub: '3–7 years' },
  { value: 'senior', label: 'Senior', sub: '7+ years' },
];
