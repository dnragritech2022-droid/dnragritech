import { Component, OnInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface HeroSlide {
  image: string;
  heading: string;
  subheading: string;
  buttonText: string;
  buttonLink: string;
}

interface Product {
  id: number;
  name: string;
  image: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit, OnDestroy {
  @ViewChild('productsScrollContainer') scrollContainer!: ElementRef;

  heroSlides: HeroSlide[] = [
    {
      image: 'grass-hero-1.png',
      heading: 'Empowering Farmers, Enriching Agriculture',
      subheading: 'Supporting farming communities with quality agricultural solutions, expert guidance, and sustainable practices for better productivity and prosperity.',
      buttonText: 'Explore Our Solutions',
      buttonLink: '#solutions'
    },
    {
      image: 'farmer-hero-1.png',
      heading: 'Healthy Crops, Better Tomorrow',
      subheading: 'Delivering trusted agricultural products that help crops grow stronger, healthier, and more productive while protecting the environment.',
      buttonText: 'Discover Products',
      buttonLink: '#products'
    }
  ];

  micronutrients: Product[] = [
    { id: 1, name: 'NUTRI ZINC 12', image: 'micronutrients/1.svg' },
    { id: 2, name: 'DNR BORAS', image: 'micronutrients/2.svg' },
    { id: 3, name: 'SOIL STAR', image: 'micronutrients/3.svg' },
    { id: 4, name: 'SOIL ZINC', image: 'micronutrients/4.svg' },
    { id: 5, name: 'SOIL GOLD', image: 'micronutrients/5.svg' },
    { id: 6, name: 'NUTRI 4', image: 'micronutrients/6.svg' },
    { id: 7, name: 'NUTRI 6', image: 'micronutrients/7.svg' },
    { id: 8, name: 'DNR NUTRI COMBO', image: 'micronutrients/8.svg' },
    { id: 9, name: 'NUTRI MAGNI', image: 'micronutrients/9.svg' },
    { id: 10, name: 'DNR Power Plant', image: 'micronutrients/10.svg' },
    { id: 11, name: 'NPK Calcium Citrate', image: 'micronutrients/11.svg' },
    { id: 12, name: 'Nutri NPK 19:19:19', image: 'micronutrients/12.svg' },
    { id: 13, name: 'Nutri NPK 20:20:20', image: 'micronutrients/13.svg' },
    { id: 14, name: 'Nutri NPK 13:00:45', image: 'micronutrients/14.svg' },
    { id: 15, name: 'Nutri NPK 28:28:00', image: 'micronutrients/15.svg' },
    { id: 16, name: 'Nutri NPK 00:00:50', image: 'micronutrients/16.svg' },
    { id: 17, name: 'Nutri NPK 00:52:34', image: 'micronutrients/17.svg' },
    { id: 18, name: 'Nutri NPK 13:40:13', image: 'micronutrients/18.svg' },
    { id: 19, name: 'Nutri NPK 12:00:61', image: 'micronutrients/19.svg' }
  ];

  currentSlideIndex = 0;
  private autoRotateInterval: any;
  private autoScrollInterval: any;
  private readonly SLIDE_DURATION = 5000; // 5 seconds
  private readonly SCROLL_DURATION = 3000; // 3 seconds for product scroll

  ngOnInit() {
    this.startAutoRotate();
    this.startAutoScroll();
  }

  ngOnDestroy() {
    this.stopAutoRotate();
    this.stopAutoScroll();
  }

  startAutoRotate() {
    this.autoRotateInterval = setInterval(() => {
      this.nextSlide();
    }, this.SLIDE_DURATION);
  }

  stopAutoRotate() {
    if (this.autoRotateInterval) {
      clearInterval(this.autoRotateInterval);
    }
  }

  startAutoScroll() {
    this.autoScrollInterval = setInterval(() => {
      this.autoScrollProducts();
    }, this.SCROLL_DURATION);
  }

  stopAutoScroll() {
    if (this.autoScrollInterval) {
      clearInterval(this.autoScrollInterval);
    }
  }

  autoScrollProducts() {
    if (this.scrollContainer && this.scrollContainer.nativeElement) {
      const container = this.scrollContainer.nativeElement;
      const cardWidth = 280; // width of each product card + gap
      container.scrollLeft += cardWidth;

      // Reset scroll to beginning when reaching the end
      if (
        container.scrollLeft >=
        container.scrollWidth - container.clientWidth - 10
      ) {
        container.scrollLeft = 0;
      }
    }
  }

  nextSlide() {
    this.currentSlideIndex = (this.currentSlideIndex + 1) % this.heroSlides.length;
  }

  goToSlide(index: number) {
    this.currentSlideIndex = index;
    // Restart the interval when user manually selects a slide
    this.stopAutoRotate();
    this.startAutoRotate();
  }
}
