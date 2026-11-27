import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Users } from './users/users';
import { Posts } from './posts/posts';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'users', component: Users}, // Hii naona uliianza endelea nayo kaka
    {path: 'posts', component: Posts} // Hii nitaendelea nayo mimi
];
