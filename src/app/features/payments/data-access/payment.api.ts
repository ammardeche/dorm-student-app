import { inject, Service } from '@angular/core';
import type { Observable } from 'rxjs';

import { API_ENDPOINTS } from '../../../core/api/api-endpoints';
import { ApiService } from '../../../core/api/api.service';
import type { Payment, PaymentsQuery } from '../../../core/models';

@Service()
export class PaymentApi {
  private readonly apiService = inject(ApiService);

  //   GET /api/app/MyPayments/my-payments?....

  getMyPayments(query: PaymentsQuery = {}): Observable<Payment[]> {
    const params: Record<string, string | number> = {};

    if (query.status) {
      params['status'] = query.status;
    }
    if (query.pageIndex) {
      params['pageIndex'] = query.pageIndex;
    }
    if (query.pageSize) {
      params['pageSize'] = query.pageSize;
    }

    return this.apiService.get<Payment[]>(API_ENDPOINTS.payments.list, params);
  }
}
