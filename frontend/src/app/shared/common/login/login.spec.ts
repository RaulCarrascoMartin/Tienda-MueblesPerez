import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { Login } from './login';
import { Session } from '../../../core/auth/session';

@Component({ template: '' })
class TerritoryStub {}

describe('Login', () => {
  it('submits the form, logs in and navigates to the territory page', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: '', pathMatch: 'full', redirectTo: 'territorio' },
          { path: 'territorio', component: TerritoryStub },
        ]),
      ],
    });
    const fixture = TestBed.createComponent(Login);
    await fixture.whenStable();
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    const emailInput = host.querySelector('input[type="email"]') as HTMLInputElement;
    emailInput.value = 'ana@example.com';
    emailInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    await fixture.whenStable();

    host.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    fixture.detectChanges();
    await fixture.whenStable();

    expect(TestBed.inject(Session).username()).toBe('ana@example.com');
    expect(TestBed.inject(Router).url).toBe('/territorio');
  });
});
