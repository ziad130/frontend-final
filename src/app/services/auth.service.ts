import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { Router } from '@angular/router';

interface AuthResponse {
  status: string;
  token: string;
  data: {
    user: {
      id: string;
      name: string;
      email: string;
      role: string;
    }
  };
}

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone?: string;
  role?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/api/users';
  private currentUserSubject = new BehaviorSubject<any>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    if (typeof window !== 'undefined' && window.localStorage) {
      const token = localStorage.getItem('token');
      const user = localStorage.getItem('user');
      if (token && user) {
        this.currentUserSubject.next(JSON.parse(user));
      }
    }
  }

  login(credentials: LoginCredentials): Observable<AuthResponse> {
    return new Observable(observer => {
      setTimeout(() => {
        let userData;
        if (credentials.email === 'admin@example.com' && credentials.password === 'admin') {
          userData = {
            status: 'success',
            token: 'mock-token-' + Date.now(),
            data: {
              user: {
                id: '1',
                name: 'Admin User',
                email: credentials.email,
                role: 'admin'
              }
            }
          };
        } else {
          userData = {
            status: 'success',
            token: 'mock-token-' + Date.now(),
            data: {
              user: {
                id: '2',
                name: 'Demo User',
                email: credentials.email,
                role: 'customer'
              }
            }
          };
        }
        
        // Store user data in localStorage
        if (typeof window !== 'undefined') {
          localStorage.setItem('token', userData.token);
          localStorage.setItem('user', JSON.stringify(userData.data.user));
          this.currentUserSubject.next(userData.data.user);
        }
        
        observer.next(userData);
        observer.complete();
      }, 1000);
    });
  }

  register(userData: RegisterCredentials): Observable<AuthResponse> {
    return new Observable(observer => {
      setTimeout(() => {
        const userDataResponse = {
          status: 'success',
          token: 'mock-token-' + Date.now(),
          data: {
            user: {
              id: '2',
              name: userData.name,
              email: userData.email,
              role: userData.role || 'customer'
            }
          }
        };
        
        // Store user data in localStorage
        if (typeof window !== 'undefined') {
          localStorage.setItem('token', userDataResponse.token);
          localStorage.setItem('user', JSON.stringify(userDataResponse.data.user));
          this.currentUserSubject.next(userDataResponse.data.user);
        }
        
        observer.next(userDataResponse);
        observer.complete();
      }, 1000);
    });
  }

  logout(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
    this.currentUserSubject.next(null);
    this.router.navigate(['/sign-in']);
  }

  getToken(): string | null {
    return typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  }

  getCurrentUser(): any {
    return this.currentUserSubject.value;
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  isAdmin(): boolean {
    const user = this.getCurrentUser();
    return user && user.role === 'admin';
  }
}
