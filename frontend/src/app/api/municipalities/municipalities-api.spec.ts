import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MunicipalitiesApi } from './municipalities-api';

describe('MunicipalitiesApi', () => {
  it('gets the municipalities of a province', () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const httpTesting = TestBed.inject(HttpTestingController);
    const api = TestBed.inject(MunicipalitiesApi);
    TestBed.runInInjectionContext(() => api.getMunicipalities(signal('46')));
    TestBed.tick();

    httpTesting.expectOne({ method: 'GET', url: '/api/municipalities?provinceCode=46' });
    httpTesting.verify();
  });
});
