import { computed, inject, Service, signal } from '@angular/core';
import { type Observable, tap } from 'rxjs';

import { TokenStorage } from '../../core/auth/token-storage';
import type { StudentLoginResponse } from '../../core/models';

import { AuthApi } from './data-access/auth.api';

@Service()
export class AuthService {
  private readonly authApi = inject(AuthApi);
  private readonly tokenStorage = inject(TokenStorage);
  private readonly session = signal<StudentLoginResponse | null>(null);
  private readonly token = signal(this.tokenStorage.get());
  readonly fullName = computed(() => this.session()?.fullName ?? '');
  readonly isLoggedIn = computed(() => this.token !== null);

  login(studentNumber: string, password: string): Observable<StudentLoginResponse> {
    return this.authApi.StudentLogin({ studentNumber, password }).pipe(
      tap((res) => {
        this.session.set(res);
        this.tokenStorage.save(res.token);
        this.token.set(res.token);
      }),
    );
  }

  logout(): void {
    this.tokenStorage.clear();
    this.token.set(null);
    this.session.set(null);
  }
  
}
