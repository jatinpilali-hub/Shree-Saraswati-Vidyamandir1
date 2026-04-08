import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {

  loginForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authservice: Auth,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  onLogin() {

    if (this.loginForm.invalid) {
      alert("Please fill all fields");
      return;
    }

    const email = this.loginForm.value.email;
    const password = this.loginForm.value.password;

    this.authservice.login(email, password).subscribe({

      next: (response: any) => {

        if (response?.token) {

          localStorage.setItem('token', response.token);

          // 🔥 Admin Login Check
          if (
            email === 'jatinpillai12@gmail.com' &&
            password === 'jatin12345'
          ) {
            localStorage.setItem('role', 'admin');
            this.router.navigate(['/dashboard']);
          } else {
            localStorage.setItem('role', 'user');
            this.router.navigate(['/']);
          }

        } else {
          alert("Invalid Email or Password");
        }
      },

      error: () => {
        alert("Login Failed");
      }

    });
  }
}