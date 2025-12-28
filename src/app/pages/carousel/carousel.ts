import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-carousel',
  imports: [CommonModule],
  templateUrl: './carousel.html',
  styleUrl: './carousel.css',
})
export class Carousel {
  @Input() title: string = '';
  @Input() subtitle: string = '';
  @Input() items: any[] = [];
  
  carouselId: string;

  constructor(private router: Router) {
    this.carouselId = 'carousel-' + Math.random().toString(36).substr(2, 9);
  }

  getSlides() {
    const slides = [];
    for (let i = 0; i < this.items.length; i += 3) {
      slides.push(this.items.slice(i, i + 3));
    }
    return slides;
  }

  navigate(slug: string) {
    this.router.navigate([slug]);
  }
}