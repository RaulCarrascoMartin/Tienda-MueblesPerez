import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { Header } from './header';
import { SessionService } from '../../../core/auth/session.service';

@Component({ template: '' })
class LoginStub {}

describe('Header', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: 'login', component: LoginStub }])],
    });
  });

  it('shows the brand', () => {
    const fixture = TestBed.createComponent(Header);
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('.c-header__logo')?.textContent).toBe('Muebles Pérez');
    expect(host.querySelector('.c-overline')?.textContent).toBe('Panel');
  });

  it('shows the user menu only once logged in', async () => {
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('.c-header__user')).toBeNull();

    TestBed.inject(SessionService).logIn('Ana García');
    fixture.detectChanges();

    expect(host.querySelector('.c-header__user')).not.toBeNull();
  });

  it('shows the initials of the first two words and the full name', () => {
    const fixture = TestBed.createComponent(Header);
    fixture.detectChanges();

    TestBed.inject(SessionService).logIn('Ana García');
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('.c-header__avatar')?.textContent).toBe('AG');
    expect(host.querySelector('.c-header__username')?.textContent).toBe('Ana García');
  });

  it('shows the initial of a one-word name', () => {
    const fixture = TestBed.createComponent(Header);
    fixture.detectChanges();

    TestBed.inject(SessionService).logIn('ana');
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('.c-header__avatar')?.textContent).toBe('A');
  });

  it('shows mis datos disabled and logs out through the menu', async () => {
    const fixture = TestBed.createComponent(Header);
    fixture.detectChanges();

    const sessionService = TestBed.inject(SessionService);
    sessionService.logIn('Ana García');
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    host.querySelector<HTMLButtonElement>('.c-header__user')!.click();
    fixture.detectChanges();

    const items = Array.from(document.querySelectorAll('[mat-menu-item]')) as HTMLElement[];
    expect(items.map((item) => item.querySelector('span')?.textContent?.trim())).toEqual([
      'Mis datos',
      'Salir',
    ]);
    expect(items[0].hasAttribute('disabled')).toBe(true);

    items[0].click();
    fixture.detectChanges();
    expect(sessionService.username()).toBe('Ana García');

    items[1].click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(sessionService.username()).toBeNull();
    expect(TestBed.inject(Router).url).toBe('/login');
  });
});
