import { computed, inject, Service, signal } from '@angular/core';
import { type Observable, tap } from 'rxjs';

import type { StudentLoginResponse } from '../../core/models';

import { AuthApi } from './data-access/auth.api';

@Service()
export class AuthService {
  private readonly authApi = inject(AuthApi);

  private readonly session = signal<StudentLoginResponse | null>(null);

  readonly isLoggedIn = computed(() => this.session() !== null);
  readonly fullName = computed(() => this.session()?.fullName ?? '');

  login(studentNumber: string, password: string): Observable<StudentLoginResponse> {
    return this.authApi.StudentLogin({ studentNumber, password }).pipe(tap((res) => this.session.set(res)));
  }

  logout(): void {
    this.session.set(null);
  }
}
