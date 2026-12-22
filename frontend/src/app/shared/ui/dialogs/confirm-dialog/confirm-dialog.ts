import { Component, computed, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogClose } from '@angular/material/dialog';
import { Button } from '../../components/button/button';
import { Dialog } from '../../components/dialog/dialog';

export interface ConfirmDialogData {
  title: string;
  message: string;
  destructive?: boolean;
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

  protected readonly confirmText = computed(() =>
    this.data.destructive ? (this.data.action ?? 'Borrar') : 'Aceptar',
  );
}
