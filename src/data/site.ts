export const SITE = {
  name: 'Muhammed Thayyib',
  role: 'AI Engineer',
  company: 'AlignMinds Technologies',
  tagline: 'AI Engineer building intelligent applications with LLMs, RAG, and Python.',
  bio: [
    "I'm an AI Engineer with a background in Polymer Engineering and a strong passion for AI, Machine Learning, and Generative AI. I build practical applications that solve real-world problems using Large Language Models, Retrieval-Augmented Generation, Python, and modern cloud platforms.",
    'At AlignMinds Technologies, I work on AI-powered products, intelligent chatbots, document understanding systems, data extraction pipelines, and automation solutions — taking projects from concept to deployment while continuously learning new tools in Generative AI and cloud computing.',
  ],
  location: 'Kerala, India',
  // TODO: replace with the email you want public
  email: 'muhammedthayyib@example.com',
  resumeUrl: '/resume.pdf',
}

export const SOCIALS = [
  // TODO: replace with your real profile URLs
  { label: 'GitHub', href: 'https://github.com/your-handle' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/your-handle' },
]

export const NAV_LINKS = [
  { label: 'about', href: '#about' },
  { label: 'projects', href: '#projects' },
  { label: 'skills', href: '#skills' },
  { label: 'experience', href: '#experience' },
  { label: 'blog', href: '#blog' },
  { label: 'contact', href: '#contact' },
]

export type Project = {
  title: string
  description: string
  tags: string[]
  href?: string
  repoHref?: string
  status: 'Live' | 'In progress' | 'Archived'
}

export const PROJECTS: Project[] = [
  {
    title: 'dmx-table-to-xml',
    description:
      'AI-powered pipeline that extracts DMX configuration tables from PDF/JPEG lighting schematics and generates schema-compliant XML for intelligent lighting systems, using OpenAI Vision and LLM-based schema mapping.',
    tags: ['Python', 'OpenAI Vision', 'LangChain', 'Pydantic', 'Flask', 'PyMuPDF'],
    status: 'In progress',
  },
  {
    title: 'ai-digital-intake-coordinator',
    description:
      'Enterprise AI chatbot that guides users through digital intake workflows with intelligent document processing and conversational AI on the Power Platform.',
    tags: ['Python', 'Azure OpenAI', 'Power Platform', 'Dataverse', 'Power Pages'],
    status: 'In progress',
  },
  {
    title: 'client-benefit-chatbot',
    description:
      'LLM-powered assistant that retrieves client benefit information from Dataverse using Retrieval-Augmented Generation.',
    tags: ['LangChain', 'Azure OpenAI', 'Dataverse', 'Python'],
    status: 'In progress',
  },
  {
    title: 'defect-analysis-dashboard',
    description:
      'Interactive Power BI dashboard analyzing production-line defect trends with heatmaps and filterable views by date, shift, and cell — used by quality teams to reduce downtime.',
    tags: ['Power BI', 'DAX', 'Power Query'],
    status: 'Live',
  },
  {
    title: 'llm-knowledge-base-chatbot',
    description:
      'Custom knowledge-base chatbot built with LlamaIndex, hosted on Streamlit Cloud — tested against a 3,500-page book and returned precise, grounded answers.',
    tags: ['Python', 'LlamaIndex', 'OpenAI API', 'LangChain', 'Streamlit'],
    status: 'Live',
  },
  {
    title: 'ecommerce-django',
    description:
      'Full-featured e-commerce application with admin CRUD, offers and coupons, and integrated Razorpay and PayPal payments, deployed on AWS.',
    tags: ['Django', 'PostgreSQL', 'AWS', 'Razorpay'],
    status: 'Live',
  },
  {
    title: 'career-path-recommender',
    description:
      'Recommendation system that suggests career paths from user ambitions, using graph theory and PageRank over a career/skills network, with BERT embeddings and PCA for representation.',
    tags: ['Python', 'NetworkX', 'Plotly', 'BERT', 'PCA'],
    status: 'Archived',
  },
]

export type SkillGroup = {
  label: string
  skills: string[]
}

export const SKILLS: SkillGroup[] = [
  {
    label: 'Languages',
    skills: ['Python', 'SQL', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    label: 'AI / ML',
    skills: [
      'LLMs',
      'RAG',
      'Prompt Engineering',
      'LangChain',
      'LlamaIndex',
      'LLM Fine-tuning',
      'PyTorch',
      'Scikit-learn',
      'NLP',
    ],
  },
  {
    label: 'Backend',
    skills: ['Flask', 'FastAPI', 'Django', 'REST APIs'],
  },
  {
    label: 'Databases',
    skills: ['PostgreSQL', 'MySQL', 'SQLite'],
  },
  {
    label: 'Cloud',
    skills: ['AWS SageMaker', 'AWS EC2', 'Azure OpenAI', 'Azure Blob Storage'],
  },
  {
    label: 'Data & Analytics',
    skills: ['Power BI', 'DAX', 'Pandas', 'Matplotlib'],
  },
  {
    label: 'Tools',
    skills: ['Git', 'GitHub', 'Docker', 'Linux', 'MLflow'],
  },
  {
    label: 'Currently learning',
    skills: ['Agentic AI', 'LangGraph', 'MCP', 'Advanced AWS'],
  },
]

export type ExperienceItem = {
  role: string
  org: string
  period: string
  points: string[]
  current?: boolean
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Junior Software Engineer – AI',
    org: 'AlignMinds Technologies',
    period: '2024 — Present',
    current: true,
    points: [
      'Analyze business requirements and translate them into AI-based solutions, from architecture through deployment.',
      'Built a DMX-to-XML converter using OpenAI Vision, Flask, and Pydantic, and a document-query chatbot using LlamaIndex.',
      'Fine-tuned and deployed LLaMA 3 models on AWS SageMaker for inference, and built Flask APIs for file uploads and AI response generation.',
      'Developed Power BI dashboards to visualize defect trends and quality issues for production teams.',
    ],
  },
  {
    role: 'Data Science Reviewer',
    org: 'Brototype',
    period: '2023 — 2024',
    points: [
      "Reviewed students' data science and machine learning project work and provided technical guidance on executing ML projects.",
    ],
  },
  {
    role: 'Junior Data Scientist',
    org: 'Mapout',
    period: '2022 — 2023',
    points: [
      'Engineered a career-path recommendation system using network analysis, graph theory, and the PageRank algorithm.',
      'Used BERT embeddings and PCA for enhanced data representation, visualized with NetworkX and Plotly.',
    ],
  },
  {
    role: 'Data Science Intern',
    org: 'Delab Research',
    period: '2022',
    points: [
      'Built an end-to-end anomaly detection pipeline for time-series data using fbprophet, ARIMA, and autoencoders.',
      'Trained and evaluated models including random forest and local outlier factor, tracked with MLflow.',
    ],
  },
  {
    role: 'M.Tech, Polymer Engineering',
    org: 'ICT Mumbai',
    period: '2020',
    points: [],
  },
  {
    role: 'B.Tech, Polymer Engineering',
    org: 'UCE Thodupuzha',
    period: '2018',
    points: [],
  },
]

export type BlogPost = {
  title: string
  excerpt: string
  date: string
  tag: string
}

export const BLOG_POSTS: BlogPost[] = [
  {
    title: 'Notes on shipping LLM agents to production',
    excerpt: 'Coming soon — lessons on reliability, evals, and graceful failure.',
    date: 'TBD',
    tag: 'AI Engineering',
  },
  {
    title: 'RAG pipelines: what breaks in practice',
    excerpt: 'Coming soon — retrieval quality, chunking strategy, and evaluation pitfalls.',
    date: 'TBD',
    tag: 'RAG',
  },
]
