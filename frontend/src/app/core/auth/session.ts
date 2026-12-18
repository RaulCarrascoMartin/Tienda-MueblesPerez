import { Injectable, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

// Sesión simulada: no hay guards ni llamadas HTTP todavía (ver AGENTS.md del issue).
@Injectable({ providedIn: 'root' })
export class Session {
  private readonly router = inject(Router);

  readonly username = signal<string | null>(null);

  logIn(username: string): void {
    this.username.set(username);
  }

  // Clears the session and goes back to the login page: the single place the
  // app logs a user out from (header and side menu).
  logOut(): void {
    this.username.set(null);
    this.router.navigateByUrl('/login');
  }
}
