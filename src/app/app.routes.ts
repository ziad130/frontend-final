import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { SignInComponent } from './components/sign-in/sign-in.component';
import { SignUpComponent } from './components/sign-up/sign-up.component';
import { BooksComponent } from './components/books/books';
import { Cart } from './components/cart/cart';
import { AddBookComponent } from './components/add-book/add-book.component';
import { AboutComponent } from './components/about/about';
import { ContactComponent } from './components/contact/contact';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'home', component: HomeComponent },
  { path: 'sign-in', component: SignInComponent },
  { path: 'sign-up', component: SignUpComponent },
  { path: 'books', component: BooksComponent },
  { path: 'cart', component: Cart },
  { path: 'add-book', component: AddBookComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**', redirectTo: '' }
];
