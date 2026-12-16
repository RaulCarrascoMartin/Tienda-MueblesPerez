import { TestBed } from '@angular/core/testing';
import { TerritoryList } from './territory-list';
import { TerritoryProvisionalData } from '../../provisional/territory-provisional-data';
import { AutonomousCommunity, Municipality, Province } from '../../provisional/territory.model';

// Dos comunidades con una provincia y un municipio cada una, para comprobar que
// seleccionar una fila realmente filtra la siguiente tabla (con una sola comunidad,
// como en TerritoryProvisionalData, filtrar no cambiaría el resultado).
class TwoCommunitiesTerritoryData {
  getAutonomousCommunities(): AutonomousCommunity[] {
    return [
      { code: '10', name: 'Comunitat Valenciana' },
      { code: '13', name: 'Castilla-La Mancha' },
    ];
  }

  getProvinces(communityCode?: string): Province[] {
    const provinces: Province[] = [
      { code: '46', name: 'Valencia/València', communityCode: '10' },
      { code: '02', name: 'Albacete', communityCode: '13' },
    ];
    return communityCode
      ? provinces.filter((province) => province.communityCode === communityCode)
      : provinces;
  }

  getMunicipalities(provinceCode?: string): Municipality[] {
    const municipalities: Municipality[] = [
      { code: '46250', name: 'Valencia/València', provinceCode: '46' },
      { code: '02003', name: 'Albacete', provinceCode: '02' },
    ];
    return provinceCode
      ? municipalities.filter((municipality) => municipality.provinceCode === provinceCode)
      : municipalities;
  }
}

function rowsOf(table: Element): HTMLTableRowElement[] {
  return [...table.querySelectorAll<HTMLTableRowElement>('tr.c-table__row')];
}

describe('TerritoryList', () => {
  it('shows the screen title', async () => {
    const fixture = TestBed.createComponent(TerritoryList);
    await fixture.whenStable();
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('mp-page-header h1')?.textContent?.trim()).toBe('Territorio');
  });

  it('filters the province and municipality tables as the user clicks a row', async () => {
    TestBed.overrideProvider(TerritoryProvisionalData, {
      useValue: new TwoCommunitiesTerritoryData(),
    });
    const fixture = TestBed.createComponent(TerritoryList);
    await fixture.whenStable();
    fixture.detectChanges();

    const [communityTable, provinceTable, municipalityTable] =
      fixture.nativeElement.querySelectorAll('mp-table');
    expect(rowsOf(provinceTable).length).toBe(2);
    expect(rowsOf(municipalityTable).length).toBe(2);

    const valenciaCommunityRow = rowsOf(communityTable).find((row) =>
      row.textContent?.includes('Comunitat Valenciana'),
    );
    valenciaCommunityRow!.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const provinceRows = rowsOf(provinceTable);
    expect(provinceRows.length).toBe(1);
    expect(provinceRows[0].textContent).toContain('Valencia/València');
    expect(rowsOf(municipalityTable).length).toBe(2);

    provinceRows[0].click();
    fixture.detectChanges();
    await fixture.whenStable();

    const municipalityRows = rowsOf(municipalityTable);
    expect(municipalityRows.length).toBe(1);
    expect(municipalityRows[0].textContent).toContain('Valencia/València');
  });
});
