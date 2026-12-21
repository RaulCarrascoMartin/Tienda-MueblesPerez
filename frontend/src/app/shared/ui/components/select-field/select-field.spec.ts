import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SelectField } from './select-field';

describe('SelectField', () => {
  let fixture: ComponentFixture<SelectField>;
  let host: HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(SelectField);
    fixture.componentRef.setInput('label', 'Comunidad autónoma');
    fixture.componentRef.setInput('options', [{ value: '10', label: 'Comunitat Valenciana' }]);
    host = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('shows the label and the selected option', async () => {
    fixture.componentRef.setInput('value', '10');
    await fixture.whenStable();

    expect(host.querySelector('mat-label')?.textContent).toBe('Comunidad autónoma');
    expect(host.querySelector('mat-select')?.textContent).toContain('Comunitat Valenciana');
  });

  it('focuses the select', () => {
    fixture.componentInstance.focus();

    expect(document.activeElement).toBe(host.querySelector('mat-select'));
  });
});
