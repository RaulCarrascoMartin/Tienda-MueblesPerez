import { TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { of } from 'rxjs';
import { ProvinceMunicipalityDialogService } from './province-municipality-dialog.service';

describe('ProvinceMunicipalityDialogService', () => {
  const province = { code: '46', name: 'Valencia/València', communityCode: '10' };

  function setUp(result: unknown) {
    const open = vi.fn().mockReturnValue({ afterClosed: () => of(result) });
    TestBed.configureTestingModule({ providers: [{ provide: MatDialog, useValue: { open } }] });
    return { open, service: TestBed.inject(ProvinceMunicipalityDialogService) };
  }

  it('returns what the dialog did', async () => {
    const { service } = setUp('created');

    expect(await service.open({ province })).toBe('created');
  });

  it('returns undefined when the dialog closes without saving', async () => {
    const { service } = setUp(undefined);

    expect(await service.open({ province })).toBeUndefined();
  });

  it('opens with the province and the focus starting in the dialog frame', async () => {
    const { open, service } = setUp(undefined);
    await service.open({ province });

    expect(open).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({
        data: { province },
        ariaLabel: 'Nuevo municipio',
        autoFocus: 'dialog',
        maxWidth: '92vw',
      }),
    );
  });
});
