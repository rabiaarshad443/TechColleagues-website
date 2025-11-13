// career.component.ts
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
  showJobs = false;
  showModal = false;
  showSuccessPopup = false;
  jobTitle = '';

  jobs = [
    { title: 'Frontend Developer', location: 'Remote' },
    { title: 'Backend Developer', location: 'Islamabad' },
    { title: 'UI/UX Designer', location: 'Islamabad' },
    { title: 'Project Manager', location: 'Islamabad' },
    { title: 'QA Engineer', location: 'Islamabad' },
    { title: 'DevOps Engineer', location: 'Remote' }
  ];

  formData = {
    fullName: '',
    email: '',
    phone: '',
    experience: '',
    education: '',
    skills: '',
    coverLetter: '',
    resumeFile: null as File | null
  };

  toggleJobs() {
    this.showJobs = !this.showJobs;
  }

  openModal(jobTitle: string) {
    this.jobTitle = jobTitle;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.resetForm();
  }

  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.formData.resumeFile = file;
    }
  }

  submitApplication() {
    if (!this.formData.fullName || !this.formData.email || !this.formData.phone || 
        !this.formData.experience || !this.formData.education || !this.formData.resumeFile) {
      alert('Please fill all required fields');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(this.formData.email)) {
      alert('Please enter a valid email address');
      return;
    }

    const phonePattern = /^[0-9]{10,15}$/;
    if (!phonePattern.test(this.formData.phone)) {
      alert('Please enter a valid phone number (10-15 digits)');
      return;
    }

    this.showSuccessPopup = true;

    this.resetForm();
  }

  resetForm() {
    this.formData = {
      fullName: '',
      email: '',
      phone: '',
      experience: '',
      education: '',
      skills: '',
      coverLetter: '',
      resumeFile: null
    };
  }

  closeSuccessPopup() {
    this.showSuccessPopup = false;
    this.closeModal();
  }

  stopPropagation(event: Event) {
    event.stopPropagation();
  }

   faqs = [
    { question: 'How do I apply?', answer: 'You can apply directly from our Job Openings section or submit your resume.' },
    { question: 'What is the interview process?', answer: 'It includes initial screening, technical interview, and final HR interview.' },
    { question: 'Do you offer internships?', answer: 'Yes, we have internship programs for students and fresh graduates.' }
  ];

  testimonials = [
    { name: 'Ali Hassan', role: 'Software Engineer', comment: 'This company really supports my career growth and learning.' },
    { name: 'Faizan Ali', role: 'UI/UX Designer', comment: 'Amazing team culture and great opportunities for development.' },
    { name: 'Hamza Raza', role: 'Dotnet Developer', comment: 'I feel valued and encouraged to improve every day.' }
  ];
}