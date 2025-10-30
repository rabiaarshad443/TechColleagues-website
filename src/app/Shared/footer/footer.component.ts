import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})

export class FooterComponent {

  services: string[] = [
    'Data & Artificial Intelligence',
    'Product Engineering',
    'Customer Experience',
    'Intelligent Automation',
    'Edge Technologies',
    'Cloud Platforms'
  ];

  companyLinks: string[] = [
    'About',
    'Resources',
    'Careers',
    'Contact Us',
    'Case Studies',
    'Risk & Compliance',
    'ESG'
  ];

  countries: string[] = [
    'Australia',
    'United States',
    'Canada',
    'United Kingdom',
    'India',
    'Germany',
    'France',
    'Japan',
    'China',
    'Brazil',
    'South Africa',
    'New Zealand',
    'Italy'
  ];

}
