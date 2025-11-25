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
      image: 'img/tahir.png',
      description: 'Founder & CEO at Tech Colleagues Lead Backend Developer specializing in .NET, C#, and building scalable.',
      social: {
        linkedin: 'https://www.linkedin.com/in/tahir-aslam-a72b4414/',
        
      }
    },

    {
      name: 'Madiha Rasheed',
      role: 'Human Resource',
      image: 'img/madiha.png',
      description: 'HR Specialist focusing on talent acquisition, employee engagement, and organizational development.',
      social: {
        linkedin: 'https://www.linkedin.com/in/madiha-rasheed-29899211b/',
        }    },

     {
      name: 'Umar Ali',
      role: 'Lead Game Developer',
      image: 'img/umer.png',
      description: 'Lead Game Developer specializing in Unity, C#, and creating engaging, high-performance gaming experiences.',
      social: {
        linkedin: '#',
            }
    },


    {
      name: 'Rabia Arshad',
      role: 'Frontend Developer',
      image: 'img/rabia.png',
      description: 'Creative frontend developer specializing in Angular, TypeScript, React, JavaScript and responsive design.',
      social: {
        linkedin: 'https://www.linkedin.com/in/rabia-arshad443/',
            }
    },


    {
      name: 'Anila Bibi',
      role: 'Graphic Designer',
      image: 'img/anila.png',
      description: 'Graphic Design Intern specializing in branding, visual storytelling, creative digital design, and multimedia content.',
      social: {
        linkedin: '',
            }
    },

    {
      name: 'Talha Rasheed',
      role: 'Backend Developer',
      image: 'img/talha.png',
      description: 'Backend Developer specializing in .NET, C#, scalable APIs, server-side applications, and cloud solutions.',
      social: {
        linkedin: 'https://www.linkedin.com/in/raja-talha-rasheed/',
             }
    },
  
    {
      name: 'Muhammad Nouman',
      role: 'Backend Developer',
      image: 'img/nouman.png',
      description: 'Backend Developer specializing in .NET, C#, scalable APIs, server-side applications, and cloud solutions.',
      social: {
        linkedin: 'https://www.linkedin.com/in/nouman-tiwana-5455802b9/',
        
            }
    },
    {
      name: 'Mati ur Rehman',
      role: 'Backend Developer',
      image: 'img/mati.png',
      description: 'Backend Developer specializing in .NET, C#, scalable APIs, server-side applications, and cloud solutions.',
      social: {
        linkedin: 'https://www.linkedin.com/in/matti-ur-rehman-837738246',
            }
    },
    {
      name: 'Awais Ahmed',
      role: 'Ai/ML Engineer',
      image: 'img/awais.png',
      description: 'Backend Developer specializing in .NET, C#, scalable APIs, server-side applications, and cloud solutions.',
      social: {
        linkedin: 'https://www.linkedin.com/in/awais-ahmad-nasar-biit/',
            }
    },

    {
      name: 'Muhammad Naveed',
      role: 'Backend Developer',
      image: 'img/naveed.png',
      description: 'Backend Developer specializing in .NET, C#, scalable APIs, server-side applications, and cloud solutions.',
      social: {
        linkedin: 'https://www.linkedin.com/in/naveed-ahmad-65681b27a/',
        
            }
    }
  ];
}
