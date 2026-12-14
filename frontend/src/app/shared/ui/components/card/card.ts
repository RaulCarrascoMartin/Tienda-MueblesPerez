import { Component, input, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'mp-card',
  imports: [MatCardModule, MatIconModule, MatButtonModule],
  templateUrl: './card.html',
  styleUrl: './card.scss',
})
export class Card {
  readonly title = input.required<string>();
  readonly icon = input<string>();
  readonly collapsible = input(false);

  protected readonly collapsed = signal(false);

  protected toggle(): void {
    if (this.collapsible()) {
      this.collapsed.update((value) => !value);
    }
  }
}
