import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css']
})
export class Cart implements OnInit {
  cartItems: Book[] = [];
  totalAmount = 0;

  constructor(private bookService: BookService) {}

  ngOnInit(): void {
    this.loadCartItems();
  }

  loadCartItems(): void {
    this.cartItems = this.bookService.getCartItems();
    this.calculateTotal();
  }

  calculateTotal(): void {
    this.totalAmount = this.cartItems.reduce((sum, item) => sum + (item.price || 0), 0);
  }

  removeFromCart(book: Book): void {
    const index = this.cartItems.indexOf(book);
    if (index > -1) {
      this.cartItems.splice(index, 1);
      this.calculateTotal();
    }
  }

  clearCart(): void {
    this.cartItems = [];
    this.totalAmount = 0;
  }

  checkout(): void {
    alert('Checkout functionality will be implemented soon!');
  }
}
