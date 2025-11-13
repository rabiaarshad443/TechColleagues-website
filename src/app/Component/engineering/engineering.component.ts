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
  icon: string;
  title: string;
  description: string;
}

interface SuccessStory {
  industry: string;
  title: string;
  challenge: string;
  results: { value: string; label: string; }[];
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
    { name: 'TensorFlow', category: 'ML Frameworks' },
    { name: 'PyTorch', category: 'ML Frameworks' },
    { name: 'Scikit-learn', category: 'ML Frameworks' },
    { name: 'Keras', category: 'ML Frameworks' },
    { name: 'Python', category: 'Languages' },
    { name: 'R', category: 'Languages' },
    { name: 'Julia', category: 'Languages' },
    { name: 'AWS SageMaker', category: 'Cloud Platforms' },
    { name: 'Azure ML', category: 'Cloud Platforms' },
    { name: 'Google Cloud AI', category: 'Cloud Platforms' },
    { name: 'Vertex AI', category: 'Cloud Platforms' },
    { name: 'Docker', category: 'DevOps' },
    { name: 'Kubernetes', category: 'DevOps' },
    { name: 'MLflow', category: 'DevOps' },
    { name: 'Apache Spark', category: 'Big Data' },
    { name: 'Apache Kafka', category: 'Big Data' },
    { name: 'Hadoop', category: 'Big Data' }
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
      icon: '🎯',
      title: 'Domain Expertise',
      description: 'Our team consists of certified AI engineers and data scientists with proven track records across multiple industries.'
    },
    {
      icon: '🚀',
      title: 'Rapid Deployment',
      description: 'Agile methodologies and modern DevOps practices enable us to deliver production-ready solutions faster.'
    },
    {
      icon: '🔒',
      title: 'Security First',
      description: 'Enterprise-grade security, data encryption, and compliance with GDPR, HIPAA, and industry standards.'
    },
    {
      icon: '💰',
      title: 'Cost-Effective',
      description: 'Optimized solutions that maximize ROI while minimizing infrastructure and operational costs.'
    },
    {
      icon: '🤝',
      title: 'Dedicated Support',
      description: '24/7 technical support and dedicated account managers to ensure your success at every stage.'
    },
    {
      icon: '📈',
      title: 'Scalable Solutions',
      description: 'Architecture designed to scale seamlessly as your business grows and data volumes increase.'
    }
  ];

  successStories: SuccessStory[] = [
    {
      industry: 'E-Commerce',
      title: 'AI-Powered Recommendation Engine',
      challenge: 'Built a personalized product recommendation system for a major retail platform to increase customer engagement and sales.',
      results: [
        { value: '35%', label: 'Increase in Sales' },
        { value: '2.5x', label: 'Higher Engagement' },
        { value: '28%', label: 'Better Retention' }
      ]
    },
    {
      industry: 'Healthcare',
      title: 'Medical Image Analysis System',
      challenge: 'Developed a computer vision solution for early disease detection through medical imaging analysis.',
      results: [
        { value: '94%', label: 'Accuracy Rate' },
        { value: '60%', label: 'Faster Diagnosis' },
        { value: '100K+', label: 'Scans Processed' }
      ]
    },
    {
      industry: 'Finance',
      title: 'Fraud Detection Platform',
      challenge: 'Created a real-time fraud detection system using machine learning to identify suspicious transactions.',
      results: [
        { value: '89%', label: 'Fraud Detection' },
        { value: '$2M+', label: 'Saved Annually' },
        { value: '0.1%', label: 'False Positives' }
      ]
    }
  ];

  getTechCategories(): string[] {
    return [...new Set(this.technologies.map(tech => tech.category))];
  }

  getTechByCategory(category: string): Technology[] {
    return this.technologies.filter(tech => tech.category === category);
  }
}
