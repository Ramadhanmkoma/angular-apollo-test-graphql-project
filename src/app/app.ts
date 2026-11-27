import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserService } from './services/user-service';
import { rxResource } from '@angular/core/rxjs-interop';
import { User, UserGL } from './models/user-model';
import { Page } from './models/page';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TitleCasePipe } from '@angular/common';
@Component({
  imports: [MatTableModule, MatPaginatorModule, MatSortModule, MatFormFieldModule, MatInputModule, RouterOutlet, TitleCasePipe, MatProgressSpinnerModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {

  private userService = inject(UserService);
  userResource = rxResource({
    stream: () => this.userService.getUsers(),
    defaultValue: { page: 1, per_page: 0, total: 0, total_pages: 0, data: [] } as Page<User>
  });

  users = signal<User[]>([]);
  searchTerm = signal('');

  // mat-table columns
  displayedColumns: string[] = ['id', 'name', 'username', 'email', 'phone'];
  usersGl = signal<UserGL[]>([]); 

  ngOnInit() {
    this.userService.getUsersGL().subscribe({
      next: (users) => {
        console.log('Fetched users:', users);
        this.usersGl.set(users);
      },
      error: (error) => {
        console.error('Error fetching users:', error);
      }
    })
  }
}
