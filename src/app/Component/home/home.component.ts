import { Component, Inject, PLATFORM_ID, AfterViewInit, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { Tooltip } from 'bootstrap';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router
  ) {}

  slides = [
    [
      { image: '/img/conversational.webp', title: 'Health Care & Life Sciences', text: 'Smarter healthcare with AI, automation, and cloud.', link: '#' },
      { image: '/img/intelligent.webp', title: 'Banking & Financial Services', text: 'Secure, scalable financial solutions.', link: '#' },
      { image: '/img/ciklum.webp', title: 'Hi-Tech Services', text: 'Empowering tech companies to innovate faster.', link: '#' }
    ],
    [
      { image: '/img/ciklum.webp', title: 'Hi-Tech Services', text: 'Empowering tech companies to innovate faster.', link: '#' },
      { image: '/img/intelligent.webp', title: 'Banking & Financial Services', text: 'Secure, scalable financial solutions.', link: '#' },
      { image: '/img/conversational.webp', title: 'Health Care & Life Sciences', text: 'Smarter healthcare with AI, automation, and cloud.', link: '#' }
    ]
  ];

  images = [
    '/img/ciklum.webp',
    '/img/intelligent.webp',
    '/img/conversational.webp'
  ];

  frontendStack = [
    { name: 'HTML5', logo: 'img/html.png' },
    { name: 'CSS3', logo: 'img/css.png' },
    { name: 'Bootstrap', logo: 'img/bootstrap.png' },
    { name: 'JavaScript', logo: 'img/js.png' },
    { name: 'TypeScript', logo: 'img/TS.png' },
    { name: 'Angular', logo: 'img/angular.png' },
    { name: 'NodeJS', logo: 'img/Node.png' },
    { name: 'ReactJS', logo: 'img/react.png' },
    { name: 'Vue', logo: 'img/vue.png' }
  ];

  backendStack = [
    { name: 'Dotnet', logo: '/img/dotnet.png' },
    { name: 'Database', logo: '/img/db.png' },
    { name: 'WEB APIs', logo: '/img/webapi.png' },
    { name: 'WPF/MAUI', logo: '/img/wpf.png' },
    { name: 'Agile ', logo: '/img/agile.png' },
    { name: 'Azure', logo: '/img/azure.png' }
  ];

  stats = [
    { label: 'Happy Clients', value: 100, suffix: '+', current: 0, icon: 'bi-people-fill', color: 'text-primary' },
    { label: 'Years Experience', value: 12, suffix: '+', current: 0, icon: 'bi-graph-up-arrow', color: 'text-success' },
    { label: 'Projects Completed', value: 50, suffix: '+', current: 0, icon: 'bi-briefcase-fill', color: 'text-purple' },
    { label: 'Client Satisfaction', value: 98, suffix: '%', current: 0, icon: 'bi-award-fill', color: 'text-warning' }
  ];

  testimonials = [
    { name: 'Sarah Johnson', position: 'CEO, Tech Solutions', image: 'https://i.pravatar.cc/150?img=1', rating: 5, text: 'Outstanding service! They delivered our project on time and exceeded all expectations. The team is professional, creative, and highly skilled.', logo: 'TechSol' },
    { name: 'Michael Chen', position: 'Founder, Digital Innovations', image: 'https://i.pravatar.cc/150?img=3', rating: 5, text: 'Working with this team was a game-changer for our business. Their expertise and dedication helped us achieve remarkable results.', logo: 'DigitalInn' },
    { name: 'Emily Rodriguez', position: 'Director, Creative Agency', image: 'https://i.pravatar.cc/150?img=5', rating: 5, text: 'Incredible attention to detail and customer service. They truly understand client needs and deliver beyond expectations every single time.', logo: 'CreativeHub' }
  ];

  activeTestimonial = 0;
  private testimonialInterval: any;

  ngOnInit() {
    this.animateCounters();
    this.startTestimonialCarousel();
  }

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      const tooltipTriggerList = Array.from(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
      tooltipTriggerList.forEach((el: any) => new Tooltip(el));
    }
  }

  ngOnDestroy() {
    if (this.testimonialInterval) clearInterval(this.testimonialInterval);
  }

  animateCounters() {
    const duration = 2000;
    const steps = 50;
    const interval = duration / steps;

    this.stats.forEach((stat, index) => {
      const increment = stat.value / steps;
      let currentCount = 0;

      const timer = setInterval(() => {
        currentCount += increment;
        if (currentCount >= stat.value) {
          this.stats[index].current = stat.value;
          clearInterval(timer);
        } else {
          this.stats[index].current = Math.floor(currentCount);
        }
      }, interval);
    });
  }

  startTestimonialCarousel() {
    this.testimonialInterval = setInterval(() => {
      this.activeTestimonial = (this.activeTestimonial + 1) % this.testimonials.length;
    }, 5000);
  }

  goToTestimonial(index: number) {
    this.activeTestimonial = index;
  }

  getStarArray(rating: number): number[] {
    return Array(rating).fill(0);
  }

  goToContact() {
    this.router.navigate(['/contact']); 
  }
}
