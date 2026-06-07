import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface Product {
  id: number;
  name: string;
  image: string;
}

@Component({
  selector: 'app-micronutrients',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './micronutrients.component.html',
  styleUrl: './micronutrients.component.scss'
})
export class MicronutrientsComponent implements OnInit {
  products: Product[] = [];
  pageTitle = 'Micronutrients';
  pageDescription = 'Explore our comprehensive range of micronutrient products designed to enhance crop growth and productivity.';

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    const productNames = [
      'NUTRI ZINC 12',
      'DNR BORAS',
      'SOIL STAR',
      'SOIL ZINC',
      'SOIL GOLD',
      'NUTRI 4',
      'NUTRI 6',
      'DNR NUTRI COMBO',
      'NUTRI MAGNI',
      'DNR Power Plant',
      'NPK Calcium Citrate',
      'Nutri NPK 19:19:19',
      'Nutri NPK 20:20:20',
      'Nutri NPK 13:00:45',
      'Nutri NPK 28:28:00',
      'Nutri NPK 00:00:50',
      'Nutri NPK 00:52:34',
      'Nutri NPK 13:40:13',
      'Nutri NPK 12:00:61'
    ];

    this.products = productNames.map((name, index) => ({
      id: index + 1,
      name: name,
      image: `micronutrients/${index + 1}.svg`
    }));
  }
}
