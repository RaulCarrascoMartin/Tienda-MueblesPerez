import { hasModifierKey } from '@angular/cdk/keycodes';
import { Component, inject, input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogClose, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { filter } from 'rxjs';

// Marco de los diálogos: título, botón de cerrar y el contenido.
@Component({
  selector: 'mp-dialog',
  imports: [MatButtonModule, MatDialogClose, MatIconModule],
  templateUrl: './dialog.html',
  styleUrl: './dialog.scss',
})
export class Dialog {
  readonly heading = input.required<string>();
  // Sin el botón ×, el diálogo se cierra con sus propios botones o con Escape.
  readonly closable = input(true);
  // Mientras hay una operación en marcha, ni el botón × ni Escape cierran el diálogo.
  readonly busy = input(false);
  // Rol y nombre para los lectores de pantalla cuando el marco es una confirmación
  // (alertdialog); sin ellos, el rol lo pone el contenedor de MatDialog.
  readonly role = input<'dialog' | 'alertdialog'>();
  readonly ariaLabel = input<string>();

  constructor() {
    // No hay referencia si el marco se usa sin MatDialog.
    const reference = inject(MatDialogRef, { optional: true });
    if (!reference) {
      return;
    }
    // Un clic fuera no cierra ningún diálogo. `disableClose` anula también Escape, que sí
    // debe cerrar: por eso se atiende aquí. Va en el marco y no en `app.config.ts` porque
    // MAT_DIALOG_DEFAULT_OPTIONS metería los diálogos de Material en el bundle inicial.
    reference.disableClose = true;
    reference
      .keydownEvents()
      .pipe(
        filter((event) => event.key === 'Escape' && !hasModifierKey(event) && !this.busy()),
        takeUntilDestroyed(),
      )
      .subscribe((event) => {
        event.preventDefault();
        reference.close();
      });
  }
}
