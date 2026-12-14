import { Injectable, signal } from '@angular/core';

// Sesión simulada: no hay guards ni llamadas HTTP todavía (ver AGENTS.md del issue).
@Injectable({ providedIn: 'root' })
export class Session {
  readonly username = signal<string | null>(null);

  logIn(username: string): void {
    this.username.set(username);
  }

  logOut(): void {
    this.username.set(null);
  }
}
