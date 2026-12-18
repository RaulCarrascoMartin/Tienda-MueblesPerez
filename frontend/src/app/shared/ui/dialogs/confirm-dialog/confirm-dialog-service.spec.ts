import { TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { of } from 'rxjs';
import { ConfirmDialogService } from './confirm-dialog-service';

describe('ConfirmDialogService', () => {
  function open(result: unknown): Promise<boolean> {
    const dialog = { open: () => ({ afterClosed: () => of(result) }) };
    TestBed.configureTestingModule({ providers: [{ provide: MatDialog, useValue: dialog }] });
    return TestBed.inject(ConfirmDialogService).open({ title: 'T', message: 'M' });
  }

  it('is true when the dialog closes with true', async () => {
    expect(await open(true)).toBe(true);
  });

  it('is false when the dialog closes without a value', async () => {
    expect(await open(undefined)).toBe(false);
  });
});
