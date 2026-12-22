import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { Login } from './login';
import { SessionService } from '../../../core/auth/session.service';

@Component({ template: '' })
class ProvinceListStub {}

describe('Login', () => {
  it('submits the form, logs in and navigates to the provinces page', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: '', pathMatch: 'full', redirectTo: 'provincias' },
          { path: 'provincias', component: ProvinceListStub },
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

    expect(TestBed.inject(SessionService).username()).toBe('ana@example.com');
    expect(TestBed.inject(Router).url).toBe('/provincias');
  });
});
