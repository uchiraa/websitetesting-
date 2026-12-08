import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-shop-single',
  imports: [RouterLink],
  standalone:true,
  templateUrl: './shop-single.html',
  styleUrl: './shop-single.css'
})
export class ShopSingle {
  mainImage: string = './assets/iamges/headphone1/a3.jpg'; // default image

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
