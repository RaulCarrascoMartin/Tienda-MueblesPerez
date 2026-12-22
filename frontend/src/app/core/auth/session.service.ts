import { Injectable, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class SessionService {
  private readonly router = inject(Router);

  readonly username = signal<string | null>(null);

  logIn(username: string): void {
    this.username.set(username);
  }

  logOut(): void {
    this.username.set(null);
    this.router.navigateByUrl('/login');
  }
}
