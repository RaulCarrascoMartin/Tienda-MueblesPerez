import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Session } from '../../../core/auth/session';

@Component({
  selector: 'mp-header',
  imports: [MatToolbarModule, MatMenuModule, MatIconModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  private readonly session = inject(Session);
  private readonly router = inject(Router);

  protected readonly username = this.session.username;
  protected readonly initials = computed(() => Header.toInitials(this.username()));

  protected logOut(): void {
    this.session.logOut();
    this.router.navigateByUrl('/login');
  }

  private static toInitials(name: string | null): string {
    const words = (name ?? '').trim().split(/\s+/).filter(Boolean);
    return words
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join('');
  }
}
