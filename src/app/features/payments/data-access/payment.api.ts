import { inject, Service } from '@angular/core';
import type { Observable } from 'rxjs';

import { API_ENDPOINTS } from '../../../core/api/api-endpoints';
import { ApiService } from '../../../core/api/api.service';
import type { Page, Payment, PaymentsQuery, PaymentSummary } from '../../../core/models';

@Service()
export class PaymentApi {
  private readonly apiService = inject(ApiService);

  // GET /api/app/MyPayment/my-payments?status=&pageIndex=&pageSize=
  getMyPayments(query: PaymentsQuery = {}): Observable<Page<Payment>> {
    // Add only the filters that have a value (HttpClient does not accept undefined).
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

    return this.apiService.getPage<Payment>(API_ENDPOINTS.payments.list, params);
  }

  // GET /api/app/MyPayment/summary
  getMySummaryPayments(): Observable<PaymentSummary> {
    return this.apiService.get<PaymentSummary>(API_ENDPOINTS.payments.summary);
  }

  // get paymnet by id

  getMyPayment(id: number): Observable<Payment> {
    return this.apiService.get<Payment>(API_ENDPOINTS.payments.detail(id));
  }
}
