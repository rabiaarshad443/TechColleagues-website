import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-scale-agile',
  imports: [CommonModule],
  templateUrl: './scale-agile.component.html',
  styleUrl: './scale-agile.component.css'
})
export class ScaleAgileComponent {

   benefits = [
    {
      icon: '',
      title: 'Faster Time to Market',
      description: 'Accelerate delivery cycles and get products to market faster with streamlined agile processes.'
    },
    {
      icon: '',
      title: 'Improved Alignment',
      description: 'Align multiple teams and stakeholders around common goals and strategic objectives.'
    },
    {
      icon: '',
      title: 'Enhanced Productivity',
      description: 'Boost team productivity through better collaboration, clear priorities, and reduced dependencies.'
    }
  ];

  frameworks = [
    {
      name: 'SAFe (Scaled Agile Framework)',
      description: 'A comprehensive framework for scaling agile practices across large enterprises with proven patterns and practices.'
    },
    {
      name: 'LeSS (Large-Scale Scrum)',
      description: 'Simplify scaling by applying Scrum principles across multiple teams working on the same product.'
    },
    {
      name: 'Scrum@Scale',
      description: 'A modular approach to scaling Scrum that can be customized to your organization\'s needs.'
    }
  ];

  services = [
    {
      title: 'Agile Transformation',
      description: 'Complete organizational transformation from traditional to agile delivery models.',
      features: [
        'Current state assessment',
        'Transformation roadmap creation',
        'Change management support',
        'Cultural transformation guidance'
      ]
    },
    {
      title: 'Framework Implementation',
      description: 'Expert implementation of scaled agile frameworks tailored to your organization.',
      features: [
        'Framework selection and customization',
        'Team structure design',
        'Process and workflow setup',
        'Tool integration and automation'
      ]
    },
    {
      title: 'Training & Coaching',
      description: 'Comprehensive training and ongoing coaching to build internal capabilities.',
      features: [
        'Leadership and team training',
        'Agile coaching services',
        'Role-specific certifications',
        'Continuous learning programs'
      ]
    }
  ];
}

