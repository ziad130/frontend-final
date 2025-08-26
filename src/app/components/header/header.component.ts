import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { BookService } from '../../services/book.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  imports: [CommonModule, RouterModule]
})
export class HeaderComponent implements OnInit {
  isAuthenticated = false;
  currentUser: any = null;
  cartItemCount = 0;

  constructor(
    private authService: AuthService,
    private bookService: BookService,
    private router: Router
  ) {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      this.isAuthenticated = !!user;
    });
  }

  ngOnInit(): void {
    this.updateCartCount();
  }

  updateCartCount(): void {
    const cartItems = this.bookService.getCartItems();
    this.cartItemCount = cartItems.length;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/sign-in']);
  }
}
