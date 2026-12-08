import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-asus10',
  imports: [],
  templateUrl: './asus10.html',
  styleUrl: './asus10.css'
})
export class Asus10 {
   mainImage: string = 'store/public/assets/iamges/asus10/asus10 (1).webp'; // default image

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
