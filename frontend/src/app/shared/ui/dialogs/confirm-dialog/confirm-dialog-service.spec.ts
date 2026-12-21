import { TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { of } from 'rxjs';
import { ConfirmDialogService } from './confirm-dialog-service';

describe('ConfirmDialogService', () => {
  function open(result: unknown, openDialogs: unknown[] = []): Promise<boolean> {
    const dialog = { openDialogs, open: () => ({ afterClosed: () => of(result) }) };
    TestBed.configureTestingModule({ providers: [{ provide: MatDialog, useValue: dialog }] });
    return TestBed.inject(ConfirmDialogService).open({ title: 'T', message: 'M' });
  }

  it('is true when the dialog closes with true', async () => {
    expect(await open(true)).toBe(true);
  });

  it('is false when the dialog closes without a value', async () => {
    expect(await open(undefined)).toBe(false);
  });

  it('hides the dialog underneath while the confirmation is open', async () => {
    const underneath = { addPanelClass: vi.fn(), removePanelClass: vi.fn() };

    await open(true, [underneath]);

    expect(underneath.addPanelClass).toHaveBeenCalledWith('c-dialog-under-confirmation');
    expect(underneath.removePanelClass).toHaveBeenCalledWith('c-dialog-under-confirmation');
  });

  it('opens with the focus on the frame', async () => {
    const dialog = { openDialogs: [], open: vi.fn(() => ({ afterClosed: () => of(true) })) };
    TestBed.configureTestingModule({ providers: [{ provide: MatDialog, useValue: dialog }] });

    await TestBed.inject(ConfirmDialogService).open({ title: 'T', message: 'M' });

    expect(dialog.open).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ autoFocus: 'dialog' }),
    );
  });
});
