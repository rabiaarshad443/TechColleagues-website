import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';


interface Service {
  icon: string;
  title: string;
  description: string;
  features: string[];
}

interface Technology {
  name: string;
  category: string;
}

interface Benefit {
  image: string;
  title: string;
  description: string;
}

interface SuccessStory {
  title: string;
  problem: string;
  process: string;
  result: string;
  beforeImage: string;
  afterImage: string;
  link: string;
  logo: string; 
}


@Component({
  selector: 'app-engineering',
  imports: [CommonModule],
  templateUrl: './engineering.component.html',
  styleUrl: './engineering.component.css'
})
export class EngineeringComponent {
  services: Service[] = [
    {
      icon: '🤖',
      title: 'Machine Learning Solutions',
      description: 'Custom ML models tailored to your business needs, from predictive analytics to recommendation systems.',
      features: [
        'Predictive modeling',
        'Classification & regression',
        'Anomaly detection',
        'Time series forecasting'
      ]
    },
    {
      icon: '🧠',
      title: 'Natural Language Processing',
      description: 'Advanced NLP solutions for text analysis, chatbots, and language understanding applications.',
      features: [
        'Sentiment analysis',
        'Text classification',
        'Named entity recognition',
        'Chatbot development'
      ]
    },
    {
      icon: '👁️',
      title: 'Computer Vision',
      description: 'Image and video analysis solutions for object detection, facial recognition, and visual inspection.',
      features: [
        'Object detection & tracking',
        'Image classification',
        'Facial recognition',
        'Quality inspection'
      ]
    },
    {
      icon: '📊',
      title: 'Data Engineering',
      description: 'Build robust data pipelines and infrastructure to power your AI applications.',
      features: [
        'ETL pipeline development',
        'Data warehouse design',
        'Real-time data processing',
        'Data quality management'
      ]
    },
    {
      icon: '⚡',
      title: 'MLOps & Deployment',
      description: 'End-to-end ML operations from model training to production deployment and monitoring.',
      features: [
        'Model deployment',
        'CI/CD for ML',
        'Performance monitoring',
        'A/B testing frameworks'
      ]
    },
    {
      icon: '🔍',
      title: 'AI Consulting',
      description: 'Strategic guidance to identify AI opportunities and develop implementation roadmaps.',
      features: [
        'AI readiness assessment',
        'Use case identification',
        'Technology selection',
        'ROI analysis'
      ]
    }
  ];

  technologies: Technology[] = [
    // AI Engineering
    { name: 'Python', category: 'AI Engineering' },
    { name: 'Machine Learning', category: 'AI Engineering' },
    { name: 'LLMs', category: 'AI Engineering' },
    { name: 'RAG', category: 'AI Engineering' },
    { name: 'Fine Tuning', category: 'AI Engineering' },
    { name: 'Generative AI', category: 'AI Engineering' },
    { name: 'AI Chatbots', category: 'AI Engineering' },

    // Backend Engineering
    { name: '.NET Core', category: 'Backend Engineering' },
    { name: 'ASP.NET Core', category: 'Backend Engineering' },
    { name: 'Web APIs', category: 'Backend Engineering' },
    { name: 'Microservices', category: 'Backend Engineering' },
    { name: 'Node.js', category: 'Backend Engineering' },
    { name: 'FAST Python', category: 'Backend Engineering' },
    { name: 'SQL', category: 'Backend Engineering' },

    // Frontend Engineering
    { name: 'Angular', category: 'Frontend Engineering' },
    { name: 'React', category: 'Frontend Engineering' },
    { name: 'TypeScript', category: 'Frontend Engineering' },
    { name: 'HTML / CSS', category: 'Frontend Engineering' },

    // QA & Testing
    { name: 'Manual QA', category: 'QA & Testing' },
    { name: 'Selenium Automation', category: 'QA & Testing' },
    { name: 'Playwright', category: 'QA & Testing' },
    { name: 'Postman API Testing', category: 'QA & Testing' },

    // DevOPS & Cloud
    { name: 'Azure DevOps', category: 'DevOPS & Cloud' },
    { name: 'CI / CD Pipelines', category: 'DevOPS & Cloud' },
    { name: 'Docker', category: 'DevOPS & Cloud' },
    { name: 'Kubernetes', category: 'DevOPS & Cloud' },

    // Mobile App Development
    { name: '.NET MAUI', category: 'Mobile App Development' },
    { name: 'Xamarin (Legacy)', category: 'Mobile App Development' },
    { name: 'Android / iOS', category: 'Mobile App Development' },

    // UI / UX Design
    { name: 'Figma', category: 'UI/UX Design' },
    { name: 'Wireframing', category: 'UI/UX Design' },
    { name: 'Prototyping', category: 'UI/UX Design' },
    { name: 'Adobe Illustrator', category: 'UI/UX Design' },

    // Desktop Development
    { name: 'WPF', category: 'Desktop Development' },
    { name: 'WinForms', category: 'Desktop Development' },
    { name: 'MVVM', category: 'Desktop Development' },
    { name: 'PRISM', category: 'Desktop Development' },
    { name: 'UWP', category: 'Desktop Development' },
    { name: 'WINRT', category: 'Desktop Development' }
  ];


  processSteps = [
    {
      title: 'Discovery & Analysis',
      description: 'We analyze your business requirements, data availability, and AI readiness to define clear objectives and success metrics.'
    },
    {
      title: 'Data Preparation',
      description: 'Our team collects, cleans, and prepares your data, ensuring quality and compliance with data governance standards.'
    },
    {
      title: 'Model Development',
      description: 'We develop and train custom AI models using state-of-the-art algorithms, iterating based on performance metrics.'
    },
    {
      title: 'Testing & Validation',
      description: 'Rigorous testing ensures model accuracy, reliability, and ethical considerations before deployment.'
    },
    {
      title: 'Deployment & Integration',
      description: 'We deploy models to production environments and integrate them seamlessly with your existing systems.'
    },
    {
      title: 'Monitoring & Optimization',
      description: 'Continuous monitoring and optimization ensure your AI solutions maintain peak performance over time.'
    }
  ];

  benefits: Benefit[] = [
  {
    image: 'img/domain.png',
    title: 'Domain Expertise',
    description: 'Our team consists of highly certified AI engineers and experienced data scientists with proven track records across multiple industries. We ensure deep understanding of your business needs to deliver precise solutions.'
  },
  {
    image: 'img/deployment.png',
    title: 'Rapid Deployment',
    description: 'Agile methodologies and modern DevOps practices enable us to deliver production-ready, high-quality solutions faster and more efficiently. We reduce time-to-market while maintaining exceptional quality.'
  },
  {
    image: 'img/security.png',
    title: 'Security First',
    description: 'Enterprise-grade security, robust data encryption, and full compliance with GDPR, HIPAA, and industry-leading standards ensure peace of mind. We prioritize data protection at every stage of the project.'
  },
  {
    image: 'img/cost.png',
    title: 'Cost-Effective',
    description: 'Optimized solutions that maximize ROI while minimizing infrastructure, operational, and maintenance costs for your business. We help you achieve more with less budget and resources.'
  },
  {
    image: 'img/support.png',
    title: 'Dedicated Support',
    description: '24/7 technical support and dedicated account managers are always available to ensure your success at every stage of implementation. Our team is proactive and responsive to all your queries.'
  },
  {
    image: 'img/scalable.png',
    title: 'Scalable Solutions',
    description: 'Our architecture is designed to scale seamlessly as your business grows and data volumes and user demands increase over time. We build solutions that evolve with your company’s future needs.'
  }
];

successStories: SuccessStory[] = [
  {
    title: 'Salemobilizer.com',
    problem: 'Customer has to physically visit the store',
    process: 'Customer can place orders online',
    result: 'Increase Sales 30% - Customer Retention - Decreased Display Cost',
    beforeImage: 'assets/images/ecommerce-before.png',
    afterImage: 'assets/images/ecommerce-after.png',
    link: 'https://salemobilizer.com',
    logo: 'img/salemobilizer.png'
  },
  {
    title: 'AccountsMobilizer.com',
    problem: 'Unable to handle institute properly',
    process: 'Double entry system implementation, improved workflow',
    result: 'Better management',
    beforeImage: 'assets/images/education-before.png',
    afterImage: 'assets/images/education-after.png',
    link: 'https://accountsmobilizer.com',
    logo: 'img/accountsmobilizer.png'
  }
];


  getTechCategories(): string[] {
    return [...new Set(this.technologies.map(tech => tech.category))];
  }

  getTechByCategory(category: string): Technology[] {
    return this.technologies.filter(tech => tech.category === category);
  }
}
