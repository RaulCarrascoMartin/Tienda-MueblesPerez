import { Component, computed, contentChildren, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { Column } from './column';

export interface TableGroup<T> {
  name: string;
  count: string;
  rows: T[];
}

type TableEntry<T> = { group: TableGroup<T> } | { row: T };

@Component({
  selector: 'mp-table',
  imports: [MatTableModule, MatIconModule],
  templateUrl: './table.html',
  styleUrl: './table.scss',
})
export class Table<T> {
  readonly data = input<T[]>([]);
  readonly groups = input<TableGroup<T>[]>();
  readonly caption = input<string>();

  readonly clickable = input(false);
  readonly rowClick = output<T>();

  protected readonly columns = contentChildren(Column);
  protected readonly chevronColumn = 'mp-table-chevron';
  protected readonly displayedColumns = computed(() => {
    const fields = this.columns().map((column) => column.field());
    return this.clickable() ? [...fields, this.chevronColumn] : fields;
  });
  protected readonly groupColumns = ['mp-table-group'];

  protected readonly entries = computed<TableEntry<T>[]>(() => {
    const groups = this.groups();
    return groups
      ? groups.flatMap((group) => [{ group }, ...group.rows.map((row) => ({ row }))])
      : this.data().map((row) => ({ row }));
  });

  protected readonly isGroup = (_index: number, entry: TableEntry<T>): boolean => 'group' in entry;

  protected open(row: T, event?: Event): void {
    if (this.clickable()) {
      event?.preventDefault();
      this.rowClick.emit(row);
    }
  }

  protected cellValue(row: T, field: string): unknown {
    return (row as unknown as Record<string, unknown>)[field];
  }
}
