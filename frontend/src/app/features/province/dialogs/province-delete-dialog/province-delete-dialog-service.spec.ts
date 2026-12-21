import { TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { of } from 'rxjs';
import { ProvinceDeleteDialogService } from './province-delete-dialog-service';

describe('ProvinceDeleteDialogService', () => {
  const data = {
    province: { code: '46', name: 'Valencia', communityCode: '10' },
    communityName: 'Comunitat Valenciana',
  };

  function setUp(result: unknown) {
    const open = vi.fn().mockReturnValue({ afterClosed: () => of(result) });
    TestBed.configureTestingModule({ providers: [{ provide: MatDialog, useValue: { open } }] });
    return { open, service: TestBed.inject(ProvinceDeleteDialogService) };
  }

  it('is true when the province was deleted', async () => {
    expect(await setUp(true).service.open(data)).toBe(true);
  });

  it('is false when the dialog closes without deleting', async () => {
    expect(await setUp(undefined).service.open(data)).toBe(false);
  });

  it('opens as an alert dialog named after the province', async () => {
    const { open, service } = setUp(false);
    await service.open(data);

    expect(open).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ data, role: 'alertdialog', ariaLabel: '¿Borrar Valencia?' }),
    );
  });
});
