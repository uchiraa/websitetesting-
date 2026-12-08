import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-asus6',
  imports: [],
  templateUrl: './asus6.html',
  styleUrl: './asus6.css'
})
export class Asus6 {
  mainImage: string = './assets/iamges/asuspc1/asuspc1 (6).jpg'; // default image

  changeImage(newSrc: string): void {
    this.mainImage = newSrc;
  }
  constructor(private router: Router) {}

  addToCart() {
    // Your cart logic goes here — this is just a placeholder
    console.log('Product added to cart');
    alert('Product added to cart!');
  }

  buyNow() {
    // Redirect to checkout or trigger buy now logic
    this.router.navigate(['/checkout']);
  }
}
