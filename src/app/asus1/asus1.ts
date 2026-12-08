import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-asus1',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './asus1.html',
  styleUrls: ['./asus1.css']
})
export class Asus1 {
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
