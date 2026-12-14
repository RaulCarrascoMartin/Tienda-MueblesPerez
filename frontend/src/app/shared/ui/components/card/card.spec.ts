import { TestBed } from '@angular/core/testing';
import { Card } from './card';

describe('Card', () => {
  it('renders the title it receives', async () => {
    const fixture = TestBed.createComponent(Card);
    fixture.componentRef.setInput('title', 'Territorio');
    await fixture.whenStable();
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('.c-card__title')?.textContent?.trim()).toBe('Territorio');
  });
});
