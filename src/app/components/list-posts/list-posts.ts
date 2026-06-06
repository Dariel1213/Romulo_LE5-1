import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { Post } from '../../models/post.model';

@Component({
  selector: 'app-list-posts',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './list-posts.html',
  styleUrl: './list-posts.css'
})
export class ListPosts implements OnInit {

  posts: Post[] = [];

  constructor(
    private http: HttpClient,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.http.get<Post[]>('https://localhost:7088/api/Post')
      .subscribe({
        next: (data) => {
          this.posts = data;
          this.cdr.detectChanges();
          console.log(this.posts);
        },
        error: (err) => {
          console.error(err);
        }
      });
  }

  logout(): void {
    localStorage.removeItem('token');
    this.router.navigate(['']);
  }
}