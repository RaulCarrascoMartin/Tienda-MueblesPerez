import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SideMenu } from './side-menu';

describe('SideMenu', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  it('groups the link under the "Administración" section title', async () => {
    const fixture = TestBed.createComponent(SideMenu);
    await fixture.whenStable();
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    const title = host.querySelector('.c-side-menu__title');
    const list = host.querySelector('mat-nav-list');
    expect(title?.textContent?.trim()).toBe('Administración');
    expect(list?.getAttribute('aria-labelledby')).toBe(title?.id);
  });

  it('links to the territory page', async () => {
    const fixture = TestBed.createComponent(SideMenu);
    await fixture.whenStable();
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    const link = host.querySelector('a');
    expect(link?.getAttribute('href')).toBe('/territorio');
    expect(link?.textContent?.trim()).toBe('Territorio');
  });

  it('does not show icons', async () => {
    const fixture = TestBed.createComponent(SideMenu);
    await fixture.whenStable();
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('mat-icon')).toBeNull();
  });
});
