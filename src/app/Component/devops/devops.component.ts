import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';



@Component({
  selector: 'app-devops',
  imports: [CommonModule, RouterModule],
  templateUrl: './devops.component.html',
  styleUrls: ['./devops.component.css']
})
export class DevopsComponent {
  hero = {
    title: 'Understanding DevOps services',
    subtitle: 'Accelerate your software delivery with our DevOps expertise and modern automation. We help businesses implement continuous integration and continuous delivery pipelines, streamline workflows, and improve collaboration between development and operations teams to deliver high-quality software faster and more efficiently.',
    buttonText: 'Get Started'
  };


  scrollDown(amount: number = 200) {
  window.scrollBy({ top: amount, left: 0, behavior: 'smooth' });
}


  about = {
    title: 'What is DevOps?',
    description: `DevOps represents a number of different concepts and tools, working in unison, so that the development and delivery of applications and services can be executed faster and more efficiently. 
By increasing the agility of the development process, compared to organizations sticking with traditional development and infrastructure management, businesses using DevOps can gain first-mover advantage, improve customer service and boost their competitive edge.

At Tech Colleagues, we believe that a strong DevOps deployment should bring together user-friendly solutions that integrate seamlessly with existing tools and workflows; customization so that those solutions align with business goals; and the reliable technology and expertise of top providers such as AWS, Azure and GCP.` ,

    cards: [
      {
        title: 'DevOps is a full lifecycle investment',
        icon: '🔄'
      },
      {
        title: 'DevOps is a team undertaking',
        icon: '⚙️'
      },
      {
        title: 'DevOps accelerates the last mile of continuous delivery',
        icon: '∞'
      },
      {
        title: 'Tools',
        logos: [
          { src: 'img/aws.png', alt: 'AWS' },
          { src: 'img/azure.png', alt: 'Azure' },
          { src: 'img/gcp.png', alt: 'Google Cloud' }
        ]
      }
    ]
  };


  servicesSection = {
    title: 'Our DevOps Services',
    services: [
      { name: 'CI/CD Pipeline Setup', description: 'Automate builds, testing, and deployments for faster and safer releases.' },
      { name: 'Cloud Infrastructure', description: 'Design, deploy, and manage scalable cloud environments on AWS, Azure, or GCP.' },
      { name: 'Monitoring & Logging', description: 'Implement monitoring tools to ensure application reliability and uptime.' },
      { name: 'Containerization', description: 'Docker and Kubernetes solutions for portable, scalable, and consistent environments.' }, 
      { name: 'Infrastructure as Code (IaC)', description: 'Automate infrastructure provisioning using tools like Terraform and Ansible.' },
      { name: 'Security & Compliance Automation', description: 'Integrate DevSecOps practices to ensure secure, compliant, and risk-free deployments.' }
    ]
  };

  toolsSection = {
    title: 'DevOps Tools',
    tools: [
      'CI/CD Pipelines (GitHub Actions, GitLab CI, Jenkins)',
      'Docker & Kubernetes',
      'Infrastructure as Code (Ansible, Terraform, Pulumi)',
      'Monitoring & Logging (Prometheus, Grafana, ELK Stack)',
      'Cloud Platforms (AWS, Azure, GCP)'
    ]
  };


  devopsConcept = {
    title: 'Complete DevOps Concept',
    description: `DevOps represents a set of practices and tools that integrate development and operations teams, enabling faster development, continuous integration, continuous delivery, automation, monitoring, and feedback loops. 
By implementing DevOps, businesses can increase efficiency, reduce deployment errors, and deliver high-quality software rapidly. `,
    imageUrl: 'img/devops-concept.png'
  };


  pipelineSection = {
    title: 'Our DevOps Pipeline',
    description: 'We follow a structured pipeline to ensure smooth software delivery:',
    steps: [
      'Code Commit & Version Control',
      'Automated Build & Test',
      'Continuous Integration',
      'Deployment to Staging / Production',
      'Monitoring & Feedback'
    ]
  };

  benefitsSection = {
    title: 'Why Choose Our DevOps Services?',
    benefits: [
      'Faster time to market outcomes',
      'Improved collaboration between teams',
      'High-quality, reliable software',
      'Cost-effective infrastructure management',
      'Continuous monitoring and feedback',
      'Increased automation and reduced manual workload',
      'Enhanced scalability and system performance',
      'Early detection and quick resolution of issues'
    ]
  };

   benefits = [
  {
    icon: 'img/teamwork.png',
    title: 'Teamwork',
    description: `When everyone comes together as a DevOps team, a positive and proactive culture based on ownership and responsibility is fostered. Development and operations teams can share responsibilities.`
  },
  {
    icon: 'img/scabliity.png',
    title: 'Scalability & Reliability',
    description: `Automation makes scaling DevOps up or down easy to meet evolving business demands. It also ensures reliability and consistency in updates and infrastructure, letting innovation thrive.`
  },
  {
    icon: 'img/delivery.png',
    title: 'Accelerated Delivery',
    description: `DevOps’ collaborative and motivated approach allows faster, more frequent releases. Continuous delivery meets customer expectations efficiently, delivering updates and bug fixes quickly.`
  }
];



  ctaSection = {
    title: 'Ready to Transform Your Development Process?',
    buttonText: 'Contact Us'
  };
}
