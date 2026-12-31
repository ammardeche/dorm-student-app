import { inject, Service } from '@angular/core';
import { catchError, of, throwError, type Observable } from 'rxjs';

import { API_ENDPOINTS } from '../../../core/api/api-endpoints';
import { ApiError } from '../../../core/api/api-error';
import { ApiService } from '../../../core/api/api.service';
import type { Page, PageQuery, Reservation } from '../../../core/models';

@Service()
export class ReservationApi {
  private readonly apiService = inject(ApiService);

  getActive(): Observable<Reservation | null> {
    return this.apiService.get<Reservation>(API_ENDPOINTS.reservations.active).pipe(
      catchError((error: unknown) => {
        if (error instanceof ApiError && error.status === 404) {
          return of(null);
        }
        return throwError(() => error);
      }),
    );
  }

  getHistory(query: PageQuery = {}): Observable<Page<Reservation>> {
    const params: Record<string, number> = {};

    if (query.pageIndex) {
      params['pageIndex'] = query.pageIndex;
    }

    if (query.pageSize) {
      params['pageSize'] = query.pageSize;
    }
    return this.apiService.getPage<Reservation>(API_ENDPOINTS.reservations.history, params);
  }
}
