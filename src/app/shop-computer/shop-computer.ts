import { Component } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-shop-computer',
  imports: [],
  templateUrl: './shop-computer.html',
  styleUrl: './shop-computer.css'
})
export class ShopComputer {
   mainImage: string = './assets/iamges/shop-computer/shop-omputer1 (1).jpg'; // default image

  changeImage(newSrc: string): void {
    this.mainImage = newSrc;
  }
  constructor(private router: Router) {
  }

  selectedSize: string = 'S'; // default

  selectSize(size: string) {
    this.selectedSize = size;
    console.log('Selected size:', this.selectedSize);
  }

  addToCart() {
    alert('✅ Added to cart! Size: ' + this.selectedSize);
    console.log('Added to cart:', this.selectedSize);
  }

  buyNow() {
    alert('🛒 Buying item with size: ' + this.selectedSize);
    console.log('Buying now:', this.selectedSize);
  }
   quantity: number = 1;

  increaseQuantity() {
    this.quantity++;
    console.log('Quantity increased to:', this.quantity);
  }

  decreaseQuantity() {
    if (this.quantity > 1) {
      this.quantity--;
      console.log('Quantity decreased to:', this.quantity);
    }
  }

}
