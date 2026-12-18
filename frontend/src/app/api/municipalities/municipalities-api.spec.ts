import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MunicipalitiesApi } from './municipalities-api';

describe('MunicipalitiesApi', () => {
  let httpTesting: HttpTestingController;
  let api: MunicipalitiesApi;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    httpTesting = TestBed.inject(HttpTestingController);
    api = TestBed.inject(MunicipalitiesApi);
  });

  afterEach(() => httpTesting.verify());

  it('gets the municipalities of a province', () => {
    TestBed.runInInjectionContext(() => api.getMunicipalities(signal('46')));
    TestBed.tick();

    httpTesting.expectOne({ method: 'GET', url: '/api/municipalities?provinceCode=46' });
  });

  it('creates a municipality', () => {
    api.createMunicipality({ code: '46001', name: 'Ademuz' }).subscribe();

    const request = httpTesting.expectOne({ method: 'POST', url: '/api/municipalities' });
    expect(request.request.body).toEqual({ code: '46001', name: 'Ademuz' });
  });

  it('renames a municipality', () => {
    api.updateMunicipality('46001', { name: 'Ademús' }).subscribe();

    const request = httpTesting.expectOne({ method: 'PUT', url: '/api/municipalities/46001' });
    expect(request.request.body).toEqual({ name: 'Ademús' });
  });

  it('deletes a municipality', () => {
    api.deleteMunicipality('46001').subscribe();

    httpTesting.expectOne({ method: 'DELETE', url: '/api/municipalities/46001' });
  });
});
