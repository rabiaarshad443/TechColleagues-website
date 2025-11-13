import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-team',
  imports: [CommonModule],
  templateUrl: './team.component.html',
  styleUrl: './team.component.css'
})
export class TeamComponent {

   teamMembers = [
    {
      name: 'Tahir Aslam',
      role: 'Lead Backend Developer',
      image: 'assets/img/rabia.jpg',
      description: 'Creative frontend developer specializing in Angular, TypeScript, and responsive design.',
      social: {
        linkedin: '#',
        github: '#',
        twitter: '#'
      }
    },
    {
      name: 'Kanwal Zahra',
      role: 'Frontend Developer',
      image: 'assets/img/rabia.jpg',
      description: 'Creative frontend developer specializing in Angular, TypeScript, and responsive design.',
      social: {
        linkedin: '#',
        github: '#',
        twitter: '#'
      }
    },

    {
      name: 'Rabia Arshad',
      role: 'Frontend Developer',
      image: 'assets/img/rabia.jpg',
      description: 'Creative frontend developer specializing in Angular, TypeScript, and responsive design.',
      social: {
        linkedin: '#',
        github: '#',
        twitter: '#'
      }
    },
    {
      name: 'Talha Rasheed',
      role: 'Backend Developer',
      image: 'assets/img/talha.jpg',
      description: 'Expert in Node.js and database design, building fast and scalable APIs.',
      social: {
        linkedin: '#',
        github: '#',
        twitter: '#'
      }
    },
    {
      name: 'Muhammad Naveed',
      role: 'Backend Developer',
      image: 'assets/img/ameer.jpg',
      description: 'Leads the team with clear strategy, communication, and client-focused goals.',
      social: {
        linkedin: '#',
        github: '#',
        twitter: '#'
      }
    },
    {
      name: 'Muhammad Nouman',
      role: 'Backend Developer',
      image: 'assets/img/ameer.jpg',
      description: 'Leads the team with clear strategy, communication, and client-focused goals.',
      social: {
        linkedin: '#',
        github: '#',
        twitter: '#'
      }
    },
    {
      name: 'Mati ur Rehman',
      role: 'Backend Developer',
      image: 'assets/img/ameer.jpg',
      description: 'Leads the team with clear strategy, communication, and client-focused goals.',
      social: {
        linkedin: '#',
        github: '#',
        twitter: '#'
      }
    }
  ];
}
