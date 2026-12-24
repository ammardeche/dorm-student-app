import type { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';

import { baseUrl } from '../api/api-config';
import { TokenStorage } from '../auth/token-storage';
// TODO: add the Bearer token to every request to our API.

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // get the saved token
  const token = inject(TokenStorage).get();

  //   there is no token or the request goes to another website

  if (!token || !req.url.startsWith(baseUrl)) return next(req);

  const authorizedRequest = req.clone({
    setHeaders: { Authorization: `Bearer ${token}` },
  });

  return next(authorizedRequest);
};
