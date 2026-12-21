import { Component, computed, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogClose } from '@angular/material/dialog';
import { Button } from '../../components/button/button';
import { Dialog } from '../../components/dialog/dialog';

export interface ConfirmDialogData {
  title: string;
  message: string;
  // La acción es destructiva (borrar, salir sin guardar): el botón que la ejecuta va
  // primario en rojo, la confirmación no lleva ✕ y el marco es un alertdialog.
  destructive?: boolean;
  // Texto de la acción destructiva: «Borrar» si no se da; «Salir sin guardar» al dejar
  // un formulario con cambios.
  action?: string;
}

@Component({
  selector: 'mp-confirm-dialog',
  imports: [Button, Dialog, MatDialogClose],
  templateUrl: './confirm-dialog.html',
  styleUrl: './confirm-dialog.scss',
})
export class ConfirmDialog {
  protected readonly data = inject<ConfirmDialogData>(MAT_DIALOG_DATA);

  // El botón que ejecuta la acción lleva su texto («Borrar», «Salir sin guardar»);
  // sin acción destructiva, «Aceptar».
  protected readonly confirmText = computed(() =>
    this.data.destructive ? (this.data.action ?? 'Borrar') : 'Aceptar',
  );
}
