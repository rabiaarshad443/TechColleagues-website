import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})



export class AboutComponent {
  fields = [
    { id: 'firstName', label: 'First Name*', type: 'text', placeholder: 'Enter your first name' },
    { id: 'lastName', label: 'Last Name*', type: 'text', placeholder: 'Enter your last name' },
    { id: 'Email', label: 'Email*', type: 'email', placeholder: 'Enter your work email address' },
    { id: 'country', label: 'Country*', type: 'text', placeholder: 'Enter your Country' }
  ];

  interests = [
    { value: '', text: 'Please Select', disabled: true, hidden: true, selected: true },
    { value: 'product-a', text: 'Web Development' },
    { value: 'product-b', text: 'Discussing a Future Project' },
    { value: 'service-x', text: 'Partnership Opportunities' },
    { value: 'service-y', text: 'Something Else' }
  ];

  onSubmit(event: Event) {
    event.preventDefault();
    window.alert('Form 1 submitted successfully');
  }

  values = [
    {
      title: 'Ingenious',
      description: `We are relentless in seeking new, more ingenious ways of solving problems.
      Our solutions are always as simple as they are effective.`
    },
    {
      title: 'Empowering',
      description: `We empower our colleagues and clients to succeed. Creating an environment 
      where people can grow is paramount to us.`
    },
    {
      title: 'Accountable',
      description: `We take ownership of problems and make ourselves accountable for success.
      This is an individual and collective responsibility on which we never compromise.`
    },
    {
      title: 'Energizing',
      description: `We inject energy, positivity and fun into everything we do. We actively 
      seek to excite and inspire colleagues, customers and people in our communities.`
    },
    {
      title: 'Courageous',
      description: `We tackle challenges with tenacity, resourcefulness and complete commitment.
      We are always confident in bringing our authentic selves to work, every day.`
    }
  ];

  formFields = [
    {
      id: 'fname',
      label: 'First Name*',
      type: 'text',
      placeholder: 'Enter your first name'
    },
    {
      id: 'lname',
      label: 'Last Name*',
      type: 'text',
      placeholder: 'Enter your last name'
    },
    {
      id: 'userEmail',
      label: 'Email*',
      type: 'email',
      placeholder: 'Enter your work email address'
    },
    {
      id: 'userCountry',
      label: 'Country*',
      type: 'text',
      placeholder: 'Enter your country'
    }
  ];

  interestOptions = [
    { value: '', text: 'Please Select', disabled: true, hidden: true },
    { value: 'product-a', text: 'Web Development' },
    { value: 'product-b', text: 'Discussing a Future Project' },
    { value: 'service-x', text: 'Partnership Opportunities' },
    { value: 'service-y', text: 'Something Else' }
  ];


  onSubmit1(event: Event) {
    event.preventDefault();
    window.alert('Form 2 submitted successfully');
  }
}
