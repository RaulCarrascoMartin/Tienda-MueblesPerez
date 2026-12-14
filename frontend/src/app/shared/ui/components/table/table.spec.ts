import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Column } from './column';
import { Table } from './table';

interface Row {
  code: string;
  name: string;
}

@Component({
  imports: [Table, Column],
  template: `
    <mp-table [data]="rows" (selectedRow)="lastSelected = $event">
      <mp-column header="Código" field="code" />
      <mp-column header="Nombre" field="name" />
    </mp-table>
  `,
})
class TableHost {
  rows: Row[] = [
    { code: '46', name: 'Valencia/València' },
    { code: '03', name: 'Alicante/Alacant' },
  ];
  lastSelected: Row | null = null;
}

describe('Table', () => {
  it('renders one row per data item and emits the clicked row', async () => {
    const fixture = TestBed.createComponent(TableHost);
    await fixture.whenStable();
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    const rows = host.querySelectorAll('tr.c-table__row');
    expect(rows.length).toBe(2);

    (rows[0] as HTMLElement).click();
    fixture.detectChanges();

    expect(fixture.componentInstance.lastSelected).toEqual({
      code: '46',
      name: 'Valencia/València',
    });
  });
});
