import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-contact',
  standalone: true,
 imports: [CommonModule], // this is correct
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {

  formFields = [
    { id: 'fname', label: 'First Name*', type: 'text', placeholder: 'Enter your first name' },
    { id: 'lname', label: 'Last Name*', type: 'text', placeholder: 'Enter your last name' },
    { id: 'email', label: 'Email*', type: 'email', placeholder: 'Enter your work email address' },
    { id: 'country', label: 'Country*', type: 'text', placeholder: 'Enter your country' }
  ];

  interestOptions = [
    { value: '', text: 'Please Select', disabled: true },
    { value: 'web-dev', text: 'Web Development' },
    { value: 'project', text: 'Discussing a Future Project' },
    { value: 'partnership', text: 'Partnership Opportunities' },
    { value: 'other', text: 'Something Else' }
  ];

  values = [
    { title: 'Ingenious', description: 'We are relentless in seeking new, more ingenious ways of solving problems.' },
    { title: 'Empowering', description: 'We empower colleagues and clients to succeed.' },
    { title: 'Accountable', description: 'We take ownership of problems and are accountable for success.' },
    { title: 'Energizing', description: 'We inject energy, positivity and inspiration into everything we do.' },
    { title: 'Courageous', description: 'We tackle challenges with tenacity and resourcefulness.' }
  ];

  onSubmit1(event: Event) {
    event.preventDefault();
    alert('Your contact form was submitted successfully!');
  }
}
