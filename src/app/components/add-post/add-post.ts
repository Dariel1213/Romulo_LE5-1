import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-post',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-post.html',
  styleUrl: './add-post.css'
})
export class AddPost {
  title = '';
  body = '';

  constructor(private http: HttpClient, private router: Router) {}

  addPost(): void {
    const token = localStorage.getItem('token');

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    const post = {
      title: this.title,
      body: this.body
    };

    this.http.post('https://localhost:7088/api/Post/add', post, {
      headers,
      responseType: 'text'
    }).subscribe({
      next: () => {
        alert('Post Added Successfully');
        this.router.navigate(['/posts']);
      },
      error: (err) => {
        console.error(err);
        alert('Failed to Add Post');
      }
    });
  }
}