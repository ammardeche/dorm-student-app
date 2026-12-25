import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { map, type Observable } from 'rxjs';

import type { ApiResponse, Page } from '../models';

import { baseUrl } from './api-config';

type QueryParams = Record<string, string | number | boolean>;
@Service()
export class ApiService {
  private readonly http = inject(HttpClient);

  private url(path: string): string {
    return `${baseUrl}${path}`; // localhost:500/path = payments/get-all
  }

  //   helper serveer sends {seccuss .. }

  private unwrap<T>(response: ApiResponse<T>): T {
    return response.payload as T;
  }

  getPage<TItem>(path: string, params?: QueryParams): Observable<Page<TItem>> {
    return this.http.get<ApiResponse<TItem[]>>(this.url(path), { params }).pipe(
      map((r) => {
        const items = r.payload ?? [];
        return {
          items,
          // if the server sent no pagination: one page that contains all the items
          pagination: r.pagination ?? {
            pageIndex: 1,
            pageSize: items.length,
            totalCount: items.length,
          },
        };
      }),
    );
  }

  post<TBody, TResponse>(path: string, body: TBody): Observable<TResponse> {
    return this.http.post<ApiResponse<TResponse>>(this.url(path), body).pipe(map((r) => this.unwrap(r)));
  }

  get<TResponse>(path: string, params?: QueryParams): Observable<TResponse> {
    return this.http.get<ApiResponse<TResponse>>(this.url(path), { params }).pipe(map((r) => this.unwrap(r)));
  }

  put<TBody, TResponse>(path: string, body: TBody): Observable<TResponse> {
    return this.http.put<ApiResponse<TResponse>>(this.url(path), body).pipe(map((r) => this.unwrap(r)));
  }

  delete<TResponse>(path: string): Observable<TResponse> {
    return this.http.delete<ApiResponse<TResponse>>(this.url(path)).pipe(map((r) => this.unwrap(r)));
  }
}
