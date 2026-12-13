import { inject } from '@angular/core';
import { Router } from '@angular/router';
import type { CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  // Returning a UrlTree lets the router handle the redirect.
  return auth.isLoggedIn() ? true : router.createUrlTree(['/login']);
};
