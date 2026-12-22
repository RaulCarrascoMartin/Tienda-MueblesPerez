import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SessionService } from '../../../core/auth/session.service';
import { Button } from '../../ui/components/button/button';
import { Card } from '../../ui/components/card/card';
import { EditField } from '../../ui/components/edit-field/edit-field';

@Component({
  selector: 'mp-login',
  imports: [Button, Card, EditField, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private readonly sessionService = inject(SessionService);
  private readonly router = inject(Router);

  protected readonly email = signal('');
  protected readonly password = signal('');

  protected logIn(): void {
    this.sessionService.logIn(this.email().trim() || 'Invitado');
    this.router.navigateByUrl('/');
  }
}
