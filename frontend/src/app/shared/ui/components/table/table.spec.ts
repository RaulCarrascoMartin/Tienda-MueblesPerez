import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Column } from './column';
import { Table, TableGroup } from './table';

interface Row {
  code: string;
  name: string;
}

@Component({
  imports: [Table, Column],
  template: `
    <mp-table [data]="rows">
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
}

@Component({
  imports: [Table, Column],
  template: `
    <mp-table [groups]="groups" caption="Provincias por comunidad">
      <mp-column header="Código" field="code" variant="code" />
      <mp-column header="Nombre" field="name" variant="name" />
    </mp-table>
  `,
})
class GroupedTableHost {
  groups: TableGroup<Row>[] = [
    {
      name: 'Aragón',
      count: '2 provincias',
      rows: [
        { code: '22', name: 'Huesca' },
        { code: '44', name: 'Teruel' },
      ],
    },
    { name: 'Cantabria', count: '1 provincia', rows: [{ code: '39', name: 'Cantabria' }] },
  ];
}

function texts(elements: Iterable<Element>): string[] {
  return [...elements].map((element) => element.textContent!.trim());
}

describe('Table', () => {
  it('renders the headers and one row per data item', async () => {
    const fixture = TestBed.createComponent(TableHost);
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    expect(texts(host.querySelectorAll('thead th'))).toEqual(['Código', 'Nombre']);
    const rows = [...host.querySelectorAll('[data-testid="table-row"]')];
    expect(rows.map((row) => texts(row.querySelectorAll('td')))).toEqual([
      ['46', 'Valencia/València'],
      ['03', 'Alicante/Alacant'],
    ]);
    expect(host.querySelector('[data-testid="table-group"]')).toBeNull();
    expect(host.querySelector('caption')).toBeNull();
  });

  it('renders each group with its count, followed by its rows in order', async () => {
    const fixture = TestBed.createComponent(GroupedTableHost);
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    const rows = [...host.querySelectorAll('tbody tr')];
    expect(rows.map((row) => row.getAttribute('data-testid'))).toEqual([
      'table-group',
      'table-row',
      'table-row',
      'table-group',
      'table-row',
    ]);
    expect(rows.map((row) => texts(row.querySelectorAll('span, td')))).toEqual([
      ['Aragón', '2 provincias'],
      ['22', 'Huesca'],
      ['44', 'Teruel'],
      ['Cantabria', '1 provincia'],
      ['39', 'Cantabria'],
    ]);
  });

  it('makes each group header span every column', async () => {
    const fixture = TestBed.createComponent(GroupedTableHost);
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    const headers = [...host.querySelectorAll('[data-testid="table-group"] th')];
    expect(headers.map((header) => header.getAttribute('colspan'))).toEqual(['2', '2']);
    expect(headers.map((header) => header.getAttribute('scope'))).toEqual(['colgroup', 'colgroup']);
  });

  it('applies the variant of each column and the caption', async () => {
    const fixture = TestBed.createComponent(GroupedTableHost);
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    const cells = host.querySelectorAll('[data-testid="table-row"] td');
    expect(cells[0].classList).toContain('c-table__cell--variant-code');
    expect(cells[1].classList).toContain('c-table__cell--variant-name');
    expect(host.querySelector('caption')?.textContent?.trim()).toBe('Provincias por comunidad');
  });

  it('emits the row on click and on Enter only when clickable', async () => {
    const fixture = TestBed.createComponent(Table<Row>);
    fixture.componentRef.setInput('data', [{ code: '46', name: 'Valencia' }]);
    const opened: Row[] = [];
    fixture.componentInstance.rowClick.subscribe((row) => opened.push(row));
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    const row = () => host.querySelector<HTMLElement>('[data-testid="table-row"]')!;

    row().click();
    expect(opened).toEqual([]);
    expect(row().getAttribute('tabindex')).toBeNull();

    fixture.componentRef.setInput('clickable', true);
    await fixture.whenStable();
    row().click();
    row().dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));

    expect(opened.length).toBe(2);
    expect(row().getAttribute('tabindex')).toBe('0');
  });
});
