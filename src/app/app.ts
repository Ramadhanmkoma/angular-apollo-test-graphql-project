import { Component, computed, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserService } from './services/user-service';
import { rxResource } from '@angular/core/rxjs-interop';
import { User } from './models/user-model';
import { Page } from './models/page';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
//Hapa acha tupite wote kaka hizi codes za users ziweke kwenye comp ya users kaka hii iwe entry point
export class App {

  private userService = inject(UserService);
  userResource = rxResource({
    stream: () => this.userService.getUsers(),
    defaultValue: { page: 1, per_page: 0, total: 0, total_pages: 0, data: [] } as Page<User>
  });

  users = signal<User[]>([]);
  searchTerm = signal('');

}
