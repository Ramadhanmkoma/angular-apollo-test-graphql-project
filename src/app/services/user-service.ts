import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable, Service } from '@angular/core';
import { API_CONFIG as api } from '../../config/api.config';
import { Observable } from 'rxjs';
import { User } from '../models/user-model';
import { Page } from '../models/page';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly http: HttpClient = inject(HttpClient);
  private readonly baseUrl = `${api.apiUrl}/users`;
  private readonly apiKey = api.apiKey;

  private readonly headers: HttpHeaders = new HttpHeaders().set('X-API-Key', this.apiKey);

  getUsers(): Observable<Page<User>> {
    return this.http.get<Page<User>>(`${this.baseUrl}`, {
      headers: this.headers,
    });
  }
}
