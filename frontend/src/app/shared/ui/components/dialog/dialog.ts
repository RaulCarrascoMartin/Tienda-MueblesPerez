import { Component, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogClose } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';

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
  // Rol y nombre para los lectores de pantalla cuando el marco es una confirmación
  // (alertdialog); sin ellos, el rol lo pone el contenedor de MatDialog.
  readonly role = input<'dialog' | 'alertdialog'>();
  readonly ariaLabel = input<string>();
}
