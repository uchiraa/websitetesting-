import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
@Component({
  selector: 'app-asus2',
  imports: [RouterLink],
  templateUrl: './asus2.html',
  styleUrl: './asus2.css'
})
export class Asus2 {
  mainImage: string = './assets/iamges/asus/a.webp'; // default image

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
