import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import type { PublicUser } from '../../../core/models/auth';
import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-account',
  templateUrl: './account.html',
})
export class Account implements OnInit {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly untilDestroyed = takeUntilDestroyed<PublicUser>();

  readonly user = signal<PublicUser | null>(null);
  readonly loading = signal(true);
  readonly errorMessage = signal('');

  ngOnInit(): void {
    this.auth
      .getCurrentUser()
      .pipe(this.untilDestroyed, finalize(() => this.loading.set(false)))
      .subscribe({
        next: (user) => this.user.set(user),
        error: (error: unknown) => {
          // A token can still be in memory after the server stops accepting it.
          if (error instanceof HttpErrorResponse && error.status === 401) {
            this.auth.logout();
            void this.router.navigate(['/login']);
            return;
          }

          this.errorMessage.set('Unable to load your account. Please try again.');
        },
      });
  }
}
