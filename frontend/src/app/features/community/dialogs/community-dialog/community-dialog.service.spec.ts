import { TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { of } from 'rxjs';
import { CommunityDialogService, CommunityDialogOptions } from './community-dialog.service';

describe('CommunityDialogService', () => {
  let openedWith:
    | { width?: string; maxWidth?: string; autoFocus?: string }
    | undefined;

  function open(options: CommunityDialogOptions, result: unknown): Promise<unknown> {
    const dialog = {
      open: (
        _component: unknown,
        config: { width?: string; maxWidth?: string; autoFocus?: string },
      ) => {
        openedWith = config;
        return { afterClosed: () => of(result) };
      },
    };
    TestBed.configureTestingModule({ providers: [{ provide: MatDialog, useValue: dialog }] });
    return TestBed.inject(CommunityDialogService).open(options);
  }

  it('returns the result when the dialog closes with one', async () => {
    expect(await open({ mode: 'create' }, 'created')).toBe('created');
  });

  it('returns nothing when the dialog closes without saving', async () => {
    expect(
      await open({ mode: 'edit', community: { code: '10', name: 'Comunitat Valenciana' } }, undefined),
    ).toBeUndefined();
  });

  it('opens at most 560px wide and 92vw, with the focus starting in the dialog frame', async () => {
    await open({ mode: 'create' }, undefined);

    expect(openedWith?.width).toBe('var(--mp-sys-layout-width-5)');
    expect(openedWith?.maxWidth).toBe('92vw');
    expect(openedWith?.autoFocus).toBe('dialog');
  });

  it('uses the given width when there is one', async () => {
    await open({ mode: 'create', width: '320px', maxWidth: '80vw' }, undefined);

    expect(openedWith?.width).toBe('320px');
    expect(openedWith?.maxWidth).toBe('80vw');
  });
});
