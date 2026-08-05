import { MarketRole, DeploymentPlatform } from '../types';

export const MARKET_ROLES: MarketRole[] = [
  {
    id: 'ai-engineer',
    title: 'AI & LLM Solutions Engineer',
    category: 'AI & ML',
    demandScore: 99,
    growthRate: '+148% YoY',
    avgSalary: '$140,000 - $210,000',
    description: 'Designs, fine-tunes, and integrates Large Language Models and AI agents into production applications.',
    whyInDemand: 'Companies across all industries are embedding generative AI, automated workflows, and custom RAG pipelines into their existing software.',
    keyTools: ['Python', 'LangChain', 'PyTorch', 'Gemini API', 'Vector DBs', 'TypeScript'],
    learningRoadmap: [
      'Master Python fundamentals & API integrations',
      'Learn embeddings, prompt engineering, and RAG architectures',
      'Build full-stack AI agents using modern LLM SDKs',
      'Deploy scalable inference servers and vector databases'
    ],
    difficulty: 'Intermediate',
    remoteFriendly: true
  },
  {
    id: 'cloud-devops',
    title: 'Cloud Architect & DevOps Engineer',
    category: 'Cloud & DevOps',
    demandScore: 96,
    growthRate: '+92% YoY',
    avgSalary: '$135,000 - $195,000',
    description: 'Builds secure cloud infrastructure, automated CI/CD pipelines, and microservice orchestration.',
    whyInDemand: 'Migration to cloud-native microservices and containerized environments requires expert automation and reliability engineering.',
    keyTools: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'Linux'],
    learningRoadmap: [
      'Master Linux administration and bash scripting',
      'Understand containerization with Docker & Kubernetes',
      'Implement Infrastructure as Code with Terraform',
      'Design cloud resilience on AWS / Google Cloud'
    ],
    difficulty: 'Intermediate',
    remoteFriendly: true
  },
  {
    id: 'fullstack-dev',
    title: 'Full Stack TypeScript Developer',
    category: 'Full Stack',
    demandScore: 95,
    growthRate: '+85% YoY',
    avgSalary: '$120,000 - $175,000',
    description: 'Develops responsive user interfaces and high-performance backend APIs using modern JavaScript/TypeScript.',
    whyInDemand: 'End-to-end web applications demand seamless user experiences combined with real-time API integrations and cloud edge routing.',
    keyTools: ['React', 'Node.js / Express', 'TypeScript', 'Tailwind CSS', 'Next.js', 'PostgreSQL'],
    learningRoadmap: [
      'Master modern HTML5, CSS3, and modern TypeScript',
      'Build component-driven single-page apps with React & Tailwind',
      'Develop RESTful & GraphQL backend APIs with Express',
      'Implement database persistence and serverless deployment'
    ],
    difficulty: 'Beginner',
    remoteFriendly: true
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity & Zero Trust Specialist',
    category: 'Cybersecurity',
    demandScore: 93,
    growthRate: '+78% YoY',
    avgSalary: '$130,000 - $185,000',
    description: 'Protects enterprise networks, cloud infrastructures, and user data against sophisticated cyber threats.',
    whyInDemand: 'Increasing frequency of cyber attacks and privacy regulations make security non-negotiable for enterprise platforms.',
    keyTools: ['Zero Trust', 'Wireshark', 'SIEM / Splunk', 'Identity & IAM', 'Penetration Testing'],
    learningRoadmap: [
      'Understand networking protocols and OS fundamentals',
      'Learn threat detection, vulnerability analysis, and SIEM toolsets',
      'Implement Zero Trust security frameworks and encryption',
      'Earn industry certs (CompTIA Security+, CISSP)'
    ],
    difficulty: 'Intermediate',
    remoteFriendly: true
  },
  {
    id: 'data-engineer',
    title: 'Data Engineer & Analytics Architect',
    category: 'Data & Analytics',
    demandScore: 91,
    growthRate: '+72% YoY',
    avgSalary: '$125,000 - $180,000',
    description: 'Constructs scalable data pipelines, data warehouses, and analytics dashboards for data-driven decisions.',
    whyInDemand: 'AI models and business analytics rely on clean, reliable, high-speed data pipelines.',
    keyTools: ['Snowflake', 'Apache Spark', 'dbt', 'Python', 'SQL', 'BigQuery'],
    learningRoadmap: [
      'Master advanced SQL queries and relational schema design',
      'Learn Python data processing libraries (Pandas, PySpark)',
      'Build automated ETL/ELT pipelines with dbt and Airflow',
      'Optimize cloud data warehouses (Snowflake, BigQuery)'
    ],
    difficulty: 'Intermediate',
    remoteFriendly: true
  },
  {
    id: 'ai-product-mgr',
    title: 'AI Product Manager',
    category: 'AI & ML',
    demandScore: 88,
    growthRate: '+64% YoY',
    avgSalary: '$145,000 - $205,000',
    description: 'Bridges technical AI capabilities with business vision, user experience, and market monetization.',
    whyInDemand: 'Translating cutting-edge AI breakthroughs into real-world value requires tech-savvy product leadership.',
    keyTools: ['Product Strategy', 'Agile / Jira', 'A/B Testing', 'User Research', 'Prompt Crafting'],
    learningRoadmap: [
      'Master core product management frameworks & user lifecycle',
      'Understand machine learning capabilities & technical constraints',
      'Conduct user interviews & define AI feature specs',
      'Measure key metrics like adoption, retention, and API efficiency'
    ],
    difficulty: 'Beginner',
    remoteFriendly: true
  }
];

export const DEPLOYMENT_PLATFORMS: DeploymentPlatform[] = [
  {
    name: 'Vercel',
    badge: 'Popular for React/Vite',
    freeDomainExample: 'your-app-test.vercel.app',
    buildCmd: 'npm run build',
    outputDir: 'dist',
    recommendedFor: 'Instant static SPA & SSR deployment with zero setup.',
    steps: [
      'Push your code to GitHub, GitLab, or Bitbucket',
      'Log into vercel.com with your Git account',
      'Click "Import Project", select your repository',
      'Vercel automatically detects Vite: Framework = Vite, Output = dist',
      'Click "Deploy" -> Your free HTTPS domain is live in ~30 seconds!'
    ]
  },
  {
    name: 'Netlify',
    badge: 'Great for Static & Drag-and-Drop',
    freeDomainExample: 'your-app-test.netlify.app',
    buildCmd: 'npm run build',
    outputDir: 'dist',
    recommendedFor: 'Drag & drop folder deployment or automated Git builds.',
    steps: [
      'Run `npm run build` locally to generate the `/dist` folder',
      'Log into netlify.com and go to Sites',
      'Drag and drop the `/dist` folder directly into Netlify UI, OR connect Git repository',
      'Set Build Command: `npm run build` & Publish directory: `dist`',
      'Your test domain is ready instantly!'
    ]
  },
  {
    name: 'Cloudflare Pages',
    badge: 'Lightning-Fast Edge CDN',
    freeDomainExample: 'your-app-test.pages.dev',
    buildCmd: 'npm run build',
    outputDir: 'dist',
    recommendedFor: 'Unlimited free bandwidth on Cloudflare fast global network.',
    steps: [
      'Go to Cloudflare Dashboard -> Workers & Pages',
      'Connect your GitHub or GitLab repository',
      'Framework preset: Vite | Build command: `npm run build` | Build output: `dist`',
      'Click "Save and Deploy"',
      'Your site gets a high-speed `.pages.dev` subdomain with free SSL!'
    ]
  },
  {
    name: 'GitHub Pages',
    badge: 'Free Native Git Hosting',
    freeDomainExample: 'username.github.io/repository-name',
    buildCmd: 'npm run build',
    outputDir: 'dist',
    recommendedFor: 'Simple open-source static site testing directly from repository.',
    steps: [
      'In repository Settings -> Pages, choose GitHub Actions',
      'Add a simple gh-pages workflow or deploy the `/dist` branch',
      'Commit and push to `main`',
      'GitHub automatically builds and hosts your static files for free'
    ]
  }
];
