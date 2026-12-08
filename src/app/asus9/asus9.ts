import { Component } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-asus9',
  imports: [],
  templateUrl: './asus9.html',
  styleUrl: './asus9.css'
})
export class Asus9 {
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
