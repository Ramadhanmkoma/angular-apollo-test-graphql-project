import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable, Service } from '@angular/core';
import { environment as api } from '../../environments/environment.development';
import { map, Observable } from 'rxjs';
import { User, UserGL } from '../models/user-model';
import { Page } from '../models/page';
import { Apollo, gql } from 'apollo-angular';

@Injectable({
  providedIn: 'root',
})
export class UserService {

  private readonly apollo = inject(Apollo)
  private readonly http: HttpClient = inject(HttpClient);
  private readonly baseUrl = api.apiUrl;
  private readonly apiKey = api.apiKey;

  private readonly headers: HttpHeaders = new HttpHeaders().set('X-API-Key', this.apiKey);

  getUsers(): Observable<Page<User>> {
    return this.http.get<Page<User>>(`${this.baseUrl}`, {
      headers: this.headers,
    });
  }

  getUsersGL(): Observable<UserGL[]> {
    return this.apollo.watchQuery<{ users: { data: UserGL[] } }>({
        query: gql`
            query {
                users {
                    data {
                        id
                        name
                        email
                        phone
                        username
                        address {
                            street
                            city
                            zipcode
                        }
                    }
                }
            }
        `
    }).valueChanges.pipe(
        map(result =>
          result.dataState === 'complete' ? result.data.users.data : []
        )
    );
  }
}
