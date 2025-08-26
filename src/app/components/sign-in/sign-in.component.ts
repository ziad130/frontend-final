import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { NgForm, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.css'],
  imports: [CommonModule, FormsModule, RouterModule]
})
export class SignInComponent {
  loginData = {
    email: '',
    password: ''
  };
  
  loading = false;
  error = '';
  success = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(form: NgForm): void {
    console.log('Form submitted:', form);
    console.log('Login data:', this.loginData);
    console.log('Login data:', this.loginData);
    if (form.invalid) {
      return;
    }

    this.loading = true;
    this.error = '';
    this.success = '';

    console.log('Attempting to log in with:', this.loginData);
    this.authService.login(this.loginData).subscribe({
      next: (response) => {
        this.loading = false;
        this.success = 'Login successful!';
        if (this.loginData.email === 'admin@example.com' && this.loginData.password === 'admin') {
          this.router.navigate(['/add-book']);
        } else {
          setTimeout(() => {
            this.router.navigate(['/']);
          }, 1500);
        }
      },
      error: (error) => {
        this.loading = false;
        this.error = error.error?.message || 'Login failed. Please check your credentials.';
      }
    });
  }
}
