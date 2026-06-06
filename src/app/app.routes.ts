import { Routes } from '@angular/router';
import { LoginPage } from './components/login-page/login-page';
import { ListPosts } from './components/list-posts/list-posts';
import { PostsDetail } from './components/posts-detail/posts-detail';
import { AddPost } from './components/add-post/add-post';

export const routes: Routes = [
  { path: '', component: LoginPage },
  { path: 'posts', component: ListPosts },
  { path: 'post/:id', component: PostsDetail },
  { path: 'add-post', component: AddPost }
];