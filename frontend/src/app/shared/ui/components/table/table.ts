import { Component, computed, contentChildren, input, output } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { Column } from './column';

// mp-table: mat-card + mat-table, con las columnas declaradas como <mp-column>
// en el contenido proyectado en vez de escribirlas en cada página.
@Component({
  selector: 'mp-table',
  imports: [MatCardModule, MatTableModule],
  templateUrl: './table.html',
  styleUrl: './table.scss',
})
export class Table<T> {
  readonly data = input.required<T[]>();
  readonly selected = input<T | null>(null);
  readonly selectedRow = output<T>();

  protected readonly columns = contentChildren(Column);
  protected readonly displayedColumns = computed(() =>
    this.columns().map((column) => column.field()),
  );

  protected isSelected(row: T): boolean {
    return row === this.selected();
  }

  protected cellValue(row: T, field: string): unknown {
    return (row as unknown as Record<string, unknown>)[field];
  }
}
