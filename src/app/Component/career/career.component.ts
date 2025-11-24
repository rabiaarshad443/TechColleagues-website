import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-career',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './career.component.html',
  styleUrls: ['./career.component.css']
})
export class CareerComponent {

  jobs = [
    { title: 'Frontend Developer', type: 'Full-Time', location: 'Remote' },
    { title: 'Backend Developer', type: 'Full-Time', location: 'Islamabad, Pakistan' },
    { title: 'UI/UX Designer', type: 'Full-Time', location: 'Islamabad, Pakistan' },
    { title: 'Graphic Designer', type: 'Full-Time', location: 'Remote' },
    { title: 'HR Manager', type: 'Full-Time', location: 'Islamabad, Pakistan' },
    { title: 'AI / ML Engineer', type: 'Full-Time', location: 'Remote' },
    { title: 'Game Developer', type: 'Full-Time', location: 'Islamabad, Pakistan' }
  ];

  scrollToJobs() {
    const section = document.getElementById('jobsSection');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  }

  showModal = false;

  applicant = {
    fullName: '',
    email: '',
    phone: '',
    position: '',
    coverLetter: '',
    resume: null as File | null
  };

  openModal() {
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  onFileChange(event: any) {
    this.applicant.resume = event.target.files[0];
  }

  submitForm() {
    if (!this.applicant.fullName || !this.applicant.email) {
      alert('Please fill all required fields!');
      return;
    }

    alert('Form submitted successfully!');
    this.closeModal();
    this.applicant = { fullName: '', email: '', phone: '', position: '', coverLetter: '', resume: null };
  }
}
