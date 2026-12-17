import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';

@Service()
export class ApiService {
  http = inject(HttpClient);

  //   post

  post<TBody, TResponse>(url: string, body: TBody): Observable<TResponse> {
    return this.http.post<TResponse>(url, body);
  }

  //   get

  get<TResponse>(url: string): Observable<TResponse> {
    return this.http.get<TResponse>(url);
  }

  //   update

  put<TBody, TResponse>(url: string, body: TBody): Observable<TResponse> {
    return this.http.put<TResponse>(url, body);
  }

  //   post

  delete<TResponse>(url: string): Observable<TResponse> {
    return this.http.delete<TResponse>(url);
  }
}
