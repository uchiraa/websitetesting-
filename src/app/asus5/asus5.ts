import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-asus5',
  imports: [],
  templateUrl: './asus5.html',
  styleUrl: './asus5.css'
})
export class Asus5 {
  mainImage: string = './assets/iamges/miniter/miniter1 (5).jpg'; // default image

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
