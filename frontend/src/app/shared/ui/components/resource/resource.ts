import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, contentChild, inject, input, TemplateRef } from '@angular/core';
import { Button } from '../button/button';
import { StateMessage } from '../state-message/state-message';
import { ERROR_MESSAGES } from './error-messages';

export interface LoadableResource {
  isLoading(): boolean;
  error(): unknown;
  hasValue(): boolean;
  reload(): boolean;
}

@Component({
  selector: 'mp-resource',
  imports: [NgTemplateOutlet, Button, StateMessage],
  templateUrl: './resource.html',
  styleUrl: './resource.scss',
})
export class Resource {
  private readonly errorMessages = inject(ERROR_MESSAGES);

  readonly resource = input.required<LoadableResource | LoadableResource[]>();
  readonly loadingMessage = input.required<string>();
  readonly errorHeading = input.required<string>();

  protected readonly content = contentChild.required(TemplateRef);

  private readonly resources = computed(() => [this.resource()].flat());

  protected readonly state = computed<'loading' | 'error' | 'content'>(() => {
    const resources = this.resources();
    if (resources.every((resource) => resource.hasValue())) {
      return 'content';
    }
    const isLoading = resources.some((resource) => resource.isLoading());
    return !isLoading && resources.some((resource) => resource.error()) ? 'error' : 'loading';
  });

  protected readonly messages = computed(() => {
    const errors = this.resources()
      .map((resource) => resource.error())
      .filter((error) => error);
    return [...new Set(errors.flatMap((error) => this.errorMessages(error)))];
  });

  protected reload(): void {
    this.resources().forEach((resource) => resource.reload());
  }
}
