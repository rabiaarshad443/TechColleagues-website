import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
     
    
  slides = [
    [
      {
        image: '/img/conversational.webp',
        title: 'Health Care & Life Sciences',
        text: 'Smarter healthcare with AI, automation, and cloud.',
        link: '#'
      },
      {
        image: '/img/intelligent.webp',
        title: 'Banking & Financial Services',
        text: 'Secure, scalable financial solutions.',
        link: '#'
      },
      {
        image: '/img/ciklum.webp',
        title: 'Hi-Tech Services',
        text: 'Empowering tech companies to innovate faster.',
        link: '#'
      }
    ],
    [
      {
        image: '/img/ciklum.webp',
        title: 'Hi-Tech Services',
        text: 'Empowering tech companies to innovate faster.',
        link: '#'
      },
      {
        image: '/img/intelligent.webp',
        title: 'Banking & Financial Services',
        text: 'Secure, scalable financial solutions.',
        link: '#'
      },
      {
        image: '/img/conversational.webp',
        title: 'Health Care & Life Sciences',
        text: 'Smarter healthcare with AI, automation, and cloud.',
        link: '#'
      }
    ]
  ];

  images = [
    '/img/ciklum.webp',
    '/img/intelligent.webp',
    '/img/conversational.webp'
  ];
}