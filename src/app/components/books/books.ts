import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book.model';

@Component({
  selector: 'app-books',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './books.html',
  styleUrls: ['./books.css']
})
export class BooksComponent implements OnInit {
  books: Book[] = [];
  loading = false;
  error = '';

  constructor(private bookService: BookService) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    console.log('Loading books...');
    this.loading = true;
    this.bookService.getBooks().subscribe({
      next: (books) => {
        this.books = books;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading books:', error);
        this.error = 'Failed to load books. Please try again.';
        this.loading = false;
      }
    });
  }

  addToCart(book: Book): void {
    this.bookService.addToCart(book);
    console.log(`Added to cart: ${book.title}`);
  }

  deleteBook(id: string | undefined): void {
    if (!id) {
      console.error('Book ID is undefined');
      return;
    }
    
    console.log(`Attempting to delete book with ID: ${id}`);
    if (confirm('Are you sure you want to delete this book?')) {
      this.bookService.deleteBook(id.toString()).subscribe({
        next: () => {
          this.loadBooks();
        },
        error: (error) => {
          console.error('Error deleting book:', error);
          this.error = 'Failed to delete book. Please try again.';
        }
      });
    }
  }
}
