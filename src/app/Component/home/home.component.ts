import { Component, Inject, PLATFORM_ID, AfterViewInit, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { Tooltip } from 'bootstrap';

interface Founder {
  name: string;
  role: string;
  image: string;
}


interface Founder {
  name: string;
  role: string;
  image: string;
}


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router
  ) {}
    

  
    
  
  images = [
    '/img/office6.webp',
    '/img/office4.webp',
    '/img/office7.webp',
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


  showAll = false;

  subServices = [
  {
    title: 'AI-Enabled Engineering',
    image: 'img/ai-enabled.webp',
    link: '/engineering'
  },
  {
    title: 'Solution Discovery',
    image: 'img/solution-discovery.webp',
    link: '/solution-discovery'
  },
  {
    title: 'Software Architecture',
    image: 'img/software-archeitecture.webp',
    link: '/software'
  },
  {
    title: 'Scaled Agile Delivery',
    image: 'img/scale-agile.webp',
    link: '/scale-agile'
  },
  {
    title: 'Product Development',
    image: 'img/product-developement.webp',
    link: '/product-development'
  },
  {
    title: 'UI/UX Design',
    image: 'img/ux.webp',
    link: '/uxui-design'
  },
  {
    title: 'Conversational AI',
    image: 'img/conversational-ai.webp',
    link: '/ai'
  },
  {
    title: 'Cloud Services',
    image: 'img/cloud.webp',
    link: '/cloud-services'
  },
  {
    title: 'DevOps',
    image: 'img/devops1.webp',
    link: '/devops'
  },
  {
    title: 'Modern Data Tech',
    image: 'img/modern-data.png',
    link: '/data'
  },
  {
    title: 'Business Intelligence',
    image: 'img/buisness-intelligence.png',
    link: '/buisness-intelligence'
  }
];

  get visibleServices() {
    return this.showAll ? this.subServices : this.subServices.slice(0, 4);
  }

  toggleView() {
    this.showAll = !this.showAll;
  }

  industries = [
    { title: 'Institute Management', icon: 'img/institute-management.png' },
    { title: 'Retail', icon: 'img/retail.png' },
    { title: 'Fintech', icon: 'img/fintech1.png' },
    { title: 'Tourism', icon: 'img/tourism.png' },
    { title: 'Health Sector', icon: 'img/health.png' },
    { title: 'eCommerce Industry', icon: 'img/ecomerce1.png' },
    { title: 'Education Sector', icon: 'img/education.png' },
    { title: 'Digital Signage', icon: 'img/signage.png' },
    { title: 'Real Estate Sector', icon: 'img/realestate.png' },
    { title: 'Games Development', icon: 'img/games.png' },
    { title: 'Restaurants', icon: 'img/restaurants.png' },
    { title: 'Automobiles Apps', icon: 'img/automobile.png' }
  ];

  founders: Founder[] = [
    {
      name: 'Tahir Aslam',
      role: 'Founder & CEO Software Architect',
      image: 'img/tahir.png'
    },
    {
      name: 'Ali Umar',
      role: 'Development Lead',
      image: 'img/umer.png'
    },
    {
      name: 'Aneela Bibi',
      role: 'UI/UX Lead',
      image: 'img/anila.png'
    },
    {
      name: 'Madiha Rasheed',
      role: 'Human Resource Manager',
      image: 'img/madiha.png'
    }
  ];

   stories = [
    {
      logo: 'Accounts',
      subtitle: 'Mobilizer',
      problem: 'Unable to handle institute properly',
      process: 'Double entry system implementation, Improve workflow',
      result: 'Better management',
      beforeImg: '/api/placeholder/400/300',
      afterImg: '/api/placeholder/400/300',
      link: 'https://AccountsMobilizer.com/'
    },
    {
      logo: 'SALE',
      subtitle: 'Mobilizer',
      problem: 'Customer has to physically visit the store',
      process: 'Customer can place orders online',
      result: 'Increase Sales 30%, Customer Retention, Decreased Display Cost',
      beforeImg: '/api/placeholder/400/300',
      afterImg: '/api/placeholder/400/300',
      link: 'https://salemobilizer.com'
    }
  ];

  officeAddress = 'Cloud Emporium, Executive block, Gulberg Greens, 45000, Islamabad, Pakistan';
  officeImage = 'img/officebuilding.png'; 
  
  bookMeeting() {
  window.open(
    'https://calendly.com/tahir-aslam-techcolleagues/meeting-with-tahir-aslam-founder-tech-colleagues',
    '_blank'
  );
}

}


