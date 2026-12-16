export const resumePath = '/Ogundijo_Stephen_Abiodun_Resume.pdf'

export const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  name: 'Ogundijo Stephen Abiodun',
  title: 'Senior Python & AI Engineer',
  subtitle: '8+ Years Building Production Software & Intelligent Systems',
  summary:
    'I architect scalable Python backends, machine learning pipelines, and LLM/RAG applications—from data preparation and model evaluation to containerized deployment. My work turns complex data into reliable, measurable products that teams can operate with confidence.',
  metrics: [
    '8+ Years Experience',
    'End-to-End ML & GenAI',
    'Based in Lagos, Nigeria (Open to Global Remote)',
  ],
}

export const about = {
  introduction:
    'My career began at the intersection of backend engineering and data systems, where I learned to build dependable APIs, thoughtful database architectures, and reporting workflows that made business operations faster and clearer.',
  progression:
    'While completing my BSc in Computer Science, I deepened my focus on data-intensive products. That foundation evolved into a specialization in machine learning, computer vision, and generative AI—bringing production engineering discipline to intelligent systems.',
  timeline: [
    {
      period: '2023 – Present',
      role: 'Senior AI & Machine Learning Engineer',
      description:
        'Designing production RAG pipelines, LLM microservices with FastAPI and Docker, and predictive analytics platforms.',
    },
    {
      period: '2020 – 2023',
      role: 'Machine Learning & Data Engineer',
      description:
        'Developing tabular ML models, churn prediction engines, automated ETL pipelines, and PostgreSQL data warehouses.',
    },
    {
      period: '2018 – 2020',
      role: 'Python Backend Developer',
      description:
        'Building REST APIs, database architectures, and automated reporting tools while completing my Computer Science degree.',
    },
  ],
}

export const projectCategories = [
  'All',
  'GenAI & LLMs',
  'Predictive ML',
  'Computer Vision & Data',
]

export const projects = [
  {
    title: 'DocuMind',
    subtitle: 'Enterprise RAG Document Q&A',
    year: '2026',
    category: 'GenAI & LLMs',
    problem:
      'Teams needed a fast, trustworthy way to search large PDF repositories without losing context or traceability.',
    architecture:
      'PDF ingestion, semantic chunking, embedding generation, FAISS vector search, and source-cited LLM responses exposed through FastAPI and Streamlit.',
    outcome:
      'Delivered grounded answers with verifiable citations and a modular retrieval pipeline ready for enterprise document sets.',
    stack: ['Python', 'LangChain', 'FAISS', 'FastAPI', 'Streamlit'],
  },
  {
    title: 'Telecom Customer Churn Predictor',
    subtitle: 'End-to-End ML Pipeline',
    year: '2025',
    category: 'Predictive ML',
    problem:
      'A telecom operator needed to identify at-risk customers before retention opportunities were lost.',
    architecture:
      'EDA, feature engineering, SMOTE imbalance handling, and cross-validated XGBoost and Random Forest comparison packaged as a containerized REST API.',
    outcome:
      'Achieved an 89% F1-score while providing reproducible training, model evaluation, and low-friction inference.',
    stack: ['Python', 'XGBoost', 'scikit-learn', 'Docker', 'FastAPI'],
  },
  {
    title: 'Waste Sort Vision AI',
    subtitle: 'Real-Time Waste Classification',
    year: '2025',
    category: 'Computer Vision & Data',
    problem:
      'A recycling workflow required consistent classification across varied waste images and lighting conditions.',
    architecture:
      'Fine-tuned ResNet transfer learning in PyTorch with targeted augmentation, model validation, and a deployment-ready inference interface.',
    outcome:
      'Deployed an accessible classifier on Hugging Face Spaces with responsive image inference for recyclable categories.',
    stack: ['PyTorch', 'ResNet', 'Computer Vision', 'Hugging Face'],
  },
  {
    title: 'FinPulse',
    subtitle: 'Fraud & Anomaly Detection Engine',
    year: '2024',
    category: 'Predictive ML',
    problem:
      'Transaction teams needed real-time anomaly scoring without introducing unacceptable latency into payment workflows.',
    architecture:
      'Python scoring microservice combining scikit-learn models with PostgreSQL-backed feature access and a streamlined REST interface.',
    outcome:
      'Evaluated 500+ requests per second with sub-50ms latency while keeping the service operationally simple to monitor.',
    stack: ['Python', 'scikit-learn', 'PostgreSQL', 'REST API'],
  },
  {
    title: 'LogiRoute',
    subtitle: 'Demand Forecasting Suite',
    year: '2022',
    category: 'Computer Vision & Data',
    problem:
      'Regional distributors struggled to align inventory levels with volatile demand across West African markets.',
    architecture:
      'Time-series forecasting pipeline with historical demand analysis, feature windows, model comparison, and regional inventory recommendations.',
    outcome:
      'Improved distribution planning and reduced stockouts by 18% across the modeled regions.',
    stack: ['Python', 'Pandas', 'Time Series', 'PostgreSQL'],
  },
]

export const skills = [
  {
    title: 'Languages & Core',
    items: ['Python', 'SQL', 'Bash / Linux'],
  },
  {
    title: 'LLMs & Generative AI',
    items: [
      'LangChain',
      'Hugging Face Transformers',
      'RAG Architecture',
      'Embeddings',
      'Vector Databases (FAISS, Chroma)',
      'Prompt Engineering',
    ],
  },
  {
    title: 'Machine Learning & DL',
    items: [
      'PyTorch',
      'TensorFlow / Keras',
      'scikit-learn',
      'XGBoost',
      'Computer Vision (CNNs, Transfer Learning)',
      'NLP',
      'Model Evaluation',
    ],
  },
  {
    title: 'Data & Deployment',
    items: [
      'FastAPI',
      'Docker',
      'PostgreSQL',
      'Pandas',
      'NumPy',
      'Matplotlib / Seaborn',
      'Streamlit',
      'Gradio',
      'Git / GitHub',
    ],
  },
]

export const credentials = [
  {
    type: 'Education',
    title: 'BSc in Computer Science',
    organization: 'Ladoke Akintola University of Technology',
    period: '2015 – 2022',
  },
  {
    type: 'Certification',
    title: 'IBM AI Engineering Professional Certificate',
    organization: 'IBM / Coursera',
    period: '2026',
  },
  {
    type: 'Certification',
    title: 'Machine Learning Specialization',
    organization: 'DeepLearning.AI / Coursera',
    period: '2026',
  },
]

export const contact = {
  email: 'Stephen.abiodun.dev@gmail.com',
  phones: ['+234 816 959 6272', '+234 911 557 6853'],
  location: 'Lagos, Nigeria',
}
