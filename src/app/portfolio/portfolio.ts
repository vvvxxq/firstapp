import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portfolio.html',
  styleUrls: ['./portfolio.css']
})



export class Portfolio {
  portfolioImages = [
    'https://routeegy.github.io/startFramework/assets/images/poert1.png',
    'https://routeegy.github.io/startFramework/assets/images/port2.png',
    'https://routeegy.github.io/startFramework/assets/images/port3.png',
    'https://routeegy.github.io/startFramework/assets/images/poert1.png',
    'https://routeegy.github.io/startFramework/assets/images/port2.png',
    'https://routeegy.github.io/startFramework/assets/images/port3.png',
    'https://routeegy.github.io/startFramework/assets/images/poert1.png',
    'https://routeegy.github.io/startFramework/assets/images/port2.png',
    'https://routeegy.github.io/startFramework/assets/images/port3.png'
  ];

  selectedImage: string | null = null;
  showModal = false;

  openModal(img: string) {
    this.selectedImage = img;
    this.showModal = true;
  }

  closeModal() {
    this.selectedImage = null;
    this.showModal = false;
  }
}
