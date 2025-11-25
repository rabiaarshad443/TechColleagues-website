import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-development',
  imports: [CommonModule],
  templateUrl: './product-development.component.html',
  styleUrl: './product-development.component.css'
})
export class ProductDevelopmentComponent {

  modules = [
  {
    title: 'HR Mobilizer',
    img: 'img/hrmobilizer.png',
    desc: 'HR operations and employee management.'
  },
  {
    title: 'Accounts Mobilizer',
    img: 'img/accountsmobilizer.png',
    desc: 'Financial and accounting operations.'
  },
  {
    title: 'Doc Mobilizer',
    img: 'img/docmobilizer.png',
    desc: 'Document management and tracking.'
  },
  {
    title: 'Sale Mobilizer',
    img: 'img/salemobilizer.png',
    desc: 'Sales tracking and reporting.'
  }
];

}
