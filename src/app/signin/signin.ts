import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { NgClass, NgFor, NgIf } from '@angular/common';
@Component({
  selector: 'app-signin',
  standalone: true,
  imports: [
    RouterLink,
    NgClass,
    NgIf,
    NgFor,
    FormsModule
  ],
  templateUrl: './signin.html',
  styleUrl: './signin.css'
})
export class Signin {
   email: string = '';
  savedPassword: string = '';
  password = "";
  errorMessage: string = '';

  onSubmit(): void {

  }
}
