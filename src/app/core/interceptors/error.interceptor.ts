import type { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

import { AuthService } from '../../features/auth/auth.service';
import { API_ENDPOINTS } from '../api/api-endpoints';
import { ApiError } from '../api/api-error';


export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // catchError runs ONLY when the request fails
  return next(req).pipe(
    catchError((error: unknown) => {
      const apiError = ApiError.from(error);

      // 401 = the token is missing, wrong or expired.
      // But NOT for the login request: there, 401 only means "wrong password".
      const isLogin = req.url.endsWith(API_ENDPOINTS.auth.studentLogin);
      if (apiError.status === 401 && !isLogin) {
        authService.logout(); // clear the token and the session
        void router.navigateByUrl('/login', { replaceUrl: true });
      }

      // pass the failure forward, as an ApiError, so the page can show the message
      return throwError(() => apiError);
    }),
  );
};
