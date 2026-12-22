import { Component, computed, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'mp-state-message',
  imports: [MatIconModule, MatProgressSpinnerModule],
  templateUrl: './state-message.html',
  styleUrl: './state-message.scss',
})
export class StateMessage {
  readonly variant = input.required<'loading' | 'error' | 'empty'>();
  readonly icon = input<string>();
  readonly heading = input<string>();
  readonly messages = input<string[]>([]);
  readonly testId = input<string>();

  protected readonly shownIcon = computed(
    () => this.icon() ?? (this.variant() === 'error' ? 'error' : undefined),
  );
  protected readonly shownTestId = computed(() => this.testId() ?? `state-${this.variant()}`);
}
