import { inject, Service } from '@angular/core';
import type { Observable } from 'rxjs';

import { API_ENDPOINTS } from '../../../core/api/api-endpoints';
import { ApiService } from '../../../core/api/api.service';
import type { StudentLoginRequest, StudentLoginResponse } from '../../../core/models';

@Service()
export class AuthApi {
  private readonly apiService = inject(ApiService);

  //   student login

  StudentLogin(body: StudentLoginRequest): Observable<StudentLoginResponse> {
    return this.apiService.post<StudentLoginRequest, StudentLoginResponse>(API_ENDPOINTS.auth.studentLogin, body);
  }
}
