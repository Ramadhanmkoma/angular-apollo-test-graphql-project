import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../models/user-model';
import { Page } from '../models/page';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly http: HttpClient = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;
  private readonly apiKey = environment.apiKey;

  private readonly headers: HttpHeaders = new HttpHeaders().set('X-API-Key', this.apiKey);

  getUsers(): Observable<Page<User>> {
    return this.http.get<Page<User>>(`${this.baseUrl}`, {
      headers: this.headers,
    });
  }
}
