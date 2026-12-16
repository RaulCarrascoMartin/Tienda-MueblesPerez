import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { PageHeader } from './page-header';

@Component({
  imports: [PageHeader],
  template: `
    <mp-page-header heading="Territorio">
      <button type="button">Nueva provincia</button>
    </mp-page-header>
  `,
})
class HostComponent {}

describe('PageHeader', () => {
  it('renders the heading it receives', async () => {
    const fixture = TestBed.createComponent(PageHeader);
    fixture.componentRef.setInput('heading', 'Territorio');
    await fixture.whenStable();
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('h1.c-page-header__title')?.textContent?.trim()).toBe('Territorio');
  });

  it('projects the content for the actions of the screen', async () => {
    const fixture = TestBed.createComponent(HostComponent);
    await fixture.whenStable();
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('button')?.textContent?.trim()).toBe('Nueva provincia');
  });
});
