import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NavigationEnd, provideRouter, Router } from '@angular/router';
import { filter } from 'rxjs';
import { Session } from './session';

@Component({ template: '' })
class LoginStub {}

describe('Session', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: 'login', component: LoginStub }])],
    });
  });

  it('starts without a logged-in user', () => {
    expect(TestBed.inject(Session).username()).toBeNull();
  });

  it('stores the username on logIn and clears it on logOut', () => {
    const session = TestBed.inject(Session);

    session.logIn('ana');
    expect(session.username()).toBe('ana');

    session.logOut();
    expect(session.username()).toBeNull();
  });

  it('goes back to the login page on logOut', async () => {
    const session = TestBed.inject(Session);
    const router = TestBed.inject(Router);
    const navigated = new Promise<void>((resolve) =>
      router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => resolve()),
    );

    session.logIn('ana');
    session.logOut();
    await navigated;

    expect(router.url).toBe('/login');
  });
});
