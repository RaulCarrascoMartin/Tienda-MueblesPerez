import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MunicipalitiesService } from './municipalities.service';

describe('MunicipalitiesService', () => {
  let httpTesting: HttpTestingController;
  let service: MunicipalitiesService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    httpTesting = TestBed.inject(HttpTestingController);
    service = TestBed.inject(MunicipalitiesService);
  });

  afterEach(() => httpTesting.verify());

  it('gets the municipalities of a province', () => {
    TestBed.runInInjectionContext(() => service.getMunicipalities(signal('46')));
    TestBed.tick();

    httpTesting.expectOne({ method: 'GET', url: '/api/municipalities?provinceCode=46' });
  });

  it('creates a municipality', () => {
    service.createMunicipality({ code: '46001', name: 'Ademuz' }).subscribe();

    const request = httpTesting.expectOne({ method: 'POST', url: '/api/municipalities' });
    expect(request.request.body).toEqual({ code: '46001', name: 'Ademuz' });
  });

  it('renames a municipality', () => {
    service.updateMunicipality('46001', { name: 'Ademús' }).subscribe();

    const request = httpTesting.expectOne({ method: 'PUT', url: '/api/municipalities/46001' });
    expect(request.request.body).toEqual({ name: 'Ademús' });
  });

  it('deletes a municipality', () => {
    service.deleteMunicipality('46001').subscribe();

    httpTesting.expectOne({ method: 'DELETE', url: '/api/municipalities/46001' });
  });
});
