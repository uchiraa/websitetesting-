import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-asus4',
  imports: [],
  templateUrl: './asus4.html',
  styleUrl: './asus4.css'
})
export class Asus4 {
  mainImage: string = './assets/iamges/asus4/asus4 (5).webp'; // default image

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
