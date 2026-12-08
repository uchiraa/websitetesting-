import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
@Component({
  selector: 'app-category',
  imports: [RouterLink],
  templateUrl: './category.html',
  styleUrl: './category.css'
})
export class Category {
   constructor(private route: ActivatedRoute) {}
  currentCategory: string | null = null;
ngOnInit(): void {
  this.route.paramMap.subscribe(params => {
    this.currentCategory = params.get('headphones');
    // Optional: scroll to top or reset UI here
  });
}
}
