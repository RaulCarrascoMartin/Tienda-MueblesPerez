import { Component, computed, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';
import { SessionService } from '../../../core/auth/session.service';

@Component({
  selector: 'mp-header',
  imports: [MatToolbarModule, MatMenuModule, MatIconModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  protected readonly sessionService = inject(SessionService);

  protected readonly username = this.sessionService.username;
  protected readonly initials = computed(() => Header.toInitials(this.username()));

  private static toInitials(name: string | null): string {
    const words = (name ?? '').trim().split(/\s+/).filter(Boolean);
    return words
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join('');
  }
}
