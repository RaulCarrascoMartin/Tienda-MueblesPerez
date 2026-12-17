import { TestBed } from '@angular/core/testing';
import { SearchField } from './search-field';

describe('SearchField', () => {
  async function setUp() {
    const fixture = TestBed.createComponent(SearchField);
    fixture.componentRef.setInput('ariaLabel', 'Buscar mueble');
    await fixture.whenStable();
    const field = (fixture.nativeElement as HTMLElement).querySelector<HTMLInputElement>(
      '[data-testid="search-field"]',
    )!;
    return { fixture, field };
  }

  it('updates its value when typing', async () => {
    const { fixture, field } = await setUp();

    field.value = 'silla';
    field.dispatchEvent(new Event('input'));

    expect(fixture.componentInstance.value()).toBe('silla');
  });

  it('shows the value it receives', async () => {
    const { fixture, field } = await setUp();

    fixture.componentRef.setInput('value', 'mesa');
    await fixture.whenStable();

    expect(field.value).toBe('mesa');
  });

  it('has the aria-label it receives', async () => {
    const { field } = await setUp();

    expect(field.getAttribute('aria-label')).toBe('Buscar mueble');
  });

  it('focuses the field', async () => {
    const { fixture, field } = await setUp();

    fixture.componentInstance.focus();

    expect(document.activeElement).toBe(field);
  });
});
