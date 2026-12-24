import { inject } from '@angular/core';
import { type CanActivateFn, Router } from '@angular/router';

import { AuthService } from '../../features/auth/auth.service';

// TODO: block pages when the student is not logged in.
export const guestGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  //already logged In
  if (authService.isLoggedIn()) {
    return router.createUrlTree(['/tabs/home']);
  }

  return true;
};
