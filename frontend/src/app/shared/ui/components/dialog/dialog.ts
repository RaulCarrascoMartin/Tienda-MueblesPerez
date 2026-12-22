import { hasModifierKey } from '@angular/cdk/keycodes';
import { Component, inject, input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogClose, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { filter } from 'rxjs';

@Component({
  selector: 'mp-dialog',
  imports: [MatButtonModule, MatDialogClose, MatIconModule],
  templateUrl: './dialog.html',
  styleUrl: './dialog.scss',
})
export class Dialog {
  readonly heading = input.required<string>();
  readonly closable = input(true);
  readonly busy = input(false);
  readonly role = input<'dialog' | 'alertdialog'>();
  readonly ariaLabel = input<string>();

  constructor() {
    const reference = inject(MatDialogRef, { optional: true });
    if (!reference) {
      return;
    }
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
