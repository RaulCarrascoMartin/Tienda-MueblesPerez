import { Component, computed, contentChildren, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { Column } from './column';

export interface TableGroup<T> {
  name: string;
  // Texto ya montado, con su singular o plural: «8 provincias».
  count: string;
  rows: T[];
}

// mat-table pinta una sola lista: la fila de cada grupo va delante de las suyas.
type TableEntry<T> = { group: TableGroup<T> } | { row: T };

// mp-table: mat-table con las columnas declaradas como <mp-column>
// en el contenido proyectado en vez de escribirlas en cada página.
// Recibe `data` (lista normal) o `groups` (filas agrupadas), uno de los dos.
@Component({
  selector: 'mp-table',
  imports: [MatTableModule, MatIconModule],
  templateUrl: './table.html',
  styleUrl: './table.scss',
})
export class Table<T> {
  readonly data = input<T[]>([]);
  readonly groups = input<TableGroup<T>[]>();
  // Título de la tabla para lectores de pantalla.
  readonly caption = input<string>();

  // Con filas pulsables salen la flecha y el hover, y cada fila emite `rowClick`.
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
