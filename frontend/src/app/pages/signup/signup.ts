import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment.development';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.scss']
})
export class SignupComponent {

  name: string = '';
  email: string = '';
  password: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  signup() {

    if (!this.name || !this.email || !this.password) {
      alert('All fields are required');
      return;
    }

    const body = {
      name: this.name,
      email: this.email,
      password: this.password
    };

    this.http.post(`${environment.apiUrl}/auth/signup`, body)
      .subscribe({
        next: (res: any) => {
          alert('Signup Successful ✅');
          this.router.navigate(['/login']);
        },
        error: (err) => {
          console.error(err);
          alert('Signup Failed ❌');
        }
      });
  }
}