import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ai',
  imports: [CommonModule], 
  templateUrl: './ai.component.html',
  styleUrls: ['./ai.component.css']
})
export class AiComponent {
  pageTitle = 'Artificial Intelligence';
  pageSubtitle = 'Transforming Tomorrow, Today';

  sections = [
    {
      title: 'Machine Learning',
      content: 'ML enables systems to learn from data and improve automatically without explicit programming.',
      image: '🧠'
    },
    {
      title: 'Deep Learning',
      content: 'Neural networks with multiple layers that process complex patterns in data.',
      image: '🔬'
    },
    {
      title: 'Natural Language Processing',
      content: 'Enables computers to understand and generate human language naturally.',
      image: '💬'
    },
    {
      title: 'Computer Vision',
      content: 'Machines interpret visual information from images and videos.',
      image: '👁️'
    },
    {
      title: 'AI in Healthcare',
      content: 'Revolutionizing diagnosis, treatment, and patient care with intelligent systems.',
      image: '⚕️'
    },
    {
      title: 'AI in Business',
      content: 'Automating processes and providing insights for better decision-making.',
      image: '💼'
    },
    {
      title: 'Robotics',
      content: 'Intelligent machines performing complex physical and cognitive tasks.',
      image: '🤖'
    },
    {
      title: 'Future of AI',
      content: 'Quantum AI, AGI, and innovations that will transform our world.',
      image: '🚀'
    }
  ];
  
  aiWorkflow = {
    title: 'AI Development Workflow',
    steps: [
      { name: 'Data Collection', icon: '📊' },
      { name: 'Data Preprocessing', icon: '🔧' },
      { name: 'Model Training', icon: '🎓' },
      { name: 'Testing & Validation', icon: '✅' },
      { name: 'Deployment', icon: '🚀' },
      { name: 'Monitoring', icon: '📈' }
    ]
  };

  aiTypes = {
    title: 'Types of AI',
    categories: [
      { name: 'Narrow AI', description: 'Task-specific intelligence', icon: '🎯' },
      { name: 'General AI', description: 'Human-level intelligence', icon: '🧠' },
      { name: 'Super AI', description: 'Beyond human intelligence', icon: '⚡' }
    ]
  };
}

    

