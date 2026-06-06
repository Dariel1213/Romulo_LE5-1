import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css'
})
export class LoginPage {
  username = '';
  password = '';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  login(): void {
    const user = {
      userName: this.username,
      password: this.password
    };

    this.http.post(
      'https://localhost:7088/api/Login/login',
      user,
      { responseType: 'text' }
    ).subscribe({
      next: (token) => {
        localStorage.setItem('token', token);
        alert('Login Successful');
        this.router.navigate(['/posts']);
      },
      error: (err) => {
        console.error(err);
        alert('Invalid Credentials');
      }
    });
  }
}