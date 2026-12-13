import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { tap } from 'rxjs';
import type { LoginInput, PublicUser, RegisterInput } from '../models/auth';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);

  // Keep the token in memory for the lifetime of the running Angular app.
  private readonly accessToken = signal<string | null>(null);
  readonly token = this.accessToken.asReadonly();
  readonly isLoggedIn = computed(() => this.token() !== null);

  register(data: RegisterInput) {
    return this.http.post<PublicUser>('/api/auth/register', data);
  }

  login(data: LoginInput) {
    return this.http.post<{ token: string }>('/api/auth/login', data).pipe(
      // Store the token only after the backend returns a successful login response.
      tap(({ token }) => this.accessToken.set(token)),
    );
  }

  getCurrentUser() {
    // The interceptor attaches the bearer token to this request.
    return this.http.get<PublicUser>('/api/auth/me');
  }

  logout(): void {
    this.accessToken.set(null);
  }
}
