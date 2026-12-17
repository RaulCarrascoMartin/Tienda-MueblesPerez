import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ERROR_MESSAGES } from './error-messages';
import { LoadableResource, Resource } from './resource';

class FakeResource implements LoadableResource {
  readonly isLoading = signal(true);
  readonly error = signal<unknown>(undefined);
  readonly value = signal<string | undefined>(undefined);
  reloads = 0;

  hasValue(): boolean {
    return this.value() !== undefined;
  }

  reload(): boolean {
    this.reloads++;
    this.error.set(undefined);
    this.isLoading.set(true);
    return true;
  }

  resolve(value: string): void {
    this.value.set(value);
    this.isLoading.set(false);
  }

  fail(message: string): void {
    this.error.set(message);
    this.isLoading.set(false);
  }
}

@Component({
  imports: [Resource],
  template: `
    <mp-resource
      [resource]="resource()"
      loadingMessage="Cargando…"
      errorHeading="No se ha podido cargar"
    >
      <ng-template><p class="content">Contenido</p></ng-template>
    </mp-resource>
  `,
})
class ResourceHost {
  readonly resource = signal<LoadableResource | LoadableResource[]>([]);
}

describe('Resource', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: ERROR_MESSAGES, useValue: (error: unknown) => [`Fallo: ${error}`] }],
    });
  });

  async function setUp(resource: LoadableResource | LoadableResource[]) {
    const fixture = TestBed.createComponent(ResourceHost);
    fixture.componentInstance.resource.set(resource);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    const find = (testId: string) => host.querySelector<HTMLElement>(`[data-testid="${testId}"]`);
    const messages = () =>
      [...host.querySelectorAll('.c-state-message__message:not(:empty)')].map(
        (message) => message.textContent,
      );
    const content = () => host.querySelector('.content');
    return { fixture, find, messages, content };
  }

  it('goes from loading to the content of a single resource', async () => {
    const resource = new FakeResource();
    const { fixture, find, messages, content } = await setUp(resource);
    expect(find('state-loading')).not.toBeNull();
    expect(messages()).toEqual(['Cargando…']);
    expect(content()).toBeNull();

    resource.resolve('a');
    await fixture.whenStable();

    expect(find('state-loading')).toBeNull();
    expect(content()).not.toBeNull();
  });

  it('keeps loading until every resource has finished', async () => {
    const first = new FakeResource();
    const second = new FakeResource();
    const { fixture, find, content } = await setUp([first, second]);

    first.resolve('a');
    await fixture.whenStable();
    expect(find('state-loading')).not.toBeNull();
    expect(content()).toBeNull();

    second.resolve('b');
    await fixture.whenStable();
    expect(content()).not.toBeNull();
  });

  it('shows the error when one resource fails and none is loading', async () => {
    const first = new FakeResource();
    const second = new FakeResource();
    const { fixture, find, messages, content } = await setUp([first, second]);

    first.fail('red');
    await fixture.whenStable();
    expect(find('state-error')).toBeNull();

    second.resolve('b');
    await fixture.whenStable();
    expect(find('state-error')?.textContent).toContain('No se ha podido cargar');
    expect(messages()).toEqual(['Fallo: red']);
    expect(content()).toBeNull();
  });

  it('shows once the message shared by two resources', async () => {
    const first = new FakeResource();
    const second = new FakeResource();
    first.fail('red');
    second.fail('red');
    const { messages } = await setUp([first, second]);

    expect(messages()).toEqual(['Fallo: red']);
  });

  it('shows every different message', async () => {
    const first = new FakeResource();
    const second = new FakeResource();
    first.fail('red');
    second.fail('servidor');
    const { messages } = await setUp([first, second]);

    expect(messages()).toEqual(['Fallo: red', 'Fallo: servidor']);
  });

  it('reloads every resource on retry', async () => {
    const first = new FakeResource();
    const second = new FakeResource();
    first.fail('red');
    second.resolve('b');
    const { fixture, find } = await setUp([first, second]);

    find('retry-button')!.click();
    await fixture.whenStable();

    expect([first.reloads, second.reloads]).toEqual([1, 1]);
    expect(find('state-loading')).not.toBeNull();
  });
});
