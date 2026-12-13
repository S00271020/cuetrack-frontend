import type { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // Only attach credentials to CueTrack's relative API URLs.
  if (!req.url.startsWith('/api/')) {
    return next(req);
  }

  const token = inject(AuthService).token();
  if (!token) {
    return next(req);
  }

  // Angular HTTP requests are immutable, so add the header to a copy.
  return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};
