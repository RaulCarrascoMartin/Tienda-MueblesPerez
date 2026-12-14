import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SideMenu } from './side-menu';

describe('SideMenu', () => {
  it('links to the territory page', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(SideMenu);
    await fixture.whenStable();
    fixture.detectChanges();

    const link = (fixture.nativeElement as HTMLElement).querySelector('a');
    expect(link?.getAttribute('href')).toBe('/territorio');
  });
});
