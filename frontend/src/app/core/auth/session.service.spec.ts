import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NavigationEnd, provideRouter, Router } from '@angular/router';
import { filter } from 'rxjs';
import { SessionService } from './session.service';

@Component({ template: '' })
class LoginStub {}

describe('SessionService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: 'login', component: LoginStub }])],
    });
  });

  it('starts without a logged-in user', () => {
    expect(TestBed.inject(SessionService).username()).toBeNull();
  });

  it('stores the username on logIn and clears it on logOut', () => {
    const sessionService = TestBed.inject(SessionService);

    sessionService.logIn('ana');
    expect(sessionService.username()).toBe('ana');

    sessionService.logOut();
    expect(sessionService.username()).toBeNull();
  });

  it('goes back to the login page on logOut', async () => {
    const sessionService = TestBed.inject(SessionService);
    const router = TestBed.inject(Router);
    const navigated = new Promise<void>((resolve) =>
      router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => resolve()),
    );

    sessionService.logIn('ana');
    sessionService.logOut();
    await navigated;

    expect(router.url).toBe('/login');
  });
});
