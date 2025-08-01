import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class Contact {
  form = {
    name: '',
    email: '',
    phone: '',
    message: ''
  };

  submitForm() {
    console.log('Form Submitted:', this.form);
    alert('Message sent successfully (dummy logic)');
    this.form = { name: '', email: '', phone: '', message: '' };
  }
}
