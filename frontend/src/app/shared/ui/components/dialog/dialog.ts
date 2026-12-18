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
}
