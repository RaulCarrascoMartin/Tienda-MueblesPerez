import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Session } from '../../../core/auth/session';

@Component({
  selector: 'mp-header',
  imports: [MatToolbarModule, MatMenuModule, MatButtonModule, MatIconModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  private readonly session = inject(Session);
  private readonly router = inject(Router);

  protected readonly username = this.session.username;

  protected logOut(): void {
    this.session.logOut();
    this.router.navigateByUrl('/login');
  }
}
