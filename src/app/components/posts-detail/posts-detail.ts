import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Post } from '../../models/post.model';

@Component({
  selector: 'app-posts-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './posts-detail.html',
  styleUrl: './posts-detail.css'
})
export class PostsDetail implements OnInit {

  post?: Post;

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    this.http.get<Post>(`https://localhost:7088/api/Post/${id}`)
      .subscribe({
        next: (data) => {
          this.post = data;
          this.cdr.detectChanges();
          console.log('DETAIL:', this.post);
        },
        error: (err) => {
          console.error(err);
        }
      });
  }
}