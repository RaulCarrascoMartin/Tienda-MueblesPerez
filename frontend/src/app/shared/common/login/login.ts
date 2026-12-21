import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Session } from '../../../core/auth/session';
import { Button } from '../../ui/components/button/button';
import { Card } from '../../ui/components/card/card';
import { EditField } from '../../ui/components/edit-field/edit-field';

// Login simulado (ver AGENTS.md del issue): cualquier dato entra, sin llamadas HTTP ni guards.
@Component({
  selector: 'mp-login',
  imports: [Button, Card, EditField, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private readonly session = inject(Session);
  private readonly router = inject(Router);

  protected readonly email = signal('');
  protected readonly password = signal('');

  protected logIn(): void {
    this.session.logIn(this.email().trim() || 'Invitado');
    this.router.navigateByUrl('/');
  }
}
