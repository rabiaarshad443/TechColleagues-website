import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-healthcare',
  imports: [RouterLink, CommonModule],
  templateUrl: './healthcare.component.html',
  styleUrl: './healthcare.component.css'
})
export class HealthcareComponent {

  healthcareServices = [
    {
      icon: '/img/patientmanagement.png',
      title: 'Patient Management Systems',
      description: 'Streamline clinical workflows and improve patient care with modern digital solutions.'
    },
    {
      icon: '/img/research.png',
      title: 'Research & Analytics',
      description: 'Leverage AI and big data analytics to uncover insights that accelerate medical research.'
    },
    {
      icon: '/img/telehealth.png',
      title: 'Telehealth Solutions',
      description: 'Deliver care anytime, anywhere through secure and reliable telemedicine platforms.'
    },
    {
      icon: '/img/security.png',
      title: 'Data Security & Compliance',
      description: 'Ensure patient data privacy with advanced encryption and compliance with healthcare standards.'
    }
  ];

  technologies = [
    {
      name: 'Electronic Health Records (EHR)',
      description: 'Centralized digital records for seamless patient information access',
      icon: '📋'
    },
    {
      name: 'AI & Machine Learning',
      description: 'Predictive diagnostics and personalized treatment recommendations',
      icon: '🤖'
    },
    {
      name: 'IoT Medical Devices',
      description: 'Real-time monitoring and data collection from connected devices',
      icon: '⌚'
    },
    {
      name: 'Blockchain',
      description: 'Secure, transparent medical records and supply chain management',
      icon: '🔗'
    },
    {
      name: 'Cloud Computing',
      description: 'Scalable infrastructure for healthcare data storage and processing',
      icon: '☁️'
    },
    {
      name: 'Mobile Health Apps',
      description: 'Patient engagement and remote care through mobile platforms',
      icon: '📱'
    }
  ];

  benefits = [
    {
      title: 'Improved Patient Outcomes',
      description: 'Data-driven insights lead to better diagnosis and treatment plans',
      percentage: '45%',
      metric: 'Better Care Quality'
    },
    {
      title: 'Cost Reduction',
      description: 'Automation and efficiency reduce operational expenses significantly',
      percentage: '30%',
      metric: 'Lower Costs'
    },
    {
      title: 'Enhanced Efficiency',
      description: 'Streamlined workflows save time for healthcare professionals',
      percentage: '60%',
      metric: 'Time Saved'
    },
    {
      title: 'Better Compliance',
      description: 'Automated compliance with HIPAA, GDPR and healthcare regulations',
      percentage: '99%',
      metric: 'Compliance Rate'
    }
  ];

  useCases = [
    {
      title: 'Hospital Management System',
      industry: 'Multi-Specialty Hospital',
      challenge: 'Fragmented patient data across departments causing delays in treatment',
      solution: 'Integrated EHR system with real-time data sharing and automated workflows',
      results: ['50% reduction in administrative time', '40% faster patient check-ins', 'Improved interdepartmental coordination']
    },
    {
      title: 'Telemedicine Platform',
      industry: 'Healthcare Provider Network',
      challenge: 'Limited access to specialists in rural areas',
      solution: 'Secure video consultation platform with AI-powered triage system',
      results: ['10,000+ remote consultations monthly', '85% patient satisfaction rate', 'Expanded reach to 200+ rural locations']
    },
    {
      title: 'Clinical Research Platform',
      industry: 'Pharmaceutical Research',
      challenge: 'Slow patient recruitment and data collection for clinical trials',
      solution: 'AI-driven patient matching and automated data capture system',
      results: ['70% faster recruitment', '90% data accuracy', '45% cost reduction']
    }
  ];

  whyChooseUs = [
    {
      icon: '🏥',
      title: 'Healthcare Expertise',
      description: 'Deep understanding of clinical workflows and healthcare regulations'
    },
    {
      icon: '🔒',
      title: 'Security First',
      description: 'HIPAA compliant solutions with end-to-end encryption'
    },
    {
      icon: '⚡',
      title: 'Rapid Deployment',
      description: 'Quick implementation with minimal disruption to operations'
    },
    {
      icon: '🤝',
      title: 'Ongoing Support',
      description: '24/7 technical support and continuous system optimization'
    }
  ];

}