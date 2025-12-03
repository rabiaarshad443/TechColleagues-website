import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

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

interface Stat {
  value: string;
  label: string;
}

@Component({
  selector: 'app-data',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatCardModule, MatIconModule],
  templateUrl: './data.component.html',
  styleUrls: ['./data.component.css']
})
export class DataComponent {
  activeService = 0;

  services: Service[] = [
  {
    icon: '🗄️',
    title: "Data Warehousing",
    description: "Scalable cloud data warehouses built for performance",
    features: ["Petabyte-scale storage", "Real-time analytics", "Cost optimization"]
  },
  {
    icon: '⚡',
    title: "Real-Time Processing",
    description: "Stream processing for instant insights and actions",
    features: ["Sub-second latency", "Event-driven architecture", "Auto-scaling pipelines"]
  },
  {
    icon: '📊',
    title: "Advanced Analytics",
    description: "AI-powered analytics and predictive modeling",
    features: ["Machine learning integration", "Custom dashboards", "Automated reporting"]
  },
  {
    icon: '🛡️',
    title: "Data Governance",
    description: "Enterprise-grade security and compliance",
    features: ["End-to-end encryption", "Audit logging", "GDPR compliance"]
  },
  {
    icon: '☁️',
    title: "Cloud Integration",
    description: "Seamlessly integrate on-premise and cloud systems",
    features: ["Multi-cloud support", "Secure API connections", "Automated sync"]
  },
  {
    icon: '🤖',
    title: "AI & Machine Learning",
    description: "Build intelligent models to automate and predict",
    features: ["Predictive analytics", "Custom ML pipelines", "AI-driven insights"]
  },

{
  icon: '🔧',
  title: "Data Engineering Support",
  description: "Maintain and optimize your data pipelines efficiently",
  features: ["Pipeline monitoring", "Error handling", "Performance tuning"]
},
{
  icon: '📈',
  title: "Business Intelligence",
  description: "Transform data into actionable insights for strategic decisions",
  features: ["Custom dashboards", "KPI tracking", "Data visualization"]
}

];


  technologies: Technology[] = [
    { name: "Apache Kafka", category: "Streaming" },
    { name: "Snowflake", category: "Warehouse" },
    { name: "Apache Spark", category: "Processing" },
    { name: "MongoDB", category: "Database" },
    { name: "Kubernetes", category: "Orchestration" },
    { name: "TensorFlow", category: "ML/AI" }
  ];

  // stats: Stat[] = [
  //   { value: "99.99%", label: "Uptime SLA" },
  //   { value: "10PB+", label: "Data Processed" },
  //   { value: "<100ms", label: "Query Latency" },
  //   { value: "500+", label: "Enterprise Clients" }
  // ];

  features = [
  {
    img: 'img/provenmethadology.png',
    alt: 'Proven Methodologies Icon',
    title: 'Use Proven Methodologies',
    desc: 'Prototype and validate ideas faster through agile design sprints and testing.'
  },
  {
    img: 'img/expertise.png',
    alt: 'Integrate Expertise Icon',
    title: 'Integrate Expertise',
    desc: 'Strengthen your team with data scientists who deliver tailored solutions.'
  },
  {
    img: 'img/goals.png',
    alt: 'Meet and Beat Your Goals Icon',
    title: 'Meet and Beat Your Goals',
    desc: 'Align every data initiative to measurable outcomes that drive business growth.'
  },
  {
    img: 'img/mistakes.png',
    alt: 'Avoid Costly Mistakes Icon',
    title: 'Avoid Costly Mistakes',
    desc: 'Reduce development risks through user testing, validation, and rapid iteration.'
  }
];

scrollToJobs() {
  const section = document.getElementById('servicesSection');
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
}

}
