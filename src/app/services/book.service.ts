import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError, BehaviorSubject } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { Book, BookCreate } from '../models/book.model';
import sampleBooks from '../data/sample-books.json';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private apiUrl = 'http://localhost:3000/api/books';
  private useSampleData = false; // Set to false when backend is available
  private cartItems: Book[] = []; // Array to hold cart items
  private cartSubject = new BehaviorSubject<Book[]>([]);
  public cart$ = this.cartSubject.asObservable();

  getCartItems(): Book[] {
    return this.cartItems;
  }

  addToCart(book: Book): void {
    this.cartItems.push(book);
    this.cartSubject.next([...this.cartItems]);
  }

  removeFromCart(book: Book): void {
    const index = this.cartItems.indexOf(book);
    if (index > -1) {
      this.cartItems.splice(index, 1);
      this.cartSubject.next([...this.cartItems]);
    }
  }

  clearCart(): void {
    this.cartItems = [];
    this.cartSubject.next([]);
  }

  constructor(private http: HttpClient) { }

  getBooks(): Observable<Book[]> {
    if (this.useSampleData) {
      const books: Book[] = sampleBooks.map((book, index) => ({
        ...book,
        _id: `sample-${index + 1}`,
        id: index + 1,
        image: book.coverImage,
        category: book.genre
      }));
      console.log('Sample books loaded:', books);
      return of(books);
    }

    console.log('Fetching books from API:', this.apiUrl);
    return this.http.get<Book[]>(this.apiUrl).pipe(
      catchError(error => {
        console.error('Backend unavailable, falling back to sample data:', error);
        const books: Book[] = sampleBooks.map((book, index) => ({
          ...book,
          _id: `sample-${index + 1}`,
          id: index + 1,
          image: book.coverImage,
          category: book.genre
        }));
        console.log('Sample books loaded:', books);
        return of(books);
      })
    );
  }

  getBook(id: string): Observable<Book> {
    if (this.useSampleData) {
      const bookIndex = parseInt(id.replace('sample-', '')) - 1;
      if (bookIndex >= 0 && bookIndex < sampleBooks.length) {
        const book = sampleBooks[bookIndex];
        const fullBook: Book = {
          ...book,
          _id: id,
          id: bookIndex + 1,
          image: book.coverImage,
          category: book.genre
        };
        return of(fullBook);
      }
      return throwError(() => new Error('Book not found'));
    }

    return this.http.get<Book>(`${this.apiUrl}/${id}`);
  }

  createBook(book: BookCreate): Observable<Book> {
    if (this.useSampleData) {
      const newBook: Book = {
        ...book,
        _id: `sample-${Date.now()}`,
        id: sampleBooks.length + 1,
        image: book.coverImage,
        category: book.genre
      };
      return of(newBook);
    }

    return this.http.post<Book>(this.apiUrl, book);
  }

  addBook(book: Book): Observable<Book> {
    return this.createBook(book);
  }

  updateBook(id: string, book: Book): Observable<Book> {
    if (this.useSampleData) {
      const updatedBook: Book = {
        ...book,
        _id: id,
        id: parseInt(id.replace('sample-', '')) || parseInt(id)
      };
      return of(updatedBook);
    }

    return this.http.put<Book>(`${this.apiUrl}/${id}`, book);
  }

  deleteBook(id: string): Observable<any> {
    if (this.useSampleData) {
      return of({ success: true });
    }

    console.log(`Deleting book with ID: ${id}`);
    return this.http.delete(`${this.apiUrl}/${id}`).pipe(
      tap(() => console.log('Book deleted successfully'))
    );
  }
}
