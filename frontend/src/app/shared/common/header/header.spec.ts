import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Header } from './header';
import { Session } from '../../../core/auth/session';

describe('Header', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  it('shows the user menu only once logged in', async () => {
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('[aria-label="Menú de usuario"]')).toBeNull();

    TestBed.inject(Session).logIn('ana');
    fixture.detectChanges();

    expect(host.querySelector('[aria-label="Menú de usuario"]')).not.toBeNull();
  });
});
