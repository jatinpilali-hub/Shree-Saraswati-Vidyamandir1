import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  constructor(private http: HttpClient, private router: Router) {}

  login(email: string, password: string) {
    const body = { email, password };
    return this.http.post(`${environment.apiUrl}/auth/login`, body);
  }

  logOut() {
    localStorage.removeItem('token');
    localStorage.removeItem('role');   // 🔥 important
    this.router.navigate(['/']);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }
}